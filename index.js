import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { createAssistant, initialState } from './host/assistant.js'

export const name = 'dsh-deepdeep'
export const inject = ['agents', 'storageDomain', 'sessionController', 'sessionQuery', 'workspaceRegistry', 'schedule', 'systemPrompt', 'agentPresets', 'agentDefaultModel']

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
      const { tasks, spaces, memories, ...rest } = value
      return { ...rest, spaces: spaces.slice(-40), memories: memories.slice(-60),
        tasks: (args.id ? tasks.filter(t => t.id === args.id) : tasks.slice(-30)).map(t =>
          args.id ? t : { id: t.id, title: t.title, space: t.space, status: t.status, reviewOf:t.reviewOf, progress:t.progress, summary: t.summary.slice(0, 350) }) }
    }
  })
}

export async function apply(ctx) {
  const { z } = runtime('zod')
  const { defineDomain } = runtime('@deepseek-ai/dsh-storage-domain')
  const { Service } = runtime('@deepseek-ai/cordis')
  const { principalOf } = runtime('@deepseek-ai/dsh-typert-protocol')
  const schema = z.object({
    name: z.string(), style: z.string(), manualReview: z.boolean().optional(), main: z.string().nullable(), paused: z.boolean(),
    spaces: z.array(z.json()), tasks: z.array(z.json()), memories: z.array(z.json()),
    plans: z.array(z.json()), outbox: z.array(z.json())
  })
  const domain = await ctx.storageDomain.open(defineDomain({
    name: 'deepdeep', version: 1, global: { schema, initial: initialState() }, tables: {}
  }))
  const api = ctx.sessionController
  const bound = new Map()
  const warn = error => ctx.logger.warn('deepdeep: ' + error.message)
  const history = async id => (await ctx.sessionQuery.readSession(id)).events
  const rename = (sessionId, title) => api.rename({ sessionId, title })
  function bind(id) {
    const agent = ctx.agents.get(id)
    const role = app.scope(id)
    if (!agent || !role || bound.has(agent)) return
    const unregister = agent.ctx.tools.register(tool(app, id, role === 'worker'))
    // Keep assistant schedules visible in one place, including the pause control.
    const restore = agent.ctx.tools.restrict(role === 'main'
      ? {allow:['ask_user_question']}
      : {deny:['schedule_create','schedule_edit']})
    bound.set(agent, () => { unregister(); restore() })
  }
  const app = createAssistant({
    save: next => domain.global.set(next), bind, history, warn, rename,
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
    async create(sessionId, workspaceId, title) {
      // Independent side sessions stay out of the ordinary workspace list.
      const { installModelSelection } = runtime('@deepseek-ai/dsh-agent')
      const defaults=ctx.agentDefaultModel
      const preset=(await ctx.agentPresets.resolve('standard')).id
      const cwd=workspaceId ? ctx.workspaceRegistry.get(workspaceId)?.path : process.cwd()
      if(!cwd)throw Error('Workspace not found')
      await ctx.agents.create({
        sessionId, meta:{cwd,origin:'side',agentPreset:preset},
        agentOptions:{
          get provider(){return defaults.currentSelection().provider},
          get model(){return defaults.currentSelection().model},
          get reasoningEffort(){return defaults.currentSelection().reasoningEffort}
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
        { id, action: 'update', patch: typeof active === 'object' ? active : { active } })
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
  ctx.on('dispose', async () => {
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
