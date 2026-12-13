window.__ModuleLoader__.load({
  id: 'dsh-deepdeep',
  factory(require) {
    const { createElement: h, useState, useEffect, useRef } = require('react')
    const NS = 'dsh-deepdeep'
    const codec = key => ({ mode: 'strict', typeSymbol: NS + '/remote#' + key,
      create: () => ({ parse: value => value }) })
    const bridge = { package: NS, descriptors: [{
      id: NS + '#deepdeep/request', service: 'deepdeep', namespace: 'deepdeep', method: 'request',
      invocation: { kind: 'direct' },
      parameters: [{ name: 'input', wire: 'input', source: 'json', codec: codec('input') }],
      result: codec('result')
    }] }
    const strings = {
      zh: {
        approval:'待审批', question:'等待答复', other:'待处理', undelivered:'尚未投递', title:'个人助理', chat:'打开主对话', activity:'活动', spaces:'事项', files:'交付物', plans:'定时跟进', memories:'记忆', profile:'偏好',
        pauseAll:'暂停跟进', resumeAll:'恢复跟进', pausedHint:'跟进已暂停。新委派和结果回报已暂停，正在执行的任务可单独暂停。',
        addSpace:'新建事项', name:'助理名称', style:'身份和协作偏好', save:'保存', spaceTitle:'事项名称', goal:'希望达成什么？', brief:'进展、决定和下一步',
        workspace:'关联工作区', none:'默认工作目录', all:'全部事项', global:'通用记忆', taskTitle:'任务名称', instruction:'交办内容和验收标准', delegate:'委派任务',
        newTask:'新任务', running:'执行中', paused:'已暂停', waiting:'等你决定', review:'待验收', failed:'未完成', cancelled:'已取消', accepted:'已验收',
        accept:'验收通过', verify:'独立复核', open:'查看会话', pause:'暂停', cancel:'取消任务', continue:'继续', feedback:'补充要求或答复', history:'时间线', reviewOf:'复核',
        create:'添加', note:'需要记住什么？', forget:'忘记', delete:'删除', confirm:'确认操作', back:'返回', empty:'当前没有记录', pending:'有消息尚未送达', retry:'重试',
        when:'执行时间', daily:'每天', once:'单次', scheduleHint:'以本机时区设置。定时投递需要 DSH 在运行。', planTitle:'跟进名称', follow:'到时要做什么？',
        active:'进行中', ended:'已结束', missing:'已移除', start:'恢复', loading:'正在读取…', unavailable:'无法连接助理服务', edit:'编辑', saved:'已保存',
        intro:'把需要持续推进的事交给我，随时回来查看进展。', begin:'直接在主对话里交办，或先创建一个事项。', reminder:'忘记后不再注入新上下文。已保存的聊天记录会保留。',
        scope:'适用范围', timeline:'最近活动', needs:'需要关注', completed:'已交付', copy:'复制路径', copied:'已复制', updated:'最近更新', next:'下次执行', refresh:'刷新',
        working:'处理中…', planPaused:'该计划已暂停', owner:'跟进只覆盖此处创建的计划。暂停跟进不会中断正在执行的任务。'
      },
      en: {
        approval:'Needs approval', question:'Needs a reply', other:'Needs input', undelivered:'Not delivered', title:'Personal assistant', chat:'Open main chat', activity:'Activity', spaces:'Spaces', files:'Deliverables', plans:'Follow-ups', memories:'Memory', profile:'Preferences',
        pauseAll:'Pause follow-ups', resumeAll:'Resume follow-ups', pausedHint:'New assignments and reports are paused. Pause any running task individually.',
        addSpace:'New space', name:'Assistant name', style:'Identity and working preferences', save:'Save', spaceTitle:'Space name', goal:'What is the goal?', brief:'Progress, decisions and next steps',
        workspace:'Workspace', none:'Default working directory', all:'All spaces', global:'Global memory', taskTitle:'Task title', instruction:'Assignment and acceptance criteria', delegate:'Delegate',
        newTask:'New task', running:'Running', paused:'Paused', waiting:'Needs input', review:'Ready for review', failed:'Incomplete', cancelled:'Cancelled', accepted:'Accepted',
        accept:'Accept', verify:'Independent check', open:'Open session', pause:'Pause', cancel:'Cancel task', continue:'Continue', feedback:'Instructions or reply', history:'Timeline', reviewOf:'Review',
        create:'Add', note:'What should I remember?', forget:'Forget', delete:'Delete', confirm:'Confirm', back:'Back', empty:'No entries yet', pending:'Undelivered messages', retry:'Retry',
        when:'When', daily:'Daily', once:'Once', scheduleHint:'Uses your local time zone. Harness must be running for scheduled delivery.', planTitle:'Follow-up name', follow:'What should happen?',
        active:'Active', ended:'Ended', missing:'Removed', start:'Resume', loading:'Loading…', unavailable:'Assistant service unavailable', edit:'Edit', saved:'Saved',
        intro:'Give me ongoing work and check in whenever you like.', begin:'Start in the main chat or create a space for a new assignment.', reminder:'Forgetting removes future context. Existing chat messages remain.',
        scope:'Applies to', timeline:'Recent activity', needs:'Needs attention', completed:'Accepted', copy:'Copy path', copied:'Copied', updated:'Last updated', next:'Next run', refresh:'Refresh',
        working:'Working…', planPaused:'This schedule is paused', owner:'Only schedules created here are affected. Running assignments continue until paused individually.'
      }
    }
    function Icon({ size = 22 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill:'none', stroke:'currentColor', strokeWidth:1.65,
        strokeLinejoin:'round', strokeLinecap:'round', 'aria-hidden':true },
        h('path',{ d:'M21.5 11.5c0 5-4 8.5-9.5 8.5h-2l-4.5 2.3.8-4.1A8 8 0 0 1 2.5 11.5C2.5 6.6 6.6 3 12 3s9.5 3.6 9.5 8.5Z' }),
        h('path',{d:'M10.7 8v4.5a2.1 2.1 0 1 1-2.1-2.1h2.1M17.5 8v4.5a2.1 2.1 0 1 1-2.1-2.1h2.1'}))
    }
    const css = `
    .dd-page{height:100%;width:100%;min-width:0;overflow:auto;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-base);font-size:14px;line-height:1.55;container-type:inline-size}
    .dd-page *{box-sizing:border-box}
    .dd-page main{max-width:980px;margin:auto;padding:38px 5% 70px}
    .dd-page h1,.dd-page h2,.dd-page p{margin:0}
    .dd-page h1{font-size:25px;line-height:1.3;font-weight:650;letter-spacing:-.6px}
    .dd-page h2{font-size:16px;font-weight:600}
    .dd-page .dd-row{display:flex;align-items:center;gap:9px;flex-wrap:wrap;min-width:0}
    .dd-page .dd-grow{flex:1;min-width:10ch;overflow-wrap:anywhere}
    .dd-page .dd-symbol{color:var(--dsw-alias-brand-primary);display:flex;padding:10px;border-radius:17px;background:color-mix(in srgb,currentColor 9%, transparent)}
    .dd-page .dd-sub,.dd-page time{font-size:12px;color:var(--dsw-alias-label-secondary)}
    .dd-page button,.dd-link{font:inherit;font-weight:500;color:inherit;cursor:pointer;background:transparent;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;padding:6px 12px;line-height:1.5;font-size:13px}
    .dd-page button:hover,.dd-link:hover{background:color-mix(in srgb,currentColor 7%, transparent)}
    .dd-page button:disabled{opacity:.5;cursor:default}
    .dd-page button.dd-primary{background:var(--dsw-alias-brand-primary);border-color:transparent;color:var(--dsw-alias-bg-base)}
    .dd-page button.dd-primary:hover{filter:brightness(1.08)}
    .dd-page nav{display:flex;gap:18px;overflow:auto;border-bottom:1px solid var(--dsw-alias-border-l1);margin:25px 0 22px}
    .dd-page nav button{border:0;border-bottom:2px solid transparent;padding:9px 2px;white-space:nowrap;border-radius:0;color:var(--dsw-alias-label-secondary);font-size:14px}
    .dd-page nav [aria-current=true]{border-color:currentColor;color:var(--dsw-alias-brand-primary)}
    .dd-page .dd-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 22px}
    .dd-page .dd-stats div{padding:12px 16px;background:color-mix(in srgb,currentColor 4%,transparent);border-radius:13px}
    .dd-page .dd-stats b{display:block;font-weight:550;font-size:23px;font-variant-numeric:tabular-nums}
    .dd-page article,.dd-page form{display:grid;gap:12px;padding:17px 0;border-bottom:1px solid var(--dsw-alias-border-l1);overflow-wrap:anywhere}
    .dd-page form{max-width:650px}
    .dd-page label,.dd-page details[open] summary{display:grid;gap:6px;font-size:13px}
    .dd-page summary{cursor:pointer;color:var(--dsw-alias-brand-primary);font-size:13px}
    .dd-page :is(input,textarea,select){font:inherit;color:inherit;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:8px 10px;max-width:100%;min-width:0}
    .dd-page textarea{resize:vertical;min-height:86px}
    .dd-page .dd-pre{white-space:pre-wrap;max-height:16em;overflow:auto}
    .dd-page .dd-tag,.dd-page aside{color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,currentColor 8%, transparent);padding:3px 9px;font-size:12px;border-radius:8px}
    .dd-page aside{margin:12px 0;padding:11px 15px}
    .dd-page [role=alert]{color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-brand-primary)}
    .dd-page .dd-empty{padding:56px 16px;text-align:center;display:grid;gap:13px;justify-items:center;color:var(--dsw-alias-label-secondary)}
    .dd-page ol{border-inline-start:1px solid var(--dsw-alias-border-l1);padding-inline-start:20px;margin:14px 6px}
    .dd-page li{padding:0 0 12px 4px;font-size:13px}
    @container(max-width:540px){.dd-page main{padding:20px 14px}.dd-page .dd-stats div{padding:10px}.dd-page nav{gap:14px}.dd-page header .dd-grow{flex-basis:60%}}
    `
    return { inject: ['slots', 'locale', 'remote'], apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, strings), NS)
      const t = ctx.locale.bind(NS)
      ctx.plugin(owner => owner.remote.$mount(bridge))
      const call = async input => {
        const remote = ctx.get('remote.deepdeep')
        if (!remote) throw Error(t('unavailable'))
        const reply = await remote.request(input)
        if (!reply.ok || reply.value?.failure) throw Error(reply.value?.failure || reply.error?.code || t('unavailable'))
        return reply.value.data
      }
      const row = (...children) => h('div', {className:'dd-row'}, ...children)
      const sub = text => h('span',{className:'dd-sub'},text)
      const grow = (...children) => h('div',{className:'dd-grow'}, ...children)
      const pre = text => text && h('p',{className:'dd-pre'}, text)
      const stamp = at => h('time',null,new Date(at).toLocaleString())
      const btn = (label, click, primary=false, disabled=false) => h('button',{type:'button', onClick:click,
        disabled, className:primary?'dd-primary':''},t(label))
      const field = (name, label, initial='', type='text', required=true) => h('label',null,t(label),
        h(type==='area'?'textarea':'input',{name, required, defaultValue:initial, type:type==='area'?undefined:type}))
      const select = (name, choices, value, change) => h('select',{name, key:name==='space'?value:name, 'aria-label':t(name==='space'?'scope':name),
        ...(change ? {value,onChange:e=>change(e.target.value)} : {defaultValue:value})},
        choices.map(([id,text])=>h('option',{key:id,value:id},text)))
      function Page() {
        const [data,set] = useState(null), [tab,show] = useState('activity'), [filter,choose] = useState('')
        const [error,fail] = useState(''), [notice,tell] = useState(''), [busy,lock] = useState(false)
        const [timing,when] = useState('once'), [confirm,ask] = useState('')
        const seq = useRef(0), revision = useRef('')
        async function refresh() {
          const n = ++seq.current
          try {
            const next = await call({action:'list',revision:revision.current})
            if (seq.current === n && !next.unchanged) { revision.current = next.revision; set(next) }
          }
          catch(e) { if (seq.current === n) fail(e.message) }
        }
        useEffect(() => {
          refresh()
          const timer = setInterval(() => { if (!document.hidden) refresh() }, 6000)
          return () => { ++seq.current; clearInterval(timer) }
        },[])
        const open = id => ctx.get('uiWorkspace').openSession(id)
        const run = async (input, after) => {
          if (busy) return
          lock(true); fail(''); tell(''); ask('')
          try {
            const reply = await call(input)
            await refresh()
            if (reply.queued === false) fail(t('pending'))
            else if (after) after(reply)
            else tell(t('saved'))
          } catch(e) { fail(e.message); await refresh() } finally { lock(false) }
        }
        const form = (action, label, fields, build=x=>x, after) => h('form',{onSubmit:e=>{
          e.preventDefault()
          const el = e.currentTarget
          try {
            const args = build(Object.fromEntries(new FormData(el)))
            run({action,...args}, result=>{ if (after) after(result,el,args); tell(t('saved')) })
          } catch(e) { fail(e.message) }
        }}, ...fields, row(h('button',{className:'dd-primary',type:'submit',disabled:busy},t(label))))
        const remove = (label,action,id) => confirm===id ?
          row(btn('confirm',()=>run({action,id})),btn('back',()=>ask(''))) : btn(label,()=>ask(id))
        const jump = key => { show(key); tell(''); ask(''); fail('') }
        const chat = () => run({action:'open'},r=>open(r.id))
        const empty = (text='empty',extra) => h('div',{className:'dd-empty'},h(Icon,{size:34}),t(text),extra)
        const alerts = [error && h('aside',{role:'alert'},row(grow(error),btn('retry',()=>{fail('');refresh()}))),
          (busy || notice) && h('aside',{role:'status'},busy?t('working'):notice)]
        if (!data) return h('div',{className:'dd-page'},h('style',null,css),...alerts,!error && empty('loading'))
        const {spaces,tasks,memories,plans,workspaces,paused,pending,attention} = data
        const spaceName = id => spaces.find(x=>x.id===id)?.title || t('global')
        const options = spaces.map(s=>[s.id,s.title])
        const scope = global => h('label',null,t('scope'),select('space',global?[['',t('global')],...options]:options,filter || (global?'':spaces[0]?.id)))
        const picked = tasks.filter(x=>!filter || x.space===filter).sort((a,b)=>b.updated-a.updated)
        const status = x => pending.some(p=>p.task===x.id&&!p.report) ? 'undelivered' : attention[x.id] || x.status
        const needs = picked.filter(x=>!['running','paused','accepted','cancelled'].includes(status(x)))
        function taskCard(x) {
          const closed = ['accepted','cancelled'].includes(x.status)
          return h('article',{key:x.id},row(h('span',{className:'dd-tag'},t(status(x))),grow(h('h2',null,x.reviewOf?t('reviewOf')+' · '+x.title:x.title)),stamp(x.updated)),
            sub(spaceName(x.space)),pre(x.summary || x.history.at(-1)?.note || x.instruction),
            row(btn('open',()=>open(x.id)),x.status==='running'&&btn('pause',()=>run({action:'pause',id:x.id})),
              x.status==='review'&&!x.reviewOf&&btn('verify',()=>run({action:'verify',id:x.id}),false,paused||busy||tasks.some(r=>r.reviewOf===x.id&&['running','waiting','paused'].includes(r.status))),
              x.status==='review'&&btn('accept',()=>run({action:'accept',id:x.id}),true),
              !closed&&remove('cancel','cancel',x.id)),
            !closed && !paused && x.status!=='running' && h('details',null,h('summary',null,t('continue')),
              form('continue','continue',[field('text','feedback','','area')],a=>({...a,id:x.id}))),
            h('details',null,h('summary',null,t('history')),h('ol',null,x.history.map((e,i)=>
              h('li',{key:i},row(t(e.status),stamp(e.at)),pre(e.note))))))
        }
        const spaceForm = x => form('space','save',[
          field('title','spaceTitle',x?.title),field('goal','goal',x?.goal,'area'),
          h('label',null,t('workspace'),select('workspace',[['',t('none')],...workspaces.map(w=>[w.id,w.title])],x?.workspace||'')),
          field('brief','brief',x?.brief,'area',false)
        ],a=>({...a,...x?{id:x.id}:{}}),(r,el)=>{choose(r.id);if(!x)el.reset()})
        const content = () => {
          if(tab==='profile')return form('profile','save',[field('name','name',data.name),field('style','style',data.style,'area',false)])
          if(tab==='spaces')return h('section',null,h('details',{open:!spaces.length||undefined},h('summary',null,t('addSpace')),spaceForm()),
            ...spaces.map(x=>h('article',{key:x.id},row(grow(h('h2',null,x.title)),btn('activity',()=>{choose(x.id);jump('activity')})),
              pre(x.goal),pre(x.brief),sub(workspaces.find(w=>w.id===x.workspace)?.title||t('none')),h('details',null,h('summary',null,t('edit')),spaceForm(x)))))
          if(tab==='memories')return h('section',null,sub(t('reminder')),
            form('remember','create',[scope(true),field('text','note','','area')],a=>a,(_,el)=>el.reset()),
            ...[...memories].reverse().map(x=>h('article',{key:x.id},row(grow(sub(spaceName(x.space))),stamp(x.at),remove('forget','forget',x.id)),pre(x.text))))
          if(!spaces.length)return empty('begin',btn('addSpace',()=>jump('spaces')))
          if(tab==='plans')return h('section',null,sub(t('scheduleHint')+' '+t('owner')),
            !paused&&form('schedule','create',[scope(false),field('title','planTitle'),field('text','follow','','area'),
              row(select('when',[['once',t('once')],['daily',t('daily')]],timing,when),field('at','when','',timing==='once'?'datetime-local':'time'))],
              a=>({title:a.title,text:a.text,space:a.space,timing:timing==='once'?{kind:'at',at:new Date(a.at).toISOString()}:
                {kind:'daily',daily:{time:a.at,time_zone:Intl.DateTimeFormat().resolvedOptions().timeZone}}}),(_,el)=>el.reset()),
            ...plans.map(p=>h('article',{key:p.id},row(grow(h('h2',null,p.title)),t(p.status)),sub(spaceName(p.space)),pre(p.text),
              p.next&&p.status==='active'&&row(sub(t('next')),stamp(p.next)),row(p.status==='active'&&btn('pause',()=>run({action:'stopPlan',id:p.id})),
                p.status==='paused'&&btn('start',()=>run({action:'startPlan',id:p.id}),false,paused),remove('delete','deletePlan',p.id)))))
          const filterBox = select('scope',[['',t('all')],...options],filter,choose)
          if(tab==='files') {
            const files = picked.flatMap(x=>x.files.map(file=>h('article',{key:x.id+file},sub(spaceName(x.space)+' · '+x.title),
              pre(file),row(btn('open',()=>open(x.id)),btn('copy',()=>navigator.clipboard.writeText(file).then(()=>tell(t('copied'))).catch(e=>fail(e.message)))))))
            return h('section',null,filterBox,...files,!files.length&&empty())
          }
          const metric = (label,value) => h('div',null,sub(t(label)),h('b',null,value))
          return h('section',null,h('div',{className:'dd-stats'},metric('running',picked.filter(x=>status(x)==='running').length),
            metric('needs',needs.length),metric('completed',picked.filter(x=>x.status==='accepted').length)),
            row(grow(h('h2',null,t('timeline'))),filterBox,btn('refresh',refresh)),
            !paused&&h('details',{style:{marginTop:14}},h('summary',null,t('newTask')),
              form('dispatch','delegate',[scope(false),field('title','taskTitle'),field('text','instruction','','area')],a=>a,(_,el,args)=>{choose(args.space);el.reset()})),
            ...picked.map(taskCard),!picked.length&&empty('intro'))
        }
        return h('div',{className:'dd-page'},h('style',null,css),h('main',null,
          h('header',{className:'dd-row'},h('div',{className:'dd-symbol'},h(Icon,{size:30})),
            grow(h('h1',null,data.name),sub(t('title'))),btn(paused?'resumeAll':'pauseAll',()=>run({action:paused?'resumeAll':'pauseAll'}),false,busy),
            btn('chat',chat,true,busy)),
          paused&&h('aside',null,t('pausedHint')),
          pending.length>0&&h('aside',null,row(grow(t('pending')+' · '+pending.length,pre(pending[0].error)),btn('retry',()=>run({action:'retry'}),false,paused||busy))),
          h('nav',null,...['activity','spaces','files','plans','memories','profile'].map(key=>
            h('button',{key,'aria-current':tab===key,onClick:()=>jump(key)},t(key)))),
          ...alerts,h('div',{key:tab},content())))
      }
      function Dock({sessionId}) {
        const [label,setLabel] = useState('')
        useEffect(()=>{
          let live = true
          let timer
          setLabel('')
          const check = () => call({action:'identify',id:sessionId}).then(r=>{
            if(live)setLabel(r.name)
          }).catch(()=>{ if (live) timer=setTimeout(check,2000) })
          check()
          return ()=>{live=false;clearTimeout(timer)}
        },[sessionId])
        if (!label) return null
        return h('button',{className:'dd-link',style:{display:'flex',gap:6,alignItems:'center',background:'transparent',color:'inherit',border:0,cursor:'pointer'},
          onClick:()=>ctx.get('layout').selectPanel(NS)},h(Icon,{size:16}),label+' · '+t('activity'))
      }
      const slot = (name,options,component) => ctx.slots.inject(name,()=>ctx.slots.register({name,locale:NS,...options},component))
      slot('main',{key:NS},Page)
      slot('sidebar.panellist',{id:NS,order:21,label:()=> 'deepdeep · '+t('title')},Icon)
      slot('conversation.composer.dock',{id:NS,order:7},Dock)
    }}
  }
})
