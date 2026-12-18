import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { createAssistant, initialState } from './host/assistant.js'
import { installReplies } from './host/replies.js'
import { searchMessages } from './host/search-messages.js'
import { coordinator } from './host/coordinator.js'
import { avatarService, avatarTool } from './host/avatar.js'

export const name = 'dsh-deepdeep'
export const inject = ['agents', 'storageDomain', 'sessionController', 'sessionQuery', 'workspaceRegistry', 'schedule', 'systemPrompt', 'agentPresets', 'agentDefaultModel', 'modelController', 'workspaceFiles', 'attachments']

// Resolve only packages shipped by the active Harness installation.
function runtime(specifier) {
  const roots = [process.env.DSH_INSTALL_DIR, process.resourcesPath && join(process.resourcesPath, 'app.asar', 'dsh')]
  for (const root of roots.filter(Boolean)) {
    const load = createRequire(join(root, 'package.json'))
    try { return load(specifier) }
    catch (error) { if (error.code !== 'MODULE_NOT_FOUND') throw error }
  }
  return createRequire(import.meta.url)(specifier)
}

// restrict() only masks inherited registrations. Filter the final lookup as well,
// including tools offered directly on an agent after creation or preset changes.
function coordinatorTools(lookups, webSearch) {
  const allowed = new Set(['ask_user_question', 'deepdeep', 'send_to_user'])
  let root
  // Pin search to the definition offered by the standard preset at bind time.
  // Each step must still resolve that same definition in the current scope.
  const visible = tool => tool && (allowed.has(tool.name) || lookups.includes(tool) ||
    (tool.name === 'web_search' && tool === webSearch))
  return {
    include(view) { root = view; return () => { root = undefined } },
    get(name, scope) {
      if (!allowed.has(name) && !lookups.some(tool => tool.name === name) && name !== 'web_search') return undefined
      const tool = root?.get(name, scope)
      return visible(tool) ? tool : undefined
    },
    getAll(scope) { return (root?.getAll(scope) || []).filter(visible) }
  }
}

function lookupTools(app, id, sessionQuery) {
  const { defineTool } = runtime('@deepseek-ai/dsh-tools')
  const field = description => ({ type: 'string', required: true, description })
  return [
    ['deepdeep_search_messages', 'Find up to six excerpts from visible user messages in this conversation when the host session search index is enabled.', { query: field('Text to find in earlier user messages.') }],
    ['deepdeep_search_tasks', 'Find up to ten of your DeepDeep tasks by title or assignment.', { query: field('Words to find in the task title or assignment.') }],
    ['deepdeep_read_task', 'Read the latest eight recorded milestones of one DeepDeep task.', { id: field('Exact DeepDeep task ID.') }]
  ].map(([name, description, parameters]) => defineTool({
    name, description, parameters, host: 'independent',
    output: { schema: { type: 'json' }, render: (_, value) => [{ type: 'text', text: JSON.stringify(value) }] },
    execute(args, exec) {
      if (exec.agent?.session.id !== id) throw new Error('Invalid caller')
      if (name === 'deepdeep_search_messages') return searchMessages(sessionQuery, exec.agent.session, args.query, exec.signal)
      return app.run({ ...args, action: name }, id)
    }
  }))
}

