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
        avatar:'更换头像',useAvatar:'设为助理头像',chooseAvatar:'选择图片',restoreAvatar:'恢复默认头像',
        avatarHint:'也可以直接粘贴图片。支持 PNG、JPEG、WebP 和 GIF 首帧，最大 12 MiB。',
        badAvatar:'无法读取图片，请检查格式和大小后重试。',avatarAuto:'允许助理自主更换头像',
        sideIcon:'侧栏图标',followAvatar:'跟随头像',cropIcon:'单独裁剪',whaleIcon:'默认鲸鱼',
        cropHint:'拖动图片调整位置，也可用方向键微调。',zoomAvatar:'头像缩放',zoomIcon:'侧栏缩放',
        avatarTop:'对话顶部',iconWide:'展开',iconRail:'收起',avatarImage:'头像图片',
        ambiguousFile:'有多个同名文件，请从任务的交付物中选择。', openFile:'用默认应用打开',
        foldSidebar:'左侧会话栏', onEntry:'进入助理时收起', neverFold:'不自动收起',
        archive:'已结束任务', original:'原始指令', clearMain:'清空主对话', clearTitle:'清空主对话？', dismiss:'取消',
        mySpaces:'我的事项', pinned:'置顶', idle:'暂无动态', earlier:'更早', fewer:'收起', moreSpaces:'显示更多事项',
        pin:'置顶事项', unpin:'取消置顶', fold:'收起事项', unfold:'展开事项', search:'搜索事项', closeSearch:'关闭搜索',
        searchHint:'搜索事项名称或目标', noMatches:'没有匹配的事项', progressTitle:'最新进展', materials:'资料', tasks:'任务',
        noTasks:'暂无任务', noFiles:'暂无资料', respond:'答复', noUpdate:'暂无进展', unread:'未读', readMore:'展开全文', justNow:'刚刚',
        clearHint:'打开空白主对话，旧消息不再参与后续聊天。保留记忆、事项、任务、交付物、计划和设置。DSH 仍可能保留旧会话记录。',
        clearBusy:'主对话正在处理消息，请等回复和排队消息处理完再清空。', sent:'已送达', withdraw:'撤回', queued:'等待发送', queueChanged:'这条消息已开始处理，请直接补充。', preview:'交付物预览', nextPage:'下一页', prevPage:'上一页', revealFile:'在文件夹中显示', noPreview:'无法预览该文件。可复制路径或在文件夹中查看。', detailError:'错误详情',
        rename:'修改名字', older:'查看更早的消息', today:'今天', yesterday:'昨天', typing:'正在回复', sending:'发送中…', latest:'回到最新消息',
        interrupted:'本次回复已中断，可以继续发送消息。', length:'本次回复达到长度限制。', reply:'引用回复', copyText:'复制', code:'代码',
        unwrap:'取消换行', wrap:'自动换行', footnotes:'脚注', picture:'图片', openFailed:'无法打开文件，可在任务详情复制路径。', message:'发送消息',
        approval:"待审批",
        moreTasks:"查看全部任务", question:"等待答复", other:"待处理", undelivered:"尚未投递", title:"个人助理", activity:"活动",
        spaces:"事项", files:"交付物", plans:"定时跟进", memories:"记忆", profile:"偏好", pauseAll:"暂停跟进", resumeAll:"恢复跟进",
        pausedHint:"跟进已暂停。已派出的任务仍会运行，可在详情里单独暂停。", name:"助理名称", style:"身份和协作偏好", save:"保存",
        spaceTitle:"事项名称", goal:"希望达成什么？", brief:"进展、决定和下一步", workspace:"关联工作区", none:"默认工作目录",
        global:"通用记忆", taskTitle:"任务名称", instruction:"交办内容和验收标准", delegate:"委派任务", newTask:"新任务", running:"执行中",
        paused:"已暂停", waiting:"等你决定", review:"待核对", failed:"需要处理", cancelled:"已取消", accepted:"已验收",
        pause:"暂停", cancel:"取消任务", continue:"继续", feedback:"补充要求或答复", history:"时间线",
        reviewOf:"复核", create:"添加", note:"需要记住什么？", forget:"忘记", delete:"删除", confirm:"确认操作", back:"返回",
        pending:"消息暂未送达", retry:"重试", when:"执行时间", daily:"每天", once:"单次", scheduleHint:"以本机时区设置。定时投递需要 DSH 在运行。",
        planTitle:"跟进名称", follow:"到时要做什么？", active:"进行中", ended:"已结束", missing:"已移除", start:"恢复", loading:"正在读取…",
        unavailable:"无法连接助理服务", edit:"编辑", saved:"已保存", models:"模型", assistantModel:"助理模型",
        assistantModelHint:"助理用这个模型和你对话、安排任务、跟踪进度。", taskModel:"任务模型",
        taskModelHint:"助理分派的新任务默认用这个模型执行。", effort:"推理强度", assistantEffortHint:"助理处理问题时的推理强度。",
        taskEffortHint:"新任务默认使用的推理强度。", followDefault:"跟随默认", followDefaultHint:"使用 DSH 的默认模型和推理强度。",
        assistantModelUnavailable:"这个模型已不可用，请重新选择。", taskModelUnavailable:"这个模型已不可用，新任务会改用默认模型。请重新选择。",
        effortUnavailable:"此模型不支持调整推理强度", savingModel:"保存中…", assistantSaveFailed:"助理模型保存失败：{message}",
        taskSaveFailed:"任务模型保存失败：{message}", noModels:"没有可用模型，请先在 DSH 设置中配置模型。",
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
        followTask:"在主对话中引用", quote:"关于「", quoteEnd:"」，", noData:"暂时没有记录",
        period:"。"
      },
      en: {
        avatar:'Change avatar',useAvatar:'Set as assistant avatar',chooseAvatar:'Choose image',restoreAvatar:'Restore default avatar',
        avatarHint:'You can also paste an image. Supports PNG, JPEG, WebP and GIF (first frame), up to 12 MiB.',
        badAvatar:'Cannot load this image. Check the format and size.',avatarAuto:'Allow the assistant to change its own avatar',
        sideIcon:'Sidebar icon',followAvatar:'Match avatar',cropIcon:'Crop separately',whaleIcon:'Default whale',
        cropHint:'Drag the image or use arrow keys to reposition.',zoomAvatar:'Avatar zoom',zoomIcon:'Sidebar zoom',
        avatarTop:'Chat',iconWide:'Expanded',iconRail:'Collapsed',avatarImage:'Avatar image',
        ambiguousFile:'Several files share this name. Choose one from the task files.', openFile:'Open in default app',
        foldSidebar:'Left sidebar', onEntry:'Collapse on entry', neverFold:'Never collapse automatically',
        archive:'Ended tasks', original:'Original request', clearMain:'Clear main chat', clearTitle:'Clear main chat?', dismiss:'Cancel',
        mySpaces:'My spaces', pinned:'Pinned', idle:'No recent activity', earlier:'Earlier', fewer:'Show less', moreSpaces:'Show more spaces',
        pin:'Pin space', unpin:'Unpin space', fold:'Collapse space', unfold:'Expand space', search:'Search spaces', closeSearch:'Close search',
        searchHint:'Search titles and goals', noMatches:'No matching spaces', progressTitle:'Latest progress', materials:'Files', tasks:'Tasks',
        noTasks:'No tasks yet', noFiles:'No files yet', respond:'Reply', noUpdate:'No updates yet', unread:'Unread', readMore:'Show more', justNow:'Just now',
        clearHint:'Start a blank chat without earlier messages. Memories, projects, tasks, files, schedules and settings stay in place. DSH may retain the old session.',
        clearBusy:'Wait for the current reply and queued messages to finish before clearing.', sent:'Delivered', withdraw:'Withdraw', queued:'Queued', queueChanged:'This message has already started. Send a follow-up instead.', preview:'Preview file', nextPage:'Next page', prevPage:'Previous page', revealFile:'Show in folder', noPreview:'Preview unavailable. Copy the path or reveal it in a folder.', detailError:'Error details',
        rename:'Change name', older:'Earlier messages', today:'Today', yesterday:'Yesterday', typing:'Typing', sending:'Sending…', latest:'Latest messages',
        interrupted:'Reply interrupted. You can send another message.', length:'Reply length limit reached.', reply:'Quote reply', copyText:'Copy', code:'Code',
        unwrap:'Unwrap', wrap:'Wrap', footnotes:'Footnotes', picture:'Image', openFailed:'Could not open file. Copy its path in task details.', message:'Message',
        moreTasks:"All tasks", approval:"Needs approval", question:"Needs a reply", other:"Needs input", undelivered:"Not delivered",
        title:"Personal assistant", activity:"Activity", spaces:"Spaces", files:"Deliverables",
        plans:"Follow-ups", memories:"Memory", profile:"Preferences", pauseAll:"Pause follow-ups", resumeAll:"Resume follow-ups",
        pausedHint:"Follow-ups paused. Running assignments continue until paused individually.",
        name:"Assistant name", style:"Identity and working preferences", save:"Save", spaceTitle:"Space name",
        goal:"What is the goal?", brief:"Progress, decisions and next steps", workspace:"Workspace", none:"Default working directory",
        global:"Global memory", taskTitle:"Task title", instruction:"Assignment and acceptance criteria",
        delegate:"Delegate", newTask:"New task", running:"Running", paused:"Paused", waiting:"Needs input",
        review:"Ready for review", failed:"Needs attention", cancelled:"Cancelled", accepted:"Accepted",
        pause:"Pause", cancel:"Cancel task",
        continue:"Continue", feedback:"Instructions or reply", history:"Timeline", reviewOf:"Review", create:"Add",
        note:"What should I remember?", forget:"Forget", delete:"Delete", confirm:"Confirm", back:"Back",
        pending:"Messages not delivered", retry:"Retry", when:"When", daily:"Daily",
        once:"Once", scheduleHint:"Uses your local time zone. Harness must be running for scheduled delivery.",
        planTitle:"Follow-up name", follow:"What should happen?", active:"Active", ended:"Ended", missing:"Removed",
        start:"Resume", loading:"Loading…", unavailable:"Assistant service unavailable", edit:"Edit", saved:"Saved",
        models:"Models", assistantModel:"Assistant model",
        assistantModelHint:"The assistant uses this model to talk with you, assign work, and track progress.",
        taskModel:"Task model", taskModelHint:"New tasks assigned by the assistant use this model by default.",
        effort:"Reasoning effort", assistantEffortHint:"Reasoning effort the assistant uses for its work.",
        taskEffortHint:"Default reasoning effort for new tasks.", followDefault:"Follow default",
        followDefaultHint:"Use DSH’s default model and reasoning effort.",
        assistantModelUnavailable:"This model is no longer available. Choose another model.",
        taskModelUnavailable:"This model is no longer available. New tasks will use the default model. Choose another model.",
        effortUnavailable:"This model does not support reasoning effort selection.", savingModel:"Saving…",
        assistantSaveFailed:"Assistant model could not be saved: {message}", taskSaveFailed:"Task model could not be saved: {message}",
        noModels:"No models are available. Configure a model in DSH settings first.",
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
        followTask:"Mention in main chat", quote:"About “", quoteEnd:"”, ", noData:"No entries yet",
        period:"."
      }
    }
    const css = `

    .dd-space{--line:var(--dsw-alias-border-l1);--ink:var(--dsw-alias-label-primary);--muted:var(--dsw-alias-label-secondary);--paper:var(--dsw-alias-bg-base);--accent:var(--dsw-alias-brand-primary);--wash:color-mix(in srgb,var(--ink) 5%,transparent);--dd-ease:var(--ds-ease-in-out,cubic-bezier(.4,0,.2,1));--dd-normal:var(--ds-transition-duration,.2s);--dd-slow:var(--ds-transition-duration-slow,.3s);display:flex;position:relative;isolation:isolate;height:100%;width:100%;min-width:0;overflow:hidden;color:var(--ink);background:var(--paper)}
    .dd-center{min-width:0;flex:1;display:flex;flex-direction:column;position:relative}
    .dd-native{display:flex;flex-direction:column;flex:1;min-height:0;min-width:0}
    .dd-native[hidden]{display:none}
    .dd-panel-slot{--dd-panel-w:clamp(314px,31cqw,450px);position:relative;flex:none;width:var(--dd-panel-w);min-width:0;min-height:0;overflow:clip;background:var(--paper)}
    .dd-panel-slot[data-open=false]{width:0}
    .dd-panel{box-sizing:border-box;display:flex;flex-direction:column;position:absolute;inset:0 0 0 auto;width:var(--dd-panel-w);height:100%;border-inline-start:1px solid var(--line);background:var(--paper);min-width:0;min-height:0;opacity:1;visibility:visible;pointer-events:auto}
    .dd-panel-slot[data-open=false] .dd-panel{opacity:0;visibility:hidden;pointer-events:none}
    .dd-panel-slot[data-overlay=true]{position:absolute;inset:0 0 0 auto;width:min(420px,100%);overflow:visible;pointer-events:none;background:none;z-index:5}
    .dd-panel-slot[data-overlay=true][data-open=false]{overflow:clip}
    .dd-panel-slot[data-overlay=true] .dd-panel{width:min(420px,100%);opacity:1;transform:translateX(100%);visibility:hidden;pointer-events:none;box-shadow:-12px 0 44px color-mix(in srgb,var(--ink) 8%,transparent)}
    .dd-panel-slot[data-overlay=true][data-open=true] .dd-panel{transform:none;visibility:visible;pointer-events:auto}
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
    .dd-count{min-width:16px;padding:0 4px;line-height:16px;text-align:center;border-radius:10px;background:var(--accent);color:var(--paper);font-size:11px}
    .dd-welcome{display:flex;flex:1 0 auto;flex-direction:column;gap:10px;width:min(840px,92%);margin:0 auto;padding:16px 0 10px;align-items:flex-start}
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
    .dd-task-actions{display:flex;gap:5px;min-width:0}
    .dd-ui .dd-task-actions>button{min-width:0;padding-inline:6px;text-align:center;overflow-wrap:anywhere;text-wrap:balance}
    .dd-panel .dd-bar{min-height:60px;gap:4px;padding-inline:18px 14px}
    .dd-panel .dd-bar h2{font-size:17px;margin-inline-start:5px}
    .dd-panel .dd-search{margin:0 0 8px}
    .dd-group+.dd-group{margin-top:14px}
    .dd-panel .dd-disclose{display:flex;background:none;color:var(--muted);margin:4px 0;padding:8px;gap:7px}
    .dd-disclose .dd-sub{font-variant-numeric:tabular-nums}
    .dd-matter{padding:5px;border-radius:14px;min-width:0}
    .dd-matter[data-active=true]{padding:7px 8px;margin-bottom:10px;background:color-mix(in srgb,var(--ink) 4%,transparent)}
    .dd-subject,.dd-progress,.dd-state{display:flex;align-items:center;min-width:0}
    .dd-panel .dd-subject .dd-quiet{padding:5px}
    .dd-panel .dd-title{background:none;justify-content:start;padding:5px 4px;font-size:14px}
    .dd-matter[data-active=true] .dd-title{font-size:15px;font-weight:600}
    .dd-state,.dd-progress{gap:6px;color:var(--muted);font-size:13px}
    .dd-state[data-needs=true],.dd-state-icon[data-needs=true]{color:var(--accent)}
    .dd-subject .dd-state{font-size:12px;margin-inline:5px;white-space:nowrap}
    .dd-progress time,.dd-state time{margin-inline-start:auto}
    .dd-swap{display:grid;align-items:center;justify-items:end}
    .dd-swap>*{grid-area:1/1}
    .dd-swap time{padding-inline:5px;white-space:nowrap}
    @media(hover:hover){
      .dd-swap time+button{opacity:0}
      .dd-subject:is(:hover,:focus-within) .dd-swap button{opacity:1}
      .dd-subject:is(:hover,:focus-within) time{visibility:hidden}
    }
    @media(hover:none){.dd-swap time{display:none}}
    .dd-panel .dd-summary{display:flex;justify-content:start;width:calc(100% - 34px);padding:0;margin:2px 5px 10px 29px;color:var(--muted);background:none;font-weight:400}
    .dd-panel :is(.dd-summary,.dd-title):hover{background:none;color:var(--accent)}
    .dd-branch{background:var(--wash);border-radius:10px;padding:4px;margin:0 1px 2px}
    .dd-matter[data-active=true] .dd-branch{background:var(--paper)}
    .dd-panel .dd-leaf{display:flex;width:100%;background:none;text-align:start;justify-content:start;gap:9px;font-size:13.5px;padding:9px 10px}
    .dd-leaf .dd-sub{flex:none}
    .dd-state-icon{display:inline-flex;color:var(--muted);flex:none}
    .dd-panel :is(.dd-subject,.dd-state,.dd-leaf) .dd-dot{align-self:center;width:6px;height:6px;margin:0 3px}
    .dd-intro{padding:5px 8px 20px;line-height:1.75;overflow-wrap:anywhere}
    .dd-intro h2{font-size:20px;line-height:1.5}
    .dd-intro p{margin-top:6px;font-size:14px;white-space:pre-wrap}
    .dd-intro .dd-goal{color:var(--muted)}
    .dd-panel .dd-intro .dd-text-toggle{display:inline;padding:1px 4px;color:var(--accent);background:none}
    .dd-progress{margin-top:20px}
    .dd-intro details{margin-top:7px;color:var(--muted)}
    .dd-task-row{padding:8px 0;border-bottom:1px solid var(--line)}
    .dd-panel .dd-task-body{display:grid;width:100%;grid-template-columns:minmax(0,1fr);background:none;text-align:start;padding:9px;overflow-wrap:anywhere}
    .dd-task-body strong{font-size:15px;font-weight:600}
    .dd-answer,.dd-task-row>button+button{margin:2px 9px 7px}
    .dd-answer summary,.dd-answer[open] summary{display:inline-flex;align-items:center;gap:6px;color:var(--accent);border-radius:8px;padding:6px 12px;background:color-mix(in srgb,var(--accent) 10%,transparent)}
    .dd-panel .dd-answer form{border:none}
    .dd-space-actions{margin:16px 8px 4px}
    .dd-panel .dd-material .dd-grow{grid-template-columns:minmax(0,1fr)}
    @media(prefers-reduced-motion:no-preference){.dd-state-icon[data-live=true] svg{animation:dd-spin 2s linear infinite}}
    @keyframes dd-spin{to{transform:rotate(360deg)}}
    .dd-ui .dd-section{margin:15px 0 4px;font-size:12px;color:var(--muted)}
    .dd-tabs{display:flex;border-bottom:1px solid var(--line);padding:0 8px;margin:0 -17px 8px}
    .dd-tabs button span{font-size:12px;padding:0 6px;line-height:18px;border-radius:5px;background:var(--wash);font-weight:400}
    .dd-tabs button{border-radius:0;padding:9px 16px 12px;font-size:14px;background:transparent;color:var(--muted);border-bottom:2px solid transparent}
    .dd-tabs button[aria-pressed=true]{color:var(--ink);border-color:currentColor}
    .dd-panel .dd-section{margin:20px 9px 5px;font-size:13px}
    .dd-panel .dd-item{padding-block:12px;font-size:14px}
    .dd-panel .dd-item svg{flex:none;color:var(--muted)}
    .dd-panel .dd-note{font-size:13px;color:var(--muted);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-weight:400}
    .dd-panel .dd-dot{align-self:flex-start;margin-top:6px}
    .dd-ui .dd-dot:is([data-state=review],[data-state=approval],[data-state=question],[data-state=waiting]){background:#e6a449}
    .dd-ui .dd-dot[data-state=failed]{background:#e66c63}
    .dd-ui .dd-dot[data-new=true]{box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 20%,transparent)}
    .dd-ui .dd-danger{color:color-mix(in srgb,#e14040 80%,var(--ink));background:none}
    .dd-dialog{margin:auto;padding:22px;width:min(410px,90vw);border-radius:18px;color:var(--ink);background:var(--paper);border:1px solid var(--line)}
    .dd-dialog::backdrop{background:#0007}
    .dd-dialog p{color:var(--muted);margin:12px 0 20px}
    .dd-dialog .dd-row{justify-content:flex-end}
    .dd-dialog .dd-danger{background:#be4141;color:white}
    .dd-dialog .dd-danger:hover{background:#cc504d}
    .dd-ui .dd-add{margin:15px 0}
    .dd-ui .dd-add summary{color:var(--muted)}
    .dd-ui .dd-add form{border-bottom:none}
    .dd-result{min-width:0;max-height:16em;overflow:auto;font-size:14px}
    .dd-result :is(pre,table){max-width:100%;overflow:auto}
    .dd-ui .dd-dot{width:8px;height:8px;border:1px solid transparent;border-radius:50%;background:var(--muted);flex:none}
    .dd-ui .dd-dot[data-state=running]{border-color:var(--accent);background:none;box-shadow:0 0 0 3px var(--wash)}
    .dd-ui .dd-dot[data-state=accepted]{opacity:.35}
    .dd-ui .dd-dot[data-new=true]{background:var(--accent)}
    .dd-ui .dd-crumb{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .dd-tail{margin:8px 0;display:grid;gap:6px;max-width:520px}
    .dd-tail .dd-item{background:var(--wash);border:1px solid var(--line);border-radius:12px}
    .dd-reveal{display:grid;grid-template-rows:0fr;margin-block:-6px;opacity:0;visibility:hidden}
    .dd-reveal[data-open=true]{grid-template-rows:1fr;margin-block:0;opacity:1;visibility:visible}
    .dd-reveal-inner{min-width:0;min-height:0;overflow:clip}
    @media(prefers-reduced-motion:no-preference){
      .dd-ui button{transition:background .14s}
      .dd-panel-slot[data-animate=true]:not([data-overlay=true]){transition:width var(--dd-slow) var(--dd-ease)}
      .dd-panel-slot[data-animate=true]:not([data-overlay=true]) .dd-panel{transition:opacity var(--dd-normal) var(--dd-ease),visibility 0s linear 0s}
      .dd-panel-slot[data-animate=true]:not([data-overlay=true])[data-open=false] .dd-panel{opacity:0;visibility:hidden;transition:opacity 150ms var(--dd-ease),visibility 0s linear var(--dd-slow)}
      .dd-panel-slot[data-overlay=true][data-animate=true] .dd-panel{transition:transform var(--dd-slow) var(--dd-ease),visibility 0s linear var(--dd-slow)}
      .dd-panel-slot[data-overlay=true][data-animate=true][data-open=true] .dd-panel{transition:transform var(--dd-slow) var(--dd-ease),visibility 0s linear 0s}
      .dd-ui .dd-dot{transition:background-color 160ms var(--dd-ease),border-color 160ms var(--dd-ease),opacity 160ms var(--dd-ease),box-shadow 160ms var(--dd-ease)}
      .dd-ui details{interpolate-size:allow-keywords}
      .dd-ui details::details-content{block-size:0;overflow:clip;opacity:0;transition:block-size 180ms var(--dd-ease),opacity 120ms ease-out,content-visibility 180ms allow-discrete}
      .dd-ui details[open]::details-content{block-size:auto;opacity:1;transition:block-size 180ms var(--dd-ease),opacity 140ms ease-out 20ms,content-visibility 180ms allow-discrete}
      .dd-reveal{transition:grid-template-rows 180ms var(--dd-ease),margin-block 180ms var(--dd-ease),opacity 120ms ease-out,visibility 0s linear 180ms}
      .dd-reveal[data-open=true]{transition:grid-template-rows 180ms var(--dd-ease),margin-block 180ms var(--dd-ease),opacity 140ms ease-out 20ms,visibility 0s linear 0s}
      @starting-style{.dd-reveal[data-open=true]{grid-template-rows:0fr;margin-block:-6px;opacity:0}}
      .dd-scroll{animation:dd-enter 140ms ease-out backwards}
      .dd-message[data-from=agent][data-enter=true],.dd-tail[data-enter=true],.dd-waiting .dd-row{animation:dd-enter 160ms ease-out backwards}
      .dd-waiting .dd-row{animation-duration:140ms}
    }

    .dd-ui .dd-bar button{flex-shrink:0}
    .dd-ui .dd-grow{overflow-wrap:anywhere}
    .dd-top{position:relative;flex:none;padding:12px 10px 5px;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:start}
    .dd-top>.dd-controls{display:flex;justify-content:flex-end;align-items:center;gap:4px;grid-column:3}
    .dd-contact{display:flex;grid-column:2;flex-direction:column;gap:3px;align-items:center;max-width:min(55vw,320px)}
    .dd-contact .dd-hello{position:relative;background:none;padding:0}
    .dd-portrait{position:relative;display:flex}
    .dd-portrait .dd-camera{position:absolute;bottom:-3px;right:-9px;width:24px;height:24px;border-radius:50%;padding:0;background:var(--paper);border:1px solid var(--line);color:var(--ink)}
    .dd-portrait .dd-camera:hover{background:var(--paper);color:var(--accent)}
    @media(hover:hover){.dd-portrait:not(:hover,:focus-within) .dd-camera{opacity:0;pointer-events:none}}
    .dd-ui .dd-permission{display:flex;align-items:center;gap:8px;cursor:pointer}
    .dd-permission input[type=checkbox]{width:16px;height:16px;accent-color:var(--accent)}
    .dd-ui .dd-crop{display:grid;justify-items:center;gap:8px;min-width:0}
    .dd-edit-avatar{outline:none}
    .dd-ui .dd-avatar-actions{position:sticky;bottom:-32px;background:var(--paper);padding:10px 0;border-block:1px solid var(--line)}
    .dd-ui .dd-crop input{padding:0;accent-color:var(--accent)}
    .dd-ui .dd-crop label{width:100%}
    .dd-ui .dd-shot{position:relative;display:block;overflow:hidden;flex:none;border-radius:50%;corner-shape:round;background:var(--wash);box-shadow:inset 0 0 0 1px var(--line)}
    .dd-ui .dd-shot img{position:absolute;max-width:none;max-height:none;pointer-events:none;user-select:none}
    .dd-ui .dd-crop .dd-shot{cursor:grab;touch-action:none}
    .dd-ui .dd-crop .dd-shot:active{cursor:grabbing}
    .dd-ui .dd-crop .dd-shot:focus-visible{outline:2px solid var(--accent)}
    .dd-samples{display:flex;justify-content:space-evenly;gap:6px;align-items:end;text-align:center}
    .dd-samples>div{display:grid;justify-items:center;gap:6px}
    .dd-avatar-picker{display:grid;justify-items:center;gap:8px;text-align:center}
    .dd-image-action{display:block;cursor:pointer;color:inherit;background:transparent;border:none;padding:0;text-align:start;font:inherit}
    .dd-image-action img{display:block}
    .dd-image-action span{font-size:12px;display:inline-flex;align-items:center;gap:5px}
    .dd-contact .dd-count{position:absolute;right:-3px;top:0}
    .dd-contact .dd-name{position:relative;max-width:100%;padding:3px 23px;font-size:15px;line-height:20px;background:none;border-radius:20px;border:1px solid var(--line);font-weight:600}
    .dd-name span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
    .dd-name svg{position:absolute;right:6px;opacity:.45}
    .dd-contact form.dd-rename{display:flex;align-items:center;gap:4px;padding:0;border:0}
    .dd-rename input{max-width:155px;padding:5px 9px}
    .dd-contact .dd-rename button{flex:none}
    .dd-native[data-main=true] [data-slot='conversation.input.left'],.dd-native[data-main=true] [data-slot='conversation.input.plan'],.dd-native[data-main=true] [data-slot='conversation.input.activity'],.dd-native[data-main=true] [data-composer-dock],
    .dd-native[data-main=true] [data-slot='conversation.input.permission'],.dd-native[data-main=true] [data-slot='conversation.input.model']{display:none!important}
    .dd-feed{flex:1 0 auto;display:flex;flex-direction:column;width:min(860px,93%);margin:0 auto;gap:9px;padding:8px 0 16px;min-width:0;overflow-anchor:none;color:var(--ink)}
    .dd-feed .dd-welcome{width:100%;padding-top:12px}
    .dd-clock,.dd-older,.dd-failure{align-self:center;margin:12px 0 6px;color:var(--muted);font-size:12px;line-height:1.6}
    .dd-failure{padding:9px 12px;border:1px solid var(--line);border-radius:14px;max-width:90%;overflow-wrap:anywhere}
    .dd-older,.dd-latest,.dd-tools button{cursor:pointer;border:none;background:none}
    .dd-older:hover{text-decoration:underline}
    .dd-message{align-self:flex-start;display:flex;align-items:flex-start;flex-direction:column;max-width:85%;position:relative;min-width:0}
    .dd-message[data-from=me]{align-self:flex-end;align-items:flex-end}
    .dd-receipt{align-self:flex-end;font-size:12px;line-height:16px;margin:4px 10px 0 0;color:var(--muted)}
    .dd-bubble.dd-flight{position:fixed;z-index:3;pointer-events:none;overflow:hidden;box-sizing:border-box;transform-origin:right center;background:#1878d6;color:white}
    .dd-message small{font-size:11px;color:var(--muted)}
    .dd-bubble{padding:10px 15px;background:color-mix(in srgb,var(--ink) 7%,transparent);border-radius:19px;max-width:100%;min-width:0;font-size:15px;line-height:1.65;overflow-wrap:anywhere}
    .dd-bubble :is(p,li){font-size:inherit;line-height:1.65}
    .dd-bubble :is(img,video){max-width:100%;max-height:260px;object-fit:contain;border-radius:12px}
    .dd-bubble pre,.dd-bubble table{max-width:100%;overflow:auto}
    .dd-plain{white-space:pre-wrap;user-select:text}
    .dd-message[data-from=me] .dd-bubble{background:#1878d6;color:white}
    .dd-inline-file{display:flex;gap:6px;align-items:center}
    .dd-tools{display:flex;gap:1px;position:absolute;left:100%;top:4px;padding:0 3px;opacity:0;transition:opacity .12s}
    .dd-message[data-from=me] .dd-tools{left:auto;right:100%}
    .dd-message:hover .dd-tools,.dd-tools:focus-within{opacity:1}
    .dd-tools button{padding:4px;color:var(--muted);border-radius:7px;display:flex}
    .dd-tools button:hover{background:var(--wash);color:var(--ink)}
    .dd-tools svg{width:15px;height:15px}
    .dd-message .dd-tail{margin:6px 0 0;min-width:min(245px,100%);max-width:min(100%,440px)}
    .dd-message .dd-tail .dd-item{padding:7px 10px}
    .dd-tail .dd-attachment{margin-top:4px}
    .dd-latest{display:grid;place-items:center;position:sticky;bottom:calc(var(--dsh-composer-height,130px) + 8px);align-self:center;border:1px solid var(--line);box-shadow:0 2px 10px #0002;background:var(--paper);border-radius:50%;width:34px;height:34px;z-index:3}
    .dd-typing{display:flex;gap:4px;padding:16px 20px;align-self:flex-start;border-radius:22px;background:var(--wash)}
    .dd-typing i{width:6px;height:6px;border-radius:50%;background:var(--muted)}
    @media(prefers-reduced-motion:no-preference){.dd-typing i{animation:dd-pulse 1.2s ease-in-out infinite}.dd-typing i:nth-child(2){animation-delay:.15s}.dd-typing i:nth-child(3){animation-delay:.3s}}
    @keyframes dd-pulse{0%,70%,100%{opacity:.35}35%{opacity:1;transform:translateY(-2px)}}
    @keyframes dd-enter{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
    .dd-space{container-type:inline-size}
    @container(max-width:560px){.dd-message{max-width:82%}.dd-tools{flex-direction:column}.dd-top{padding:6px}.dd-top .dd-contact{max-width:47vw}.dd-rename button{padding:5px}.dd-contact .dd-hello .dd-avatar{width:39px!important}.dd-top .dd-controls{gap:1px}.dd-rename input{width:95px}}
    @media(hover:none){.dd-tools{opacity:.8}}
    .dd-native[data-main=true] [data-queue-dock],.dd-native[data-main=true] [data-testid="todo-panel"]{display:none!important}
    .dd-waiting{display:grid;gap:5px;max-height:10em;overflow:auto}
    .dd-waiting .dd-row{background:var(--wash);padding:7px 10px;border-radius:12px}
    .dd-waiting button{padding:3px 6px}
    .dd-native[data-main=true] [data-composer-placeholder]{color:var(--muted)}
    .dd-ui .dd-code{font-size:13px;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}
    @media(prefers-reduced-motion:reduce){.dd-tools{transition:none}}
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
      // The package manager supplies the same local artwork it displays in the plugin list.
      let portrait, pendingPortrait
      async function loadPortrait() {
        const manager = ctx.get('remote.pluginManager')
        if (!manager) throw Error(t('unavailable'))
        const reply = await manager.listBundles({names:[NS]})
        const icon = reply.ok && reply.value.find(item=>item.name===NS)?.meta?.icon
        if (!icon) throw Error(t('unavailable'))
        portrait = icon
        return icon
      }
      const webp=value=>'data:image/webp;base64,'+value
      let imageCache
      function Avatar({size=34,sidebar=false}) {
        const {avatar}=useIdentity()
        const id=sidebar&&avatar?.mode==='whale'?null:avatar?.id
        const [images,setImages]=useState(null)
        useEffect(()=>{
          if(!id){setImages(null);return}
          let live=true,timer
          function load(){
            if(imageCache?.id!==id)imageCache={id,promise:call({action:'avatar',op:'read',id})}
            imageCache.promise.then(result=>{if(live)setImages({...result,id})},()=>{
              if(imageCache?.id===id)imageCache=null
              if(live)timer=setTimeout(load,5000)
            })
          }
          load()
          return ()=>{live=false;clearTimeout(timer)}
        },[id])
        if(!id||images?.id!==id)return h(Whale,{size})
        return h('img',{className:'dd-avatar',alt:'',src:webp(sidebar?images.icon:images.portrait),
          style:{display:'block',flex:'none',width:size,height:'auto',aspectRatio:'1',borderRadius:'50%',cornerShape:'round',
            background:'color-mix(in srgb,var(--dsw-alias-label-primary) 9%,var(--dsw-alias-bg-base))',
            boxShadow:'0 0 0 1px color-mix(in srgb,var(--dsw-alias-label-primary) 10%,transparent)'}})
      }
      function Whale({size=34}) {
        const [src,show] = useState(portrait)
        useEffect(()=>{
          if (src) return
          let live=true, timer, retry=1500
          function load() {
            if(portrait)return show(portrait)
            pendingPortrait ??= loadPortrait().finally(()=>{pendingPortrait=undefined})
            pendingPortrait.then(value=>{if(live)show(value)},()=>{
              if(live)timer=setTimeout(load,retry)
              retry=Math.min(60000,retry*2)
            })
          }
          load()
          return ()=>{live=false;clearTimeout(timer)}
        },[src])
        if(!src)return h('span',{'aria-hidden':true,style:{width:size,height:size,display:'grid',placeItems:'center',fontSize:size*.7}},'d')
        const mask='url("'+src+'")'
        return h('span',{className:'dd-avatar',role:'presentation','aria-hidden':true,style:{
          display:'inline-block',flex:'none',width:size,height:'auto',aspectRatio:'23.16 / 17.04',
          backgroundColor:'var(--dsw-alias-label-primary)',color:'var(--dsw-alias-label-primary)',
          WebkitMaskImage:mask,WebkitMaskRepeat:'no-repeat',WebkitMaskSize:'contain',WebkitMaskPosition:'center',
          maskImage:mask,maskRepeat:'no-repeat',maskSize:'contain',maskPosition:'center'
        }})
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
      const {MarkdownText,MarkdownDelegateProvider}=require('@deepseek-ai/dsh-client-ui-primitives')
      const Surface = R.createContext(null)
      function Reveal({open,children}){
        const [mounted,setMounted]=useState(open)
        const inner=useRef(null)
        R.useLayoutEffect(()=>{if(inner.current)inner.current.inert=!open},[open])
        useEffect(()=>{
          if(open){setMounted(true);return}
          if(!mounted)return
          const timer=setTimeout(()=>setMounted(false),180)
          return ()=>clearTimeout(timer)
        },[open,mounted])
        if(!open&&!mounted)return null
        return h('div',{className:'dd-reveal','data-open':open},
          h('div',{ref:inner,className:'dd-reveal-inner'},children))
      }
      const conversation = NS + '.thread'
      const glyphs = {
        camera:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
        search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6', pin:'M6 3h12l-2 2v5l3 4v1H5v-1l3-4V5zM12 15v6',
        list:'M9 6h12M9 12h12M9 18h12M2 6l1 1 2-2M2 12l1 1 2-2M2 18l1 1 2-2',
        ask:'M5 4h14q2 0 2 2v10q0 2-2 2H9l-5 3v-3q-1 0-1-2V6q0-2 2-2ZM8 9h8m-8 4h5',
        run:'M12 3a9 9 0 1 0 9 9M16 4l1 .5M20 7.5l.4 1',
        activity:'M2 12h5l3-8 4 16 3-8h5',folder:'M3 5h7l2 2h9v12H3z',archive:'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2',
        trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
        check:'M5 12l5 5L20 7',pencil:'M4 16l12-12 4 4L8 20H4zM14 6l4 4',reply:'M10 6l-6 6 6 6M4 12h9q7 0 7 7',
        copy:'M9 9h11v12H9zM5 15H4V3h11v2',panel:'M4 4h16v16H4zM14 4v16', back:'M14 5l-7 7 7 7', close:'M6 6l12 12M18 6 6 18',
        plus:'M12 5v14M5 12h14', next:'M9 5l7 7-7 7', file:'M6 3h8l5 5v13H6zM14 3v6h5M9 13h6M9 17h5',
        more:'M5 12h.1m6.9 0h.1m6.9 0h.1', down:'M5 9l7 7 7-7', time:'M12 3a9 9 0 1 0 .1 0M12 7v6l4 2'
      }
      const glyph = (key,size=18) => h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',
        strokeWidth:key==='more'?3.4:1.7,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:glyphs[key]}))
      const iconBtn = (icon,key,click,ref) => h('button',{className:'dd-quiet',type:'button',title:t(key),'aria-label':t(key),onClick:click,ref},glyph(icon))
      const count = n => n>0 ? h('span',{className:'dd-count'},n) : null
      const statusOf = (data,x) => data.pending.some(p=>p.task===x.id&&!p.report)?'undelivered':data.attention[x.id] || x.status
      function excerpt(text){
        return text.slice(0,600).replace(/\[([^\]]+)\]\([^\n]*?\)/g,'$1')
          .replace(/(?:[A-Za-z]:[\\/]|\/)[^\s,，。；]+[\\/]([^\\/\s,，。；]+)/g,'$1')
          .replace(/[*~`#>|]+/g,'').replace(/\s+/g,' ').trim()
      }
      function TaskLink({task,flat=false,seen=false,chat=false}) {
        const {data,detail,openTaskChat,read} = R.useContext(Surface)
        const state=statusOf(data,task)
        const ref=R.useRef(null)
        R.useEffect(()=>{
          const el=ref.current
          if(!seen||!el||!read)return
          let active=true,inView=false
          const attempt=()=>{
            if(!active||!inView||document.visibilityState!=='visible'||!document.hasFocus())return
            if(el.closest('[hidden]'))return
            if(el.closest('.dd-space')?.querySelector('.dd-panel-slot[data-overlay=true][data-open=true]'))return
            active=false
            Promise.resolve(read(task.id)).catch(()=>{})
          }
          const observer=new IntersectionObserver(entries=>{
            for(const entry of entries){
              inView=entry.isIntersecting
              if(inView)attempt()
            }
          },{threshold:.5})
          observer.observe(el)
          // The embedded view can be revealed or covered without a viewport event.
          const mutations=new MutationObserver(attempt)
          const native=el.closest('.dd-native'),panel=el.closest('.dd-space')?.querySelector('.dd-panel-slot')
          if(native)mutations.observe(native,{attributes:true,attributeFilter:['hidden']})
          if(panel)mutations.observe(panel,{attributes:true,attributeFilter:['data-open','data-overlay']})
          window.addEventListener('focus',attempt)
          window.addEventListener('resize',attempt)
          document.addEventListener('visibilitychange',attempt)
          return ()=>{
            active=false
            observer.disconnect()
            mutations.disconnect()
            window.removeEventListener('focus',attempt)
            window.removeEventListener('resize',attempt)
            document.removeEventListener('visibilitychange',attempt)
          }
        },[seen,task.id,read])
        const project=!flat&&data.spaces.find(s=>s.id===task.space)?.title
        const note=excerpt((task.status==='running'?task.progress:task.summary)||'')
        return h('button',{ref,className:'dd-item',type:'button',onClick:()=>chat?openTaskChat(task.id):detail(task.id)},
          h('span',{className:'dd-dot','data-state':state,'data-new':!!task.unread}),
          grow(h('span',null,task.reviewOf?t('reviewOf')+' · ':'',task.title),
            sub([project,t(state)].filter(Boolean).join(' · ')),
            !flat&&note&&h('span',{className:'dd-note'},note)),
          glyph('next',14))
      }
      const defaultCrop={x:.5,y:.5,zoom:1}
      function Shot({source,crop,size,change}) {
        const drag=useRef(null)
        const {width,height,image}=source
        const side=Math.min(width,height)/crop.zoom
        const bound=(n,total)=>Math.min(1-side/total/2,Math.max(side/total/2,n))
        const x=bound(crop.x,width),y=bound(crop.y,height)
        function move(dx,dy,origin){
          const nextX=bound(origin.x-dx*side/width,width),nextY=bound(origin.y-dy*side/height,height)
          change({...crop,x:nextX,y:nextY})
        }
        const events=change?{
          tabIndex:0,role:'group','aria-label':t('avatarImage'),
          onPointerDown:e=>{
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current={x,y,left:e.clientX,top:e.clientY,size:e.currentTarget.getBoundingClientRect().width}
          },
          onLostPointerCapture:()=>{drag.current=null},
          onPointerMove:e=>{
            const d=drag.current
            if(d)move((e.clientX-d.left)/d.size,(e.clientY-d.top)/d.size,d)
          },
          onKeyDown:e=>{
            const step={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key]
            if(step){e.preventDefault();move(step[0]/40,step[1]/40,{x,y})}
          }
        }:{}
        return h('span',{className:'dd-shot',style:{width:size,maxWidth:'100%',aspectRatio:'1'},...events},
          h('img',{src:webp(image),alt:'',draggable:false,style:{
            width:100*width/side+'%',height:100*height/side+'%',left:50-100*x*width/side+'%',top:50-100*y*height/side+'%'}}))
      }
      function Crop({source,crop,change,small=false}){
        return h('div',{className:'dd-crop'},
          h(Shot,{source,crop,change,size:small?112:166}),
          h('label',null,t(small?'zoomIcon':'zoomAvatar')+' · '+crop.zoom.toFixed(1)+'×',
            h('input',{type:'range',min:1,max:6,step:.1,value:crop.zoom,
              onChange:e=>change({...crop,zoom:e.target.valueAsNumber})})))
      }
      function AvatarEditor({initial,input,run,busy,done}){
        const [base]=useState(initial||{})
        const [source,setSource]=useState(null),[fresh,replace]=useState(false)
        const [crop,reframe]=useState(base.crop||defaultCrop),[small,resize]=useState(base.small)
        const [mode,choose]=useState(base.mode||'follow')
        const [error,fail]=useState(''),[pending,wait]=useState(false)
        const token=useRef(0),picker=useRef(null),editor=useRef(null)
        async function load(file,ref){
          const n=++token.current
          wait(true);fail('')
          try{
            let args=ref
            if(file){
              if(file.size>12*1024*1024)throw Error()
              const upload=await new Promise((resolve,reject)=>{
                const reader=new FileReader()
                reader.onload=()=>resolve(reader.result.split(',')[1])
                reader.onerror=reject
                reader.readAsDataURL(file)
              })
              args={upload}
            }
            const next=args?.prepared||await call({action:'avatar',...(args?{op:'import',...args}:{op:'read',id:base.id,edit:true})})
            if(n!==token.current)return
            setSource(next);replace(!!args)
            if(args){reframe(defaultCrop);resize(undefined)}
          }catch{if(n===token.current)fail(t('badAvatar'))}
          finally{if(n===token.current)wait(false)}
        }
        useEffect(()=>{
          if(input||base.id)load(null,input)
          editor.current.focus({preventScroll:true})
          return ()=>{++token.current}
        },[])
        const save=()=>run({action:'avatar',op:fresh?'set':'adjust',id:base.id,mode,
          crop,small:mode==='crop'?small||crop:undefined,upload:fresh?source.image:undefined},done)
        const icon=size=>mode==='whale'?h(Whale,{size}):h(Shot,{source,crop:mode==='crop'&&small||crop,size})
        const sample=(name,content)=>h('div',null,content,sub(t(name)))
        const paste=e=>{
          const file=e.clipboardData?.files?.[0]
          if(file){e.preventDefault();e.stopPropagation();load(file)}
        }
        return h('section',{className:'dd-edit-avatar',tabIndex:-1,ref:editor,onPaste:paste},
          h('div',{className:'dd-avatar-picker'},
            h('input',{type:'file',hidden:true,accept:'image/png,image/jpeg,image/webp,image/gif',ref:picker,
              onChange:e=>{const file=e.target.files[0];e.target.value='';if(file)load(file)}}),
            btn('chooseAvatar',()=>picker.current.click(),!source,busy),sub(t('avatarHint'))),
          pending&&h('div',{role:'status'},t('loading')),error&&h('div',{role:'alert'},error),
          source&&h('article',null,
            h(Crop,{source,crop,change:reframe}),sub(t('cropHint')),
            h('label',null,t('sideIcon'),select('sideIcon',[
              ['follow',t('followAvatar')],['crop',t('cropIcon')],['whale',t('whaleIcon')]],mode,choose)),
            mode==='crop'&&h(Crop,{source,crop:small||crop,change:resize,small:true}),
            h('div',{className:'dd-samples'},sample('avatarTop',h(Shot,{source,crop,size:54})),
              sample('iconWide',icon(18)),sample('iconRail',icon(20)))),
          h('div',{className:'dd-row dd-avatar-actions'},source&&btn('save',save,true,busy||pending),btn('dismiss',done,false,busy),
            base.id&&btn('restoreAvatar',()=>run({action:'avatar',op:'reset',id:base.id},done),false,busy||pending)))
      }
      function AvatarName({data,jump,run,busy}) {
        const {changeAvatar}=R.useContext(Surface)
        const [editing,change]=useState(false)
        const [draft,type]=useState('')
        return h('div',{className:'dd-contact'},
          h('div',{className:'dd-portrait'},
            h('button',{className:'dd-hello',type:'button',onClick:()=>jump('board'),title:t('mySpaces'),'aria-label':t('mySpaces')},
              h(Avatar,{size:54}),count(data.tasks.filter(x=>x.unread).length)),
            h('button',{className:'dd-camera',type:'button',onClick:()=>changeAvatar(),title:t('avatar'),'aria-label':t('avatar')},glyph('camera',15))),
          editing?h('form',{className:'dd-rename',onSubmit:e=>{
            e.preventDefault()
            if(draft.trim())run({action:'profile',name:draft.trim()},()=>change(false))
          }},h('input',{maxLength:40,autoFocus:true,required:true,value:draft,'aria-label':t('name'),
            onFocus:e=>e.target.select(),onChange:e=>type(e.target.value),onKeyDown:e=>{
              if(e.key==='Escape'&&!e.nativeEvent.isComposing)change(false)
            }}),h('button',{type:'submit',disabled:busy||!draft.trim()},t('save')),iconBtn('close','back',()=>change(false))):
            h('button',{type:'button',className:'dd-name',title:t('rename'),onClick:()=>{type(data.name);change(true)}},
              h('span',null,data.name),glyph('pencil',12)))
      }
      function Welcome({inputActions}) {
        const {data,fail}=R.useContext(Surface)
        const draft=key=>{
          if(!inputActions.insertText(t(key),inputActions.captureInsertion()))fail(t('errorDraft'))
        }
        return h('div',{className:'dd-ui dd-welcome'},
          h('p',null,t('greet')+data.name+t('period')),h('p',null,t('welcome')),h('p',null,t('tip')),
          h('div',{className:'dd-row dd-chips'},...[1,2,3].map(i=>h('button',{key:i,type:'button',onClick:()=>draft('draft'+i)},t('starter'+i)))))
      }
      // Only the main session overrides the native conversation view.
      function messages(chat,session,legacyThrough,inbox) {
        const rows=[],seen=new Set(),lastByTurn=new Map()
        let latestInput
        const add=(row)=>{
          if(row.turn!==undefined)lastByTurn.set(row.turn,row)
          if(row.mine)latestInput=row
          rows.push(row)
        }
        const user=message=>{
          if(message.source?.kind!=='user')return
          const rpc=message.source.rpcId
          if(rpc&&seen.has(rpc))return
          if(rpc)seen.add(rpc)
          const text=message.content.filter(p=>p.type==='text').map(p=>p.text).join('\n').trim()
          if(text.startsWith('[deepdeep report · data only] '))return
          const files=message.content.filter(p=>p.type==='image'||p.type==='file')
          if(text||files.length)add({key:rpc||message.seq||message.id,mine:true,time:message.time??Date.now(),
            text:text.replace(/^\[deepdeep assignment\]\s*/,''),files})
        }
        const assistant=node=>{
          const text=node.blocks.filter(b=>b.kind==='text').map(b=>b.text).join('\n').trim()
          if(text)add({key:node.turn===undefined||node.step===undefined?node.seq:'assistant:'+node.turn+':'+node.step,turn:node.turn,text,time:node.time||Date.now()})
        }
        for(const n of chat.nodes){
          if(n.kind==='assistant'){
            if(n.seq<=legacyThrough)assistant(n)
          }else if(n.kind==='tool-result'&&!n.isError&&n.name==='send_to_user'){
            const delivery=n.meta?.deepdeep
            if(Array.isArray(delivery?.messages))delivery.messages.forEach((text,index)=>{
              if(typeof text==='string'&&text.trim())add({key:'delivery:'+n.seq+':'+index,
                turn:delivery.turn,text,time:n.time})
            })
          }else if(n.kind==='user'||n.kind==='steering'){
            user(n)
          }else if(n.kind==='turn-error'||n.kind==='turn-max-tokens'){
            add({key:n.seq,time:n.time,error:true,text:n.message||t(n.kind==='turn-error'?'interrupted':'length')})
          }
        }
        // DSH admits a steer into the inbox before the next model step records it.
        for(const entry of inbox?.['next-step']||[])user(entry)
        for(const submission of session.pendingSubmissions){
          if(submission.placement!=='queued'&&!seen.has(submission.requestId))add({key:submission.requestId,mine:true,pending:true,
            time:submission.time,text:submission.text,files:submission.attachments})
        }
        if(latestInput&&!latestInput.pending)latestInput.delivered=true
        for(const row of lastByTurn.values())row.tail=true
        return rows
      }
      function Preview({id,file}){
        const {changeAvatar}=R.useContext(Surface)
        const [url,set]=useState(file.value?.previewUrl)
        useEffect(()=>{
          if(!file.attachment||file.type!=='image')return
          let live=true
          Promise.resolve().then(()=>ctx.get('uiConversation').imageUrl(id,file.attachment))
            .then(value=>{if(live)set(value)}).catch(()=>{})
          return ()=>{live=false}
        },[id,file.attachment])
        if(!url)return h('span',{className:'dd-inline-file'},glyph('file',15),file.attachment?.name||file.value?.name||t('picture'))
        const image=h('img',{src:url,alt:t('picture'),loading:'lazy'})
        return file.attachment?.attachmentId?h('button',{type:'button',className:'dd-image-action',
          onClick:()=>changeAvatar({attachment:file.attachment.attachmentId})},image,h('span',null,glyph('camera',14),t('useAvatar'))):image
      }
      // A file belongs to its worker's workspace, even in a main-chat bubble.
      function FileMarkdown({text,tasks,id}){
        const {preview,fail}=R.useContext(Surface)
        const links=R.useMemo(()=>{
          const files=new Map()
          for(const task of tasks||[])for(const path of task.files){
            const key=path.replaceAll('\\','/')
            const file={path,id:task.id}
            files.set(key,file)
            const name=key.split('/').pop()
            if(!files.has(name))files.set(name,file)
            else if(files.get(name)?.path!==path)files.set(name,null)
          }
          const lookup=value=>files.get(value.replaceAll('\\','/').replace(/^\.\//,''))
          return {
            resolve(value){
              const file=lookup(value)
              if(file)return {title:file.path,label:value,open:()=>preview(file.path,file.id)}
            },
            open(path,options){
              const file=lookup(path)
              if(file===null)return fail(t('ambiguousFile'))
              preview(file?.path||path,file?.id||(tasks?.length===1?tasks[0].id:id),options?.line)
            }
          }
        },[tasks,id,preview,fail])
        return h(MarkdownDelegateProvider,{openFile:links.open},
          h(MarkdownText,{text,streaming:false,labels,fileMentions:links}))
      }
      function OpenFile({path,task}){
        const {preview}=R.useContext(Surface)
        return h('button',{type:'button',className:'dd-attachment',title:path,onClick:()=>preview(path,task.id)},
          glyph('file'),path.split(/[\\/]/).pop()||path)
      }
      function FilePreview({file,copy,fail}){
        const {data,changeAvatar}=R.useContext(Surface)
        const {path,id}=file
        const image=/\.(png|jpe?g|webp|gif)$/i.test(path)&&data.tasks.some(x=>x.id===id&&x.files.includes(path))
        const [page,setPage]=useState(null),[offsets,setOffsets]=useState(file.line>1?[1,file.line]:[1]),[desktop,setDesktop]=useState(false)
        const offset=offsets.at(-1)
        useEffect(()=>{
          let live=true
          const ctrl=new AbortController()
          setPage(null)
          ;(async()=>{
            try{
              if(image){
                const prepared=await call({action:'avatar',op:'import',task:id,file:path})
                if(live)setPage({prepared})
                return
              }
              const result=await ctx.get('remote.workspaceFiles').read(id,path,{offset,limit:120},ctrl.signal)
              if(live)setPage(result.ok?result.value:false)
            }catch{if(live)setPage(false)}
          })()
          return ()=>{live=false;ctrl.abort()}
        },[id,path,offset,image])
        useEffect(()=>{
          let live=true
          ;(async()=>{
            try{
              const res=await ctx.get('remote.desktopFiles').canOpen()
              if(live)setDesktop(res.ok&&res.value)
            }catch{}
          })()
          return ()=>{live=false}
        },[])
        const desktopAction=async reveal=>{
          try{
            const stat=await ctx.get('remote.workspaceFiles').stat(id,path)
            if(stat.ok){
              const request={path:stat.value.absolutePath}
              if(reveal)request.action='reveal'
              if((await ctx.get('remote.desktopFiles').open(request)).ok)return
            }
          }catch{}
          fail(t('openFailed'))
        }
        return h('article',null,h('h2',null,path.split(/[\\/]/).pop()),sub(page?.absolutePath||path),
          row(copy(page?.absolutePath||path),desktop&&btn('openFile',()=>desktopAction(false)),desktop&&btn('revealFile',()=>desktopAction(true))),
          page?.prepared?h(R.Fragment,null,
            h('img',{src:webp(page.prepared.image),alt:t('picture'),style:{maxWidth:'100%',maxHeight:320,justifySelf:'center'}}),
            btn('useAvatar',()=>changeAvatar({prepared:page.prepared,file:path}))):
            page?h('pre',{className:'dd-code'},page.text):sub(t(page===null?'loading':'noPreview')),
          row(offsets.length>1&&btn('prevPage',()=>setOffsets(offsets.slice(0,-1))),
            page&&!page.eof&&page.lines>0&&btn('nextPage',()=>setOffsets([...offsets,offset+page.lines]))))
      }
      function clockLabel(time) {
        const date=new Date(time),now=new Date(),yesterday=new Date()
        yesterday.setDate(now.getDate()-1)
        const day=date.toDateString()===now.toDateString()?t('today'):
          date.toDateString()===yesterday.toDateString()?t('yesterday'):date.toLocaleDateString()
        return day+' '+date.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:false})
      }
      const labels={code:{copyLabel:t('copyText'),copiedLabel:t('copied'),toolbarLabels:{
        codeLabel:t('code'),wrapLabel:t('wrap'),unwrapLabel:t('unwrap')}},footnotes:t('footnotes')}
      function Bubble({item,id,actions,renderFactorySlot,related,cards,enter=false,tailEnter=false}) {
        const {fail,tell}=R.useContext(Surface)
        const reply=()=>{
          if(!actions.insertQuote?.(item.text))fail(t('errorDraft'))
        }
        const copy=async()=>{
          try{await navigator.clipboard.writeText(item.text);tell(t('copied'))}
          catch(e){fail(e.message)}
        }
        if(item.error)return h('details',{className:'dd-failure',role:'alert'},
          h('summary',null,t('interrupted')+' · '+t('detailError')),item.text)
        return h('div',{className:'dd-message','data-from':item.mine?'me':'agent','data-enter':enter?'true':undefined},
          h('div',{className:'dd-bubble'},
            item.files?.map((file,i)=>h(Preview,{key:i,id,file})),
            item.mine?h('div',{className:'dd-plain'},renderFactorySlot('conversation.user.text',{text:item.text,facts:{}})):
              h(FileMarkdown,{text:item.text,tasks:related,id})),
          item.delivered&&h('span',{className:'dd-receipt',role:'status'},t('sent')),
          item.pending?h('small',{role:'status'},t('sending')):
            item.text&&h('div',{className:'dd-tools'},
              iconBtn('reply','reply',reply),iconBtn('copy','copyText',copy)),
          cards?.length>0&&h('div',{className:'dd-tail dd-ui','data-enter':tailEnter?'true':undefined},...cards.map(task=>{
            const noticeTurn=task.notifiedTurn===undefined?(task.turns||[]).at(-1):task.notifiedTurn
            return h('div',{key:task.id},
              h(TaskLink,{task,flat:true,seen:!!task.unread&&noticeTurn===item.turn}),
              ...task.files.map(path=>h(OpenFile,{path,task,key:path})))
          })))
      }
      function Pending({id,session,inbox,renderFactorySlot}){
        const {fail}=R.useContext(Surface)
        const items=[]
        const seen=new Set(session.pendingSubmissions.filter(p=>p.placement!=='queued').map(p=>p.requestId))
        for(const entry of inbox?.['next-turn']||[]){
          const source=entry.source
          if(source?.kind!=='user'||seen.has(source.rpcId))continue
          const text=entry.content.filter(p=>p.type==='text').map(p=>p.text).join(' ')
          if(text.startsWith('[deepdeep report · data only] '))continue
          seen.add(source.rpcId)
          items.push({id:entry.id,text})
        }
        for(const p of session.pendingSubmissions){
          if(p.placement==='queued'&&!seen.has(p.requestId))items.push({text:p.text,key:p.requestId})
        }
        const withdraw=async itemId=>{
          try{
            const reply=await ctx.get('sessions').binding(id).session.updateQueue(itemId,{kind:'remove'})
            if(!reply.ok)fail(t('queueChanged'))
          }catch{fail(t('queueChanged'))}
        }
        if(!items.length)return null
        return h('div',{className:'dd-waiting dd-ui'},...items.map(item=>h('div',{className:'dd-row',key:item.id||item.key},
          sub(t('queued')),grow(h('span',{className:'dd-crumb'},renderFactorySlot('conversation.user.text',{
            text:item.text||t('files'),facts:{collapseWhitespace:true,trimWhitespace:true},ellipsis:true}))),
          item.id&&btn('withdraw',()=>withdraw(item.id)))))
      }
      // Measure before the composer collapses, then move the bubble across the
      // scrollport boundary without lifting the live message out of React.
      function sendMotion(feed,origin) {
        const message=[...feed.querySelectorAll('.dd-message[data-from=me]')].at(-1)
        const bubble=message?.querySelector('.dd-bubble')
        if(!bubble||!bubble.offsetWidth||!origin||performance.now()-origin.at>1500)return
        const to=bubble.getBoundingClientRect(),from=origin.rect
        const timing={duration:600,easing:'cubic-bezier(.18,.87,.24,1.045)'}
        for(const [el,top] of origin.rows){
          if(!el.isConnected)continue
          const offset=top-el.getBoundingClientRect().top
          if(offset)el.animate([{translate:'0 '+offset+'px'},{translate:'0 0'}],timing)
        }
        const flight=bubble.cloneNode(true)
        flight.classList.add('dd-flight')
        flight.setAttribute('aria-hidden','true')
        // Only the shell changes width. Keep the final line breaks throughout
        // the spring, including the frames that overshoot the destination.
        flight.querySelector('.dd-plain').style.width=getComputedStyle(bubble.querySelector('.dd-plain')).width
        Object.assign(flight.style,{top:to.top+'px',right:(innerWidth-to.right)+'px',width:to.width+'px',minWidth:to.width+'px',height:to.height+'px',maxWidth:'none'})
        feed.closest('.dd-native').append(flight)
        bubble.style.visibility='hidden'
        const transform='translate('+(from.right-to.right)+'px,'+(Math.min(from.top,from.bottom-to.height)-to.top)+'px)'
        const move=flight.animate([{transform,width:from.width+'px',height:from.height+'px',borderRadius:'25px',backgroundColor:'#367ad8'},
          {transform:'none',width:to.width+'px',height:to.height+'px',borderRadius:'19px',backgroundColor:'#1878d6'}],timing)
        flight.animate([{scale:'1'},{scale:Math.max(.86,1-18/to.width)+' .94',offset:.33},{scale:'1.01 1.02',offset:.72},{scale:'1'}],
          {duration:600,easing:'ease-in-out'})
        move.oncancel=move.onfinish=()=>{flight.remove();bubble.style.visibility=''}
        return message
      }
      function Views({useSession,useChat,useProjection,inputActions,sessionId,renderFactorySlot}) {
        const {data,fail}=R.useContext(Surface)
        const session=useSession(s=>s)
        const chat=useChat(s=>s.legacy)
        const inbox=useProjection('inbox')
        const rows=R.useMemo(()=>messages(chat,session,data.legacyThrough,inbox),[chat,session,data.legacyThrough,inbox])
        const {link,related}=R.useMemo(()=>{
          const link=new Map(),related=new Map()
          for(const task of data.tasks)for(const turn of task.turns||[]){
            if(!related.has(turn))related.set(turn,[])
            related.get(turn).push(task)
            if(turn!==task.turns.at(-1))continue
            if(!link.has(turn))link.set(turn,[])
            link.get(turn).push(task)
          }
          return {link,related}
        },[data.tasks])
        const snapshot=useRef(null),previous=snapshot.current,entering=new Set(previous?.entering||[]),tailEntering=new Set(previous?.tailEntering||[])
        if(previous){
          const prepended=previous.first!==undefined&&rows.findIndex(row=>row.key===previous.first)>0
          if(!prepended)for(const row of rows){
            if(!previous.keys.has(row.key))entering.add(row.key)
            else if(row.tail&&link.get(row.turn)?.length&&!previous.tails.has(row.key))tailEntering.add(row.key)
          }
        }
        for(const key of entering)if(!rows.some(row=>row.key===key))entering.delete(key)
        for(const key of tailEntering)if(!rows.some(row=>row.key===key&&row.tail&&link.get(row.turn)?.length))tailEntering.delete(key)
        const root=useRef(null),pinned=useRef(true),offset=useRef(null),smooth=useRef(false),glide=useRef(null)
        const [away,setAway]=useState(false)
        const origin=useRef(null),flight=useRef(null)
        useEffect(()=>{
          const feed=root.current,host=feed.closest('.dd-native')
          const capture=e=>{
            if(e.type==='keydown'&&(e.key!=='Enter'||e.shiftKey||e.isComposing))return
            const card=e.target.closest('[data-composer-card]')
            if(!card||!pinned.current||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
            const top=feed.closest('[data-conversation-scroll]').getBoundingClientRect().top
            const rows=[]
            for(let el=feed.lastElementChild;el;el=el.previousElementSibling){
              const rect=el.getBoundingClientRect()
              if(rect.bottom<top)break
              rows.push([el,rect.top])
            }
            origin.current={rect:card.getBoundingClientRect(),at:performance.now(),rows}
          }
          host.addEventListener('keydown',capture,true)
          host.addEventListener('pointerdown',capture,true)
          return ()=>{host.removeEventListener('keydown',capture,true);host.removeEventListener('pointerdown',capture,true)}
        },[])
        const follow=(animate=false)=>{
          const scroller=root.current?.closest('[data-conversation-scroll]')
          if(!scroller)return
          pinned.current=true
          if(glide.current){scroller.removeEventListener('scrollend',glide.current);glide.current=null}
          if(animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
            const finish=()=>{
              glide.current=null;smooth.current=false
              const near=scroller.scrollHeight-scroller.scrollTop-scroller.clientHeight<72
              pinned.current=near;setAway(!near)
            }
            glide.current=finish;smooth.current=true
            scroller.addEventListener('scrollend',finish,{once:true})
            scroller.scrollTo({top:scroller.scrollHeight,behavior:'smooth'})
          }else{
            smooth.current=false
            scroller.scrollTop=scroller.scrollHeight
          }
          setAway(false)
        }
        R.useLayoutEffect(()=>{
          snapshot.current={first:rows[0]?.key,keys:new Set(rows.map(row=>row.key)),
            tails:new Set(rows.filter(row=>row.tail&&link.get(row.turn)?.length).map(row=>row.key)),entering,tailEntering}
        },[rows,link])
        R.useLayoutEffect(()=>{
          const body=root.current,scroller=body.closest('[data-conversation-scroll]')
          if(!scroller)return
          const onScroll=()=>{
            if(scroller.clientHeight===0||offset.current!==null||smooth.current)return
            pinned.current=scroller.scrollHeight-scroller.scrollTop-scroller.clientHeight<72
            setAway(!pinned.current)
          }
          const observer=new ResizeObserver(()=>{
            if(pinned.current&&offset.current===null&&scroller.clientHeight&&!smooth.current)follow()
          })
          observer.observe(body)
          observer.observe(scroller)
          scroller.addEventListener('scroll',onScroll,{passive:true})
          return ()=>{observer.disconnect();scroller.removeEventListener('scroll',onScroll)
            if(glide.current){scroller.removeEventListener('scrollend',glide.current);glide.current=null}}
        },[sessionId])
        R.useLayoutEffect(()=>{
          const scroller=root.current?.closest('[data-conversation-scroll]')
          if(!scroller)return
          if(offset.current!==null&&!session.loadingOlder){
            scroller.scrollTop=scroller.scrollHeight-offset.current
            offset.current=null
          }else if(pinned.current)follow()
          const last=rows.findLast(row=>row.mine)
          if(!last||!previous)return
          if(origin.current&&entering.has(last.key)&&!previous.keys.has(last.key)){
            const message=sendMotion(root.current,origin.current)
            origin.current=null
            flight.current=message?{message,until:performance.now()+800}:null
          }
          const receipt=flight.current?.message.querySelector('.dd-receipt')
          if(receipt){
            receipt.animate([{opacity:0,transform:'translateY(-4px) scale(.9)'},{opacity:1,transform:'none'}],
              {duration:320,delay:Math.max(0,flight.current.until-performance.now()),fill:'backwards',easing:'ease-out'})
            flight.current=null
          }
        },[rows,session.loadingOlder])
        const older=async()=>{
          const scroller=root.current.closest('[data-conversation-scroll]')
          offset.current=scroller.scrollHeight-scroller.scrollTop
          try{await ctx.get('sessions').binding(sessionId).session.loadOlder()}
          catch(e){offset.current=null;fail(e.message)}
        }
        const empty=session.blank&&!session.running&&!session.promptAttempted&&session.openState==='open'
        return h('div',{ref:root,className:'dd-feed'},
          empty&&h(Welcome,{inputActions}),
          session.hasMore&&h('button',{type:'button',className:'dd-older',disabled:session.loadingOlder,onClick:older},t('older')),
          ...rows.map((item,i)=>h(R.Fragment,{key:item.key},
            (!i||item.time-rows[i-1].time>15*60*1000)&&h('time',{className:'dd-clock',dateTime:new Date(item.time).toISOString()},clockLabel(item.time)),
            h(Bubble,{item,id:sessionId,actions:inputActions,renderFactorySlot,related:related.get(item.turn),cards:item.tail?link.get(item.turn):null,
              enter:entering.has(item.key),tailEnter:tailEntering.has(item.key)}))),
          session.running&&!data.attention[sessionId]&&h('div',{className:'dd-typing',role:'status','aria-label':t('typing')},h('i'),h('i'),h('i')),
          h(Pending,{id:sessionId,session,inbox,renderFactorySlot}),
          (session.openError||session.promptError)&&h('details',{className:'dd-failure',role:'alert'},
            h('summary',null,t(session.openError?'offline':'pending')+' · '+t('detailError')),
            session.openError?.message||session.promptError?.error?.message||t('offline')),
          away&&h('button',{type:'button',className:'dd-latest',onClick:()=>follow(true),title:t('latest'),'aria-label':t('latest')},glyph('down',22)))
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
          {slots:sessionId===data.main?{views:Views}:{}})
      }
      function Retained({id,SessionProvider,renderSlot}) {
        const [ref,setRef]=useState(null)
        const [err,setErr]=useState(''),[attempt,retry]=useState(0)
        useEffect(()=>{
          let held
          try {
            held=ctx.get('sessions').retain(id,{source:'deepdeep',facets:{conversation:true}})
            setRef(held)
          } catch(error) {setErr(error.message)}
          return ()=>held?.release()
        },[id,attempt])
        if(err || !SessionProvider)return h('div',{className:'dd-ui'},h('p',{role:'alert'},err||t('offline')),
          btn('retry',()=>{setErr('');retry(x=>x+1)}))
        return ref ? h(SessionProvider,{session:ref},renderSlot(conversation,{})) : null
      }
      function Models(){
        const [view,setView]=useState(null),[err,setErr]=useState(''),[busy,setBusy]=useState(''),[saved,setSaved]=useState('')
        const live=useRef(true)
        async function load(){
          setErr('')
          try{
            const next=await call({action:'models'})
            if(live.current)setView(next)
          }catch(e){if(live.current)setErr(e.message)}
        }
        useEffect(()=>{live.current=true;load();return()=>{live.current=false}},[])
        const groups=view?.catalog.groups||[], failures=view?.catalog.failures||[]
        const total=groups.reduce((n,group)=>n+(group.models?.length||0),0)
        const find=selection=>{
          if(!selection)return null
          for(const group of groups){
            if(group.id!==selection.provider)continue
            const model=(group.models||[]).find(x=>x.id===selection.model)
            if(model)return {group,model}
          }
          return null
        }
        const keyOf=selection=>selection?JSON.stringify([selection.provider,selection.model]):''
        async function save(role,selection){
          if(busy)return
          setBusy(role);setErr('');setSaved('')
          try{
            const next=await call({action:'setModel',role,selection})
            if(live.current){setView(next);setSaved(role)}
          }catch(e){
            if(live.current)setErr(t(role==='assistant'?'assistantSaveFailed':'taskSaveFailed').replace('{message}',e.message))
          }finally{if(live.current)setBusy('')}
        }
        const choose=(role,raw)=>{
          if(!raw){if(role==='task')save(role,null);return}
          let provider,model
          try{[provider,model]=JSON.parse(raw)}catch{return}
          const found=find({provider,model})
          if(!found)return
          const efforts=found.model.reasoning?.efforts||[]
          const effort=found.model.reasoning?.defaultEffort||efforts[0]?.id
          save(role,{provider,model,...(effort===undefined?{}:{reasoningEffort:effort})})
        }
        const changeEffort=(role,selection,effort)=>save(role,{...selection,reasoningEffort:effort})
        const options=selection=>[
          selection&&!find(selection)&&h('option',{key:'saved',value:keyOf(selection)},selection.provider+' · '+selection.model),
          ...groups.map(group=>h('optgroup',{key:group.id,label:group.name},
            ...(group.models||[]).map(model=>h('option',{key:model.id,value:keyOf({provider:group.id,model:model.id})},model.name))))
        ]
        const status=role=>busy===role?sub(t('savingModel')):saved===role?sub(t('saved')):null
        const effortField=(role,selection,found,hint)=>{
          const efforts=found.model.reasoning?.efforts||[]
          if(!efforts.length)return sub(t('effortUnavailable'))
          const value=efforts.some(x=>x.id===selection.reasoningEffort)?selection.reasoningEffort
            :efforts.some(x=>x.id===found.model.reasoning?.defaultEffort)?found.model.reasoning.defaultEffort:efforts[0].id
          return h(R.Fragment,null,
            h('label',null,t('effort'),h('select',{name:role+'Effort','aria-label':t('effort'),value,disabled:!!busy,
              onChange:e=>changeEffort(role,selection,e.target.value)},...efforts.map(x=>h('option',{key:x.id,value:x.id},x.name)))),
            sub(t(hint)))
        }
        const alert=text=>h('div',{className:'dd-info',role:'alert'},text)
        if(!view)return err?h('section',null,alert(err),btn('retry',load)):sub(t('loading'))
        const assistant=view.current.assistant||view.policy.assistant||view.catalog.default
        const task=view.policy.task, assistantFound=find(assistant), taskFound=find(task)
        return h('section',{className:'dd-model'},
          err&&alert(err),
          total===0?h(R.Fragment,null,h('div',{className:'dd-info'},t('noModels')),...failures.map(f=>sub(f.name+' · '+f.message)),btn('retry',load)):
            h(R.Fragment,null,
              h('article',null,
                h('div',{className:'dd-row'},h('h3',{className:'dd-grow'},t('assistantModel')),status('assistant')),
                h('select',{name:'assistantModel','aria-label':t('assistantModel'),value:keyOf(assistant),disabled:!!busy,
                  onChange:e=>choose('assistant',e.target.value)},...options(assistant)),
                sub(t('assistantModelHint')),
                !view.availability.assistant&&alert(t('assistantModelUnavailable')),
                view.availability.assistant&&assistantFound&&effortField('assistant',assistant,assistantFound,'assistantEffortHint')),
              h('article',null,
                h('div',{className:'dd-row'},h('h3',{className:'dd-grow'},t('taskModel')),status('task')),
                h('select',{name:'taskModel','aria-label':t('taskModel'),value:task?keyOf(task):'',disabled:!!busy,
                  onChange:e=>choose('task',e.target.value)},
                  h('option',{value:''},t('followDefault')),...options(task)),
                sub(t('taskModelHint')),
                !task&&sub(t('followDefaultHint')),
                task&&!view.availability.task&&alert(t('taskModelUnavailable')),
                task&&view.availability.task&&taskFound&&effortField('task',task,taskFound,'taskEffortHint'))),
          failures.length>0&&total>0&&h('article',null,...failures.map(f=>sub(f.name+' · '+f.message)),btn('retry',load)))
      }
      let routeTo=''
      function ClearDialog({cancel,clear}){
        const ref=useRef(null)
        R.useLayoutEffect(()=>{ref.current.showModal()},[])
        return h('dialog',{ref,className:'dd-dialog','aria-labelledby':'dd-clear-title',onCancel:cancel},
          h('h2',{id:'dd-clear-title'},t('clearTitle')),h('p',null,t('clearHint')),
          row(btn('dismiss',cancel),h('button',{type:'button',className:'dd-danger',onClick:clear},t('clearMain'))))
      }
      const sidebarKey=NS+'.sidebarMode'
      function useSidebarMode(root){
        const [mode,setMode]=useState(()=>{
          try{return localStorage.getItem(sidebarKey)==='never'?'never':'on-entry'}
          catch{return 'on-entry'}
        })
        R.useLayoutEffect(()=>{
          if(mode==='never'||root.current.closest('[data-sidebar-collapsed]'))return
          // DSH's root seat returns the live layout instance. Its regular
          // toggle reopens at the default width, losing a custom width.
          const layout=ctx.slots.entries('root').find(entry=>entry.children?.sidebar)?.store?.create()
          const read=()=>layout?.getSnapshot().layoutInfo
          const before=read()
          if(!before||!layout.actions.setSidebar)return
          ctx.get('layout').toggleSidebar()
          const folded=read()
          let automatic=true
          const stop=layout.subscribe(()=>{
            const next=read()
            if(next.sidebar!==folded.sidebar||next.narrowExpanded!==folded.narrowExpanded)automatic=false
          })
          return ()=>{
            stop()
            if(!automatic)return
            if(before.sidebar!==folded.sidebar)layout.actions.setSidebar(before.sidebar)
            else if(before.narrowExpanded&&read().viewportWidth===before.viewportWidth)ctx.get('layout').toggleSidebar()
          }
        },[mode])
        return [mode,value=>{
          setMode(value)
          try{localStorage.setItem(sidebarKey,value)}catch{/* Keep the choice for this visit. */}
        }]
      }
      const pinKey=NS+'.pinnedSpaces'
      function Summary({text,className,limit}){
        const [full,setFull]=useState(false)
        const short=excerpt(text)
        const long=short.length>limit||text.length>600
        return h('p',{className},full?text:long?short.slice(0,limit)+'…':short,
          long&&h('button',{type:'button',className:'dd-text-toggle','aria-expanded':full,onClick:()=>setFull(!full)},t(full?'fewer':'readMore')))
      }
      const relative=new Intl.RelativeTimeFormat(undefined,{numeric:'auto',style:'short'})
      function recent(at){
        if(!at)return null
        const minutes=Math.max(0,Math.floor((Date.now()-at)/60000))
        const label=minutes<1?t('justNow'):minutes<60?relative.format(-minutes,'minute'):
          minutes<1440?relative.format(-Math.floor(minutes/60),'hour'):relative.format(-Math.floor(minutes/1440),'day')
        return h('time',{title:new Date(at).toLocaleString()},label)
      }
      const ended=x=>x.status==='accepted'||x.status==='cancelled'
      const checking=x=>['running','waiting','paused'].includes(x.status)
      const taskText=x=>x.status==='running'?x.progress:x.summary||x.progress
      function spaceGroups(data,byTime){
        const groups=new Map(data.spaces.map(space=>[space.id,{space,items:[],rows:[]}]))
        const reviews=new Map()
        for(const task of byTime){
          groups.get(task.space)?.items.push(task)
          if(task.reviewOf){
            if(!reviews.has(task.reviewOf))reviews.set(task.reviewOf,[])
            reviews.get(task.reviewOf).push(task)
          }
        }
        for(const group of groups.values()){
          const {space,items,rows}=group
          for(const task of items){
            if(task.reviewOf)continue
            // A blocked review belongs to its parent row, but actions must target its own session.
            const checks=reviews.get(task.id)||[]
            const check=checks.find(checking)
            const failedCheck=task.status==='review'&&checks[0]?.status==='failed'&&checks[0].updated>=task.updated
            const target=check||(failedCheck?checks[0]:task)
            let state=statusOf(data,target)
            if(check&&state==='running')state='reviewing'
            const needs=!['running','reviewing','review','accepted','cancelled','paused'].includes(state)
            rows.push({task,target,state,needs,unread:task.unread||checks.some(x=>x.unread),
              updated:Math.max(task.updated,checks[0]?.updated||0)})
          }
          rows.sort((a,b)=>Number(b.needs)-Number(a.needs)||b.updated-a.updated)
          group.live=rows.filter(x=>!ended(x.target)&&x.state!=='paused')
          group.needs=group.live.filter(x=>x.needs).length
          group.updated=Math.max(space.updated||0,items[0]?.updated||0)
          group.progress=(space.updated>=group.updated&&space.brief)||(items.length&&taskText(items[0]))||space.brief
        }
        return groups
      }
      function Page({SessionProvider,renderSlot}) {
        const [avatarInput,setAvatarInput]=useState(null),[savingAuto,setSavingAuto]=useState(null)
        const changeAvatar=ref=>{setAvatarInput(ref||null);jump('avatar')}
        const [data,set]=useState(null),[tab,show]=useState('board'),[filter,choose]=useState('')
        const [visible,setVisible]=useState(true),[motion,setMotion]=useState(false),[compact,narrow]=useState(false),[worker,inspect]=useState(()=>routeTo),[selected,selectTask]=useState('')
        const reading=useRef(new Set())
        const [query,search]=useState(null),[expanded,expand]=useState({})
        const [,tick]=useState(0)
        useEffect(()=>{
          if(!visible||!['board','spaces'].includes(tab))return
          const timer=setInterval(()=>tick(n=>n+1),60000)
          return ()=>clearInterval(timer)
        },[visible,tab])
        const [part,switchPart]=useState('tasks'),[historyOpen,toggleHistory]=useState(false)
        const [pins,setPins]=useState(()=>{
          try{const value=JSON.parse(localStorage.getItem(pinKey));return Array.isArray(value)?value:[]}
          catch{return []}
        })
        const scroll=useRef(null),restore=useRef(null)
        R.useLayoutEffect(()=>{
          if(restore.current!==null&&scroll.current){
            scroll.current.scrollTop=restore.current
            restore.current=null
          }
        },[tab,filter,selected])
        const [file,setFile]=useState(null)
        const [editing,editPlan]=useState(''),[error,fail]=useState(''),[notice,tell]=useState(''),[busy,lock]=useState(false)
        const [timing,when]=useState('once'),[confirm,ask]=useState('')
        const trail=useRef([]), refreshing=useRef(false), seq=useRef(0), revision=useRef(''), root=useRef(null), edit=useRef(null), mounted=useRef(false)
        const panelRef=useRef(null),expandRef=useRef(null),hideRef=useRef(null),visibleRef=useRef(visible),focusNext=useRef('')
        const [sidebarMode,setSidebarMode]=useSidebarMode(root)
        visibleRef.current=visible
        const reveal=R.useCallback((next,animate=true)=>{
          setMotion(animate)
          if(next===visibleRef.current)return
          focusNext.current=next?'hide':panelRef.current?.contains(document.activeElement)?'expand':''
          setVisible(next)
        },[])
        const revealImmediate=next=>{
          setMotion(false);focusNext.current='';setVisible(next)
        }
        R.useLayoutEffect(()=>{if(panelRef.current)panelRef.current.inert=!visible},[visible])
        useEffect(()=>{
          const target=focusNext.current
          if(!target)return
          focusNext.current=''
          if(target==='hide')hideRef.current?.focus({preventScroll:true})
          else expandRef.current?.focus({preventScroll:true})
        },[visible])
        async function refresh() {
          refreshing.current=true
          const n=++seq.current
          try {
            const next=await call({action:'list',revision:revision.current})
            if (seq.current===n && !next.unchanged) {
              revision.current=next.revision;set(next)
              updateIdentity({name:next.name,avatar:next.avatar,main:next.main,tasks:next.tasks.map(x=>x.id),unread:next.tasks.filter(x=>x.unread).length,paused:next.paused})
            }
          }catch(e){if(seq.current===n)fail(e.message)}
          finally{if(seq.current===n)refreshing.current=false}
        }
        async function start() {
          try {
            const {id}=await call({action:'open'})
            if(mounted.current){
              fail('')
              updateIdentity({...identity,main:id})
              set(current=>current||{main:id,name:identity.name,tasks:[],spaces:[],memories:[],plans:[],pending:[],workspaces:[],attention:{}})
              await refresh()
            }
          } catch(e){if(mounted.current)fail(e.message)}
        }
        useEffect(()=>{
          mounted.current=true
          routeTo=''
          start()
          const timer=setInterval(()=>{if(!document.hidden&&!refreshing.current&&mounted.current&&edit.current)refresh()},2200)
          let wasCompact=false
          const resize=new ResizeObserver(entries=>{
            const width=entries[0].contentRect.width
            if(!width)return
            const small=width<830
            narrow(small)
            if(small!==wasCompact)revealImmediate(!small)
            wasCompact=small
          })
          resize.observe(root.current)
          return ()=>{mounted.current=false;++seq.current;clearInterval(timer);resize.disconnect()}
        },[])
        useEffect(()=>{if(notice){const timer=setTimeout(()=>tell(''),3200);return ()=>clearTimeout(timer)}},[notice])
        const home=tab==='board'
        const jump=R.useCallback((key,back=false)=>{
          if(!back){
            if(key==='board'){trail.current=[];search(null)}
            else if(!(tab==='new'&&key==='spaces'||tab==='newTask'&&key==='task')&&(key!==tab||key==='task'))
              trail.current.push({tab,filter,selected,part,historyOpen,top:scroll.current?.scrollTop})
          }
          show(key);reveal(true);tell('');ask('');fail('');editPlan('');when('once')
        },[tab,filter,selected,part,historyOpen,reveal])
        const openSpace=id=>{
          if(tab==='task'&&trail.current.at(-1)?.tab==='spaces'&&trail.current.at(-1).filter===id)return back()
          choose(id);switchPart('tasks');toggleHistory(false);jump('spaces')
        }
        const detail=id=>{
          const task=data.tasks.find(x=>x.id===id)
          if(tab!=='task'||id!==selected){
            jump('task')
            if(home&&task)trail.current.push({tab:'spaces',filter:task.space,selected:'',part:'tasks',historyOpen:ended(task)})
            selectTask(id)
          }else reveal(true)
          call({action:'read',id}).then(refresh).catch(e=>fail(e.message))
        }
        const markRead=id=>{
          if(reading.current.has(id))return Promise.resolve()
          reading.current.add(id)
          return call({action:'read',id}).then(refresh).catch(e=>{fail(e.message);return refresh()}).finally(()=>reading.current.delete(id))
        }
        const preview=R.useCallback((path,id,line)=>{setFile({path,id,line});jump('preview')},[jump])
        const openTaskChat=id=>{inspect(id);if(compact)reveal(false)}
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
          row(btn('confirm',()=>run({action,id})),btn('back',()=>ask(''))) :
          h('button',{type:'button',className:'dd-danger',onClick:()=>ask(id)},t(label))
        const frame=(...body)=>h('div',{className:'dd-space',ref:root},h('style',null,css),...body)
        const info=(role,...children)=>h('div',{className:'dd-info',role},...children)
        const empty=(...extra)=>h('div',{className:'dd-empty'},h(Avatar,{size:50}),...(extra.length?extra:[t('noData')]))
        if(!data)return h(Surface.Provider,{value:null},frame(h('div',{className:'dd-center dd-ui'},
          error?empty(error,btn('retry',start)):empty(t('loading')))))
        const {spaces,tasks,memories,plans,workspaces,paused,pending,attention}=data
        const byTime=[...tasks].sort((a,b)=>b.updated-a.updated)
        const groups=spaceGroups(data,byTime)
        const needs=[...groups.values()].reduce((n,g)=>n+g.needs,0)
        const suggestions=memories.filter(x=>x.suggested)
        const spaceName=id=>spaces.find(x=>x.id===id)?.title || t('global')
        const options=spaces.map(s=>[s.id,s.title])
        const scope=(value='',label='global')=>h('label',null,t('scope'),select('space',[['',t(label)],...options],value))
        const spaceForm=x=>form('space','save',[
          field('title','spaceTitle',x?.title),field('goal','goal',x?.goal,'area'),
          h('label',null,t('workspace'),select('workspace',[['',t('none')],...workspaces.map(w=>[w.id,w.title])],x?.workspace||'')),
          field('brief','brief',x?.brief,'area',false)
        ],a=>({...a,id:x?.id}),r=>x?back():openSpace(r.id))
        const taskLink=task=>h(TaskLink,{task,key:task.id})
        const section=(label,items)=>items.length>0 && h('section',null,h('h3',{className:'dd-section'},t(label)+' · '+items.length),...items.map(taskLink))
        const insert=text=>{goMain();if(edit.current)edit.current(text);else fail(t('offline'))}
        const copy=path=>btn('copy',async()=>{
          try{await navigator.clipboard.writeText(path);tell(t('copied'))}catch(e){fail(e.message)}
        })
        const fileRow=x=>path=>h('div',{key:path,title:path},row(h(OpenFile,{path,task:x}),copy(path)))
        const reference=x=>{
          const space=x.space?spaces.find(s=>s.id===x.space):x
          const project=workspaces.find(w=>w.id===(x.workspace??space?.workspace))?.title
          const title=[project,x.space&&space?.title,x.reviewOf&&t('reviewOf'),x.title].filter(Boolean).join(' / ')
          return t('quote')+title+' #'+x.id.slice(0,8)+t('quoteEnd')
        }
        function taskView(x) {
          if(!x)return empty()
          const review=tasks.filter(r=>r.reviewOf===x.id)
          const accepted=x.status==='accepted'
          const active=!accepted&&x.status!=='cancelled'
          const blocked=!!attention[x.id]
          const latest=x.status==='running'?x.progress:x.summary||x.progress
          const prompt=accepted?'change':x.status==='running'?'add':'feedback'
          return h('section',{key:x.id},
            h('article',null,row(grow(h('button',{type:'button',className:'dd-quiet',onClick:()=>openSpace(x.space)},
              spaceName(x.space),glyph('next',12))),h('span',{className:'dd-tag'},t(statusOf(data,x)))),
              h('h2',null,x.reviewOf?t('reviewOf')+' · ':'',x.title),
              latest&&h('div',{className:'dd-result'},h(FileMarkdown,{text:latest,tasks:[x],id:x.id})),
              h('div',{className:'dd-task-actions'},
                x.status!=='cancelled'&&btn(blocked?'answer':'talk',()=>openTaskChat(x.id),blocked),
                btn('followTask',()=>insert(reference(x))),
                x.status==='running'&&btn('pause',()=>run({action:'pause',id:x.id})),
                active&&remove('cancel','cancel',x.id)),
              ...x.files.map(fileRow(x))),
            !blocked&&!paused&&(active||accepted)&&h('details',{className:'dd-add',key:prompt},
              h('summary',null,t(prompt)),form(accepted?'revise':'continue','submit',[
                h('textarea',{name:'text',required:true,'aria-label':t(prompt)})],a=>({...a,id:x.id}),(_,el)=>el.reset())),
            h('details',{className:'dd-add'},h('summary',null,t('original')),pre(x.instruction)),
            section('reviewOf',review),x.reviewOf&&section('request',tasks.filter(r=>r.id===x.reviewOf)),
            h('h3',{className:'dd-section'},t('history')),
            h('ol',null,...[...x.history].reverse().map((e,i)=>h('li',{key:i},row(t(e.status),stamp(e.at)),
              e.note!==x.instruction.slice(0,2000)&&e.note!==latest?.slice(0,2000)&&pre(e.note)))))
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
        const navigate=(key,n=0,icon)=>h('button',{type:'button',className:'dd-item',key,onClick:()=>jump(key)},
          icon&&glyph(icon,16),grow(t(key)),n>0&&sub(n),glyph('next',15))
        const newSpace=()=>h('button',{type:'button',onClick:()=>jump('new')},glyph('plus'),t('new'))
        const flip=(key,value)=>expand(prev=>({...prev,[key]:!value}))
        const pin=id=>{
          const pinned=pins.includes(id)
          const next=pinned?pins.filter(v=>v!==id):[id,...pins]
          setPins(next)
          try{localStorage.setItem(pinKey,JSON.stringify(next))}catch{/* In-memory only. */}
          if(!pinned){expand(prev=>({...prev,pinned:true}));if(home)scroll.current.scrollTop=0}
        }
        const disclosure=(label,open,click,n)=>h('button',{type:'button',className:'dd-disclose','aria-expanded':open,onClick:click},
          glyph(open?'down':'next',13),h('span',null,t(label)),n!=null&&sub(n))
        const stateIcon=x=>h('span',{className:'dd-state-icon','data-needs':x.needs,'data-live':['running','reviewing'].includes(x.state)},
          glyph(x.needs?'ask':ended(x.target)?'check':x.state==='paused'?'time':x.state==='review'?'list':'run',15))
        const leaf=x=>h('button',{key:x.task.id,type:'button',className:'dd-leaf',onClick:()=>openTaskChat(x.target.id),title:x.task.title},
          stateIcon(x),h('span',{className:'dd-crumb dd-grow'},x.task.title),
          x.unread&&h('span',{className:'dd-dot','data-new':true,title:t('unread')}),
          x.state!=='running'&&sub(t(x.state)))
        function matter(group){
          const {space:s,live,needs,updated,progress,rows}=group
          const active=!!live.length,pinned=pins.includes(s.id)
          const key=s.id+active,open=expanded[key]??active
          const label=live.find(x=>x.state==='running'||x.state==='reviewing')?.state||live[0]?.state
          const shown=(active?live:rows).slice(0,7)
          const foldedUnread=rows.some(x=>x.unread&&(!open||!shown.includes(x)))
          return h('section',{key:s.id,className:'dd-matter','data-active':active},
            h('div',{className:'dd-subject'},
              h('button',{type:'button',className:'dd-quiet',title:t(open?'fold':'unfold'),'aria-expanded':open,onClick:()=>flip(key,open)},
                glyph(open?'down':'next',15)),
              h('button',{type:'button',className:'dd-title dd-grow',onClick:()=>openSpace(s.id),title:s.title},
                h('span',{className:'dd-crumb'},s.title)),
              foldedUnread&&h('span',{className:'dd-dot','data-new':true,title:t('unread')}),
              label&&(!open||needs||label==='running')?h('span',{className:'dd-state','data-needs':!!needs},
                needs?t('needs')+' '+needs:t(label)):null,
              h('span',{className:'dd-swap'},recent(updated),iconBtn('pin',pinned?'unpin':'pin',()=>pin(s.id)))),
            open&&progress&&h('button',{className:'dd-summary',type:'button',onClick:()=>openSpace(s.id)},
              h('span',{className:'dd-crumb'},excerpt(progress))),
            open&&rows.length>0&&h('div',{className:'dd-branch'},
              ...shown.map(leaf),
              (active?live:rows).length>7&&btn('moreTasks',()=>openSpace(s.id))))
        }
        function board(){
          const term=query?.trim().toLocaleLowerCase()||''
          const list=[...groups.values()].filter(({space:s})=>!term||[s.title,s.goal].some(v=>v.toLocaleLowerCase().includes(term)))
          const pinned=list.filter(g=>pins.includes(g.space.id)).sort((a,b)=>pins.indexOf(a.space.id)-pins.indexOf(b.space.id))
          const others=list.filter(g=>!pins.includes(g.space.id)).sort((a,b)=>b.updated-a.updated)
          const active=others.filter(g=>g.live.length).sort((a,b)=>Number(!!b.needs)-Number(!!a.needs))
          const idle=others.filter(g=>!g.live.length)
          const recent=idle.filter(g=>!g.updated||g.updated>Date.now()-7*86400000)
          const group=(label,all,first=all)=>{
            if(!all.length)return null
            const key=term?label+'Search':label,open=expanded[key]??true
            const more=label+'All',full=expanded[more]||!!term
            return h('section',{className:'dd-group'},disclosure(label,open,()=>flip(key,open),all.length),
              open&&(full?all:first).map(matter),
              open&&!term&&first.length<all.length&&disclosure(full?'fewer':label==='idle'?'earlier':'moreSpaces',
                !!full,()=>flip(more,full),full?null:all.length-first.length))
          }
          return h(R.Fragment,null,
            query!==null&&h('input',{className:'dd-search',type:'search',autoFocus:true,value:query,
              placeholder:t('searchHint'),'aria-label':t('search'),onChange:e=>search(e.target.value),
              onKeyDown:e=>{if(e.key==='Escape'){e.preventDefault();search(null)}}}),
            !list.length?(term?empty(t('noMatches')):empty(h('strong',null,t('nothing')),sub(t('grouped')),newSpace())):
              h('div',null,group('pinned',pinned),group('active',active,active.length>6?active.slice(0,5):active),group('idle',idle,recent)))
        }
        function taskRow(x,progress){
          const {target,task,state,needs}=x,body=taskText(target)
          const reply=state==='waiting'&&!paused
          return h('section',{key:task.id,className:'dd-task-row'},
            h('button',{type:'button',className:'dd-task-body',onClick:()=>openTaskChat(target.id)},
              h('span',{className:'dd-state','data-needs':needs},stateIcon(x),
                target!==task&&state!=='reviewing'?t('reviewOf')+' · ':'',t(state),
                x.unread&&h('span',{className:'dd-dot','data-new':true,title:t('unread')}),recent(x.updated)),
              h('strong',null,task.title),body&&body!==progress&&h('span',{className:'dd-note'},excerpt(body))),
            attention[target.id]?btn('answer',()=>openTaskChat(target.id),true):
              reply?h('details',{className:'dd-answer'},h('summary',null,glyph('reply',15),t('respond')),
                form('continue','submit',[h('textarea',{name:'text',required:true,'aria-label':t('respond')})],a=>({...a,id:target.id}))):
              needs&&btn('answer',()=>openTaskChat(target.id)))
        }
        function spaceDetail(group){
          if(!group)return empty()
          const {space:s,rows,items,progress,updated}=group
          const files=items.flatMap(x=>x.files.map(path=>({task:x,path})))
          const endedRows=rows.filter(x=>ended(x.target))
          const workspace=workspaces.find(w=>w.id===s.workspace)
          const actions=row(btn('compose',()=>insert(reference(s))),!paused&&btn('newTask',()=>jump('newTask')),
            iconBtn('pin',pins.includes(s.id)?'unpin':'pin',()=>pin(s.id)))
          return h('section',null,
            h('div',{className:'dd-intro'},
              h('h2',null,s.title),h(Summary,{className:'dd-goal',text:s.goal,limit:64}),
              workspace&&sub(workspace.title),
              h('div',{className:'dd-progress'},glyph('activity',16),t('progressTitle'),recent(updated)),
              h(Summary,{text:progress||t('noUpdate'),limit:98}),
              s.brief&&s.brief!==progress&&h('details',null,h('summary',null,t('brief')),pre(s.brief))),
            h('div',{className:'dd-tabs'},...['tasks','materials'].map(key=>
              h('button',{type:'button',key,'aria-pressed':part===key,onClick:()=>switchPart(key)},
                glyph(key==='tasks'?'list':'folder',16),t(key),h('span',null,key==='tasks'?rows.length:files.length)))),
            part==='tasks'?h(R.Fragment,null,
              !rows.length&&h('div',{className:'dd-info'},t('noTasks')),
              ...rows.filter(x=>!ended(x.target)).map(x=>taskRow(x,progress)),
              endedRows.length>0&&disclosure('archive',historyOpen,()=>toggleHistory(!historyOpen),endedRows.length),
              historyOpen&&endedRows.map(leaf)):
              files.length?files.map(({task,path})=>h('button',{key:task.id+path,type:'button',className:'dd-item dd-material',title:path,
                onClick:()=>preview(path,task.id)},glyph('file'),grow(h('span',{className:'dd-crumb'},path.split(/[\\/]/).pop()||path),
                sub(task.title)),glyph('next',14))):h('div',{className:'dd-info'},t('noFiles')),
            h('div',{className:'dd-space-actions'},actions))
        }
        function content(){
          if(home)return board()
          if(tab==='models')return h(Models)
          if(tab==='preview'&&file)return h(FilePreview,{file,key:JSON.stringify(file),copy,fail})
          if(tab==='new')return spaceForm()
          if(tab==='spaces')return spaceDetail(groups.get(filter))
          if(tab==='newTask')return form('dispatch','delegate',[field('title','taskTitle'),field('text','instruction','','area')],
            a=>({...a,space:filter}),r=>detail(r.id))
          if(tab==='edit')return spaceForm(spaces.find(s=>s.id===filter))
          if(tab==='task')return taskView(tasks.find(x=>x.id===selected))
          if(tab==='menu')return h('section',null,navigate('models'),navigate('plans'),navigate('files'),
            navigate('memories',suggestions.length),navigate('profile'),h('article',null,sub(t('owner')),
              btn(paused?'resumeAll':'pauseAll',()=>run({action:paused?'resumeAll':'pauseAll'}),false,busy)),
            h('button',{type:'button',className:'dd-item dd-danger',disabled:busy,onClick:()=>ask('clearMain')},glyph('trash',16),t('clearMain')),
            confirm==='clearMain'&&h(ClearDialog,{cancel:()=>ask(''),clear:()=>run({action:'clearMain',id:data.main},reply=>{
              if(reply.blocked)return fail(t('clearBusy'))
              jump('board');goMain()
            })}))
          if(tab==='avatar')return h(AvatarEditor,{key:avatarInput?.attachment||avatarInput?.file||'profile',
            initial:data.avatar,input:avatarInput,run,busy,done:back})
          if(tab==='profile')return h('section',null,
            h('article',null,row(h(Avatar,{size:42}),btn('avatar',()=>changeAvatar())),
              h('label',{className:'dd-permission'},h('input',{type:'checkbox',checked:savingAuto??(data.avatar?.auto!==false),
                disabled:busy,onChange:e=>{
                  const auto=e.target.checked
                  setSavingAuto(auto)
                  run({action:'avatar',op:'permission',auto}).finally(()=>setSavingAuto(null))
                }}),t('avatarAuto'))),
            form('profile','save',[field('name','name',data.name),field('style','style',data.style,'area',false)]),
            h('article',null,h('label',null,t('foldSidebar'),select('foldSidebar',[
              ['on-entry',t('onEntry')],['never',t('neverFold')]],sidebarMode,setSidebarMode))))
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
              h(Reveal,{open:editing===p.id},planForm(p)),
              row(!paused&&p.status!=='missing'&&btn(editing===p.id?'back':'edit',()=>{editPlan(editing===p.id?'':p.id);when(editing===p.id?'once':'keep')}),
                p.status==='active'&&btn('pause',()=>run({action:'stopPlan',id:p.id})),
                p.status==='paused'&&btn('start',()=>run({action:'startPlan',id:p.id}),false,paused),remove('delete','deletePlan',p.id)))))
          if(tab==='files'){
            const items=byTime.filter(x=>x.files.length)
            return items.length?items.map(x=>h('article',{key:x.id},sub(spaceName(x.space)),h(TaskLink,{task:x,key:x.id,chat:true}),...x.files.map(fileRow(x)))):empty()
          }
        }
        const active=tasks.find(x=>x.id===worker && x.status!=='cancelled')
        const back=()=>{
          const previous=trail.current.pop()||{tab:'board'}
          restore.current=previous.top??0
          switchPart(previous.part||'tasks');toggleHistory(!!previous.historyOpen)
          choose(previous.filter||'');selectTask(previous.selected||'');jump(previous.tab,true)
        }
        const thread=id=>h(Retained,{id,key:id,SessionProvider,renderSlot})
        const feedback=h(R.Fragment,null,
              paused&&info('status',row(grow(t('pausedHint')),btn('resumeAll',()=>run({action:'resumeAll'}),false,busy))),
              pending.length>0&&info('status',row(grow(t('pending')+' · '+pending.length,pre(pending[0].error)),btn('retry',()=>run({action:'retry'}),false,paused||busy))),
              error&&info('alert',row(grow(error),iconBtn('close','back',()=>fail('')))),
              (busy||notice)&&info('status',busy?t('working'):notice))
        const panel=h('div',{className:'dd-panel-slot','data-open':visible?'true':'false','data-overlay':compact?'true':'false','data-animate':motion?'true':'false'},
          h('aside',{className:'dd-ui dd-panel',ref:panelRef,'data-overlay':compact?'true':'false','aria-label':t('board'),'aria-hidden':visible?undefined:'true'},
            h('div',{className:'dd-bar'},!home&&iconBtn('back','back',back),
              grow(tab==='spaces'?h('button',{type:'button',className:'dd-quiet',onClick:trail.current.at(-1)?.tab==='board'?back:()=>jump('board')},t('mySpaces')):
                h('h2',null,home?t('mySpaces'):t(tab))),
              home&&iconBtn(query===null?'search':'close',query===null?'search':'closeSearch',()=>search(query===null?'':null)),
              home&&iconBtn('plus','new',()=>jump('new')),
              tab==='spaces'&&iconBtn('pencil','edit',()=>jump('edit')),
              tab!=='menu'&&iconBtn('more','menu',()=>jump('menu')),iconBtn(compact?'close':'panel','hide',()=>reveal(false),hideRef)),
            compact&&visible&&feedback,
            h('div',{className:'dd-scroll',ref:scroll,key:tab+selected+filter},content())))
        return h(Surface.Provider,{value:{data,detail,openTaskChat,jump,edit,fail,tell,preview,changeAvatar,read:markRead}},frame(
          h('div',{className:'dd-center'},
            h('div',{className:'dd-ui'},
              active?h('header',{className:'dd-bar'},iconBtn('back','main',goMain),
                grow(h('span',{className:'dd-crumb'},active.title)),btn('task',()=>detail(worker))):
                h('header',{className:'dd-top'},h(AvatarName,{data,jump,run,busy}),
                  h('div',{className:'dd-controls'},
                    !visible&&needs>0&&h('button',{type:'button',onClick:()=>{jump('board');expand({active:true,pinned:true,activeAll:true})},title:t('needs')},needs),
                    !visible&&iconBtn('more','menu',()=>jump('menu')),
                    !visible&&iconBtn('panel','expand',()=>reveal(true),expandRef))),
              !(compact&&visible)&&feedback),
            h('div',{className:'dd-native','data-main':true,hidden:!!active},thread(data.main)),
            active&&h('div',{className:'dd-native'},thread(active.id))),
          panel))
      }
      const identityListeners=new Set()
      let identity={name:'deepdeep',tasks:[],unread:0}
      function updateIdentity(value) {
        if(JSON.stringify(identity)===JSON.stringify(value))return
        if(value.avatar?.id!==identity.avatar?.id)imageCache=null
        identity=value
        for(const listener of identityListeners)listener()
      }
      const subscribeIdentity=fn=>{identityListeners.add(fn);return ()=>identityListeners.delete(fn)}
      const useIdentity=()=>R.useSyncExternalStore(subscribeIdentity,()=>identity)
      const {createPortal}=require('react-dom')
      // DSH only exempts its own Plugins entry from unpinning. Keep this row out
      // of the pin registry, but inside the same scrolling navigation and tab order.
      function useNavigationSeat(anchor) {
        const [seat,setSeat]=useState(null)
        R.useLayoutEffect(()=>{
          const action=anchor.current.closest('[data-slot="sidebar.session.action"]')
          const sidebar=anchor.current.closest('[data-slot="sidebar"]')
          // The narrow rail keeps the scroll node but omits its marker.
          const scroll=sidebar?.querySelector('[data-sidebar-scrollport]') ??
            action?.parentElement?.nextElementSibling?.firstElementChild
          if(!scroll)return
          const host=scroll.ownerDocument.createElement('div')
          host.className='dd-entry'
          function mount() {
            const nav=scroll.querySelector(':scope > nav')
            if(!nav)host.remove()
            else if(host.parentElement!==nav)nav.prepend(host)
            setSeat(nav?host:null)
          }
          mount()
          // A profile may load or disable its first panel after the sidebar mounts.
          const observer=new MutationObserver(mount)
          observer.observe(scroll,{childList:true})
          return ()=>{observer.disconnect();host.remove()}
        },[])
        return seat
      }
      function Launcher({children,wide,usePanelInfo}) {
        const anchor=useRef(null)
        const seat=useNavigationSeat(anchor)
        const profile=useIdentity()
        const active=usePanelInfo(info=>info.activePanelId===NS)
        const [wideEnter,setWideEnter]=useState(false),lastWide=useRef(wide)
        R.useLayoutEffect(()=>{
          if(lastWide.current===wide)return
          lastWide.current=wide
          if(!wide){setWideEnter(false);return}
          setWideEnter(true)
          const timer=setTimeout(()=>setWideEnter(false),200)
          return ()=>clearTimeout(timer)
        },[wide])
        useEffect(()=>{
          let live=true,timer
          async function sync(){
            try{
              if(!document.hidden){
                const before=identity
                const next=await call({action:'identity'})
                if(live&&identity===before)updateIdentity(next)
              }
            }catch{}finally{if(live)timer=setTimeout(sync,active?8000:4500)}
          }
          sync()
          return ()=>{live=false;clearTimeout(timer)}
        },[active])
        // Earlier releases created regular sessions. Hide their rows without archiving the user's history.
        const sessions=ctx.get('sessions')
        const legacy=[profile.main,...profile.tasks].filter(id=>
          /^[0-9a-f-]{36}$/i.test(id)&&sessions.list.getSnapshot().byId[id]?.origin!=='side')
        const label=profile.name+' · '+t('title')
        const entry=h('button',{type:'button',className:'dd-launch',title:label,'aria-label':label,
          'data-wide':!!wide,'data-motion':wideEnter?'true':'false','aria-current':active?'page':undefined,onClick:()=>ctx.get('layout').selectPanel(NS)},
          h('span',{className:'dd-glyph'},h(Avatar,{size:wide?18:20,sidebar:true})),
          wide&&h('span',{className:'dd-label'},profile.name),
          wide&&profile.unread>0&&h('span',{className:'dd-badge'},profile.unread))
        return h('div',{className:'dd-launcher',ref:anchor},children,
          h('style',null,`
          .dd-launcher{display:flex;flex-direction:column;gap:6px;min-width:0;flex:1;width:100%}
          .dd-launcher [data-slot-children="sidebar.session.action"]{display:flex;width:100%}
          .dd-entry{min-width:0;flex:none}
          .dd-launch{--inset:var(--dsh-sidebar-paint-inset,3px);--dd-ease:var(--ds-ease-in-out,cubic-bezier(.4,0,.2,1));--dd-normal:var(--ds-transition-duration,.2s);display:flex;align-items:center;gap:var(--dsh-sidebar-label-gap,6px);
            box-sizing:border-box;width:100%;min-height:32px;margin:0;padding:5px calc(var(--dsh-sidebar-row-padding,12px) - var(--inset));
            border:0;border-inline:var(--inset) solid transparent;border-radius:var(--dsw-radius-md);background:transparent;
            background-clip:padding-box;font:inherit;line-height:22px;color:var(--dsw-alias-label-primary);cursor:pointer;text-align:start}
          .dd-launch:is(:hover,:focus-visible,[aria-current=page]){background-color:var(--dsw-alias-interactive-bg-hover)}
          .dd-launch:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-2px}
          .dd-launch .dd-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
          .dd-launch .dd-glyph{flex:none;display:flex;align-items:center;justify-content:center;width:16px}
          .dd-glyph .dd-avatar{max-width:none}
          .dd-launch[data-wide=false]{border:0;width:36px;height:36px;padding:0;justify-content:center}
          .dd-launch .dd-badge{margin-inline-start:auto;font-size:11px;line-height:17px;padding:0 5px;border-radius:12px;color:var(--dsw-alias-bg-base);background:var(--dsw-alias-label-primary)}
          @media(prefers-reduced-motion:no-preference){
            .dd-launch{transition:background-color var(--dd-normal) var(--dd-ease)}
            .dd-launch[data-motion=true] .dd-label,.dd-launch[data-motion=true] .dd-badge{animation:dd-side-in 160ms var(--dd-ease) backwards}
            .dd-launch .dd-glyph .dd-avatar{transition:width 160ms var(--dd-ease),height 160ms var(--dd-ease)}
          }
          @keyframes dd-side-in{from{opacity:0;transform:translateX(-4px)}}
          `+(legacy.length?legacy.map(id=>'[data-row-key="session:'+id+'"]').join(',')+'{display:none!important}':'')),
          seat?createPortal(entry,seat):entry)
      }
      // Hand old workspace/search links back to the assistant without reading unrelated conversations.
      function Dock({sessionId,usePanelInfo}) {
        const embedded=!!R.useContext(Surface)
        const profile=useIdentity()
        const native=usePanelInfo(info=>info.activePanelId===null)
        const known=profile.main===sessionId||profile.tasks.includes(sessionId)
        useEffect(()=>{
          if(!known||embedded||!native)return
          routeTo=sessionId===profile.main?'':sessionId
          ctx.get('layout').selectPanel(NS)
        },[native,known,embedded,sessionId,profile.main])
        return null
      }
      const slot = (name,options,component) => ctx.slots.inject(name,()=>ctx.slots.register({name,locale:NS,...options},component))
      slot('main',{key:NS,children:{[conversation]:{kind:'single',scope:'session'}}},Page)
      slot(conversation,{},Thread)
      slot('sidebar.session.action',{id:NS,order:21},Launcher)
      slot('conversation.input.placeholder',{priority:50,select:({sessionId})=>
        identity.main===sessionId?{}:null},()=>t('message'))
      // The native bar reads the preference for its label and inverts it for
      // accelerated Enter. Specialize both inputs only for the main session.
      ctx.slots.inject('conversation.input.placeholder',()=>{
        const bar=ctx.slots.entries('conversation.composer.bar').find(entry=>entry.children?.['conversation.input.placeholder'])
        if(!bar?.inject)return ()=>{}
        const inject=bar.inject
        const busyEnter={getSnapshot:()=>'steer',subscribe:()=>()=>{}}
        const withSteering=(...args)=>{
          const props=inject(...args)
          const [id]=args
          if(!id||id!==identity.main||!props.keyboard)return props
          const session=ctx.get('sessions').binding(id).session
          const submit=(mode,...rest)=>props.keyboard.submit(session.getSnapshot().running?'steer':mode,...rest)
          const keyboard=new Proxy(props.keyboard,{get(target,key){
            if(key==='submit')return submit
            const value=target[key]
            return typeof value==='function'?value.bind(target):value
          }})
          return {...props,keyboard,hooks:{...props.hooks,busyEnter}}
        }
        bar.inject=withSteering
        return ()=>{if(bar.inject===withSteering)bar.inject=inject}
      })
      slot('conversation.composer.dock',{id:NS,order:7},Dock)
    }}
  }
})
