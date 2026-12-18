import { randomUUID } from 'node:crypto'

export const defaultAvatar = { mode: 'follow', auto: true }
const maxBytes = 12 * 1024 * 1024
const center = { x: 0.5, y: 0.5, zoom: 1 }

function framing(value = center) {
  const { x, y, zoom } = value || {}
  if (![x,y,zoom].every(Number.isFinite) || x<0 || x>1 || y<0 || y>1 || zoom<1 || zoom>6)
    throw Error('Expected x and y in 0–1 and zoom in 1–6')
  return { x, y, zoom }
}

// Both crops use the same orientation-corrected original, even after a restart.
async function render(sharp, source, crop, size) {
  const { width, height } = source
  const side = Math.max(1, Math.round(Math.min(width,height)/crop.zoom))
  const start = (fraction, total) => Math.min(total-side, Math.max(0, Math.round(fraction*total-side/2)))
  const image = sharp(Buffer.from(source.image,'base64')).extract({
    left:start(crop.x,width), top:start(crop.y,height), width:side, height:side
  }).resize(size,size)
  if (size < 100) image.sharpen({sigma:0.6})
  return (await image.webp({quality:92}).toBuffer()).toString('base64')
}

async function normalize(sharp, data) {
  if (!data?.length || data.length>maxBytes) throw Error('Expected an image up to 12 MiB')
  const head = Buffer.from(data.subarray(0,12)).toString('hex')
  if (!/^(89504e470d0a1a0a|ffd8ff|47494638(37|39)61|52494646.{8}57454250)/.test(head))
    throw Error('Use PNG, JPEG, WebP or GIF')
  const image = sharp(data, { limitInputPixels: 36000000, pages:1 })
  const {format} = await image.metadata()
  if (!['jpeg','png','webp','gif'].includes(format)) throw Error('Use PNG, JPEG, WebP or GIF')
  const result = await image.rotate().resize(1024,1024,{fit:'inside',withoutEnlargement:true})
    .webp({quality:94}).toBuffer({resolveWithObject:true})
  return { width:result.info.width, height:result.info.height, image:result.data.toString('base64') }
}

function messages(events) {
  return events.filter(e=>e.type==='user/message' && e.data.source?.kind==='user')
}
function attachments(events) {
  return messages(events).flatMap(e=>e.data.content.filter(p=>p.type==='image' && p.attachment).map(p=>p.attachment))
}