function tool(app, id, worker) {
  const { defineTool } = runtime('@deepseek-ai/dsh-tools')
  const actions = worker ? ['deliver', 'question', 'progress'] : ['list', 'profile', 'space', 'dispatch', 'remember', 'forget',
    'suggest', 'revise', 'schedule', 'editPlan', 'startPlan', 'stopPlan', 'deletePlan', 'verify', 'accept', 'continue', 'pause', 'cancel', 'retry']
  const field = description => ({ type: 'string', description })
  return defineTool({
    name: 'deepdeep', host: 'independent',
    description: worker ? 'Report a final path (deliver), milestone (progress) or a blocking user question (question). Put it in text.' :
      'Manage the personal assistant. list shows workspaces, spaces, memory, tasks and schedules. Use space to create or update a project brief. dispatch starts an independent session. continue redirects a running task or resumes an idle task. revise reopens an accepted task by explicit request. verify starts an independent check. accept only verified results. Never infer permission for new work or schedules.',
    parameters: {
      action: { type: 'string', required: true, enum: actions },
      text: field('Instruction for dispatch/continue/schedule, memory text, acceptance evidence, path or question.'),
      ...worker ? {} : {
        id: field('Existing task, space, memory or schedule id for actions on one item. Omit to create.'),
        space: field('Use a known space id, or omit for automatic dispatch/schedule grouping or global memory.'),
        matter: field('Existing or new matter name when space is omitted.'),
        title: field('Short title for space, dispatch or schedule.'),
        workspace: field('DSH workspace id from list when linking a space.'),
        goal: field('Objective of a space.'), brief: field('Current decisions, progress and next step for a space.'),
        name: field('Assistant name for profile.'), style: field('Collaboration preferences for profile.'),
        timing: { type: 'json', description: 'DSH timing, e.g. {"kind":"after","after_seconds":600} or {"kind":"daily","daily":{"time":"09:00:00","time_zone":"Asia/Shanghai"}}.' }
      }
    },
    output: { schema: { type: 'json' }, render: (_, value) => [{ type: 'text', text: JSON.stringify(value) }] },
    async execute(args, exec) {
      if (exec.agent?.session.id !== id || !actions.includes(args.action)) throw new Error('Invalid caller')
      const cwd = exec.agent.session.header.cwd
      const input = args.action === 'deliver' && cwd && args.text?.trim() ? {...args,text:resolve(cwd,args.text.trim())} : args
      const value = await app.run(input, id)
      if (args.action !== 'list') return value
      const { tasks, spaces, memories, models, ...rest } = value
      return { ...rest, spaces: spaces.slice(-40), memories: memories.slice(-60),
        tasks: (args.id ? tasks.filter(t => t.id === args.id) : tasks.slice(-30)).map(t =>
          args.id ? t : { id: t.id, title: t.title, space: t.space, status: t.status, reviewOf:t.reviewOf, progress:t.progress, summary: t.summary.slice(0, 350) }) }
    }
  })
}

