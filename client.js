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
        approval:"待审批", manualReview:"由我验收", autoReview:"允许助理核对后验收", reviewMode:"结果验收",
        manualHint:"切换后只影响后续验收。任务执行权限和审批仍由 DSH 管理。", moreTasks:"查看全部任务", question:"等待答复", other:"待处理", undelivered:"尚未投递", title:"个人助理", activity:"活动",
        spaces:"事项", files:"交付物", plans:"定时跟进", memories:"记忆", profile:"偏好", pauseAll:"暂停跟进", resumeAll:"恢复跟进",
        pausedHint:"跟进已暂停。已派出的任务仍会运行，可在详情里单独暂停。", name:"助理名称", style:"身份和协作偏好", save:"保存",
        spaceTitle:"事项名称", goal:"希望达成什么？", brief:"进展、决定和下一步", workspace:"关联工作区", none:"默认工作目录",
        global:"通用记忆", taskTitle:"任务名称", instruction:"交办内容和验收标准", delegate:"委派任务", newTask:"新任务", running:"执行中",
        paused:"已暂停", waiting:"等你决定", review:"待核对", failed:"需要处理", cancelled:"已取消", accepted:"已验收", accept:"验收通过",
        verify:"独立复核", pause:"暂停", cancel:"取消任务", continue:"继续", feedback:"补充要求或答复", history:"时间线",
        reviewOf:"复核", create:"添加", note:"需要记住什么？", forget:"忘记", delete:"删除", confirm:"确认操作", back:"返回",
        pending:"消息暂未送达", retry:"重试", when:"执行时间", daily:"每天", once:"单次", scheduleHint:"以本机时区设置。定时投递需要 DSH 在运行。",
        planTitle:"跟进名称", follow:"到时要做什么？", active:"进行中", ended:"已结束", missing:"已移除", start:"恢复", loading:"正在读取…",
        unavailable:"无法连接助理服务", edit:"编辑", saved:"已保存",
        reminder:"忘记后不再注入新上下文。已保存的聊天记录会保留。", scope:"适用范围", needs:"需要关注",
        copy:"复制路径", copied:"已复制", next:"下次执行", working:"处理中…",
        owner:"跟进只覆盖此处创建的计划。暂停跟进不会中断正在执行的任务。", board:"工作台", inbox:"等你决定", new:"添加事项", compose:"交给我", starter1:"整理手头工作",
        starter2:"准备一份报告", starter3:"安排提醒", draft1:"帮我梳理一下手头的工作，告诉我哪些还在推进，哪些需要我做决定。", draft2:"帮我准备一份报告。主题是",
        draft3:"请在以下时间提醒我：", greet:"你好，我是 ", welcome:"把想做的事告诉我。需要分头处理的工作，我会安排好，检查结果后带回来。", tip:"中途想改方向，直接在这里补充就好。",
        nothing:"交办的工作会出现在这里", grouped:"我会把相关任务放在同一个事项里。", expand:"展开工作台", hide:"收起工作台", menu:"助理设置",
        main:"回到主对话", add:"补充要求", change:"继续修改", answer:"去处理", task:"任务详情", talk:"进入任务对话",
        suggested:"建议记住", adopt:"记住", later:"暂不保存", request:"交办",
        submit:"发送", offline:"无法载入对话", keep:"保留原时间", automatic:"按内容自动归类",
        reviewing:"复核中", errorDraft:"草稿正在发送，请稍后再试",
        followTask:"在主对话中引用", quote:"关于「", quoteEnd:"」，", openNative:"在 DSH 中打开", noData:"暂时没有记录",
        period:"。"
      },
      en: {
        manualReview:"I’ll accept results", autoReview:"Assistant may accept after checking", reviewMode:"Acceptance",
        manualHint:"This affects future acceptance only. Harness controls permissions and approvals.", moreTasks:"All tasks", approval:"Needs approval", question:"Needs a reply", other:"Needs input", undelivered:"Not delivered",
        title:"Personal assistant", activity:"Activity", spaces:"Spaces", files:"Deliverables",
        plans:"Follow-ups", memories:"Memory", profile:"Preferences", pauseAll:"Pause follow-ups", resumeAll:"Resume follow-ups",
        pausedHint:"Follow-ups paused. Running assignments continue until paused individually.",
        name:"Assistant name", style:"Identity and working preferences", save:"Save", spaceTitle:"Space name",
        goal:"What is the goal?", brief:"Progress, decisions and next steps", workspace:"Workspace", none:"Default working directory",
        global:"Global memory", taskTitle:"Task title", instruction:"Assignment and acceptance criteria",
        delegate:"Delegate", newTask:"New task", running:"Running", paused:"Paused", waiting:"Needs input",
        review:"Ready for review", failed:"Needs attention", cancelled:"Cancelled", accepted:"Accepted",
        accept:"Accept", verify:"Independent check", pause:"Pause", cancel:"Cancel task",
        continue:"Continue", feedback:"Instructions or reply", history:"Timeline", reviewOf:"Review", create:"Add",
        note:"What should I remember?", forget:"Forget", delete:"Delete", confirm:"Confirm", back:"Back",
        pending:"Messages not delivered", retry:"Retry", when:"When", daily:"Daily",
        once:"Once", scheduleHint:"Uses your local time zone. Harness must be running for scheduled delivery.",
        planTitle:"Follow-up name", follow:"What should happen?", active:"Active", ended:"Ended", missing:"Removed",
        start:"Resume", loading:"Loading…", unavailable:"Assistant service unavailable", edit:"Edit", saved:"Saved",
        reminder:"Forgetting removes future context. Existing chat messages remain.", scope:"Applies to",
        needs:"Needs attention", copy:"Copy path", copied:"Copied",
        next:"Next run", working:"Working…",
        owner:"Only schedules created here are affected. Running assignments continue until paused individually.",
        board:"Workbench", inbox:"Needs your input", new:"Add a space", compose:"Delegate", starter1:"Review my work",
        starter2:"Prepare a report", starter3:"Set a reminder", draft1:"Review my work and tell me what is in progress and what needs a decision.",
        draft2:"Please prepare a report about ", draft3:"Please remind me at ", greet:"Hi, I’m ", welcome:"Tell me what you’d like to get done. I’ll coordinate the work, check the results and bring them back here.", tip:"You can change direction anytime. Just tell me here.",
        nothing:"Your work will appear here", grouped:"Related tasks stay together in one space.", expand:"Open workbench",
        hide:"Close workbench", menu:"Assistant settings", main:"Back to main chat",
        add:"Add instructions", change:"Request changes", answer:"Respond", task:"Task details", talk:"Open task chat",
        suggested:"Suggested memory", adopt:"Remember", later:"Dismiss",
        request:"Delegate", submit:"Send", offline:"Could not load conversation",
        keep:"Keep schedule", automatic:"Group automatically",
        reviewing:"Checking", errorDraft:"Draft busy. Try again shortly.",
        followTask:"Mention in main chat", quote:"About “", quoteEnd:"”, ", openNative:"Open in DSH", noData:"No entries yet",
        period:"."
      }
    }
    function Icon({ size = 22 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill:'none', stroke:'currentColor', strokeWidth:1.65,
        strokeLinejoin:'round', strokeLinecap:'round', 'aria-hidden':true },
        h('path',{ d:'M21.5 11.5c0 5-4 8.5-9.5 8.5h-2l-4.5 2.3.8-4.1A8 8 0 0 1 2.5 11.5C2.5 6.6 6.6 3 12 3s9.5 3.6 9.5 8.5Z' }),
        h('path',{d:'M10.7 8v4.5a2.1 2.1 0 1 1-2.1-2.1h2.1M17.5 8v4.5a2.1 2.1 0 1 1-2.1-2.1h2.1'}))
    }
    const css = `

    .dd-space{--line:var(--dsw-alias-border-l1);--ink:var(--dsw-alias-label-primary);--muted:var(--dsw-alias-label-secondary);--paper:var(--dsw-alias-bg-base);--accent:var(--dsw-alias-brand-primary);--wash:color-mix(in srgb,var(--ink) 5%,transparent);display:flex;position:relative;isolation:isolate;height:100%;width:100%;min-width:0;overflow:hidden;color:var(--ink);background:var(--paper)}
    .dd-center{min-width:0;flex:1;display:flex;flex-direction:column;position:relative}
    .dd-native{display:flex;flex-direction:column;flex:1;min-height:0;min-width:0}
    .dd-native[hidden]{display:none}
    .dd-panel{box-sizing:border-box;display:flex;flex-direction:column;width:clamp(314px,31%,450px);border-inline-start:1px solid var(--line);background:var(--paper);min-width:0;min-height:0}
    .dd-panel[data-overlay=true]{position:absolute;inset:0 0 0 auto;width:min(420px,100%);z-index:5;box-shadow:-12px 0 44px color-mix(in srgb,var(--ink) 8%,transparent)}
    .dd-ui{font-size:14px;line-height:1.55;overflow-wrap:anywhere;color:var(--ink)}
    .dd-ui *{box-sizing:border-box}
    .dd-ui :is(h2,h3,p){margin:0}
    .dd-ui h2{font-size:15px;font-weight:600}
    .dd-ui h3{font-size:13px;font-weight:550}
    .dd-ui .dd-row{display:flex;align-items:center;flex-wrap:wrap;gap:8px;min-width:0}
    .dd-ui .dd-grow{flex:1;min-width:0}
    .dd-ui :is(.dd-sub,time){font-size:12px;color:var(--muted)}
    .dd-ui button{font:inherit;font-size:13px;line-height:1.4;padding:7px 10px;font-weight:500;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:9px;border:0;color:inherit;background:var(--wash);text-align:start}
    .dd-ui button:hover{background:color-mix(in srgb,var(--ink) 10%,transparent)}
    .dd-ui button:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
    .dd-ui button:disabled{opacity:.5;cursor:default}
    .dd-ui .dd-primary{background:var(--accent);color:var(--paper)}
    .dd-ui .dd-primary:hover{background:var(--accent);filter:brightness(.9)}
    .dd-ui .dd-quiet{background:none;color:var(--muted);padding:6px}
    .dd-bar{display:flex;gap:8px;align-items:center;min-height:52px;padding:6px 14px;flex:none}
    .dd-bar .dd-person{background:none;padding:3px 7px;font-size:15px;font-weight:600}
    .dd-bar .dd-person svg{flex:none}
    .dd-count{min-width:16px;padding:0 4px;line-height:16px;text-align:center;border-radius:10px;background:var(--accent);color:var(--paper);font-size:11px}
    .dd-welcome{display:flex;flex:1 0 auto;flex-direction:column;gap:10px;width:min(840px,92%);margin:0 auto;padding:16px 0 10px;align-items:flex-start}
    .dd-welcome .dd-hello{align-self:center;display:flex;flex-direction:column;padding:4px 10px 12px;background:none;font-weight:600;font-size:15px}
    .dd-welcome p{font-size:15px;line-height:1.75;background:var(--wash);padding:10px 15px;border-radius:17px;max-width:min(86%,550px);text-wrap:pretty}
    .dd-welcome .dd-chips{margin-top:auto;padding-top:32px}
    .dd-chips button{background:none;border:1px solid var(--line);border-radius:20px;padding:6px 12px}
    .dd-scroll{padding:4px 17px 32px;flex:1;overflow:auto;min-height:0}
    .dd-ui article,.dd-ui form{display:grid;gap:12px;padding:14px 0;min-width:0;border-bottom:1px solid var(--line)}
    .dd-ui :is(label,details[open] summary){display:grid;gap:5px;font-size:13px}
    .dd-ui summary{cursor:pointer;font-size:13px}
    .dd-ui :is(input,textarea,select){font:inherit;background:var(--paper);color:inherit;border:1px solid var(--line);border-radius:9px;min-width:0;width:100%;padding:8px 10px}
    .dd-ui textarea{resize:vertical;min-height:86px}
    .dd-ui .dd-pre{white-space:pre-wrap;max-height:21em;overflow:auto}
    .dd-ui .dd-tag{background:var(--wash);padding:3px 8px;font-size:12px;border-radius:7px}
    .dd-ui .dd-info{margin:6px 12px;padding:9px 13px;background:var(--wash);border-radius:10px;font-size:13px}
    .dd-ui .dd-empty{display:flex;flex-direction:column;align-items:center;text-align:center;justify-content:center;gap:9px;color:var(--muted);min-height:70%;padding:20px 6px}
    .dd-empty strong{font-size:15px;color:var(--ink)}
    .dd-empty button{margin-top:10px}
    .dd-ui ol{border-inline-start:1px solid var(--line);padding-inline-start:20px;margin:14px 6px}
    .dd-ui li{padding:0 0 12px 4px;font-size:13px}
    .dd-ui .dd-item{display:flex;justify-content:flex-start;width:100%;gap:10px;padding:10px 9px;background:transparent;min-width:0}
    .dd-item .dd-grow{display:grid;gap:4px;text-align:start}
    .dd-item .dd-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .dd-folder .dd-grow{display:flex;flex-direction:column}
    .dd-folder .dd-sub{font-weight:400}
    .dd-ui .dd-folder{font-weight:600;font-size:14px}
    .dd-ui .dd-section{margin:15px 0 4px;font-size:12px;color:var(--muted)}
    .dd-ui .dd-set{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:15px}
    .dd-ui .dd-dot{width:8px;height:8px;border-radius:50%;background:var(--muted);flex:none}
    .dd-ui .dd-dot[data-state=running]{border:1px solid var(--accent);background:none;box-shadow:0 0 0 3px var(--wash)}
    .dd-ui .dd-dot[data-state=accepted]{opacity:.35}
    .dd-ui .dd-dot[data-new=true]{background:var(--accent)}
    .dd-ui .dd-highlight{background:var(--wash);border-radius:12px;margin:8px 0}
    .dd-ui .dd-file{max-width:100%;overflow-wrap:anywhere;white-space:normal}
    .dd-ui .dd-crumb{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .dd-tail{margin:8px 0;display:grid;gap:6px;max-width:520px}
    .dd-tail .dd-item{background:var(--wash);border:1px solid var(--line);border-radius:12px}
    @media(prefers-reduced-motion:no-preference){.dd-ui button{transition:background .14s}}

    .dd-ui .dd-person{min-width:0;max-width:65%;overflow-wrap:anywhere}
    .dd-ui .dd-bar button:not(.dd-person){flex-shrink:0}
    .dd-ui .dd-grow{overflow-wrap:anywhere}
    .dd-panel[hidden]{display:none}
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
      const R = require('react')
      const Surface = R.createContext(null)
      const conversation = NS + '.thread'
      const glyphs = {
        panel:'M4 4h16v16H4zM14 4v16', back:'M14 5l-7 7 7 7', close:'M6 6l12 12M18 6 6 18',
        plus:'M12 5v14M5 12h14', next:'M9 5l7 7-7 7', file:'M6 3h8l5 5v13H6zM14 3v6h5M9 13h6M9 17h5',
        more:'M5 12h.1m6.9 0h.1m6.9 0h.1', down:'M5 9l7 7 7-7', time:'M12 3a9 9 0 1 0 .1 0M12 7v6l4 2'
      }
      const glyph = (key,size=18) => h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',
        strokeWidth:key==='more'?3.4:1.7,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:glyphs[key]}))
      const iconBtn = (icon,key,click) => h('button',{className:'dd-quiet',type:'button',title:t(key),'aria-label':t(key),onClick:click},glyph(icon))
      function Avatar({size=34}) {
        return h('svg',{width:size,height:size,viewBox:'0 0 60 60','aria-hidden':true},
          h('path',{d:'M30 15Q29 3 17 6q2 8 13 9Q33 3 43 5q0 8-13 10',fill:'#659fff'}),
          h('path',{d:'M8 31Q8 12 30 12t22 19l5 9q-5 3-9-1Q45 51 30 51T12 39Q8 43 3 40Z',fill:'#5888ef'}),
          h('rect',{x:12,y:20,width:36,height:23,rx:11.5,fill:'#182d55',stroke:'#a6ccff',strokeWidth:2}),
          ...[22,38].map(x=>h('rect',{key:x,x:x-2.2,y:27,width:4.4,height:9,rx:2.2,fill:'#e5fcff'})),
          h('path',{d:'M27 35q3 3 6 0',stroke:'#90ddff',fill:'none',strokeLinecap:'round',strokeWidth:1.6}))
      }
      const count = n => n>0 ? h('span',{className:'dd-count'},n) : null
      const statusOf = (data,x) => data.pending.some(p=>p.task===x.id&&!p.report)?'undelivered':data.attention[x.id] || x.status
      function TaskLink({task,flat=false}) {
        const {data,detail} = R.useContext(Surface)
        const state=statusOf(data,task)
        return h('button',{className:'dd-item',type:'button',onClick:()=>detail(task.id)},
          h('span',{className:'dd-dot','data-state':state,'data-new':!!task.unread}),
          grow(h('span',null,task.reviewOf?t('reviewOf')+' · ':'',task.title),
            sub(t(state)+(flat&&!task.progress&&state!=='waiting'?'':' · '+(task.status==='running'?task.progress||task.instruction:task.summary||task.instruction)))),
          glyph('next',14))
      }
      function ReportTail({sessionId,turn,openFile}) {
        const surface=R.useContext(Surface)
        if(!surface || surface.data.main!==sessionId)return null
        const linked=surface.data.tasks.filter(x=>x.turns?.includes(turn.turn))
        if(!linked.length)return null
        return h('div',{className:'dd-ui dd-tail'},...linked.map(x=>h('div',{key:x.id},
          h(TaskLink,{task:x,flat:true}),...x.files.map(path=>h('button',{key:path,className:'dd-file',title:path,
            onClick:()=>{try{openFile(path)}catch(e){surface.fail(e.message)}}},glyph('file'),path.split(/[\\/]/).pop() || path)))))
      }
      function Welcome({inputActions}) {
        const {data,jump,fail}=R.useContext(Surface)
        const draft=key=>{
          if(!inputActions.insertText(t(key),inputActions.captureInsertion())) fail(t('errorDraft'))
        }
        return h('div',{className:'dd-ui dd-welcome'},
          h('button',{className:'dd-hello',title:t('activity'),onClick:()=>jump('activity')},h(Avatar,{size:64})),
          h('p',null,t('greet')+data.name+t('period')),h('p',null,t('welcome')),h('p',null,t('tip')),
          h('div',{className:'dd-row dd-chips'},...[1,2,3].map(i=>h('button',{key:i,type:'button',onClick:()=>draft('draft'+i)},t('starter'+i)))))
      }
      function Views(props) {
        const {data}=R.useContext(Surface)
        const empty=props.useSession(s=>s.blank&&!s.running&&!s.promptAttempted&&s.openState==='open')
        return empty && props.sessionId===data.main ? h(Welcome,{inputActions:props.inputActions}) :
          props.renderSlot('conversation.session',{view:'chat'})
      }
      function Thread({sessionId,useSession,renderFactorySlot,inputActions}) {
        const {data,edit,fail}=R.useContext(Surface)
        const state=useSession(s=>s.openState)
        useEffect(()=>{
          if(sessionId!==data.main)return
          edit.current=text=>{
            if(!inputActions.insertText(text,inputActions.captureInsertion()))fail(t('errorDraft'))
          }
          return ()=>{edit.current=null}
        },[sessionId,data.main,inputActions])
        return renderFactorySlot('conversation.content',{variant:'embedded',hero:false,phase:state==='loading'?'settling':'active'},
          {slots:{views:Views}})
      }
      function Retained({id,SessionProvider,renderSlot}) {
        const [ref,setRef]=useState(null)
        const [err,setErr]=useState('')
        useEffect(()=>{
          let held
          try {
            held=ctx.get('sessions').retain(id,{source:'deepdeep',facets:{conversation:true}})
            setRef(held)
          } catch(error) {setErr(error.message)}
          return ()=>held?.release()
        },[id])
        if(err || !SessionProvider)return h('div',{className:'dd-ui'},h('p',{role:'alert'},err||t('offline')),
          btn('openNative',()=>ctx.get('uiWorkspace').openSession(id)))
        return ref ? h(SessionProvider,{session:ref},renderSlot(conversation,{})) : null
      }
      function Page({SessionProvider,renderSlot}) {
        const [data,set]=useState(null),[tab,show]=useState('board'),[filter,choose]=useState('')
        const [visible,reveal]=useState(true),[compact,narrow]=useState(false),[worker,inspect]=useState(''),[selected,selectTask]=useState('')
        const [editing,editPlan]=useState(''),[error,fail]=useState(''),[notice,tell]=useState(''),[busy,lock]=useState(false)
        const [timing,when]=useState('once'),[confirm,ask]=useState('')
        const previous=useRef('board'), refreshing=useRef(false), seq=useRef(0), revision=useRef(''), root=useRef(null), edit=useRef(null), mounted=useRef(false)
        async function refresh() {
          refreshing.current=true
          const n=++seq.current
          try {
            const next=await call({action:'list',revision:revision.current})
            if (seq.current===n && !next.unchanged) {revision.current=next.revision;set(next)}
          }catch(e){if(seq.current===n)fail(e.message)}
          finally{if(seq.current===n)refreshing.current=false}
        }
        async function start() {
          try {
            const {id}=await call({action:'open'})
            if(mounted.current){
              fail('')
              set(current=>current||{main:id,name:'deepdeep',tasks:[],spaces:[],memories:[],plans:[],pending:[],workspaces:[],attention:{}})
              await refresh()
            }
          } catch(e){if(mounted.current)fail(e.message)}
        }
        useEffect(()=>{
          mounted.current=true
          start()
          const timer=setInterval(()=>{if(!document.hidden&&!refreshing.current&&mounted.current&&edit.current)refresh()},2200)
          let wasCompact=false
          const resize=new ResizeObserver(entries=>{
            const width=entries[0].contentRect.width
            if(!width)return
            const small=width<830
            narrow(small)
            if(small!==wasCompact)reveal(!small)
            wasCompact=small
          })
          resize.observe(root.current)
          return ()=>{mounted.current=false;++seq.current;clearInterval(timer);resize.disconnect()}
        },[])
        useEffect(()=>{if(notice){const timer=setTimeout(()=>tell(''),3200);return ()=>clearTimeout(timer)}},[notice])
        const jump=key=>{
          if(key!==tab && key!=='board' && tab!=='task')previous.current=tab
          show(key);reveal(true);tell('');ask('');fail('');editPlan('');when('once')
        }
        const detail=id=>{selectTask(id);jump('task');call({action:'read',id}).then(refresh).catch(e=>fail(e.message))}
        const open=id=>{inspect(id);if(compact)reveal(false)}
        const goMain=()=>{inspect('');if(compact)reveal(false)}
        const run=async(input,after)=>{
          if(busy)return
          lock(true);fail('');tell('');ask('')
          try{
            const reply=await call(input)
            await refresh()
            if(reply.queued===false)fail(t('pending'))
            else if(after)after(reply)
            else tell(t('saved'))
          }catch(e){fail(e.message);await refresh()} finally{lock(false)}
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
        const frame=(...body)=>h('div',{className:'dd-space',ref:root},h('style',null,css),...body)
        const info=(role,...children)=>h('div',{className:'dd-info',role},...children)
        const empty=(...extra)=>h('div',{className:'dd-empty'},h(Avatar,{size:50}),...(extra.length?extra:[t('noData')]))
        if(!data)return h(Surface.Provider,{value:null},frame(h('div',{className:'dd-center dd-ui'},
          error?empty(error,btn('retry',start)):empty(t('loading')))))
        const {spaces,tasks,memories,plans,workspaces,paused,pending,attention}=data
        const byTime=[...tasks].sort((a,b)=>b.updated-a.updated)
        const needs=byTime.filter(x=>!['running','paused','accepted','cancelled'].includes(statusOf(data,x)))
        const unread=tasks.filter(x=>x.unread).length
        const suggestions=memories.filter(x=>x.suggested)
        const spaceName=id=>spaces.find(x=>x.id===id)?.title || t('global')
        const options=spaces.map(s=>[s.id,s.title])
        const scope=(value='',label='global')=>h('label',null,t('scope'),select('space',[['',t(label)],...options],value))
        const spaceForm=x=>form('space','save',[
          field('title','spaceTitle',x?.title),field('goal','goal',x?.goal,'area'),
          h('label',null,t('workspace'),select('workspace',[['',t('none')],...workspaces.map(w=>[w.id,w.title])],x?.workspace||'')),
          field('brief','brief',x?.brief,'area',false)
        ],a=>({...a,id:x?.id}),r=>{choose(r.id);jump('spaces')})
        const taskLink=task=>h(TaskLink,{task,key:task.id})
        const section=(label,items)=>items.length>0 && h('section',null,h('h3',{className:'dd-section'},t(label)+' · '+items.length),...items.map(taskLink))
        const insert=text=>{goMain();if(edit.current)edit.current(text);else fail(t('offline'))}
        const copy=path=>btn('copy',async()=>{
          try{await navigator.clipboard.writeText(path);tell(t('copied'))}catch(e){fail(e.message)}
        })
        const fileRow=path=>h('div',{key:path},pre(path),copy(path))
        const reference=x=>{
          const space=x.space?spaces.find(s=>s.id===x.space):x
          const project=workspaces.find(w=>w.id===(x.workspace??space?.workspace))?.title
          const title=[project,x.space&&space?.title,x.reviewOf&&t('reviewOf'),x.title].filter(Boolean).join(' / ')
          return t('quote')+title+' #'+x.id.slice(0,8)+t('quoteEnd')
        }
        function taskView(x) {
          if(!x)return empty()
          const review=tasks.filter(r=>r.reviewOf===x.id)
          const checking=review.some(r=>['running','waiting','paused'].includes(r.status))
          const accepted=x.status==='accepted'
          const active=!accepted&&x.status!=='cancelled'
          const blocked=!!attention[x.id]
          return h('section',null,
            h('article',null,row(grow(sub(spaceName(x.space))),h('span',{className:'dd-tag'},t(statusOf(data,x)))),
              h('h2',null,x.title),pre(x.summary||x.progress||x.instruction),
              row(x.status!=='cancelled'&&btn(blocked?'answer':'talk',()=>open(x.id),blocked),btn('followTask',()=>insert(reference(x)))),
              ...x.files.map(fileRow),row(
                x.status==='running'&&btn('pause',()=>run({action:'pause',id:x.id})),
                x.status==='review'&&!x.reviewOf&&btn(checking?'reviewing':'verify',()=>run({action:'verify',id:x.id},r=>detail(r.id)),false,paused||busy||checking),
                x.status==='review'&&btn('accept',()=>run({action:'accept',id:x.id}),true,checking||busy),
                active&&remove('cancel','cancel',x.id))),
            !blocked&&!paused&&(active||accepted)&&form(accepted?'revise':'continue','submit',[
              field('text',accepted?'change':x.status==='running'?'add':'feedback','','area')],a=>({...a,id:x.id}),(_,el)=>el.reset()),
            section('reviewOf',review),x.reviewOf&&section('request',tasks.filter(r=>r.id===x.reviewOf)),
            h('h3',{className:'dd-section'},t('history')),
            h('ol',null,...[...x.history].reverse().map((e,i)=>h('li',{key:i},row(t(e.status),stamp(e.at)),pre(e.note)))))
        }
        function planForm(p) {
          return form(p?'editPlan':'schedule',p?'save':'create',[
            p?sub(spaceName(p.space)):scope('','automatic'),field('title','planTitle',p?.title),field('text','follow',p?.text,'area'),
            select('when',[...(p?[['keep',t('keep')]]:[]),['once',t('once')],['daily',t('daily')]],timing,when),
            timing!=='keep'&&field('at','when','',timing==='once'?'datetime-local':'time')
          ],a=>({title:a.title,text:a.text,...(p?{id:p.id}:{space:a.space}),
            ...(timing==='keep'?{}:{timing:timing==='once'?{kind:'at',at:new Date(a.at).toISOString()}:
              {kind:'daily',daily:{time:a.at,time_zone:Intl.DateTimeFormat().resolvedOptions().timeZone}}})}),
          (_,el)=>{el.reset();editPlan('');when('once')})
        }
        const navigate=(key,n=0)=>h('button',{type:'button',className:'dd-item',key,onClick:()=>jump(key)},grow(t(key)),count(n),glyph('next',15))
        const newSpace=()=>h('button',{type:'button',onClick:()=>jump('new')},glyph('plus'),t('new'))
        const folder=s=>h('button',{type:'button',className:'dd-item dd-folder',onClick:()=>{choose(s.id);jump('spaces')}},
          grow(s.title,s.workspace&&sub(workspaces.find(w=>w.id===s.workspace)?.title||'')),glyph('next',15))
        function boardGroups(){
          const groups=new Map([...spaces].reverse().map(space=>[space.id,{space,items:[]}]))
          for(const task of byTime)groups.get(task.space)?.items.push(task)
          return [...groups.values()].sort((a,b)=>(b.items[0]?.updated||0)-(a.items[0]?.updated||0))
        }
        function content(){
          if(tab==='board')return !spaces.length?empty(h('strong',null,t('nothing')),sub(t('grouped')),newSpace()):
            h('section',null,section('inbox',needs.filter(x=>x.status!=='review')),
              ...boardGroups().map(({space:s,items:group})=>{
                const current=group.filter(x=>!['accepted','cancelled'].includes(x.status))
                return h('article',{key:s.id},folder(s),
                  ...(current.length?current.slice(0,4):group.slice(0,1)).map(taskLink),
                  !group.length&&sub(s.brief||s.goal),
                  group.length>Math.max(1,Math.min(4,current.length))&&btn('moreTasks',()=>{choose(s.id);jump('spaces')}))
              }))
          if(tab==='new')return spaceForm()
          if(tab==='spaces'){
            const s=spaces.find(x=>x.id===filter)
            if(!s)return empty()
            return h('section',null,h('article',null,h('h2',null,s.title),pre(s.goal),pre(s.brief),
              sub(workspaces.find(w=>w.id===s.workspace)?.title||t('none')),
              row(btn('compose',()=>insert(reference(s)),true),btn('edit',()=>jump('edit')))),
              !paused&&h('details',null,h('summary',null,t('newTask')),
                form('dispatch','delegate',[field('title','taskTitle'),field('text','instruction','','area')],a=>({...a,space:s.id}),r=>detail(r.id))),
              ...byTime.filter(x=>x.space===s.id).map(taskLink),...plans.filter(p=>p.space===s.id).map(p=>h('button',{className:'dd-item',key:p.id,onClick:()=>jump('plans')},glyph('time'),p.title)))
          }
          if(tab==='edit')return spaceForm(spaces.find(s=>s.id===filter))
          if(tab==='task')return taskView(tasks.find(x=>x.id===selected))
          if(tab==='activity')return h('section',null,
            h('div',{className:'dd-set'},navigate('plans',plans.filter(x=>x.status==='active').length),navigate('files')),
            suggestions.length>0&&navigate('memories',suggestions.length),
            section('needs',needs),section('running',byTime.filter(x=>statusOf(data,x)==='running')),
            section('history',byTime.filter(x=>['accepted','cancelled','paused'].includes(x.status))),
            !byTime.length&&empty(t('nothing')))
          if(tab==='menu')return h('section',null,navigate('activity',unread),navigate('plans'),navigate('files'),
            navigate('memories',suggestions.length),navigate('profile'),h('article',null,sub(t('owner')),
              btn(paused?'resumeAll':'pauseAll',()=>run({action:paused?'resumeAll':'pauseAll'}),false,busy)))
          if(tab==='profile')return h('section',null,
            form('profile','save',[field('name','name',data.name),field('style','style',data.style,'area',false)]),
            h('article',null,h('label',null,t('reviewMode'),select('reviewMode',[
              ['auto',t('autoReview')],['manual',t('manualReview')]],data.manualReview?'manual':'auto',
              value=>run({action:'reviewMode',manual:value==='manual'}))),sub(t('manualHint'))))
          if(tab==='memories')return h('section',null,sub(t('reminder')),
            form('remember','create',[scope(),field('text','note','','area')],a=>a,(_,el)=>el.reset()),
            ...[...suggestions,...memories.filter(x=>!x.suggested).reverse()].map(x=>h('article',{key:x.id},
              row(grow(sub(spaceName(x.space))),x.suggested?t('suggested'):stamp(x.at)),pre(x.text),
              row(x.suggested&&btn('adopt',()=>run({action:'remember',id:x.id,text:x.text}),true),
                remove(x.suggested?'later':'forget','forget',x.id)),
              h('details',null,h('summary',null,t('edit')),form('remember','save',[scope(x.space),field('text','note',x.text,'area')],a=>({...a,id:x.id}))))))
          if(tab==='plans')return h('section',null,sub(t('scheduleHint')),
            !paused&&!editing&&h('details',{open:!plans.length||undefined},h('summary',null,t('create')),planForm()),
            ...plans.map(p=>h('article',{key:p.id},row(grow(h('h2',null,p.title)),t(p.status)),sub(spaceName(p.space)),pre(p.text),
              p.next&&p.status==='active'&&row(sub(t('next')),stamp(p.next)),
              editing===p.id&&planForm(p),
              row(!paused&&p.status!=='missing'&&btn(editing===p.id?'back':'edit',()=>{editPlan(editing===p.id?'':p.id);when(editing===p.id?'once':'keep')}),
                p.status==='active'&&btn('pause',()=>run({action:'stopPlan',id:p.id})),
                p.status==='paused'&&btn('start',()=>run({action:'startPlan',id:p.id}),false,paused),remove('delete','deletePlan',p.id)))))
          if(tab==='files'){
            const items=byTime.filter(x=>x.files.length)
            return items.length?items.map(x=>h('article',{key:x.id},sub(spaceName(x.space)),taskLink(x),...x.files.map(fileRow))):empty()
          }
        }
        const active=tasks.find(x=>x.id===worker && x.status!=='cancelled')
        const back=()=>{
          const target=tab==='edit'?'spaces':tab==='task'?previous.current:
            ['profile','memories','plans','files'].includes(tab)?(previous.current==='activity'?'activity':'menu'):'board'
          jump(target)
        }
        const thread=id=>h(Retained,{id,key:id,SessionProvider,renderSlot})
        const feedback=h(R.Fragment,null,
              paused&&info('status',row(grow(t('pausedHint')),btn('resumeAll',()=>run({action:'resumeAll'}),false,busy))),
              pending.length>0&&info('status',row(grow(t('pending')+' · '+pending.length,pre(pending[0].error)),btn('retry',()=>run({action:'retry'}),false,paused||busy))),
              error&&info('alert',row(grow(error),iconBtn('close','back',()=>fail('')))),
              (busy||notice)&&info('status',busy?t('working'):notice))
        const panel=h('aside',{className:'dd-ui dd-panel','data-overlay':compact,'aria-label':t('board'),hidden:!visible},
          h('div',{className:'dd-bar'},tab!=='board'&&iconBtn('back','back',back),
            grow(h('h2',null,tab==='board'?data.name+' · '+t(tab):t(tab))),
            tab==='board'&&spaces.length>0&&iconBtn('plus','new',()=>jump('new')),
            tab!=='menu'&&iconBtn('more','menu',()=>jump('menu')),iconBtn(compact?'close':'panel','hide',()=>reveal(false))),
          compact&&visible&&feedback,
          h('div',{className:'dd-scroll',key:tab+selected},content()))
        return h(Surface.Provider,{value:{data,detail,jump,edit,fail}},frame(
          h('div',{className:'dd-center'},
            h('div',{className:'dd-ui'},
              h('header',{className:'dd-bar'},
                active?btn('main',goMain):
                  h('button',{type:'button',className:'dd-person',onClick:()=>jump('activity'),title:t('activity')},
                    h(Avatar,{}),data.name,count(unread)),
                grow(active&&h('span',{className:'dd-crumb'},active.title)),
                active&&btn('task',()=>detail(worker)),
                !visible&&needs.length>0&&btn('needs',()=>jump('activity')),
                !visible&&iconBtn('more','menu',()=>jump('menu')),
                !visible&&iconBtn('panel','expand',()=>{reveal(true)})),
              !(compact&&visible)&&feedback),
            h('div',{className:'dd-native',hidden:!!active},thread(data.main)),
            active&&h('div',{className:'dd-native'},thread(active.id))),
          panel))
      }
      function Dock({sessionId}) {
        const embedded=!!R.useContext(Surface)
        const [label,setLabel] = useState('')
        useEffect(()=>{
          if(embedded)return
          let live = true
          let timer
          setLabel('')
          const check = () => call({action:'identify',id:sessionId}).then(r=>{
            if(live)setLabel(r.name)
          }).catch(()=>{ if (live) timer=setTimeout(check,2000) })
          check()
          return ()=>{live=false;clearTimeout(timer)}
        },[sessionId,embedded])
        if (embedded||!label) return null
        return h('button',{className:'dd-link',style:{display:'flex',gap:6,alignItems:'center',background:'transparent',color:'inherit',border:0,cursor:'pointer'},
          onClick:()=>ctx.get('layout').selectPanel(NS)},h(Icon,{size:16}),label+' · '+t('board'))
      }
      const slot = (name,options,component) => ctx.slots.inject(name,()=>ctx.slots.register({name,locale:NS,...options},component))
      slot('main',{key:NS,children:{[conversation]:{kind:'single',scope:'session'}}},Page)
      slot(conversation,{},Thread)
      slot('conversation.chat.turnTail',{id:NS,order:20},ReportTail)
      slot('sidebar.panellist',{id:NS,order:21,label:()=> 'deepdeep · '+t('title')},Icon)
      slot('conversation.composer.dock',{id:NS,order:7},Dock)
    }}
  }
})
