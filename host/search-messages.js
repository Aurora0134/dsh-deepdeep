// Only the active main session is supplied by the caller. Never return index
// snippets: they can include metadata or text that the chat UI does not show.
export async function searchMessages(sessionQuery, session, input, signal) {
  const query = typeof input === 'string' && input.trim()
  if (!query || query.length > 160) throw new Error('Expected a search phrase of 1 to 160 characters')
  const { items } = await sessionQuery.searchEvents({
    sessionId: session.id, query, limit: 12,
    filters: [{ kind: 'type', values: ['user/message'] }, { kind: 'surface', values: ['current'] }]
  }, { signal })
  const matches = []
  const needle = query.toLowerCase()
  for (const hit of items.slice(0, 12)) {
    if (hit.sessionId !== session.id || hit.surface !== 'current' || !Number.isSafeInteger(hit.seq) || hit.seq < 0) continue
    const [event] = await session.readEvents(hit.seq, hit.seq + 1)
    if (event?.type !== 'user/message' || event.data.source?.kind !== 'user') continue
    const text = event.data.content.filter(part => part.type === 'text').map(part => part.text).join('\n').trim()
    if (text.startsWith('[deepdeep report')) continue
    const index = text.toLowerCase().indexOf(needle)
    if (index < 0) continue
    const start = Math.max(0, index - 80)
    matches.push({ time: hit.time, excerpt: text.slice(start, start + 400) })
    if (matches.length === 6) break
  }
  return matches
}