export async function apply(ctx) {
  const { z } = runtime('zod')
  const { defineDomain, domainTable } = runtime('@deepseek-ai/dsh-storage-domain')
  const { Service } = runtime('@deepseek-ai/cordis')
  const { principalOf } = runtime('@deepseek-ai/dsh-typert-protocol')
  const modelSelectionSchema = z.object({
    provider: z.string().min(1), model: z.string().min(1), reasoningEffort: z.string().min(1).optional()
  })
  const crop = z.object({x:z.number(),y:z.number(),zoom:z.number()})
  const schema = z.object({
    avatar:z.object({auto:z.boolean(),mode:z.enum(['follow','crop','whale']),locked:z.boolean().optional(),
      id:z.string().optional(),width:z.number().optional(),height:z.number().optional(),
      crop:crop.optional(),small:crop.optional()}).optional(),
    avatarRequest:z.string().optional(),
    name: z.string(), style: z.string(), main: z.string().nullable(), paused: z.boolean(),
    legacyThrough: z.number().int().nonnegative().optional(),
    models: z.object({ assistant: modelSelectionSchema.nullable(), task: modelSelectionSchema.nullable() }).optional(),
    spaces: z.array(z.json()), tasks: z.array(z.json()), memories: z.array(z.json()),
    plans: z.array(z.json()), outbox: z.array(z.json())
  })
  const domain = await ctx.storageDomain.open(defineDomain({
    name: 'deepdeep', version: 1, global: { schema, initial: initialState() },
    tables:{avatars:domainTable(z.object({portrait:z.string(),icon:z.string(),
      source:z.object({image:z.string(),width:z.number(),height:z.number()})}))}
  }))
  // The storage facility leaves domain lifetime to its caller.
  ctx.effect(() => () => domain.close())
  // A crash between writing the new image and switching the profile can leave an unused record.
  const avatars = domain.table('avatars')
  const selectedAvatar = domain.global.get().avatar?.id
  for (const id of avatars.keys()) if (id !== selectedAvatar) await avatars.delete(id)
  const api = ctx.sessionController
  const bound = new Map()
  const warn = error => ctx.logger.warn('deepdeep: ' + error.message)
  const copyModel = selection => selection && ({ provider: selection.provider, model: selection.model,
    ...(selection.reasoningEffort === undefined ? {} : { reasoningEffort: selection.reasoningEffort }) })
  const effortsOf = model => model?.reasoning?.efforts || []
  const normalizedModel = (model, selection) => {
    const efforts = effortsOf(model)
    const effort = [selection.reasoningEffort, model.reasoning?.defaultEffort, efforts[0]?.id]
      .find(id => id !== undefined && efforts.some(x => x.id === id))
    return { provider: selection.provider, model: selection.model,
      ...(effort === undefined ? {} : { reasoningEffort: effort }) }
  }
  const findModel = (catalog, selection) => {
    if (!selection) return null
    for (const group of catalog.groups || []) {
      if (group.id !== selection.provider) continue
      const model = (group.models || []).find(x => x.id === selection.model)
      if (model) return { group, model }
    }
    return null
  }
  // A provider whose catalog failed is unknown, not proven stale. Keep its saved route.
  const providerUnknown = (catalog, provider) => (catalog.failures || []).some(x => x.id === provider)
    && !(catalog.groups || []).some(x => x.id === provider)
  const fallbackModel = catalog => {
    const groups = catalog.groups || []
    const group = groups.find(x => x.id === catalog.default?.provider)
    const preferred = group?.models?.find(x => x.id === catalog.default?.model)
    const chosen = preferred ? group : groups.find(x => x.models?.length)
    const model = preferred || chosen?.models?.[0]
    return model ? normalizedModel(model, { provider: chosen.id, model: model.id }) : null
  }
  async function modelForCreate(role, policy) {
    const requested = role === 'main' ? policy?.assistant : policy?.task
    if (!requested) return copyModel(ctx.agentDefaultModel.currentSelection())
    let catalog
    try { catalog = await ctx.modelController.catalog() }
    catch (error) { warn(error); return copyModel(requested) }
    const found = findModel(catalog, requested)
    if (found?.model) return normalizedModel(found.model, requested)
    if (providerUnknown(catalog, requested.provider)) return copyModel(requested)
    return fallbackModel(catalog) || copyModel(requested)
  }
  async function modelView(policy, main) {
    const catalog = await ctx.modelController.catalog()
    const agent = main ? ctx.agents.get(main) : undefined
    const assistant = copyModel(agent?.model?.current?.() || policy?.assistant || catalog.default)
    const task = copyModel(policy?.task)
    const available = selection => !selection || !!findModel(catalog, selection)?.model
      || providerUnknown(catalog, selection.provider)
    return {
      policy: { assistant: copyModel(policy?.assistant), task },
      current: { assistant },
      availability: { assistant: available(assistant), task: available(task) },
      catalog: { default: copyModel(catalog.default), groups: catalog.groups || [], failures: catalog.failures || [] }
    }
  }
  async function storeModel(role, selection, main) {
    if (role === 'task' && selection === null) return null
    if (!selection || typeof selection !== 'object') throw new Error('Select a model first')
    const catalog = await ctx.modelController.catalog()
    const found = findModel(catalog, selection)
    if (!found?.model) throw new Error('This model is no longer available')
    const next = normalizedModel(found.model, selection)
    if (role === 'assistant' && main) {
      const result = await api.resolveAgent(main)
      if ('error' in result) throw result.error
      bind(main)
      // Session-scoped selection. Never overwrite the process-wide DSH default.
      result.agent.model.select(next)
    }
    return next
  }
  const history = async id => (await ctx.sessionQuery.readSession(id)).events
  const rename = (sessionId, title) => api.rename({ sessionId, title })
  function bind(id) {
    const agent = ctx.agents.get(id)
    const role = app.scope(id)
    if (!agent || !role || bound.has(agent)) return
    const unregister = agent.ctx.tools.register(tool(app, id, role === 'worker'))
    // Keep assistant schedules visible in one place, including the pause control.
    const lookups = role === 'main' ? [...lookupTools(app, id, ctx.sessionQuery),
      avatarTool(runtime('@deepseek-ai/dsh-tools').defineTool,app,id)] : []
    const removeLookups = lookups.map(def => agent.ctx.tools.register(def))
    let webSearch
    if (role === 'main') {
      const candidate = agent.ctx.tools.get('web_search', agent)
      if (candidate) {
        // Only inherited tools disappear under this mask. Reject an agent-local
        // tool that was already shadowing the preset before this plugin bound.
        const unmask = agent.ctx.tools.restrict({deny:['web_search']})
        try { if (!agent.ctx.tools.get('web_search', agent)) webSearch = candidate }
        finally { unmask() }
      }
    }
    const restore = agent.ctx.tools.restrict(role === 'main'
      ? {allow:webSearch ? ['ask_user_question','web_search'] : ['ask_user_question']}
      : {deny:['schedule_create','schedule_edit']})
    const replies = role === 'main' ? installReplies(ctx, agent, runtime('@deepseek-ai/dsh-tools'), runtime('@deepseek-ai/dsh-llm')) : null
    const filter = role === 'main' ? agent.ctx.tools.setHosts(coordinatorTools(lookups, webSearch)) : null
    const prompt = agent.ctx.systemPrompt
    const sections = role === 'main' ? [
      prompt.section({ name: 'deployment:persona-prefix', order: prompt.getSectionOrder('DEPLOYMENT_PERSONA_PREFIX'),
        interpolate: false, text: coordinator }),
      prompt.section({ name: 'computer-use:dsh-cua', order: prompt.getSectionOrder('TOOL_COMPUTER_USE'), text: '' })
    ] : []
    bound.set(agent, () => {
      for (const dispose of sections) dispose()
      filter?.()
      replies?.()
      for (const remove of removeLookups) remove()
      unregister()
      restore()
    })
  }
  const app = createAssistant({
    avatar:avatarService(ctx,avatars,runtime),
    save: next => domain.global.set(next), bind, history, warn, rename,
    unbind(id) {
      const agent = ctx.agents.get(id)
      bound.get(agent)?.()
      bound.delete(agent)
    },
    async busy(sessionId) {
      const status = await api.state({sessionId}, AbortSignal.timeout(3000))
      return status.running || status.pendingInput.length > 0 || status.queue?.some(item => item.placement !== 'context')
    },
    models: ({ policy, main }) => modelView(policy, main),
    setModel: (role, selection, main) => storeModel(role, selection, main),
    async resolve(id) {
      const result = await api.resolveAgent(id)
      if ('error' in result) throw result.error
      bind(id)
    },
    async pending(sessionId) {
      if (!ctx.agents.get(sessionId)) return null
      const status = await api.state({sessionId}, AbortSignal.timeout(3000))
      return status.pendingInput[0] || null
    },
    workspaces: () => ctx.workspaceRegistry.list().map(w => ({ id: w.id, title: w.title || w.path })),
    async create(sessionId, workspaceId, title, role, policy) {
      // Independent side sessions stay out of the ordinary workspace list.
      const { installModelSelection } = runtime('@deepseek-ai/dsh-agent')
      const selected = await modelForCreate(role, policy) || ctx.agentDefaultModel.currentSelection()
      const preset=(await ctx.agentPresets.resolve('standard')).id
      const cwd=workspaceId ? ctx.workspaceRegistry.get(workspaceId)?.path : process.cwd()
      if(!cwd)throw Error('Workspace not found')
      await ctx.agents.create({
        sessionId, meta:{cwd,origin:'side',agentPreset:preset},
        agentOptions:{
          get provider(){return selected.provider},
          get model(){return selected.model},
          get reasoningEffort(){return selected.reasoningEffort}
        },
        async setup(context){
          installModelSelection(context)
          await ctx.agentPresets.mount(context,preset)
        }
      })
      await rename(sessionId, title)
    },
    turn(id) { return ctx.agents.get(id)?.session.snapshotEvents().findLast(e=>e.type==='turn/start')?.data.turn },
    async notify(item, task) {
      const result = await api.resolveAgent(item.to)
      if ('error' in result) throw result.error
      const agent = result.agent
      // Durable inbox receipts also cover a crash between enqueue and domain commit.
      for (const event of agent.session.snapshotEvents()) {
        const messages = event.type === 'agent/inbox/spliced' ? event.data.inserted :
          event.type === 'user/message' ? [event.data] : []
        if (messages.some(m=>m.source?.reportId===item.key || m.source?.rpcId===item.key)) return
      }
      const {createUserMessage,boundContextSummary} = runtime('@deepseek-ai/dsh-llm')
      const source = { kind:'deepdeep-report', form:'notice', taskId:task.id, reportId:item.key,
        summary:boundContextSummary(task.title) }
      const content = [{type:'text',text:JSON.stringify({task:task.id,title:task.title,
        status:task.status,reviewOf:task.reviewOf,result:item.text,files:task.files})}]
      agent.followup(createUserMessage({source,content}))
    },
    async send(sessionId, text, requestId, mode='queue') {
      await api.prompt({ sessionId, requestId, mode, content: [{ type: 'text', text }] }, AbortSignal.timeout(30000))
    },
    cancel(sessionId) { if (ctx.agents.get(sessionId)) api.cancel({ sessionId }) },
    schedule: (sessionId, title, prompt, timing) =>
      ctx.schedule.create({ title, prompt, timing, target: { kind: 'session', sessionId } }, sessionId),
    async plans(plans) {
      if (!plans.length) return []
      const entries = await ctx.schedule.catalog()
      return plans.map(p => {
        const entry = entries.find(x => x.id === p.id)
        return { ...p, status: entry?.status || 'missing', next: entry?.scheduledAt ?? null }
      })
    },
    async edit(id, active) {
      const result = await ctx.schedule.edit(active === 'delete' ? { id, action: 'delete' } :
        { id, action: 'update', patch: typeof active === 'object' ? active : { active } }, active?.target?.sessionId)
      if (!result.status && !result.deleted && active !== 'delete') throw new Error('Schedule is no longer available')
    }
  }, domain.global.get())

  ctx.systemPrompt.context({ name: 'deepdeep', order: 2900, interpolate: false, required: true,
    text: ({ session }) => app.context(session?.id) })
  ctx.on('agent/created', ({ agent }) => { bind(agent.id) })
  ctx.on('agent/disposed', ({ agent }) => { bound.get(agent)?.(); bound.delete(agent) })
  ctx.on('session/event', (session, event) => {
    if (event.type==='user/message' && event.data.source?.kind==='deepdeep-report' && app.scope(session.id)==='main') {
      const turn = session.snapshotEvents().findLast(e => e.type === 'turn/start')?.data.turn
      app.recordReport(event.data.source.taskId,turn).catch(warn)
    }
    if (event.type==='user/message' && event.data.source?.kind==='user' && app.scope(session.id)==='worker') {
      app.recordInput(session.id,event.data).catch(warn)
    }
    if (event.type !== 'turn/end' || app.scope(session.id) !== 'worker') return
    history(session.id).then(events => app.finish(session.id, event, events)).catch(warn)
  })
  ctx.effect(() => async () => {
    for (const dispose of bound.values()) dispose()
    bound.clear()
    await app.close()
  })
  for (const agent of ctx.agents.list()) bind(agent.id)

  class Assistant extends Service {
    constructor() {
      super(ctx, 'deepdeep')
      this.typertRemote = { service: this, serviceKey: 'deepdeep', namespace: 'deepdeep' }
    }
    async request(input) {
      if (principalOf(ctx.invocation)) throw new Error('Local owner only')
      try { return { data: await app.run(input) } }
      catch (error) { return { failure: error.message } }
    }
  }
  Object.defineProperty(Assistant.prototype, '@deepseek-ai/dsh-typert-protocol/remote-methods', {
    value: { version: 1, methods: [{ method: 'request', invocation: { kind: 'direct' } }] }
  })
  new Assistant()
  await app.recover()
}