export function avatarService(ctx, table, runtime) {
  async function sourceFor(input, state, owner) {
    const signal = AbortSignal.timeout(15000)
    if (owner && typeof input.upload==='string' && input.upload.length<=maxBytes*4/3)
      return Buffer.from(input.upload,'base64')
    if (input.attachment) {
      const refs = attachments(ctx.agents.get(state.main).session.snapshotEvents())
      const ref = refs.find(r=>r.attachmentId===input.attachment)
      if (!ref || ref.bytes>maxBytes) throw Error('No matching image in this conversation')
      return (await ctx.attachments.readImage(ref,signal)).data
    }
    const task = state.tasks.find(t=>t.id===input.task)
    if (!task || !task.files.includes(input.file)) throw Error('Choose a registered task file or chat image')
    const scope = await ctx.workspaceFiles.scopeOf(task.id,signal)
    if ((await ctx.workspaceFiles.stat(scope,input.file,signal)).size>maxBytes) throw Error('Image exceeds 12 MiB')
    return (await ctx.workspaceFiles.readBytes(scope,input.file,{},signal)).data
  }
  return async function avatar(input, state, owner, commit) {
    const current = state.avatar || defaultAvatar
    const asset = current.id && table.get(current.id)
    const op = input.op
    const events = () => ctx.agents.get(state.main).session.snapshotEvents()
    if (op==='get') {
      const recent = owner ? [] : attachments(events()).slice(-10).map(({attachmentId,width,height})=>({attachmentId,width,height}))
      return { ...current, recent }
    }
    if (owner && op==='read') {
      if (!asset || input.id!==current.id) throw Error('Avatar changed or unavailable')
      return input.edit ? { ...asset.source } : { portrait:asset.portrait, icon:asset.icon }
    }
    if (owner && op==='import') {
      return normalize(runtime('sharp'), await sourceFor(input,state,true))
    }
    if (owner && op==='permission' && typeof input.auto==='boolean') {
      const latest = !input.auto && state.main && ctx.agents.get(state.main)
        ? messages(events()).at(-1) : null
      await commit(s=>{
        s.avatar={...current,auto:input.auto}
        if (latest) s.avatarRequest=state.main+'/'+latest.seq
      })
      return {auto:input.auto}
    }
    if (!['set','adjust','reset'].includes(op)) throw Error('Unknown avatar operation')
    if (owner && (input.id||null)!==(current.id||null)) throw Error('Avatar changed. Reopen the editor.')
    let request
    if (!owner && !current.auto) {
      const latest = messages(events()).at(-1)
      const quote = input.request?.trim()
      if (!latest || !quote || quote.length<2 || !latest.data.content.some(p=>p.type==='text' && p.text.includes(quote)))
        throw Error('Autonomous changes are off. Quote the latest explicit user request to change the avatar.')
      request = state.main + '/' + latest.seq
      if (state.avatarRequest===request) throw Error('This request was already used')
    }
    const next = { auto:current.auto, mode:current.mode, locked:!!current.locked }
    if (owner && op==='reset') {
      next.mode='follow'
      next.locked=false
    }
    if (owner && input.mode!==undefined) {
      if (!['follow','crop','whale'].includes(input.mode)) throw Error('Unknown sidebar mode')
      next.mode=input.mode
      next.locked=true
    }
    let record
    if (op!=='reset') {
      const sharp = runtime('sharp')
      const source = op==='set' ? await normalize(sharp,await sourceFor(input,state,owner)) : asset?.source
      if (!source) throw Error('Set a custom avatar first')
      next.id=randomUUID()
      next.width=source.width
      next.height=source.height
      next.crop=framing(input.crop ?? (op==='adjust'?current.crop:undefined))
      if (!owner && !next.locked && input.small) next.mode='crop'
      if (next.mode==='crop') next.small=framing(input.small ?? (op==='adjust'?current.small:undefined) ?? next.crop)
      record={source,portrait:await render(sharp,source,next.crop,256),
        icon:await render(sharp,source,next.small||next.crop,64)}
      await table.put(next.id,record)
    }
    try {
      await commit(s=>{
        s.avatar=next
        if (request) s.avatarRequest=request
      })
    } catch (error) {
      if (record) await table.delete(next.id)
      throw error
    }
    if (current.id) await table.delete(current.id).catch(e=>ctx.logger.warn(e.message))
    return next
  }
}

export function avatarTool(defineTool, app, id) {
  const field = description => ({type:'string',description})
  return defineTool({
    name:'deepdeep_avatar', host:'independent',
    description:'Manage your own portrait. get returns current settings and recent chat image IDs in order. set uses one chat attachment ID or a task ID and its exact registered image path. adjust reframes the current image. reset restores the whale. Respect user sidebar preferences.',
    parameters:{
      action:{type:'string',required:true,enum:['get','set','adjust','reset']},
      attachment:field('Use attachmentId from get.'),
      task:field('Task ID that delivered the image.'),file:field('Exact path from task.files.'),
      crop:{type:'json',description:'Square centered on original image {x:0.5,y:0.5,zoom:1}. x/y in 0..1, zoom 1..6.'},
      small:{type:'json',description:'Optional separate sidebar crop in the same coordinates. Only when permitted by sidebar preference.'},
      request:field('When auto is off, quote the latest user instruction explicitly requesting this change, verbatim.')
    },
    output:{schema:{type:'json'},render:(_,value)=>[{type:'text',text:JSON.stringify(value)}]},
    async execute({action,...args},exec) {
      if (exec.agent?.session.id!==id || !['get','set','adjust','reset'].includes(action)) throw Error('Invalid caller')
      return app.run({...args,action:'avatar',op:action},id)
    }
  })
}
