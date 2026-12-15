// A successful tool result is both the durable record and the live UI event.
// Only the receipt goes back to the model. Keep Markdown in presentationMeta.
export function installReplies(ctx, agent, { defineTool }, { createUserMessage }) {
  let turn, user, retried, finished
  let mixed = false, failures = 0
  const delivered = new Set()
  const isUser = message => ['user', 'user-question-reply'].includes(message.source?.kind)
  function reset(needsReply) {
    user = needsReply
    retried = finished = false
    failures = 0
    mixed = false
    delivered.clear()
  }
  function observe(session, { type, data }) {
    if (session !== agent.session) return
    if (type === 'turn/start') {
      turn = data.turn
      reset(false)
    }
    if (type === 'user/message' && isUser(data)) reset(true)
    if (type === 'assistant/message') {
      const calls = data.message.content.filter(b => b.type === 'tool-call')
      const sending = calls.some(b => b.name === 'send_to_user')
      mixed = calls.length > 1 && sending
      // Count one failed attempt per batch, including schema errors that
      // never reach execute(). A committed delivery clears the counter.
      failures = sending || (user && !delivered.size && calls.length) ? failures + 1 : 0
    }
    if (type === 'tool/result' && !data.message.isError && data.meta?.deepdeep) {
      const receipt = data.meta.deepdeep
      for (const text of receipt.messages) delivered.add(text)
      finished = receipt.end
      if (receipt.messages.length || finished) failures = 0
    }
  }
  // Rebinding during a live turn must not resend messages already delivered.
  const events = agent.session.snapshotEvents()
  const start = events.findLastIndex(e => e.type === 'turn/start')
  if (start >= 0) for (const event of events.slice(start)) observe(agent.session, event)
  const stopObserving = ctx.on('session/event', observe)
  const removeGuard = agent.ctx.tools.guard(exec => {
    if (exec.agent !== agent) return
    if (mixed) return 'Call send_to_user in a separate step. No calls in this batch ran.'
    if (user && !delivered.size && exec.name !== 'send_to_user')
      return 'Before other tools, send a short opening using send_to_user alone, then resume the requested work.'
  })
  const stopRetries = ctx.on('agent/pre-step', ({ agent: current, turn: requested, messages }, next) => {
    if (current === agent && turn === requested && failures >= 3 && !messages.some(isUser))
      throw new Error('Repeated chat delivery failures. Please retry.')
    return next()
  })
  const stopChecking = ctx.on('agent/turn-stopping', ({ agent: current, turn: stopping }) => {
    if (current !== agent || stopping !== turn || !user || finished) return
    if (retried) {
      if (!delivered.size) throw new Error('No chat message was delivered. Please retry.')
      return
    }
    retried = true
    agent.inject(createUserMessage({
      source: { kind: 'deepdeep-reply', form: 'notice', summary: 'Chat delivery required' },
      content: [{ type: 'text', text: delivered.size
        ? 'Your last plain text is private. Send only new information via send_to_user with end_turn=true. If already covered, omit content.'
        : 'No message reached the user. Deliver the answer now via send_to_user with content and end_turn=true. Do not repeat completed actions.' }]
    }))
  })
  const send = defineTool({
    name: 'send_to_user', host: 'independent',
    description: 'Your only chat channel. Answer directly or send a short opening before work. Call alone. Set end_turn on the final delivery.',
    parameters: {
      content: { type: 'array', items: { type: 'string' },
        description: 'One Markdown string per bubble, normally one or two. Omit only to finish silently after delivery or on a background wake.' },
      end_turn: { type: 'boolean', description: 'True ends this turn immediately after delivery. False continues work.' }
    },
    output: {
      schema: { type: 'json' },
      render: (_, value) => [{ type: 'text', text: 'Messages delivered: ' + value.messages.length }],
      presentationMeta: (_, value) => ({ deepdeep: value })
    },
    execute({ content, end_turn }, exec) {
      if (exec.agent !== agent) throw new Error('Invalid caller')
      if (content === undefined && (!end_turn || user && !delivered.size))
        throw new Error('Deliver a visible answer with send_to_user before ending this turn')
      if (content && (!content.length || content.some(text => !text.trim())))
        throw new Error('Supply non-empty Markdown messages')
      const messages = (content || []).filter(text => !delivered.has(text))
      if (end_turn) exec.concludeTurn()
      return { turn, messages, end: !!end_turn }
    }
  })
  const unregister = agent.ctx.tools.register(send)
  return () => { unregister(); removeGuard(); stopRetries(); stopChecking(); stopObserving() }
}
