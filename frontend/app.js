(() => {
  'use strict';

  const translations = {
    'zh-CN': {
      profileAI: '本地 AI 全文理解', aiHelp: '本地模型通读口播，校对错字、清理语气词并提炼重点。服务不可用或内容过长时使用规则。全程离线请选「本地原创信息图」。',
      ai_applied: '本地 AI 已通读口播 · 采纳 {edits} 处字幕修改 · 选用 {titles} 条短标题',
      ai_too_long: '口播超过 4000 字或 120 段，已使用规则处理全文。', ai_unavailable: '本地模型未连接或超时，已使用规则处理。',
      ai_invalid: '模型回复格式异常，已使用规则处理。', ai_no_suggestions: '没有可采纳的 AI 建议，已保留规则结果。',
      aiRemoved: '已删除', aiChanges: '查看本地 AI 字幕修改',
      verifiedScene: '依据口播原词生成，可在字幕中校对。',
      advancedData: '开发者选项',
      captionNote: '改错字会保留原句时间。标题可以单独精简。',
      rebuildScenes: '根据字幕生成分镜',
      reviewRetry: '修改无法通过检查。请核对时间轴原词、引用和文字长度。',
      reviewInvalid: '请填写空白处，或缩短过长的文字。',
      retryRender: '沿用字幕和分镜重新渲染', manageStorage: '管理存储空间', retryStarted: '已沿用原片、字幕和分镜，正在重新生成视频。',
      retryHint: '可以沿用已保存的字幕和分镜重新渲染。', failureHelp: '处理未完成。请检查原片和本地服务后重试。',
      cleanFiles: '清理临时文件', refreshStorage: '刷新', storageChecking: '正在检查磁盘空间…', storageCleaning: '正在清理临时文件…',
      storageStats: '磁盘可用 {free} / {total}\n可清理 {size}，共 {count} 个文件',
      storageDone: '已清理 {count} 个文件，释放 {size}。跳过 {skipped} 个文件。', storageError: '存储操作失败，{message}',
      pageAuto: '自动插入全屏文字页', pageHelp: '在章节、对比或重点句暂时切走人物画面，保留原声和字幕。可在分镜中逐段调整。',
      pageTitle: '全屏文字页', pageActive: '暂时隐藏原画面，保留原声和字幕', pageOff: '当前为原画面叠字',
      pageLong: '请先将标题缩短到 16 字以内，或将引语缩短到 48 字以内。',
      motionStyle: '全片动效风格', style_minimal: '极简', style_sketch: '手绘',
      personalScene: '使用上传的素材，保留原声和字幕。',
      copyItem: '第 {i} 项',
      quoteBody: '正文',
      subtitle_only: '仅显示字幕',
      info_graphic: '信息图',
      flow: '步骤流程',
      number_list: '要点清单',
      comparison: '左右对比',
      timeline: '时间轴',
      quote_card: '引用卡片',
      media_visual: '素材画面',
      keyword_pop: '重点短标题',
      copyTitle: '上屏文字',
      spokenLine: '口播',
      captionList: '全部字幕',
      reuseSource: '用原片添加素材', reuseHint: '已复用原片。添加素材后生成新任务，原成片不变。仅使用这次选择的素材和设置。', needPersonal: '请先添加素材。',
      personalTitle: '我的素材（可选）', addPersonal: '＋ 添加素材', removePersonal: '移除',
      personalHelp: 'JPG、PNG 或 MP4，最多 8 个，单个 20 MB，合计 50 MB。填写口播原词，用逗号分隔。留空先匹配文件名。每份素材最多 3 秒，视频静音。',
      visionToggle: '文件名没匹配时，在本机识别画面', visionHint: '不确定就跳过。手填关键词的素材只按关键词匹配。',
      visionSummary: '我的素材 · 已匹配 {used} / {total}', visionPlanned: '拟使用',
      vision_manual: '手填关键词', vision_filename: '文件名', vision_visual: '画面识别为「{label}」',
      visionCue: '口播「{term}」', vision_no_match: '口播里没找到对应词', vision_no_slot: '没有合适的展示时段',
      vision_unavailable: '本机视觉模型不可用，可手填关键词', vision_unreadable: '无法读取画面',
      vision_uncertain: '画面识别不确定，已跳过', vision_pending: '尚未识别画面', vision_disabled: '已手动停用',
      personalPlaceholder: '可留空，例如 帐篷、露营', personalLimit: '请检查素材格式、数量和大小。', personalUnused: '未使用', personalUsed: '已使用',
      documentTitle: '帧语工坊 · 本地 AI 创作平台', skipToContent: '跳到主要内容', primaryNavigation: '主导航', closeNavigation: '关闭导航', openNavigation: '打开导航',
      brandName: '帧语工坊', brandTagline: 'LOCAL AI STUDIO', localRunning: '本地运行', localData: '数据保存在本机', platformLabel: 'AI 视频与内容创作平台', languageLabel: '界面语言',
      navWorkspace: '工作空间', navHome: '创作首页', navTools: '功能工具', navManagement: '任务与设置', navTasks: '最近任务', navSettings: '设置',
      pageHomeTitle: '创作工作台', pageHomeDescription: '在本机完成从素材到成片的 AI 创作流程。', pageToolTitle: '语义视频动画', pageToolDescription: '上传口播原片，生成语义画面与动态包装。', pageTasksTitle: '最近任务', pageTasksDescription: '继续本机已有任务，查看真实处理状态。', pageSettingsTitle: '设置', pageSettingsDescription: '管理本地工作台的界面偏好。',
      homeEyebrow: '本地优先 · 创作工具箱', homeTitle: '让内容生产更专注，把繁琐流程交给本地 AI。', homeDescription: '从口播视频的语义包装开始，在统一工作台中组织素材、处理任务和审核成片。', startCreating: '开始创作', viewTasks: '查看最近任务',
      toolboxEyebrow: '创作工具', toolboxTitle: '从一个成熟模块开始', toolboxDescription: '功能目录由配置驱动，后续模块可在同一平台外壳中扩展。', available: '可用', planned: '规划中', openTool: '打开工作台', notAvailable: '尚未开放', availableNow: '已可使用',
      semanticToolName: '语义视频动画', semanticToolSummary: '口播转写、语义规划、动态字幕、视觉素材与成片审核。', scriptToolName: '内容脚本助手', scriptToolSummary: '围绕选题、结构和口播表达组织创作脚本。', assetToolName: '内容素材整理', assetToolSummary: '在本机整理创作素材、来源和使用记录。',
      continueEyebrow: '快速继续', continueTitle: '最近任务', viewAll: '查看全部', noRecentTask: '还没有本机任务。创建第一个语义视频后，可从这里快速继续。', continueTask: '继续任务', recentSemanticTask: '语义视频动画任务',
      privacyEyebrow: '本地优先', privacyTitle: '创作素材留在你的电脑上', privacyDescription: '任务文件、转写和成片保存在本机存储目录。只有在你选择外部素材源时，相关搜索才会访问对应服务。',
      semanticTitle: '语义视频动画', semanticDescription: '识别口播内容，生成动态字幕、语义画面和知识型视觉包装。', newCreation: '新建创作', workflowSteps: '创作步骤', stepUpload: '上传素材', stepUploadHint: '选择视频与处理方式', stepProcess: '本地处理', stepProcessHint: '转写、规划与渲染', stepReview: '预览审核', stepReviewHint: '检查成片与高级内容',
      readyTitle: '准备开始', ready: '请选择一个 MP4 视频开始处理。', sourceEyebrow: '第一步', uploadTitle: '添加口播原片', uploadDescription: '支持最大 100 MB 的 MP4 文件。素材将保存在本地任务目录。', dropTitle: '拖放视频到这里，或点击选择', noFileChosen: '尚未选择文件', dropHint: 'MP4 · 最大 100 MB', generationSettings: '生成设置', settingsHint: '推荐配置适合正式本地处理', workflowMode: '工作流模式', workflowStandard: '标准工作流（稳定）', workflowAgent: 'Agent 工作流', directorInstruction: '导演指令（可选）', directorInstructionPlaceholder: '例如：前三秒更抓人，减少全屏素材', approvalPolicy: '审批策略', approvalNever: '无需审批', approvalOnRisk: '遇到风险时审批', approvalAlways: '始终审批', agentSettingsHelp: 'Agent 将按真实节点执行；导演指令只进入 Agent 状态，审批会在渲染前暂停。', processingMode: '处理模式', profileReal: '真实转写 + 规则规划', profileMock: 'Mock 测试文案', profileConfigured: '使用服务端环境变量', externalMedia: '素材来源', providerSmart: '智能匹配（仅本地）', providerKnowledge: '智能匹配（允许联网搜索）', providerWikimedia: '仅 Wikimedia Commons', providerPexels: 'Pexels（需要 API Key）', providerMock: '本地原创信息图', providerManual: '仅人工候选 URL', settingPrivacyNote: '智能匹配先用你上传的素材，再查本地图库。允许联网后，缺图时才搜索外部素材。仍未匹配时使用信息图。', uploadButton: '上传并开始生成', invalidFile: '请选择有效的 MP4 文件。',
      processingEyebrow: '任务进行中', processingTitle: '正在本地生成视频', taskProgress: '任务进度', processCreated: '任务已创建', processTranscribe: '转写与语义规划', processRender: '动画渲染与合成', processComplete: '质量检查完成', cancelTask: '取消任务', agentExecutionEyebrow: '真实执行状态', agentExecutionTitle: 'Agent 节点轨迹', agentExecutionHelp: '状态直接来自持久工作流的 SSE 节点事件，不使用估算百分比。', agentRetries: '重试 {count} 次', nodeStatusNotStarted: '未开始', nodeStatusStarted: '执行中', nodeStatusResumed: '已恢复', nodeStatusCompleted: '已完成', nodeStatusFailed: '失败', node_upload_probe: '上传与探测', node_audio_asr: '音频与转写', node_correction: '转写校正', node_planning: '语义规划', node_validation: '计划校验', node_render: '动画渲染', node_quality: '质量检查', node_complete: '完成任务',
      resultEyebrow: '生成完成', resultTitle: '成片已准备好', resultDescription: '先检查播放效果，再进入下方高级审核区调整转写、动画或素材。', downloadResult: '下载成片', summaryTitle: '本地生成完成', summaryDescription: '成片已通过技术质量检查，可下载或继续审核。', durationLabel: '时长', resolutionLabel: '分辨率', taskLabel: '任务编号', secondsUnit: '秒',
      advancedEyebrow: '高级审核', advancedTitle: '检查并微调生成内容', advancedDescription: '这些内容不会占据初始创作界面，仅在成片完成后按需展开。', reviewTabs: '审核内容', transcriptTab: '转写文本', planTab: '动画计划', mediaTab: '素材审核', evidenceTab: '知识证据', agentTraceTab: 'Agent 轨迹', activityTab: '任务记录', transcriptTitle: '逐句校对字幕', transcriptHelp: '修改字幕后会重新提炼标题。若同时手动修改分镜，将保留你编辑的计划。', planTitle: '调整动画文字', planHelp: '对照原话编辑上屏文字。涉及时间轴和资料引用的标签需与原文一致。', evidenceTitle: '知识证据与引用', evidenceHelp: '显示 Agent 采用的本地知识片段、来源和实时索引状态；失效引用不能进入审批或重渲染。', evidenceValid: '全部引用有效（{count}）', evidenceInvalid: '存在失效引用（{count}）', evidenceEmpty: '本计划没有采用知识证据，事实视觉会安全降级。', evidenceSource: '来源：{source}', evidenceCitedBy: '引用动画：{animations}', evidenceStatus: '索引状态：{status}', agentTraceTitle: 'Agent 审计摘要', agentTraceHelp: '仅展示节点、工具、重试、耗时和结构化错误，不展示内部思维链或内容正文。', traceStatus: '状态：{status}', tracePlanner: '规划器：{planner}', traceRetries: '重试：{count}', traceEntry: '{node} · {type} · {status}', traceDuration: '耗时 {duration} ms', traceViolations: '问题：{codes}', noAgentTrace: 'Agent Trace 尚未生成。',
      approvalEyebrow: '需要人工决策', approvalTitle: '确认字幕与分镜', approvalHelp: '核对口播与上屏文字。改字幕后请同时检查标题，两处修改会一起保存。', approvalPlanLabel: '动画分镜', approvePlan: '批准并继续', editPlan: '保存修改并继续', rejectPlan: '拒绝任务', approvalReasonFallback: '该计划需要人工确认。', approval_reason_policy_always: '你选择了在生成前确认内容。', approval_reason_plan_repair_exhausted: '自动生成的分镜无法安全使用，请核对字幕后重新规划。', approval_reason_media_relevance_unverified: '外部素材与内容的相关性尚未由审核者确认。', approval_reason_external_media_rights_review: '外部素材来源与权利信息需要人工审核。', approvalSubmittingTitle: '正在提交审批', approvalSubmitting: '正在保存人工决策…', approvalResumingTitle: '正在恢复 Agent', approvalResuming: '决策已保存，Agent 将从渲染节点继续。', approvalFailedTitle: '审批失败', approvalFailed: '无法提交审批：{message}', rejectedTitle: '任务已拒绝', event_rejected: '人工已拒绝该计划，任务不会进入渲染。', awaitingApprovalTitle: '等待人工审批', event_awaiting_approval: 'Agent 已在渲染前暂停，请审核下方计划。', event_approved: '计划已批准，准备从 Checkpoint 恢复。', event_edited: '修改后的计划已通过校验，准备恢复。', event_resumed: 'Agent 已从持久 Checkpoint 恢复。',
      planPatchTab: '自然语言修改', planPatchTitle: '自然语言计划修改', planPatchHelp: '先预览强类型逐项修改；批准不会改变正式计划，只有应用后才会重新校验和渲染。', planTimelineLabel: '动画时间轴', planPatchInstruction: '修改指令', planPatchPlaceholder: '例如：前三秒更抓人，减少全屏素材', previewPlanPatch: '预览修改', approveSelectedPatch: '批准选中项', rejectPatch: '拒绝本次修改', applyPatch: '应用并重新渲染', undoPatch: '撤销最近修改', patchBefore: '修改前', patchAfter: '修改后', patchReason: '原因：{reason} · 置信度 {confidence}', patchEmpty: '输入一条导演修改指令以生成逐项预览。', patchPreviewed: '修改预览已生成，正式计划尚未改变。', patchApproved: '选中修改已批准，正式计划仍未改变。', patchRejected: '本次修改已拒绝。', patchRendering: '修改已应用，正在重新渲染。', patchUndone: '最近一次修改已撤销，正在恢复上一版本。',
      reviewTitle: '外部 B-roll 素材审核', reviewNote: '外部素材仅用于效果验证原型。商业发布前必须人工审核来源、权利、准确性和适用性。', searchQueryLabel: '搜索词', searchPlaceholder: '例如：supermarket product', mediaTypeLabel: '类型', imageKind: '图片', videoKind: '视频', searchButton: '搜索素材', manualUrlLabel: '人工候选 URL', manualUrlPlaceholder: 'https://...', addManualButton: '添加候选', activityTitle: '任务事件', activityHelp: '记录当前浏览器会话中收到的创建、处理、渲染和审核状态。', replanNote: '修改字幕会重新生成分镜。若同时修改了分镜，将保留手动编辑的计划。', saveReview: '保存修改并重新渲染',
      tasksEyebrow: '本机任务', tasksTitle: '最近任务', tasksDescription: '这里仅显示此浏览器在本机创建或恢复过的真实任务，不生成示例数据。', restoreTitle: '恢复已有任务', restoreDescription: '输入本机任务编号，可重新打开仍保存在 storage 目录中的任务。', taskIdPlaceholder: '任务编号', restoreButton: '恢复任务', restoringTask: '正在查找本机任务…', restoreFailed: '无法恢复该任务：{message}', noTasks: '没有可显示的最近任务。', openTask: '打开任务', unknownFile: '未记录文件名', unavailableTask: '任务已不在本机存储中',
      settingsEyebrow: '平台设置', settingsTitle: '设置', settingsDescription: '当前仅提供与本地工作台真实能力相关的偏好。', interfaceLanguage: '界面语言', interfaceLanguageDescription: '语言偏好会保存在浏览器中，刷新后继续生效。', storageTitle: '本地数据', storageDescription: '成片通过检查后自动清除动画图层。手动清理仅删除已结束任务的临时图层，以及成功任务提取的音频和渲染参数。保留原片、素材、字幕、分镜和成片。', localStorageActive: '本地存储已启用',
      statusPending: '等待处理', statusProcessing: '正在处理', statusRendering: '正在渲染', statusAwaitingApproval: '等待审批', statusRejected: '已拒绝', statusCompleted: '已完成', statusFailed: '失败', statusCancelled: '已取消', statusUnavailable: '不可用',
      uploadingTitle: '正在上传', uploading: '正在把视频保存到本机任务目录…', uploadFailedTitle: '上传失败', uploadFailed: '上传失败：{message}', taskCreatedTitle: '任务已创建', event_created: '任务已创建，正在等待本地处理。', processingStatusTitle: '正在分析内容', event_processing: '正在提取音频、转写语音并进行语义规划…', renderingStatusTitle: '正在合成成片', event_rendering: '正在生成动画并合成视频…', event_review_rendering: '正在根据审核修改重新渲染…', cancelRequestedTitle: '正在取消', event_cancel_requested: '已请求取消任务，正在等待当前安全步骤结束。', completedTitle: '处理完成', completed: '处理完成：{seconds} 秒，{width} × {height}。', failedTitle: '任务失败', event_failed: '任务失败：{message}', cancelledTitle: '任务已取消', event_cancelled: '任务已取消。你可以重新选择素材开始。', cancelFailed: '无法取消任务：{message}', taskLoadFailed: '无法加载任务。', downloadFallback: '{message}\n视频已可下载，但无法加载转写文本和动画计划：{error}',
      validatingReviewTitle: '正在保存审核', validatingReview: '正在校验修改并重新渲染…', reviewFailedTitle: '审核失败', reviewFailed: '审核重渲染失败：{message}', replanned: '已根据修改后的转写重建动画计划，正在渲染…', searchingTitle: '正在搜索素材', searching: '正在搜索外部 B-roll 候选…', searchFailedTitle: '素材搜索失败', searchFailed: '素材搜索失败：{message}', foundCandidatesTitle: '候选已更新', foundCandidates: '找到 {count} 个候选。选择素材后保存审核修改。', manualFailed: '添加人工候选失败：{message}', manualVisual: '人工素材', unknownError: '未知错误', invalidJson: 'JSON 格式无效：{message}',
      chooseTarget: '替换 B-roll 前，请先选择要应用的语义画面。', selectedCandidateTitle: '已选择候选', selectedCandidate: '已选择“{title}”。保存审核修改后会下载并渲染任务内副本。', brollDisabledTitle: '素材已更新', brollDisabled: '已禁用该 B-roll。保存审核修改后重新渲染。', generatedOriginal: '本地原创信息图', pendingSelection: '等待选择或渲染', disabled: '已禁用', disable: '禁用', enable: '启用', useFor: '用于：{title}', useThis: '使用此素材', imageAsset: '外部图片', videoAsset: '外部视频', sourceLink: '查看来源', noMediaVisuals: '当前动画计划没有 B-roll 画面。', noCandidates: '尚未搜索或添加候选素材。',
      event_created_label: '创建任务', event_processing_label: '内容处理', event_rendering_label: '动画渲染', event_review_rendering_label: '审核重渲染', event_cancel_requested_label: '请求取消', event_agent_node_label: 'Agent 节点', event_awaiting_approval_label: '等待审批', event_approved_label: '计划已批准', event_edited_label: '计划已编辑', event_resumed_label: 'Agent 已恢复', event_rejected_label: '计划已拒绝', event_completed_label: '处理完成', event_failed_label: '任务失败', event_cancelled_label: '任务取消', eventGeneric: '任务状态更新',
    },
    en: {
      profileAI: 'Local AI script review', aiHelp: 'A local model checks the script and suggests captions and highlights. Rules take over for outages or long scripts. Choose local graphics to stay offline.',
      ai_applied: 'Local AI review · {edits} caption edits · {titles} titles selected',
      ai_too_long: 'Over 4,000 characters or 120 segments. Rules processed the whole script.', ai_unavailable: 'Local AI is offline or timed out. Rules were used.',
      ai_invalid: 'Invalid model reply. Rules were used.', ai_no_suggestions: 'No accepted AI suggestions. Rule results retained.',
      aiRemoved: 'Removed', aiChanges: 'Review local AI corrections',
      verifiedScene: 'Based on spoken words. Check these labels against the captions.',
      advancedData: 'Developer options',
      captionNote: 'Corrections keep the timing. Edit titles separately.',
      rebuildScenes: 'Build scenes from captions',
      reviewRetry: 'Check the spoken timeline labels, references and text length.',
      reviewInvalid: 'Fill in missing text or shorten long entries.',
      retryRender: 'Render again with saved captions and scenes', manageStorage: 'Manage storage', retryStarted: 'Rendering again with your original video, captions and scenes.',
      retryHint: 'You can render again with the saved captions and scenes.', failureHelp: 'Check the original video and local services before trying again.',
      cleanFiles: 'Clean temporary files', refreshStorage: 'Refresh', storageChecking: 'Checking disk space…', storageCleaning: 'Removing temporary files…',
      storageStats: '{free} free of {total}\n{size} recoverable across {count} files',
      storageDone: 'Removed {count} files and freed {size}. Skipped {skipped} files.', storageError: 'Storage operation failed. {message}',
      pageAuto: 'Automatic full-screen text', pageHelp: 'Cut to type for selected chapters, contrasts or key points. Keep narration and captions. Adjust each scene in review.',
      pageTitle: 'Full-screen text', pageActive: 'Keep audio and captions while hiding the footage', pageOff: 'Text over footage',
      pageLong: 'Shorten the title to 16 characters or the quote to 48 characters.',
      motionStyle: 'Motion style', style_minimal: 'Minimal', style_sketch: 'Sketch',
      personalScene: 'Your footage keeps the original narration and captions.',
      copyItem: 'Item {i}',
      quoteBody: 'Body',
      subtitle_only: 'Captions only',
      info_graphic: 'Graphic',
      flow: 'Steps',
      number_list: 'List',
      comparison: 'Comparison',
      timeline: 'Timeline',
      quote_card: 'Quote',
      media_visual: 'Cutaway',
      keyword_pop: 'Highlight',
      copyTitle: 'Display text',
      spokenLine: 'Speech',
      captionList: 'All captions',
      reuseSource: 'Reuse source with new files', reuseHint: 'Using the original clip. A new task will use only these files and settings. The old result is preserved.', needPersonal: 'Add at least one file.',
      personalTitle: 'My footage (optional)', addPersonal: '+ Add files', removePersonal: 'Remove',
      personalHelp: 'Up to 8 JPG, PNG or MP4 files. 20 MB each, 50 MB total. Enter exact spoken terms separated by commas. Leave blank to try the filename first. Each insert lasts up to 3 seconds, muted.',
      visionToggle: 'Identify visuals locally if the filename does not match', visionHint: 'Uncertain matches are skipped. Manual keywords always override automatic matching.',
      visionSummary: 'My footage · {used} of {total} matched', visionPlanned: 'Planned',
      vision_manual: 'Manual keywords', vision_filename: 'Filename', vision_visual: 'Detected “{label}”',
      visionCue: 'Spoken cue “{term}”', vision_no_match: 'No matching words in the narration', vision_no_slot: 'No suitable time slot',
      vision_unavailable: 'Local vision unavailable. Try manual keywords.', vision_unreadable: 'Could not read the footage',
      vision_uncertain: 'Skipped because the visual match was uncertain', vision_pending: 'Not analyzed yet', vision_disabled: 'Disabled in review',
      personalPlaceholder: 'Spoken terms, e.g. travel, beach', personalLimit: 'Check file types, count and total size.', personalUnused: 'Unused', personalUsed: 'Used',
      documentTitle: 'Frame Studio · Local AI Creation Platform', skipToContent: 'Skip to main content', primaryNavigation: 'Primary navigation', closeNavigation: 'Close navigation', openNavigation: 'Open navigation',
      brandName: 'Frame Studio', brandTagline: 'LOCAL AI STUDIO', localRunning: 'Running locally', localData: 'Data stays on this device', platformLabel: 'AI video and content creation platform', languageLabel: 'Language',
      navWorkspace: 'Workspace', navHome: 'Creation home', navTools: 'Tools', navManagement: 'Tasks and settings', navTasks: 'Recent tasks', navSettings: 'Settings',
      pageHomeTitle: 'Workspace', pageHomeDescription: 'Take local AI workflows from source media to finished output.', pageToolTitle: 'Semantic video', pageToolDescription: 'Turn talking-head footage into semantically enhanced video.', pageTasksTitle: 'Recent tasks', pageTasksDescription: 'Continue real tasks stored on this device.', pageSettingsTitle: 'Settings', pageSettingsDescription: 'Manage preferences for the local workspace.',
      homeEyebrow: 'Local first · Creative toolkit', homeTitle: 'Focus on the story. Let local AI handle the production steps.', homeDescription: 'Start with semantic enhancement for talking-head videos, then organize sources, processing, and review in one workspace.', startCreating: 'Start creating', viewTasks: 'View recent tasks',
      toolboxEyebrow: 'Creative tools', toolboxTitle: 'Start with one production-ready module', toolboxDescription: 'The tool catalog is configuration-driven, ready for future modules in the same shell.', available: 'Available', planned: 'Planned', openTool: 'Open workspace', notAvailable: 'Not available yet', availableNow: 'Available now',
      semanticToolName: 'Semantic video animation', semanticToolSummary: 'Transcription, semantic planning, dynamic captions, visual media, and final review.', scriptToolName: 'Content script assistant', scriptToolSummary: 'Plan topics, structure, and spoken delivery for future productions.', assetToolName: 'Content asset organizer', assetToolSummary: 'Organize local creative assets, sources, and usage records.',
      continueEyebrow: 'Quick continue', continueTitle: 'Recent task', viewAll: 'View all', noRecentTask: 'No local tasks yet. Create your first semantic video to continue it here.', continueTask: 'Continue task', recentSemanticTask: 'Semantic video task',
      privacyEyebrow: 'Local first', privacyTitle: 'Your creative material stays on your computer', privacyDescription: 'Task files, transcripts, and results live in local storage. Requests leave the device only when you choose an external media provider.',
      semanticTitle: 'Semantic video animation', semanticDescription: 'Understand spoken content and generate dynamic captions, semantic visuals, and knowledge-style packaging.', newCreation: 'New creation', workflowSteps: 'Creation steps', stepUpload: 'Upload source', stepUploadHint: 'Choose video and settings', stepProcess: 'Local processing', stepProcessHint: 'Transcribe, plan, and render', stepReview: 'Preview and review', stepReviewHint: 'Inspect output and advanced data',
      readyTitle: 'Ready to begin', ready: 'Choose an MP4 video to begin processing.', sourceEyebrow: 'Step one', uploadTitle: 'Add talking-head footage', uploadDescription: 'Supports MP4 files up to 100 MB. The source stays in the local task directory.', dropTitle: 'Drop a video here, or click to choose', noFileChosen: 'No file selected', dropHint: 'MP4 · Up to 100 MB', generationSettings: 'Generation settings', settingsHint: 'Recommended defaults suit full local processing', workflowMode: 'Workflow mode', workflowStandard: 'Standard workflow (Stable)', workflowAgent: 'Agent workflow', directorInstruction: 'Director instruction (Optional)', directorInstructionPlaceholder: 'e.g. Make the first three seconds stronger and reduce full-screen media', approvalPolicy: 'Approval policy', approvalNever: 'Never require approval', approvalOnRisk: 'Require approval on risk', approvalAlways: 'Always require approval', agentSettingsHelp: 'Agent runs on real workflow nodes. Director instructions stay Agent-only, and approval pauses before rendering.', processingMode: 'Processing mode', profileReal: 'Real transcription + rule-based planning', profileMock: 'Mock test transcript', profileConfigured: 'Use server environment settings', externalMedia: 'Media source', providerSmart: 'Smart match (local only)', providerKnowledge: 'Smart match (allow online search)', providerWikimedia: 'Wikimedia Commons only', providerPexels: 'Pexels (API key required)', providerMock: 'Local original infographic', providerManual: 'Manual candidate URLs only', settingPrivacyNote: 'Smart matching checks uploads, then the local library. Online search is optional. Unmatched scenes use an infographic.', uploadButton: 'Upload and generate', invalidFile: 'Choose a valid MP4 file.',
      processingEyebrow: 'Task in progress', processingTitle: 'Generating video locally', taskProgress: 'Task progress', processCreated: 'Task created', processTranscribe: 'Transcription and planning', processRender: 'Animation and compositing', processComplete: 'Quality check complete', cancelTask: 'Cancel task', agentExecutionEyebrow: 'Real execution state', agentExecutionTitle: 'Agent node trace', agentExecutionHelp: 'States come directly from persistent-workflow SSE node events; no estimated percentage is used.', agentRetries: '{count} retries', nodeStatusNotStarted: 'Not started', nodeStatusStarted: 'Running', nodeStatusResumed: 'Resumed', nodeStatusCompleted: 'Completed', nodeStatusFailed: 'Failed', node_upload_probe: 'Upload and probe', node_audio_asr: 'Audio and ASR', node_correction: 'Transcript correction', node_planning: 'Semantic planning', node_validation: 'Plan validation', node_render: 'Animation render', node_quality: 'Quality check', node_complete: 'Complete task',
      resultEyebrow: 'Generation complete', resultTitle: 'Your video is ready', resultDescription: 'Review playback first, then use the advanced area below to adjust the transcript, animation, or media.', downloadResult: 'Download video', summaryTitle: 'Generated locally', summaryDescription: 'The result passed technical quality checks and is ready to download or review.', durationLabel: 'Duration', resolutionLabel: 'Resolution', taskLabel: 'Task ID', secondsUnit: 'sec',
      advancedEyebrow: 'Advanced review', advancedTitle: 'Inspect and refine generated content', advancedDescription: 'Advanced data stays out of the initial workflow and appears only after the result is ready.', reviewTabs: 'Review content', transcriptTab: 'Transcript', planTab: 'Animation plan', mediaTab: 'Media review', evidenceTab: 'Evidence', agentTraceTab: 'Agent trace', activityTab: 'Task activity', transcriptTitle: 'Edit captions', transcriptHelp: 'Caption changes refresh titles unless you also edit the scene plan.', planTitle: 'Edit on-screen text', planHelp: 'Edit display text alongside the spoken words. Timelines and referenced labels must match their source.', evidenceTitle: 'Knowledge evidence and citations', evidenceHelp: 'Shows local knowledge excerpts, sources, and live index status used by the Agent. Invalid citations cannot pass approval or re-render.', evidenceValid: 'All citations are valid ({count})', evidenceInvalid: 'Invalid citations found ({count})', evidenceEmpty: 'This plan uses no knowledge evidence; factual visuals are safely downgraded.', evidenceSource: 'Source: {source}', evidenceCitedBy: 'Cited by: {animations}', evidenceStatus: 'Index status: {status}', agentTraceTitle: 'Agent audit summary', agentTraceHelp: 'Shows nodes, tools, retries, durations, and structured errors only—never private chain of thought or content bodies.', traceStatus: 'Status: {status}', tracePlanner: 'Planner: {planner}', traceRetries: 'Retries: {count}', traceEntry: '{node} · {type} · {status}', traceDuration: 'Duration {duration} ms', traceViolations: 'Issues: {codes}', noAgentTrace: 'Agent Trace is not available yet.',
      approvalEyebrow: 'Human decision required', approvalTitle: 'Review captions and scenes', approvalHelp: 'Check captions and on-screen titles separately. Both edits are saved together.', approvalPlanLabel: 'Scenes', approvePlan: 'Approve and continue', editPlan: 'Save changes and continue', rejectPlan: 'Reject task', approvalReasonFallback: 'This plan requires human confirmation.', approval_reason_policy_always: 'You chose to review before rendering.', approval_reason_plan_repair_exhausted: 'The generated scenes need to be rebuilt. Review the captions first.', approval_reason_media_relevance_unverified: 'External media relevance has not been confirmed by a reviewer.', approval_reason_external_media_rights_review: 'External media source and rights information requires human review.', approvalSubmittingTitle: 'Submitting approval', approvalSubmitting: 'Saving the human decision…', approvalResumingTitle: 'Resuming Agent', approvalResuming: 'Decision saved. The Agent will continue from the render node.', approvalFailedTitle: 'Approval failed', approvalFailed: 'Could not submit approval: {message}', rejectedTitle: 'Task rejected', event_rejected: 'A reviewer rejected the plan, so the task will not render.', awaitingApprovalTitle: 'Awaiting human approval', event_awaiting_approval: 'The Agent paused before render. Review the plan below.', event_approved: 'Plan approved and ready to resume from checkpoint.', event_edited: 'The edited plan passed validation and is ready to resume.', event_resumed: 'The Agent resumed from its durable checkpoint.',
      planPatchTab: 'Natural-language edit', planPatchTitle: 'Natural-language plan edit', planPatchHelp: 'Preview typed changes item by item. Approval does not change the formal plan; Apply revalidates and renders it.', planTimelineLabel: 'Animation timeline', planPatchInstruction: 'Edit instruction', planPatchPlaceholder: 'e.g. Make the first three seconds stronger and reduce full-screen media', previewPlanPatch: 'Preview changes', approveSelectedPatch: 'Approve selected', rejectPatch: 'Reject patch', applyPatch: 'Apply and re-render', undoPatch: 'Undo latest edit', patchBefore: 'Before', patchAfter: 'After', patchReason: 'Reason: {reason} · confidence {confidence}', patchEmpty: 'Enter a director edit instruction to generate an itemized preview.', patchPreviewed: 'Patch preview created; the formal plan is unchanged.', patchApproved: 'Selected changes approved; the formal plan is still unchanged.', patchRejected: 'The patch was rejected.', patchRendering: 'The patch was applied and is re-rendering.', patchUndone: 'The latest edit was undone and the previous version is rendering.',
      reviewTitle: 'External B-roll review', reviewNote: 'External material is an effect-validation prototype only. Review source, rights, accuracy, and suitability before commercial publication.', searchQueryLabel: 'Search query', searchPlaceholder: 'e.g. supermarket product', mediaTypeLabel: 'Type', imageKind: 'Image', videoKind: 'Video', searchButton: 'Search media', manualUrlLabel: 'Manual candidate URL', manualUrlPlaceholder: 'https://...', addManualButton: 'Add candidate', activityTitle: 'Task events', activityHelp: 'Events received by this browser session for creation, processing, rendering, and review.', replanNote: 'Caption changes regenerate scenes unless you also edit the scene plan.', saveReview: 'Save edits and re-render',
      tasksEyebrow: 'On-device tasks', tasksTitle: 'Recent tasks', tasksDescription: 'Only real tasks created or restored by this browser are shown. No sample data is generated.', restoreTitle: 'Restore an existing task', restoreDescription: 'Enter a local task ID to reopen a task that still exists in the storage directory.', taskIdPlaceholder: 'Task ID', restoreButton: 'Restore task', restoringTask: 'Looking for the local task…', restoreFailed: 'Could not restore this task: {message}', noTasks: 'No recent tasks to show.', openTask: 'Open task', unknownFile: 'Filename not recorded', unavailableTask: 'Task is no longer available in local storage',
      settingsEyebrow: 'Platform settings', settingsTitle: 'Settings', settingsDescription: 'Only preferences backed by real local workspace capabilities are shown.', interfaceLanguage: 'Interface language', interfaceLanguageDescription: 'The language preference is stored in this browser and persists after refresh.', storageTitle: 'Local data', storageDescription: 'Verified exports automatically shed their temporary overlays. Cleanup removes leftover overlays from finished tasks and extracted audio and render settings from successful tasks. Originals, assets, captions, scenes and exports stay on this device.', localStorageActive: 'Local storage enabled',
      statusPending: 'Pending', statusProcessing: 'Processing', statusRendering: 'Rendering', statusAwaitingApproval: 'Awaiting approval', statusRejected: 'Rejected', statusCompleted: 'Completed', statusFailed: 'Failed', statusCancelled: 'Cancelled', statusUnavailable: 'Unavailable',
      uploadingTitle: 'Uploading', uploading: 'Saving the video to the local task directory…', uploadFailedTitle: 'Upload failed', uploadFailed: 'Upload failed: {message}', taskCreatedTitle: 'Task created', event_created: 'Task created and waiting for local processing.', processingStatusTitle: 'Analyzing content', event_processing: 'Extracting audio, transcribing speech, and planning semantic visuals…', renderingStatusTitle: 'Compositing video', event_rendering: 'Rendering animation and compositing the final video…', event_review_rendering: 'Re-rendering the reviewed changes…', cancelRequestedTitle: 'Cancelling', event_cancel_requested: 'Cancellation requested. Waiting for the current safe step to finish.', completedTitle: 'Processing complete', completed: 'Completed: {seconds} seconds, {width} × {height}.', failedTitle: 'Task failed', event_failed: 'Task failed: {message}', cancelledTitle: 'Task cancelled', event_cancelled: 'Task cancelled. You can choose another source and start again.', cancelFailed: 'Could not cancel the task: {message}', taskLoadFailed: 'Could not load the task.', downloadFallback: '{message}\nThe video is downloadable, but the transcript and plan could not be loaded: {error}',
      validatingReviewTitle: 'Saving review', validatingReview: 'Validating edits and re-rendering…', reviewFailedTitle: 'Review failed', reviewFailed: 'Review re-render failed: {message}', replanned: 'The animation plan was rebuilt from the edited transcript; rendering now…', searchingTitle: 'Searching media', searching: 'Searching external B-roll candidates…', searchFailedTitle: 'Media search failed', searchFailed: 'Media search failed: {message}', foundCandidatesTitle: 'Candidates updated', foundCandidates: 'Found {count} candidates. Choose one, then save review edits.', manualFailed: 'Could not add the manual candidate: {message}', manualVisual: 'manual visual', unknownError: 'Unknown error', invalidJson: 'Invalid JSON: {message}',
      chooseTarget: 'Choose a target visual before replacing its B-roll.', selectedCandidateTitle: 'Candidate selected', selectedCandidate: 'Selected “{title}”. Saving the review will download and render the task-local copy.', brollDisabledTitle: 'Media updated', brollDisabled: 'B-roll disabled. Save review edits to re-render.', generatedOriginal: 'Generated original', pendingSelection: 'Pending selection or render', disabled: 'Disabled', disable: 'Disable', enable: 'Enable', useFor: 'Use for: {title}', useThis: 'Use this media', imageAsset: 'external image', videoAsset: 'external video', sourceLink: 'View source', noMediaVisuals: 'The current animation plan has no B-roll visuals.', noCandidates: 'No candidates have been searched or added yet.',
      event_created_label: 'Task created', event_processing_label: 'Content processing', event_rendering_label: 'Animation render', event_review_rendering_label: 'Review re-render', event_cancel_requested_label: 'Cancellation requested', event_agent_node_label: 'Agent node', event_awaiting_approval_label: 'Awaiting approval', event_approved_label: 'Plan approved', event_edited_label: 'Plan edited', event_resumed_label: 'Agent resumed', event_rejected_label: 'Plan rejected', event_completed_label: 'Processing complete', event_failed_label: 'Task failed', event_cancelled_label: 'Task cancelled', eventGeneric: 'Task status updated',
    },
  };

  translations['zh-CN'].settingPrivacyNote = '智能匹配优先使用你上传的素材，再查本地图库。允许联网后才会搜索外部素材，找不到时使用信息图。选择 DeepSeek 规划时，校正后的转录与可选 Agent 指令会发送给 DeepSeek。';
  translations.en.settingPrivacyNote = 'Smart matching checks uploads, then the local library. Online search is optional. Unmatched scenes use an infographic. DeepSeek planning sends the corrected transcript and optional Agent instruction to DeepSeek.';

  window.APP_I18N = translations;

  const NAV_ITEMS = [
    {sectionKey: 'navWorkspace', labelKey: 'navHome', route: '#/home', icon: 'grid'},
    {labelKey: 'navTools', route: '#/tools/semantic-video', icon: 'spark'},
    {sectionKey: 'navManagement', labelKey: 'navTasks', route: '#/tasks', icon: 'clock'},
    {labelKey: 'navSettings', route: '#/settings', icon: 'settings'},
  ];

  const TOOL_CATALOG = [
    {id: 'semantic-video', nameKey: 'semanticToolName', summaryKey: 'semanticToolSummary', icon: 'video', route: '#/tools/semantic-video', available: true},
    {id: 'script-assistant', nameKey: 'scriptToolName', summaryKey: 'scriptToolSummary', icon: 'file', available: false},
    {id: 'asset-organizer', nameKey: 'assetToolName', summaryKey: 'assetToolSummary', icon: 'grid', available: false},
  ];

  window.APP_TOOL_CATALOG = TOOL_CATALOG;

  const ROUTES = {
    '#/home': {view: 'home', titleKey: 'pageHomeTitle', descriptionKey: 'pageHomeDescription'},
    '#/tools/semantic-video': {view: 'semantic-video', titleKey: 'pageToolTitle', descriptionKey: 'pageToolDescription'},
    '#/tasks': {view: 'tasks', titleKey: 'pageTasksTitle', descriptionKey: 'pageTasksDescription'},
    '#/settings': {view: 'settings', titleKey: 'pageSettingsTitle', descriptionKey: 'pageSettingsDescription'},
  };

  const AGENT_NODES = ['upload_probe', 'audio_asr', 'correction', 'planning', 'validation', 'render', 'quality', 'complete'];

  const STORAGE_KEYS = {
    language: 'semantic-video-language',
    currentTask: 'semantic-video-current-task',
    recentTasks: 'semantic-video-recent-tasks',
  };

  const $ = (selector) => document.querySelector(selector);
  const refs = {
    sidebar: $('#sidebar'), navScrim: $('#nav-scrim'), menuButton: $('#menu-button'), primaryNav: $('#primary-nav'),
    pageTitle: $('#page-title'), pageDescription: $('#page-description'), languageSelect: $('#language-select'), settingsLanguage: $('#settings-language'),
    toolGrid: $('#tool-grid'), homeRecent: $('#home-recent'),
    form: $('#upload-form'), input: $('#video-file'), dropZone: $('#drop-zone'), fileName: $('#file-name'), workflowMode: $('#workflow-mode'), agentUploadFields: $('#agent-upload-fields'), directorInstruction: $('#director-instruction'), directorCount: $('#director-count'), approvalPolicy: $('#approval-policy'), processingProfile: $('#processing-profile'), uploadMediaProvider: $('#upload-media-provider'), uploadButton: $('#upload-button'),
    statusBanner: $('#status-banner'), statusTitle: $('#status-title'), status: $('#status'), uploadPanel: $('#upload-panel'), processingPanel: $('#processing-panel'),
    progressBar: $('#progress-bar'), progressTrack: $('#standard-progress-track'), progressPercent: $('#progress-percent'), standardProcessingStages: $('#standard-processing-stages'), activeTaskId: $('#active-task-id'), cancelTask: $('#cancel-task'), newTaskButton: $('#new-task-button'),
    agentExecutionPanel: $('#agent-execution-panel'), agentNodeList: $('#agent-node-list'), agentRetryBadge: $('#agent-retry-badge'), approvalPanel: $('#approval-panel'), approvalReasons: $('#approval-reasons'), approvalEvidence: $('#approval-evidence'), approvalPlan: $('#approval-plan'), approvalError: $('#approval-error'), approvePlan: $('#approve-plan'), editPlan: $('#edit-plan'), rejectPlan: $('#reject-plan'),
    result: $('#result'), preview: $('#preview'), download: $('#download'), resultDuration: $('#result-duration'), resultResolution: $('#result-resolution'), resultTaskId: $('#result-task-id'),
    transcript: $('#transcript'), plan: $('#plan'), saveReview: $('#save-review'), mediaList: $('#media-list'), mediaQuery: $('#media-query'), mediaKind: $('#media-kind'), searchMedia: $('#search-media'), manualMediaUrl: $('#manual-media-url'), addManualMedia: $('#add-manual-media'), candidateList: $('#candidate-list'), evidenceSummary: $('#evidence-summary'), evidenceList: $('#evidence-list'), eventList: $('#event-list'), agentTraceSummary: $('#agent-trace-summary'), agentTraceList: $('#agent-trace-list'),
    planTimeline: $('#plan-timeline'), planPatchInstruction: $('#plan-patch-instruction'), previewPlanPatch: $('#preview-plan-patch'), planPatchList: $('#plan-patch-list'), approvePlanPatch: $('#approve-plan-patch'), rejectPlanPatch: $('#reject-plan-patch'), applyPlanPatch: $('#apply-plan-patch'), undoPlanPatch: $('#undo-plan-patch'),
    tasksList: $('#tasks-list'), restoreForm: $('#restore-form'), restoreTaskId: $('#restore-task-id'), restoreError: $('#restore-error'),
  };

  const state = {
    language: localStorage.getItem(STORAGE_KEYS.language) || 'zh-CN',
    taskId: localStorage.getItem(STORAGE_KEYS.currentTask) || null,
    currentTask: null,
    loadedTaskId: null,
    lastEventId: 0,
    events: [],
    candidates: [],
    agentNodes: Object.fromEntries(AGENT_NODES.map((node) => [node, {status: 'not_started'}])),
    agentTrace: null,
    evidence: null,
    approval: null,
    planPatch: null,
    eventSource: null,
    statusKey: 'ready',
    statusParams: {},
    statusTitleKey: 'readyTitle',
    statusTone: 'neutral',
    activeTab: 'transcript',
    previewVersion: 'stored',
    taskRenderToken: 0,
    route: null,
  };

  const pretty = (value) => JSON.stringify(value, null, 2);
  const t = (key, params = {}) => {
    const template = translations[state.language]?.[key] ?? translations['zh-CN'][key] ?? key;
    return Object.entries(params).reduce((value, [name, replacement]) => value.replaceAll(`{${name}}`, String(replacement)), template);
  };

  function svgIcon(id) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `#icon-${id}`);
    svg.append(use);
    return svg;
  }

  function renderNavigation() {
    refs.primaryNav.replaceChildren();
    NAV_ITEMS.forEach((item) => {
      if (item.sectionKey) {
        const label = document.createElement('div');
        label.className = 'nav-section-label';
        label.textContent = t(item.sectionKey);
        refs.primaryNav.append(label);
      }
      const link = document.createElement('a');
      link.className = 'nav-link';
      link.href = item.route;
      link.dataset.route = item.route;
      link.append(svgIcon(item.icon));
      const text = document.createElement('span');
      text.textContent = t(item.labelKey);
      link.append(text);
      refs.primaryNav.append(link);
    });
  }

  function renderToolCatalog() {
    refs.toolGrid.replaceChildren();
    TOOL_CATALOG.forEach((tool) => {
      const card = document.createElement(tool.available ? 'a' : 'article');
      card.className = `tool-card ${tool.available ? 'is-available' : 'is-planned'}`;
      if (tool.available) card.href = tool.route;
      else card.setAttribute('aria-disabled', 'true');
      const top = document.createElement('div');
      top.className = 'tool-card-top';
      const icon = document.createElement('span');
      icon.className = `feature-icon ${tool.available ? 'feature-icon-accent' : ''}`;
      icon.append(svgIcon(tool.icon));
      const badge = document.createElement('span');
      badge.className = 'tool-badge';
      badge.textContent = t(tool.available ? 'available' : 'planned');
      top.append(icon, badge);
      const title = document.createElement('h3');
      title.textContent = t(tool.nameKey);
      const summary = document.createElement('p');
      summary.textContent = t(tool.summaryKey);
      const footer = document.createElement('div');
      footer.className = 'tool-card-footer';
      const footerText = document.createElement('span');
      footerText.textContent = t(tool.available ? 'openTool' : 'notAvailable');
      footer.append(footerText, svgIcon(tool.available ? 'arrow' : 'clock'));
      card.append(top, title, summary, footer);
      refs.toolGrid.append(card);
    });
  }

  function setStatus(key, params = {}, options = {}) {
    state.statusKey = key;
    state.statusParams = params;
    state.statusTitleKey = options.titleKey || state.statusTitleKey || 'readyTitle';
    state.statusTone = options.tone || 'neutral';
    refs.statusTitle.textContent = t(state.statusTitleKey);
    refs.status.textContent = t(key, params);
    refs.statusBanner.dataset.tone = state.statusTone;
  }

  function isAgentTask() {
    return state.currentTask?.workflow_mode === 'agent';
  }

  function updateDirectorCount() {
    refs.directorCount.textContent = `${refs.directorInstruction.value.length} / 2000`;
  }

  function updateWorkflowModeUI(mode = refs.workflowMode.value) {
    const agent = mode === 'agent';
    refs.agentUploadFields.hidden = !agent;
    refs.progressPercent.hidden = agent;
    refs.progressTrack.hidden = agent;
    refs.standardProcessingStages.hidden = agent;
    refs.agentExecutionPanel.hidden = !agent || !state.taskId;
    document.querySelectorAll('[data-tab="agent"], [data-tab="evidence"], [data-tab="patch"]').forEach((tab) => { tab.hidden = !agent; });
    if (!agent) document.querySelectorAll('[data-tab-panel="agent"], [data-tab-panel="evidence"], [data-tab-panel="patch"]').forEach((panel) => { panel.hidden = true; });
    if (!agent && ['agent', 'evidence', 'patch'].includes(state.activeTab)) selectTab('transcript');
    if (agent) renderAgentExecution();
  }

  function resetAgentState() {
    state.agentNodes = Object.fromEntries(AGENT_NODES.map((node) => [node, {status: 'not_started'}]));
    state.agentTrace = null;
    state.evidence = null;
    state.approval = null;
    refs.approvalPanel.hidden = true;
    state.approvalDraft = null;
    refs.approvalPlan.replaceChildren();
    $('#approval-captions').replaceChildren();
    refs.approvalError.textContent = '';
    refs.approvalEvidence.replaceChildren();
    refs.evidenceSummary.replaceChildren();
    refs.evidenceList.replaceChildren();
    renderAgentExecution();
    renderAgentTrace();
  }

  function nodeStatusText(status) {
    const key = {not_started: 'nodeStatusNotStarted', started: 'nodeStatusStarted', resumed: 'nodeStatusResumed', completed: 'nodeStatusCompleted', failed: 'nodeStatusFailed'}[status] || 'nodeStatusNotStarted';
    return t(key);
  }

  function renderAgentExecution() {
    refs.agentNodeList.replaceChildren();
    AGENT_NODES.forEach((node) => {
      const detail = state.agentNodes[node] || {status: 'not_started'};
      const item = document.createElement('li');
      item.dataset.status = detail.status;
      const title = document.createElement('strong');
      title.textContent = t(`node_${node}`);
      const status = document.createElement('small');
      status.textContent = detail.error_category ? `${nodeStatusText(detail.status)} · ${detail.error_category}` : nodeStatusText(detail.status);
      item.append(title, status);
      refs.agentNodeList.append(item);
    });
    const retries = Number(state.agentTrace?.summary?.retry_count || 0);
    refs.agentRetryBadge.textContent = t('agentRetries', {count: retries});
    refs.agentRetryBadge.dataset.status = retries ? 'rendering' : 'pending';
  }

  function renderAgentTrace() {
    refs.agentTraceSummary.replaceChildren();
    refs.agentTraceList.replaceChildren();
    const trace = state.agentTrace;
    if (!trace) {
      const item = document.createElement('li');
      const copy = document.createElement('div');
      copy.textContent = t('noAgentTrace');
      item.append(document.createElement('span'), copy);
      refs.agentTraceList.append(item);
      return;
    }
    const chips = [
      t('traceStatus', {status: trace.summary?.status || 'running'}),
      t('traceRetries', {count: trace.summary?.retry_count || 0}),
      t('tracePlanner', {planner: trace.planner?.planner_id || trace.planner?.model_id || '—'}),
    ];
    chips.forEach((value) => {
      const chip = document.createElement('span');
      chip.className = 'trace-chip';
      chip.textContent = value;
      refs.agentTraceSummary.append(chip);
    });
    (trace.entries || []).forEach((entry) => {
      const item = document.createElement('li');
      const copy = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = t('traceEntry', {node: t(`node_${entry.node}`), type: entry.event_type, status: entry.status});
      copy.append(title);
      if (entry.duration_ms !== undefined) {
        const duration = document.createElement('small');
        duration.textContent = t('traceDuration', {duration: entry.duration_ms});
        copy.append(duration);
      }
      const codes = (entry.violations || []).map((item) => item.code).filter(Boolean);
      if (codes.length) {
        const violations = document.createElement('small');
        violations.textContent = t('traceViolations', {codes: [...new Set(codes)].join(', ')});
        copy.append(violations);
      }
      item.append(document.createElement('span'), copy);
      refs.agentTraceList.append(item);
    });
  }

  async function loadAgentTrace(id) {
    const response = await fetch(`/api/videos/${encodeURIComponent(id)}/agent-trace`);
    if (response.status === 404) return;
    if (!response.ok) throw new Error(await responseError(response));
    if (state.taskId !== id) return;
    state.agentTrace = await response.json();
    renderAgentExecution();
    renderAgentTrace();
  }

  function renderEvidenceCards(container, payload) {
    container.replaceChildren();
    if (!payload?.items?.length) {
      const empty = document.createElement('p');
      empty.className = 'evidence-empty';
      empty.textContent = t('evidenceEmpty');
      if (container !== refs.approvalEvidence) container.append(empty);
      return;
    }
    payload.items.forEach((evidence) => {
      const card = document.createElement('article');
      card.className = 'evidence-card';
      card.dataset.status = evidence.status || 'missing';
      const heading = document.createElement('div');
      heading.className = 'evidence-card-heading';
      const source = document.createElement('strong');
      source.textContent = t('evidenceSource', {source: evidence.source || '—'});
      const status = document.createElement('span');
      status.className = 'status-pill';
      status.dataset.status = evidence.status === 'valid' ? 'completed' : 'failed';
      status.textContent = t('evidenceStatus', {status: evidence.status || 'missing'});
      heading.append(source, status);
      const excerpt = document.createElement('p');
      excerpt.textContent = evidence.excerpt || '';
      const metadata = document.createElement('small');
      metadata.textContent = `${evidence.chunk_id} · ${t('evidenceCitedBy', {animations: (evidence.cited_by || []).join(', ') || '—'})}`;
      card.append(heading, excerpt);
      if (container !== refs.approvalEvidence) card.append(metadata);
      container.append(card);
    });
  }

  function renderEvidence() {
    refs.evidenceSummary.replaceChildren();
    const payload = state.evidence;
    if (payload) {
      const chip = document.createElement('span');
      chip.className = 'trace-chip';
      chip.textContent = t(payload.valid ? 'evidenceValid' : 'evidenceInvalid', {count: payload.count || 0});
      refs.evidenceSummary.append(chip);
    }
    renderEvidenceCards(refs.evidenceList, payload);
    if (!refs.approvalPanel.hidden) renderEvidenceCards(refs.approvalEvidence, payload);
  }

  async function loadEvidence(id) {
    const response = await fetch(`/api/videos/${encodeURIComponent(id)}/evidence`);
    if (response.status === 404) return;
    if (!response.ok) throw new Error(await responseError(response));
    if (state.taskId !== id) return;
    state.evidence = await response.json();
    renderEvidence();
  }

  function setApprovalButtonsDisabled(disabled) {
    [refs.approvePlan, refs.editPlan, refs.rejectPlan, $('#replan-scenes')].forEach((button) => { button.disabled = disabled; });
  }

  function timeRange(item) {
    const stamp = ms => Math.floor(ms / 60000) + ':' + ((ms % 60000) / 1000).toFixed(1).padStart(4, '0');
    return stamp(item.start_ms) + ' – ' + stamp(item.end_ms);
  }

  function sceneElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
  }

  function textField(parent, label, value, max, change) {
    const row = sceneElement('label', 'scene-field', label);
    const input = document.createElement('input');
    input.type = 'text';
    input.required = true;
    input.maxLength = Math.max(max, value.length);
    input.value = value;
    input.addEventListener('input', () => {
      input.setCustomValidity(input.value.trim() ? '' : t('reviewInvalid'));
      change(input.value.trim());
    });
    row.append(input);
    parent.append(row);
  }

  function drawCaptions(container, segments, onChange) {
    container.replaceChildren();
    segments.forEach((segment, i) => {
      textField(container, timeRange(segment), segment.text, 120, value => {
        segment.text = value;
        onChange(i);
      });
    });
  }

  // Exclude reserved footage (even if temporarily disabled) and word-timed timelines.
  function pageChoice(scene, plan, card, onChange) {
    if (scene.type === 'media_visual' || scene.parameters.variant === 'timeline' ||
        scene.selection_reason === 'subtitle_only' || scene.end_ms - scene.start_ms < 900 ||
        plan.animations.some(a => a.id !== scene.id && a.start_ms < scene.end_ms && scene.start_ms < a.end_ms)) return;
    const label = sceneElement('label', 'page-choice', '');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = !!scene.text_page;
    const hint = sceneElement('small', '', '');
    const sync = () => {
      const {text,body} = scene.parameters;
      const tooLong = (text && Array.from(text.trim()).length > 16) || (body && Array.from(body.trim()).length > 48);
      box.disabled = !!tooLong;
      if (tooLong && box.checked) {
        scene.text_page = box.checked = false;
        onChange();
      }
      card.classList.toggle('is-page', box.checked);
      hint.textContent = t(tooLong ? 'pageLong' : box.checked ? 'pageActive' : 'pageOff');
    };
    label.append(box, sceneElement('strong', '', t('pageTitle')), hint);
    card.append(label);
    box.addEventListener('change', () => {
      scene.text_page = box.checked;
      sync();
      onChange();
    });
    card.addEventListener('input', sync);
    sync();
  }

  function drawScenes(container, plan, segments, onChange) {
    container.replaceChildren();
    (plan?.animations || []).forEach((scene, index) => {
      const params = scene.parameters;
      const kind = scene.selection_reason === 'subtitle_only' ? 'subtitle_only' : (params.variant || scene.type);
      const card = sceneElement('article', 'scene-card', '');
      const bar = sceneElement('div', 'scene-bar', '');
      bar.append(sceneElement('b', '', String(index + 1).padStart(2,'0') + '  ' + t(kind)),
        sceneElement('span', '', timeRange(scene)));
      const source = sceneElement('p', 'scene-source', '');
      source.textContent = t('spokenLine') + ' · ' + (segments.filter(s =>
        s.start_ms < scene.end_ms && s.end_ms > scene.start_ms).map(s => s.text).join(' ') || scene.trigger_text);
      card.append(bar, source);
      const field = (key, label, limit) => textField(card, label, params[key], limit, value => {
        params[key] = value;
        onChange();
      });
      if (kind === 'subtitle_only' && params.text === '仅字幕') {
        card.append(sceneElement('p', 'scene-hint', t('subtitle_only')));
      } else if (scene.type === 'keyword_pop') {
        field('text', t('copyTitle'), 15);
      } else if (scene.type === 'media_visual') {
        if (params.asset_id.startsWith('media_upload_')) {
          card.append(sceneElement('p', 'scene-hint', t('personalScene')));
        } else field('title', t('copyTitle'), 48);
      } else if (scene.type === 'quote_card') {
        field('headline', t('copyTitle'), 48);
        field('body', t('quoteBody'), 160);
      } else if (scene.type === 'info_graphic') {
        if (scene.selection_reason === 'transcript_structure' && isAgentTask()) {
          card.append(sceneElement('strong', 'scene-labels', params.items.join('  ·  ')));
          card.append(sceneElement('p', 'scene-hint', t('verifiedScene')));
        } else {
          if (kind !== 'timeline') field('headline', t('copyTitle'), 48);
          params.items.forEach((item, i) => textField(card, t('copyItem', {i: i+1}), item,
            kind === 'timeline' ? 6 : 24, value => { params.items[i] = value; onChange(); }));
        }
      }
      pageChoice(scene, plan, card, onChange);
      container.append(card);
    });
  }

  // One accessible radio group for each stage. All three share the same style keys.
  const styleGroups = {};
  for (const stage of ['upload', 'approval', 'review']) {
    const fieldset = $('#' + stage + '-style');
    const legend = document.createElement('legend');
    legend.dataset.i18n = 'motionStyle';
    fieldset.append(legend);
    const radios = {};
    for (const value of ['minimal', 'sketch']) {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = stage + '-motion-style';
      radio.value = value;
      radio.checked = value === 'minimal';
      const sample = sceneElement('span', 'sample-' + value, '');
      const icon = sceneElement('b', '', 'Aa');
      icon.setAttribute('aria-hidden', 'true');
      const text = document.createElement('span');
      text.dataset.i18n = 'style_' + value;
      sample.append(icon, text);
      label.append(radio, sample);
      fieldset.append(label);
      radios[value] = radio;
    }
    styleGroups[stage] = {
      get value() { return radios.sketch.checked ? 'sketch' : 'minimal'; },
      set value(value) { radios[value === 'sketch' ? 'sketch' : 'minimal'].checked = true; },
    };
  }

  $('#approval-style').addEventListener('change', () => {
    const draft = state.approvalDraft;
    if (!draft) return;
    draft.style = styleGroups.approval.value;
    if (draft.plan) draft.plan.motion_style = draft.style;
    refreshApprovalActions();
  });

  $('#review-style').addEventListener('change', () => {
    try {
      const plan = currentPlan();
      plan.motion_style = styleGroups.review.value;
      writePlan(plan);
    } catch (error) {
      setStatus('invalidJson', {message: error.message}, {titleKey: 'reviewFailedTitle', tone: 'error'});
    }
  });

  function drawReviewEditors() {
    if (!refs.transcript.value || !refs.plan.value) return;
    const transcript = JSON.parse(refs.transcript.value);
    const plan = currentPlan();
    styleGroups.review.value = plan.motion_style;
    function renderScenes() {
      drawScenes($('#plan-cards'), plan, transcript.segments, () => {
        refs.plan.value = pretty(plan);
        renderPlanTimeline(plan);
      });
    }
    drawCaptions($('#transcript-cards'), transcript.segments, () => {
      transcript.full_text = transcript.segments.map(s => s.text).join('');
      refs.transcript.value = pretty(transcript);
      renderScenes();
    });
    renderScenes();
  }

  function refreshApprovalActions() {
    const draft = state.approvalDraft;
    const edited = draft && (JSON.stringify(draft.plan) !== JSON.stringify(state.approval?.candidate_plan)
      || draft.segments.some((s,i) => s.text !== state.approval.subtitles[i].text));
    refs.approvePlan.hidden = !!edited || !draft?.plan;
    refs.editPlan.hidden = !edited && !!draft?.plan;
    refs.editPlan.textContent = t(draft?.plan ? 'editPlan' : 'rebuildScenes');
  }

  function drawAnalysis(container, transcript, plan) {
    container.replaceChildren();
    const report = transcript?.analysis;
    container.hidden = !report;
    if (!report) return;
    const edits = (transcript.corrections || []).filter(c => c.kind === 'ai');
    const titles = (plan?.animations || []).filter(a => a.selection_reason === 'script_summary').length;
    container.append(sceneElement('strong', '', t('ai_' + report.status, {edits: edits.length, titles})));
    if (edits.length) {
      const details = document.createElement('details');
      details.append(sceneElement('summary', '', t('aiChanges')));
      edits.forEach(edit => details.append(sceneElement('p', '',
        timeRange(edit) + ' · ' + edit.source + ' → ' + (edit.target || t('aiRemoved')))));
      container.append(details);
    }
  }

  function renderApproval(approval, preserve = false) {
    state.approval = approval;
    refs.approvalReasons.replaceChildren();
    (approval.reasons || []).forEach(reason => {
      const key = 'approval_reason_' + reason.code;
      refs.approvalReasons.append(sceneElement('div', 'approval-reason',
        translations[state.language][key] ? t(key) : t('approvalReasonFallback')));
    });
    if (!preserve) {
      state.approvalDraft = structuredClone({plan: approval.candidate_plan, segments: approval.subtitles || [],
        style: approval.candidate_plan?.motion_style || approval.motion_style || 'minimal'});
      $('#approval-captions').parentElement.open = !approval.candidate_plan;
    }
    const draft = state.approvalDraft;
    styleGroups.approval.value = draft.style;
    drawAnalysis($('#approval-analysis'), approval, draft.plan);
    drawMaterials($('#approval-materials'), approval.materials, true);
    const scenes = () => drawScenes(refs.approvalPlan, draft.plan, draft.segments, refreshApprovalActions);
    drawCaptions($('#approval-captions'), draft.segments, () => {
      scenes();
      refreshApprovalActions();
    });
    scenes();
    refreshApprovalActions();
    setApprovalButtonsDisabled(false);
    refs.approvalError.textContent = '';
    refs.approvalPanel.hidden = approval.status !== 'pending';
  }

  async function loadApproval(id) {
    const response = await fetch(`/api/videos/${encodeURIComponent(id)}/approval`);
    if (!response.ok) throw new Error(await responseError(response));
    const approval = await response.json();
    if (state.taskId === id) {
      if (state.approval?.task_id !== id || !state.approvalDraft) renderApproval(approval);
      await loadEvidence(id).catch(() => {});
    }
    return approval;
  }

  async function submitApproval(action) {
    if (!state.taskId) return;
    refs.approvalError.textContent = '';
    setApprovalButtonsDisabled(true);
    const options = {method: 'POST'};
    if (action === 'edit' || action === 'replan') {
      const invalid = refs.approvalPanel.querySelector('input:invalid');
      if (invalid) {
        const drawer = invalid.closest('details');
        if (drawer) drawer.open = true;
        invalid.reportValidity();
        refs.approvalError.textContent = t('reviewInvalid');
        setApprovalButtonsDisabled(false);
        return;
      }
      const {plan, segments} = state.approvalDraft;
      const subtitle_edits = {};
      segments.forEach((segment, i) => {
        if (segment.text !== state.approval.subtitles[i].text) subtitle_edits[i] = segment.text;
      });
      if (!plan) action = 'replan';
      options.headers = {'Content-Type': 'application/json'};
      options.body = JSON.stringify(action === 'replan' ? {subtitle_edits, motion_style: state.approvalDraft.style} : {plan, subtitle_edits});
    }
    try {
      setStatus('approvalSubmitting', {}, {titleKey: 'approvalSubmittingTitle', tone: 'info'});
      const response = await fetch(`/api/videos/${encodeURIComponent(state.taskId)}/approval/${action}`, options);
      if (response.status === 422) throw new Error(t('reviewRetry'));
      if (!response.ok) throw new Error(await responseError(response));
      if (action === 'replan') {
        const preview = await response.json();
        state.approvalDraft.plan = preview.plan;
        state.approval.materials = preview.materials;
        renderApproval(state.approval, true);
        refs.approvalPlan.scrollIntoView({block: 'nearest'});
        setStatus('event_awaiting_approval', {}, {titleKey: 'awaitingApprovalTitle', tone: 'warning'});
        return;
      }
      state.approval = {...(state.approval || {}), status: action === 'approve' ? 'approved' : action === 'edit' ? 'edited' : 'rejected'};
      refs.approvalPanel.hidden = true;
      setStatus(action === 'reject' ? 'event_rejected' : 'approvalResuming', {}, {titleKey: action === 'reject' ? 'rejectedTitle' : 'approvalResumingTitle', tone: action === 'reject' ? 'warning' : 'info'});
    } catch (error) {
      refs.approvalError.textContent = t('approvalFailed', {message: error.message});
      setStatus('approvalFailed', {message: error.message}, {titleKey: 'approvalFailedTitle', tone: 'error'});
      setApprovalButtonsDisabled(false);
    }
  }

  function applyLanguage(language) {
    state.language = translations[language] ? language : 'zh-CN';
    localStorage.setItem(STORAGE_KEYS.language, state.language);
    document.documentElement.lang = state.language;
    document.title = t('documentTitle');
    refs.languageSelect.value = state.language;
    refs.settingsLanguage.value = state.language;
    document.querySelectorAll('[data-i18n]').forEach((element) => { element.textContent = t(element.dataset.i18n); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
    document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => { element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel)); });
    renderNavigation();
    renderToolCatalog();
    updateFileName();
    setStatus(state.statusKey, state.statusParams, {titleKey: state.statusTitleKey, tone: state.statusTone});
    renderRoute({loadTask: false});
    renderHomeRecent();
    renderEventList();
    updateWorkflowModeUI(state.currentTask?.workflow_mode || refs.workflowMode.value);
    updateDirectorCount();
    renderAgentExecution();
    renderAgentTrace();
    renderEvidence();
    drawMaterials($('#personal-report'), state.materialReport);
    if (state.currentTask?.status === 'completed') drawAnalysis($('#result-analysis'), state.currentTask.transcript, state.currentTask.plan);
    if (state.approvalDraft && !refs.approvalPanel.hidden) renderApproval(state.approval, true);
    if (refs.plan.value.trim()) {
      try { drawReviewEditors(); renderMediaReview(currentPlan(), state.candidates); } catch (_error) { /* The editor can temporarily contain invalid JSON. */ }
    }
  }

  function normalizedRoute() {
    return ROUTES[window.location.hash] ? window.location.hash : '#/home';
  }

  function closeNavigation() {
    document.body.classList.remove('nav-open');
    refs.menuButton.setAttribute('aria-expanded', 'false');
    refs.navScrim.tabIndex = -1;
  }

  function renderRoute(options = {loadTask: true}) {
    const routeKey = normalizedRoute();
    const route = ROUTES[routeKey];
    const routeChanged = state.route !== routeKey;
    state.route = routeKey;
    document.querySelectorAll('[data-route-view]').forEach((view) => { view.hidden = view.dataset.routeView !== route.view; });
    refs.pageTitle.textContent = t(route.titleKey);
    refs.pageDescription.textContent = t(route.descriptionKey);
    refs.primaryNav.querySelectorAll('[data-route]').forEach((link) => {
      if (link.dataset.route === routeKey) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    closeNavigation();
    if (routeChanged) window.scrollTo({top: 0, left: 0});
    if (route.view === 'home') renderHomeRecent();
    if (route.view === 'tasks') renderRecentTasks();
    if (route.view === 'settings') updateStorage();
    if (route.view === 'semantic-video' && options.loadTask !== false && state.taskId && state.loadedTaskId !== state.taskId) {
      loadTask(state.taskId).catch(handleTaskLoadFailure);
    }
  }

  function storageSize(bytes) {
    const [unit, scale] = bytes >= 1e9 ? ['GB', 1e9] : bytes >= 1e6 ? ['MB', 1e6] : bytes >= 1000 ? ['KB', 1000] : ['B', 1];
    return `${(bytes / scale).toLocaleString(state.language, {maximumFractionDigits: 2})} ${unit}`;
  }

  async function updateStorage(clean = false) {
    const refresh = $('#storage-refresh');
    const cleanup = $('#storage-clean');
    const note = $('#storage-note');
    if (refresh.disabled) return;
    cleanup.disabled = refresh.disabled = true;
    note.textContent = t(clean ? 'storageCleaning' : 'storageChecking');
    try {
      const response = await fetch(clean ? '/api/storage/cleanup' : '/api/storage',
        clean ? {method: 'POST', headers: {'X-Storage-Action': 'cleanup'}} : {cache: 'no-store'});
      if (!response.ok) throw new Error(await responseError(response));
      const report = await response.json();
      $('#storage-info').textContent = t('storageStats', {
        free: storageSize(report.free_bytes), total: storageSize(report.total_bytes),
        size: storageSize(report.reclaimable_bytes), count: report.file_count,
      });
      note.textContent = clean ? t('storageDone', {
        size: storageSize(report.released_bytes), count: report.removed_files, skipped: report.skipped,
      }) : '';
      cleanup.disabled = report.file_count === 0;
    } catch (error) {
      note.textContent = t('storageError', {message: error.message});
    } finally {
      refresh.disabled = false;
    }
  }

  $('#storage-refresh').addEventListener('click', () => updateStorage());
  $('#storage-clean').addEventListener('click', () => updateStorage(true));

  $('#retry-render').addEventListener('click', async (event) => {
    const id = state.taskId;
    const button = event.currentTarget;
    button.disabled = true;
    try {
      const response = await fetch(`/api/videos/${encodeURIComponent(id)}/retry`,
        {method: 'POST', headers: {'X-Storage-Action': 'retry'}});
      if (!response.ok) throw new Error(await responseError(response));
      const payload = await response.json();
      if (state.taskId !== id) return;
      state.lastEventId = payload.after_event_id;
      state.currentTask = {...state.currentTask, status: 'rendering', retryable: false};
      rememberTask(id, {status: 'rendering'});
      setWorkflowStage('processing');
      updateProgress('review_rendering');
      setStatus('retryStarted', {}, {titleKey: 'renderingStatusTitle', tone: 'info'});
      watchTask(id);
    } catch (error) {
      if (state.taskId === id) setStatus('event_failed', {message: error.message}, {titleKey: 'failedTitle', tone: 'error'});
    } finally {
      button.disabled = false;
    }
  });

  function readRecentTasks() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.recentTasks) || '[]');
      return Array.isArray(parsed) ? parsed.filter((item) => item && typeof item.id === 'string').slice(0, 8) : [];
    } catch (_error) {
      return [];
    }
  }

  function saveRecentTasks(tasks) {
    localStorage.setItem(STORAGE_KEYS.recentTasks, JSON.stringify(tasks.slice(0, 8)));
  }

  function rememberTask(id, updates = {}) {
    const existing = readRecentTasks();
    const previous = existing.find((item) => item.id === id) || {};
    const entry = {...previous, id, createdAt: previous.createdAt || new Date().toISOString(), ...updates};
    saveRecentTasks([entry, ...existing.filter((item) => item.id !== id)]);
    renderHomeRecent();
  }

  function formatDate(value) {
    try { return new Intl.DateTimeFormat(state.language, {month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'}).format(new Date(value)); }
    catch (_error) { return ''; }
  }

  function statusText(status) {
    const key = {
      pending: 'statusPending', processing: 'statusProcessing', rendering: 'statusRendering', awaiting_approval: 'statusAwaitingApproval', rejected: 'statusRejected', completed: 'statusCompleted', failed: 'statusFailed', cancelled: 'statusCancelled', unavailable: 'statusUnavailable',
    }[status] || 'statusPending';
    return t(key);
  }

  function renderHomeRecent() {
    const recent = readRecentTasks();
    refs.homeRecent.replaceChildren();
    if (!recent.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.append(svgIcon('clock'));
      const copy = document.createElement('p');
      copy.textContent = t('noRecentTask');
      empty.append(copy);
      refs.homeRecent.append(empty);
      return;
    }
    const task = recent[0];
    const card = document.createElement('div');
    card.className = 'quick-task';
    const copy = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = task.name || t('recentSemanticTask');
    const detail = document.createElement('p');
    detail.textContent = `${statusText(task.status)} · ${formatDate(task.createdAt)} · ${task.id}`;
    copy.append(title, detail);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button button-secondary';
    button.textContent = t('continueTask');
    button.addEventListener('click', () => openTask(task.id));
    card.append(copy, button);
    refs.homeRecent.append(card);
  }

  async function renderRecentTasks() {
    const token = ++state.taskRenderToken;
    const recent = readRecentTasks();
    refs.tasksList.replaceChildren();
    if (!recent.length) {
      renderTasksEmpty();
      return;
    }
    const results = await Promise.all(recent.map(async (entry) => {
      try {
        const response = await fetch(`/api/videos/${encodeURIComponent(entry.id)}`);
        if (!response.ok) return {...entry, status: 'unavailable'};
        const task = await response.json();
        return {...entry, status: task.status, metadata: task.metadata};
      } catch (_error) {
        return {...entry, status: 'unavailable'};
      }
    }));
    if (token !== state.taskRenderToken || normalizedRoute() !== '#/tasks') return;
    results.forEach(renderTaskCard);
  }

  function renderTasksEmpty() {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.append(svgIcon('clock'));
    const copy = document.createElement('p');
    copy.textContent = t('noTasks');
    empty.append(copy);
    refs.tasksList.append(empty);
  }

  function renderTaskCard(task) {
    const card = document.createElement('article');
    card.className = 'task-card';
    const icon = document.createElement('span');
    icon.className = 'task-card-icon';
    icon.append(svgIcon('video'));
    const copy = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = task.name || t('recentSemanticTask');
    const id = document.createElement('p');
    id.textContent = task.status === 'unavailable' ? t('unavailableTask') : task.id;
    const meta = document.createElement('div');
    meta.className = 'task-card-meta';
    const pill = document.createElement('span');
    pill.className = 'status-pill';
    pill.dataset.status = task.status || 'pending';
    pill.textContent = statusText(task.status);
    const date = document.createElement('span');
    date.textContent = formatDate(task.createdAt);
    meta.append(pill, date);
    copy.append(title, id, meta);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button button-secondary button-small';
    button.textContent = t('openTask');
    button.disabled = task.status === 'unavailable';
    button.addEventListener('click', () => openTask(task.id));
    card.append(icon, copy, button);
    refs.tasksList.append(card);
  }

  function openTask(id) {
    closeEventSource();
    resetAgentState();
    state.taskId = id;
    state.loadedTaskId = null;
    state.currentTask = null;
    state.lastEventId = 0;
    state.events = [];
    localStorage.setItem(STORAGE_KEYS.currentTask, id);
    if (window.location.hash !== '#/tools/semantic-video') window.location.hash = '#/tools/semantic-video';
    else renderRoute();
  }

  const materials = [];
  let reuseId = null;
  $('#reuse-source').addEventListener('click', () => {
    const original = state.taskId;
    if (!original) return;
    resetCreation();
    reuseId = original;
    refs.input.required = false;
    updateFileName();
    $('#pick-materials').focus();
  });
  const materialPicker = $('#personal-files');

  function refreshMaterials() {
    const list = $('#personal-list');
    list.replaceChildren();
    materials.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'personal-row';
      const name = document.createElement('span');
      name.textContent = item.file.name;
      const input = document.createElement('input');
      input.type = 'text';
      input.placeholder = t('personalPlaceholder');
      input.setAttribute('aria-label', item.file.name + ' · ' + input.placeholder);
      input.maxLength = 100;
      input.value = item.hint;
      input.addEventListener('input', () => { item.hint = input.value; });
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'button button-ghost button-small';
      remove.textContent = t('removePersonal');
      remove.addEventListener('click', () => {
        materials.splice(index, 1);
        $('#personal-error').textContent = '';
        refreshMaterials();
      });
      row.append(name, remove, input);
      list.append(row);
    });
    $('#pick-materials').disabled = materials.length >= 8;
  }

  $('#pick-materials').addEventListener('click', () => materialPicker.click());
  materialPicker.addEventListener('change', () => {
    const incoming = Array.from(materialPicker.files || []);
    materialPicker.value = '';
    const files = [...materials.map(item => item.file), ...incoming];
    const mb = 1024 * 1024;
    const invalid = files.length > 8 || files.some(f => !/\.(jpe?g|png|mp4)$/i.test(f.name) || !f.size || f.size > 20 * mb)
      || files.reduce((sum, f) => sum + f.size, 0) > 50 * mb;
    $('#personal-error').textContent = invalid ? t('personalLimit') : '';
    if (invalid) return;
    materials.push(...incoming.map(file => ({file, hint: ''})));
    refreshMaterials();
  });

  function updateFileName() {
    if (refs.input.files?.length) reuseId = null;
    refs.input.required = !reuseId;
    $('#personal-library').hidden = !refs.input.files?.length && !reuseId;
    refreshMaterials();
    refs.fileName.textContent = reuseId ? t('reuseHint') : refs.input.files?.[0]?.name || t('noFileChosen');
  }

  function setWorkflowStage(stage, options = {}) {
    $('#retry-actions').hidden = true;
    document.querySelectorAll('.workflow-steps li').forEach((item) => {
      const order = {upload: 0, processing: 1, review: 2};
      const itemOrder = order[item.dataset.step];
      const stageOrder = order[stage];
      item.classList.toggle('is-complete', itemOrder < stageOrder);
      item.classList.toggle('is-current', itemOrder === stageOrder);
    });
    if (stage === 'upload') {
      refs.uploadPanel.hidden = false;
      refs.processingPanel.hidden = true;
      refs.result.hidden = true;
    } else if (stage === 'processing') {
      refs.uploadPanel.hidden = true;
      refs.processingPanel.hidden = false;
      if (!options.preserveResult) refs.result.hidden = true;
    } else {
      refs.uploadPanel.hidden = true;
      refs.processingPanel.hidden = true;
      refs.result.hidden = false;
    }
  }

  const PROCESS_PROGRESS = {created: 12, processing: 42, rendering: 76, review_rendering: 76, completed: 100, cancel_requested: 80};
  function updateProgress(eventType) {
    const progress = PROCESS_PROGRESS[eventType] ?? 8;
    refs.progressBar.style.width = `${progress}%`;
    refs.progressPercent.textContent = `${progress}%`;
    refs.progressTrack.setAttribute('aria-valuenow', String(progress));
    const order = {created: 0, processing: 1, rendering: 2, review_rendering: 2, completed: 3, cancel_requested: 2};
    const current = order[eventType] ?? 0;
    document.querySelectorAll('[data-process-step]').forEach((item, index) => {
      item.classList.toggle('is-complete', index < current || eventType === 'completed');
      item.classList.toggle('is-active', index === current && eventType !== 'completed');
    });
  }

  function eventLabel(type) {
    return t(`event_${type}_label`) === `event_${type}_label` ? t('eventGeneric') : t(`event_${type}_label`);
  }

  function recordEvent(detail) {
    if (detail.id && state.events.some((event) => event.id === detail.id)) return;
    state.events.push(detail);
    state.events = state.events.slice(-30);
    renderEventList();
  }

  function renderEventList() {
    refs.eventList.replaceChildren();
    if (!state.events.length) {
      const item = document.createElement('li');
      const spacer = document.createElement('span');
      const copy = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = t('readyTitle');
      const description = document.createElement('p');
      description.textContent = t('ready');
      copy.append(title, description);
      item.append(spacer, copy);
      refs.eventList.append(item);
      return;
    }
    [...state.events].reverse().forEach((event) => {
      const item = document.createElement('li');
      const copy = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = eventLabel(event.type);
      const description = document.createElement('p');
      const statusKey = `event_${event.type}`;
      if (event.type === 'agent_node' && event.payload?.node) {
        description.textContent = `${t(`node_${event.payload.node}`)} · ${nodeStatusText(event.payload.status)}`;
      } else {
        description.textContent = translations[state.language][statusKey] ? t(statusKey, {message: event.message || t('unknownError')}) : (event.message || t('eventGeneric'));
      }
      copy.append(title, description);
      const time = document.createElement('time');
      time.textContent = event.created_at ? formatDate(event.created_at) : '';
      item.append(document.createElement('span'), copy, time);
      refs.eventList.append(item);
    });
  }

  function closeEventSource() {
    if (state.eventSource) state.eventSource.close();
    state.eventSource = null;
  }

  function watchTask(id, options = {}) {
    closeEventSource();
    const source = new EventSource(`/api/videos/${encodeURIComponent(id)}/events?after_event_id=${state.lastEventId}`);
    state.eventSource = source;
    const readEvent = (event, type) => {
      const detail = JSON.parse(event.data);
      detail.type = detail.type || type;
      state.lastEventId = Math.max(state.lastEventId, detail.id || 0);
      recordEvent(detail);
      if (!isAgentTask()) updateProgress(type);
      return detail;
    };
    ['created', 'processing', 'rendering', 'review_rendering', 'cancel_requested'].forEach((name) => {
      source.addEventListener(name, (event) => {
        readEvent(event, name);
        if (options.terminalReplay) return;
        const preserveResult = name === 'review_rendering' && !refs.result.hidden;
        setWorkflowStage('processing', {preserveResult});
        const config = {
          created: ['event_created', 'taskCreatedTitle'], processing: ['event_processing', 'processingStatusTitle'], rendering: ['event_rendering', 'renderingStatusTitle'], review_rendering: ['event_review_rendering', 'renderingStatusTitle'], cancel_requested: ['event_cancel_requested', 'cancelRequestedTitle'],
        }[name];
        setStatus(config[0], {}, {titleKey: config[1], tone: name === 'cancel_requested' ? 'warning' : 'info'});
        rememberTask(id, {status: name === 'review_rendering' ? 'rendering' : name});
      });
    });
    source.addEventListener('agent_node', (event) => {
      const detail = readEvent(event, 'agent_node');
      const payload = detail.payload || {};
      if (AGENT_NODES.includes(payload.node)) {
        state.agentNodes[payload.node] = {
          status: payload.status || 'started',
          checkpoint_version: payload.checkpoint_version,
          error_category: payload.error_category,
        };
        renderAgentExecution();
      }
      if (['planning', 'validation'].includes(payload.node) && payload.status === 'completed') {
        loadAgentTrace(id).catch(() => {});
      }
    });
    source.addEventListener('awaiting_approval', (event) => {
      readEvent(event, 'awaiting_approval');
      if (options.terminalReplay) return;
      setWorkflowStage('processing');
      setStatus('event_awaiting_approval', {}, {titleKey: 'awaitingApprovalTitle', tone: 'warning'});
      rememberTask(id, {status: 'awaiting_approval', workflowMode: 'agent'});
      loadApproval(id).catch((error) => setStatus('approvalFailed', {message: error.message}, {titleKey: 'approvalFailedTitle', tone: 'error'}));
      loadAgentTrace(id).catch(() => {});
    });
    ['approved', 'edited', 'resumed'].forEach((name) => {
      source.addEventListener(name, (event) => {
        readEvent(event, name);
        if (options.terminalReplay) return;
        refs.approvalPanel.hidden = true;
        setWorkflowStage('processing');
        setStatus(name === 'resumed' ? 'event_resumed' : `event_${name}`, {}, {titleKey: 'approvalResumingTitle', tone: 'info'});
      });
    });
    source.addEventListener('rejected', (event) => {
      const detail = readEvent(event, 'rejected');
      closeEventSource();
      refs.approvalPanel.hidden = true;
      state.currentTask = {...(state.currentTask || {}), status: 'rejected'};
      setWorkflowStage('processing');
      setStatus('event_rejected', {message: detail.message || t('unknownError')}, {titleKey: 'rejectedTitle', tone: 'warning'});
      rememberTask(id, {status: 'rejected', workflowMode: 'agent'});
      loadAgentTrace(id).catch(() => {});
    });
    source.addEventListener('completed', async (event) => {
      const detail = readEvent(event, 'completed');
      closeEventSource();
      if (options.terminalReplay) {
        await loadAgentTrace(id).catch(() => {});
        return;
      }
      try { await loadTask(id, detail.id || state.lastEventId); }
      catch (error) {
        setStatus('downloadFallback', {message: detail.message || t('completedTitle'), error: error.message}, {titleKey: 'completedTitle', tone: 'warning'});
      }
    });
    ['failed', 'cancelled'].forEach((name) => {
      source.addEventListener(name, (event) => {
        const detail = readEvent(event, name);
        if (options.terminalReplay) return;
        closeEventSource();
        state.currentTask = {...(state.currentTask || {}), status: name};
        setWorkflowStage('upload');
        setStatus(`event_${name}`, {message: detail.message || t('unknownError')}, {titleKey: name === 'failed' ? 'failedTitle' : 'cancelledTitle', tone: name === 'failed' ? 'error' : 'warning'});
        rememberTask(id, {status: name});
        if (name === 'failed') loadTask(id).catch(handleTaskLoadFailure);
        else if (isAgentTask()) loadAgentTrace(id).catch(() => {});
      });
    });
  }

  function showResult(id, version) {
    const sourceVersion = version || 'stored';
    const sourceKey = `${id}:${sourceVersion}`;
    if (refs.preview.dataset.sourceKey !== sourceKey) {
      refs.preview.src = `/api/videos/${encodeURIComponent(id)}/download?preview=true&version=${encodeURIComponent(sourceVersion)}`;
      refs.preview.dataset.sourceKey = sourceKey;
    }
    refs.download.href = `/api/videos/${encodeURIComponent(id)}/download`;
    setWorkflowStage('review');
  }

  async function loadTask(id, version = state.previewVersion) {
    const response = await fetch(`/api/videos/${encodeURIComponent(id)}`);
    if (!response.ok) throw new Error(await responseError(response));
    const task = await response.json();
    if (state.taskId !== id) return task;
    state.currentTask = task;
    state.loadedTaskId = id;
    refs.workflowMode.value = task.workflow_mode || 'standard';
    refs.directorInstruction.value = task.director_instruction || '';
    refs.approvalPolicy.value = task.approval_policy || 'never';
    updateDirectorCount();
    updateWorkflowModeUI(task.workflow_mode || 'standard');
    refs.activeTaskId.textContent = id;
    rememberTask(id, {status: task.status, metadata: task.metadata, workflowMode: task.workflow_mode});
    if (task.status === 'completed') {
      drawAnalysis($('#result-analysis'), task.transcript, task.plan);
      refs.transcript.value = pretty(task.transcript);
      refs.plan.value = pretty(task.plan);
      drawReviewEditors();
      renderPlanTimeline(task.plan);
      state.previewVersion = version || 'stored';
      showResult(id, state.previewVersion);
      refs.resultDuration.textContent = `${Number(task.metadata.duration_seconds).toFixed(2)} ${t('secondsUnit')}`;
      refs.resultResolution.textContent = `${task.metadata.width} × ${task.metadata.height}`;
      refs.resultTaskId.textContent = id;
      setStatus('completed', {seconds: Number(task.metadata.duration_seconds).toFixed(2), width: task.metadata.width, height: task.metadata.height}, {titleKey: 'completedTitle', tone: 'success'});
      updateProgress('completed');
      await loadMediaReview(id);
      if (task.workflow_mode === 'agent') {
        if (!state.planPatch || state.planPatch.task_id !== id) renderPlanPatch(null);
        await loadEvidence(id).catch(() => {});
        await loadAgentTrace(id).catch(() => {});
        if (!state.events.length) watchTask(id, {terminalReplay: true});
      }
    } else if (task.status === 'awaiting_approval') {
      setWorkflowStage('processing');
      setStatus('event_awaiting_approval', {}, {titleKey: 'awaitingApprovalTitle', tone: 'warning'});
      await loadApproval(id);
      await loadEvidence(id).catch(() => {});
      await loadAgentTrace(id).catch(() => {});
      watchTask(id);
    } else if (['pending', 'processing', 'rendering'].includes(task.status)) {
      setWorkflowStage('processing');
      state.lastEventId = Math.max(state.lastEventId, task.after_event_id || 0);
      const eventType = task.status === 'pending' ? 'created' : task.status;
      updateProgress(eventType);
      const config = task.status === 'rendering' ? ['event_rendering', 'renderingStatusTitle'] : task.status === 'processing' ? ['event_processing', 'processingStatusTitle'] : ['event_created', 'taskCreatedTitle'];
      setStatus(config[0], {}, {titleKey: config[1], tone: 'info'});
      watchTask(id);
    } else if (task.status === 'rejected') {
      setWorkflowStage('processing');
      refs.approvalPanel.hidden = true;
      setStatus('event_rejected', {}, {titleKey: 'rejectedTitle', tone: 'warning'});
      await loadAgentTrace(id).catch(() => {});
      if (!state.events.length) watchTask(id, {terminalReplay: true});
    } else {
      setWorkflowStage('upload');
      const failed = task.status === 'failed';
      $('#retry-actions').hidden = !failed || !task.retryable;
      const message = task.failure_hint || t(task.retryable ? 'retryHint' : 'failureHelp');
      setStatus(failed ? 'event_failed' : 'event_cancelled', {message}, {titleKey: failed ? 'failedTitle' : 'cancelledTitle', tone: failed ? 'error' : 'warning'});
      if (task.workflow_mode === 'agent') await loadAgentTrace(id).catch(() => {});
    }
    return task;
  }

  function handleTaskLoadFailure(error) {
    state.taskId = null;
    state.currentTask = null;
    state.loadedTaskId = null;
    localStorage.removeItem(STORAGE_KEYS.currentTask);
    setWorkflowStage('upload');
    setStatus('taskLoadFailed', {message: error.message}, {titleKey: 'failedTitle', tone: 'error'});
  }

  async function responseError(response) {
    try {
      const payload = await response.json();
      return payload.detail || payload.error?.message || t('unknownError');
    } catch (_error) {
      return `${response.status} ${response.statusText}`.trim();
    }
  }

  function currentPlan() {
    return JSON.parse(refs.plan.value);
  }

  function writePlan(value) {
    refs.plan.value = pretty(value);
    drawReviewEditors();
  }

  function renderPlanTimeline(plan) {
    refs.planTimeline.replaceChildren();
    const duration = Math.max(1, Number(state.currentTask?.metadata?.duration_seconds || 1) * 1000);
    (plan?.animations || []).forEach((animation) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = `timeline-item timeline-${animation.type}`;
      item.style.left = `${Math.min(100, animation.start_ms / duration * 100)}%`;
      item.style.width = `${Math.max(3, (animation.end_ms - animation.start_ms) / duration * 100)}%`;
      const name = animation.parameters?.title || animation.parameters?.text || animation.parameters?.headline || t(animation.type);
      if (animation.text_page) item.classList.add('timeline-page');
      item.textContent = (animation.text_page ? t('pageTitle') + ' · ' : '') + name;
      item.title = item.textContent + ' · ' + timeRange(animation);
      refs.planTimeline.append(item);
    });
  }

  function renderPlanPatch(record) {
    state.planPatch = record;
    refs.planPatchList.replaceChildren();
    const operations = record?.patch?.operations || [];
    if (!operations.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = t('patchEmpty');
      refs.planPatchList.append(empty);
    }
    operations.forEach((operation) => {
      const card = document.createElement('article');
      card.className = 'patch-card';
      const choice = document.createElement('input');
      choice.type = 'checkbox';
      choice.value = operation.operation_id;
      choice.checked = true;
      choice.disabled = record.status !== 'pending';
      choice.setAttribute('aria-label', operation.target_animation_id);
      const heading = document.createElement('div');
      heading.className = 'patch-card-heading';
      const title = document.createElement('strong');
      title.textContent = `${operation.operation} · ${operation.target_animation_id}`;
      const reason = document.createElement('small');
      reason.textContent = t('patchReason', {reason: operation.reason, confidence: Number(operation.confidence).toFixed(2)});
      heading.append(choice, title, reason);
      const diff = document.createElement('div');
      diff.className = 'patch-diff';
      [[t('patchBefore'), operation.before], [t('patchAfter'), operation.after]].forEach(([label, value]) => {
        const column = document.createElement('div');
        const caption = document.createElement('b'); caption.textContent = label;
        const content = document.createElement('pre'); content.textContent = pretty(value);
        column.append(caption, content); diff.append(column);
      });
      card.append(heading, diff); refs.planPatchList.append(card);
    });
    refs.approvePlanPatch.disabled = !operations.length || record.status !== 'pending';
    refs.rejectPlanPatch.disabled = !operations.length || record.status !== 'pending';
    refs.applyPlanPatch.disabled = record?.status !== 'approved';
  }

  async function patchRequest(path, options = {}) {
    const response = await fetch(`/api/videos/${encodeURIComponent(state.taskId)}/plan-patches${path}`, options);
    if (!response.ok) throw new Error(await responseError(response));
    return response.json();
  }

  function findMediaAnimation(plan, assetId) {
    return plan.animations.find((item) => item.type === 'media_visual' && item.parameters.asset_id === assetId);
  }

  function useCandidate(candidate, targetAssetId) {
    try {
      const editable = currentPlan();
      const animation = findMediaAnimation(editable, targetAssetId);
      if (!animation) { setStatus('chooseTarget', {}, {titleKey: 'reviewFailedTitle', tone: 'warning'}); return; }
      animation.parameters.selected_candidate_id = candidate.id;
      animation.parameters.enabled = true;
      editable.media_assets = (editable.media_assets || []).filter((asset) => asset.asset_id !== animation.parameters.asset_id);
      editable.media_placements = (editable.media_placements || []).filter((item) => item.animation_id !== animation.id);
      writePlan(editable);
      renderMediaReview(editable, []);
      setStatus('selectedCandidate', {title: candidate.title}, {titleKey: 'selectedCandidateTitle', tone: 'success'});
    } catch (error) {
      setStatus('invalidJson', {message: error.message}, {titleKey: 'reviewFailedTitle', tone: 'error'});
    }
  }

  function toggleMedia(assetId, enabled) {
    try {
      const editable = currentPlan();
      const animation = findMediaAnimation(editable, assetId);
      if (!animation) return;
      animation.parameters.enabled = enabled;
      if (!enabled) {
        editable.media_assets = (editable.media_assets || []).filter((asset) => asset.asset_id !== assetId);
        editable.media_placements = (editable.media_placements || []).filter((item) => item.animation_id !== animation.id);
      }
      writePlan(editable);
      renderMediaReview(editable, []);
      setStatus('brollDisabled', {}, {titleKey: 'brollDisabledTitle', tone: 'warning'});
    } catch (error) {
      setStatus('invalidJson', {message: error.message}, {titleKey: 'reviewFailedTitle', tone: 'error'});
    }
  }

  function sourceSummary(card, audit, fallback) {
    const line = document.createElement('small');
    if (!audit) { line.textContent = fallback; card.append(line); return; }
    line.textContent = `${audit.provider} · ${audit.search_query} · ${audit.license}`;
    card.append(line);
    if (audit.source_url) {
      const source = document.createElement('small');
      const link = document.createElement('a');
      link.href = audit.source_url;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.textContent = t('sourceLink');
      source.append(link);
      card.append(source);
    }
  }

  function renderMediaReview(editablePlan, candidates) {
    state.candidates = candidates;
    const visuals = (editablePlan.animations || []).filter((item) => item.type === 'media_visual');
    const audits = new Map((editablePlan.media_assets || []).map((asset) => [asset.asset_id, asset]));
    refs.mediaList.replaceChildren();
    if (!visuals.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      const copy = document.createElement('p');
      copy.textContent = t('noMediaVisuals');
      empty.append(copy);
      refs.mediaList.append(empty);
    }
    visuals.forEach((animation) => {
      const audit = audits.get(animation.parameters.asset_id);
      const card = document.createElement('article');
      card.className = 'media-card';
      const header = document.createElement('div');
      header.className = 'media-card-header';
      const copy = document.createElement('div');
      const title = document.createElement('strong');
      const label = audit?.provider === 'user_upload' ? audit.author_or_provider : animation.parameters.title;
      title.textContent = `${label} · ${timeRange(animation)}`;
      copy.append(title);
      if (audit?.provider === 'user_upload') copy.append(sceneElement('small', '', t('personalScene')));
      else sourceSummary(copy, audit, animation.parameters.enabled ? t('pendingSelection') : t('disabled'));
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'button button-secondary button-small';
      toggle.textContent = animation.parameters.enabled ? t('disable') : t('enable');
      toggle.addEventListener('click', () => toggleMedia(animation.parameters.asset_id, !animation.parameters.enabled));
      header.append(copy, toggle);
      card.append(header);
      refs.mediaList.append(card);
    });
    refs.candidateList.replaceChildren();
    if (!candidates.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      const copy = document.createElement('p');
      copy.textContent = t('noCandidates');
      empty.append(copy);
      refs.candidateList.append(empty);
    }
    candidates.forEach((candidate) => {
      const card = document.createElement('article');
      card.className = 'media-card';
      if (candidate.asset_kind === 'external_image' && candidate.source_url) {
        const thumbnail = document.createElement('img');
        thumbnail.className = 'candidate-thumbnail';
        thumbnail.src = candidate.source_url;
        thumbnail.alt = candidate.title;
        thumbnail.loading = 'lazy';
        thumbnail.referrerPolicy = 'no-referrer';
        card.append(thumbnail);
      }
      const title = document.createElement('strong');
      const kindLabel = candidate.asset_kind === 'external_video' ? t('videoAsset') : t('imageAsset');
      title.textContent = `${candidate.title} · ${kindLabel}`;
      const source = document.createElement('small');
      source.textContent = `${candidate.provider} · ${candidate.author_or_provider} · ${candidate.license}`;
      const relevance = document.createElement('small');
      relevance.textContent = `${Math.round(Number(candidate.review_relevance || 0) * 100)}% · ${candidate.selection_reason || ''}`;
      const actions = document.createElement('div');
      actions.className = 'media-card-actions';
      const target = document.createElement('select');
      target.setAttribute('aria-label', t('mediaTab'));
      visuals.filter((item) => item.parameters.enabled && !item.parameters.asset_id.startsWith('media_upload_')).forEach((item) => {
        const option = document.createElement('option');
        option.value = item.parameters.asset_id;
        option.textContent = t('useFor', {title: item.parameters.title});
        target.append(option);
      });
      const use = document.createElement('button');
      use.type = 'button';
      use.className = 'button button-primary button-small';
      use.textContent = t('useThis');
      use.disabled = !target.options.length;
      use.addEventListener('click', () => useCandidate(candidate, target.value));
      actions.append(target, use);
      card.append(title, source, relevance, actions);
      refs.candidateList.append(card);
    });
  }

  function drawMaterials(report, items = [], draft = false) {
    report.replaceChildren();
    report.hidden = !items.length;
    if (!items.length) return;
    const used = items.filter(item => item.used).length;
    report.append(sceneElement('strong', '', t('visionSummary', {used, total: items.length})));
    items.forEach(item => {
      const line = sceneElement('div', 'material-result', '');
      const status = item.used ? (draft ? 'visionPlanned' : 'personalUsed') : 'personalUnused';
      line.append(sceneElement('b', item.used ? 'matched' : '', t(status)),
        sceneElement('span', '', item.name));
      const details = [];
      if (['manual', 'filename', 'visual'].includes(item.source)) {
        details.push(t('vision_' + item.source, {label: item.label}));
      }
      if (item.used && item.trigger_text) {
        details.push(t('visionCue', {term: item.trigger_text}), timeRange(item));
      } else if (item.reason) {
        details.push(t('vision_' + item.reason));
      }
      line.append(sceneElement('span', 'material-detail', details.join(' · ')));
      report.append(line);
    });
  }

  async function loadMediaReview(id) {
    state.materialReport = [];
    drawMaterials($('#personal-report'));
    const response = await fetch(`/api/videos/${encodeURIComponent(id)}/media`);
    if (!response.ok) return;
    const payload = await response.json();
    if (state.taskId !== id) return;
    state.materialReport = payload.materials || [];
    drawMaterials($('#personal-report'), state.materialReport);
    renderMediaReview(currentPlan(), payload.candidates || []);
  }

  function selectTab(name, focus = false) {
    const requested = document.querySelector(`[data-tab="${name}"]`);
    if (!requested || requested.hidden) name = 'transcript';
    state.activeTab = name;
    document.querySelectorAll('[data-tab]').forEach((tab) => {
      const selected = tab.dataset.tab === name;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focus) tab.focus();
    });
    document.querySelectorAll('[data-tab-panel]').forEach((panel) => { panel.hidden = panel.dataset.tabPanel !== name; });
  }

  function resetCreation() {
    closeEventSource();
    state.taskId = null;
    state.currentTask = null;
    state.loadedTaskId = null;
    state.lastEventId = 0;
    state.events = [];
    state.candidates = [];
    state.planPatch = null;
    state.previewVersion = 'stored';
    resetAgentState();
    localStorage.removeItem(STORAGE_KEYS.currentTask);
    refs.input.value = '';
    reuseId = null;
    materials.length = 0;
    state.materialReport = [];
    $('#personal-error').textContent = '';
    $('#personal-report').hidden = true;
    refs.transcript.value = '';
    refs.plan.value = '';
    refs.planPatchInstruction.value = '';
    renderPlanPatch(null);
    refs.planTimeline.replaceChildren();
    refs.preview.removeAttribute('src');
    delete refs.preview.dataset.sourceKey;
    refs.preview.load();
    updateFileName();
    updateProgress('created');
    setWorkflowStage('upload');
    setStatus('ready', {}, {titleKey: 'readyTitle', tone: 'neutral'});
    renderEventList();
    updateWorkflowModeUI(refs.workflowMode.value);
  }

  refs.form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const file = refs.input.files?.[0];
    if (reuseId && !materials.length) {
      $('#personal-error').textContent = t('needPersonal');
      return;
    }
    if (!reuseId && (!file || !file.name.toLowerCase().endsWith('.mp4'))) {
      setStatus('invalidFile', {}, {titleKey: 'uploadFailedTitle', tone: 'error'});
      return;
    }
    closeEventSource();
    state.events = [];
    state.lastEventId = 0;
    setWorkflowStage('processing');
    updateProgress('created');
    setStatus('uploading', {}, {titleKey: 'uploadingTitle', tone: 'info'});
    refs.uploadButton.disabled = true;
    const data = new FormData();
    if (reuseId) data.append('source_task_id', reuseId);
    else data.append('file', file);
    if (materials.length) data.append('material_vision', String($('#material-vision').checked));
    materials.forEach(({file: asset, hint}) => {
      data.append('materials', asset);
      data.append('material_keywords', hint.trim());
    });
    data.append('workflow_mode', refs.workflowMode.value);
    data.append('processing_profile', refs.processingProfile.value);
    data.append('motion_style', styleGroups.upload.value);
    data.append('auto_text_pages', String($('#auto-text-pages').checked));
    data.append('media_provider', refs.uploadMediaProvider.value);
    if (refs.workflowMode.value === 'agent') {
      data.append('director_instruction', refs.directorInstruction.value.trim());
      data.append('approval_policy', refs.approvalPolicy.value);
    }
    try {
      const response = await fetch('/api/videos', {method: 'POST', body: data});
      if (!response.ok) throw new Error(await responseError(response));
      const body = await response.json();
      state.taskId = body.task_id;
      state.loadedTaskId = body.task_id;
      state.currentTask = body;
      localStorage.setItem(STORAGE_KEYS.currentTask, state.taskId);
      refs.activeTaskId.textContent = state.taskId;
      updateWorkflowModeUI(body.workflow_mode);
      rememberTask(state.taskId, {name: file?.name || t('reuseSource'), status: 'pending', metadata: body.metadata, workflowMode: body.workflow_mode});
      watchTask(state.taskId);
    } catch (error) {
      setWorkflowStage('upload');
      setStatus('uploadFailed', {message: error.message}, {titleKey: 'uploadFailedTitle', tone: 'error'});
    } finally {
      refs.uploadButton.disabled = false;
    }
  });

  refs.previewPlanPatch.addEventListener('click', async () => {
    if (!state.taskId || !refs.planPatchInstruction.value.trim()) return;
    try {
      refs.previewPlanPatch.disabled = true;
      const record = await patchRequest('/preview', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({instruction: refs.planPatchInstruction.value.trim()}),
      });
      renderPlanPatch(record);
      setStatus('patchPreviewed', {}, {titleKey: 'planPatchTitle', tone: 'success'});
    } catch (error) {
      setStatus('reviewFailed', {message: error.message}, {titleKey: 'reviewFailedTitle', tone: 'error'});
    } finally { refs.previewPlanPatch.disabled = false; }
  });

  refs.approvePlanPatch.addEventListener('click', async () => {
    if (!state.planPatch) return;
    const operationIds = [...refs.planPatchList.querySelectorAll('input[type="checkbox"]:checked')].map((item) => item.value);
    if (!operationIds.length) return;
    try {
      const record = await patchRequest(`/${encodeURIComponent(state.planPatch.patch_id)}/approve`, {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({operation_ids: operationIds}),
      });
      renderPlanPatch(record);
      setStatus('patchApproved', {}, {titleKey: 'planPatchTitle', tone: 'success'});
    } catch (error) { setStatus('reviewFailed', {message: error.message}, {titleKey: 'reviewFailedTitle', tone: 'error'}); }
  });

  refs.rejectPlanPatch.addEventListener('click', async () => {
    if (!state.planPatch) return;
    try {
      const record = await patchRequest(`/${encodeURIComponent(state.planPatch.patch_id)}/reject`, {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({reason: null}),
      });
      renderPlanPatch(record);
      setStatus('patchRejected', {}, {titleKey: 'planPatchTitle', tone: 'warning'});
    } catch (error) { setStatus('reviewFailed', {message: error.message}, {titleKey: 'reviewFailedTitle', tone: 'error'}); }
  });

  refs.applyPlanPatch.addEventListener('click', async () => {
    if (!state.planPatch) return;
    try {
      await patchRequest(`/${encodeURIComponent(state.planPatch.patch_id)}/apply`, {method: 'POST'});
      setWorkflowStage('processing', {preserveResult: true});
      setStatus('patchRendering', {}, {titleKey: 'renderingStatusTitle', tone: 'info'});
      watchTask(state.taskId);
    } catch (error) { setStatus('reviewFailed', {message: error.message}, {titleKey: 'reviewFailedTitle', tone: 'error'}); }
  });

  refs.undoPlanPatch.addEventListener('click', async () => {
    if (!state.taskId) return;
    try {
      await patchRequest('/undo', {method: 'POST'});
      state.planPatch = null;
      setWorkflowStage('processing', {preserveResult: true});
      setStatus('patchUndone', {}, {titleKey: 'renderingStatusTitle', tone: 'info'});
      watchTask(state.taskId);
    } catch (error) { setStatus('reviewFailed', {message: error.message}, {titleKey: 'reviewFailedTitle', tone: 'error'}); }
  });

  [refs.plan, refs.transcript].forEach(editor => editor.addEventListener('change', () => {
    try { drawReviewEditors(); } catch { /* Keep the unsaved developer draft for correction. */ }
  }));

  refs.saveReview.addEventListener('click', async () => {
    if (!state.taskId) return;
    let body;
    try { body = {transcript: JSON.parse(refs.transcript.value), plan: JSON.parse(refs.plan.value)}; }
    catch (error) { setStatus('invalidJson', {message: error.message}, {titleKey: 'reviewFailedTitle', tone: 'error'}); return; }
    if (document.querySelector('#plan-cards input:invalid, #transcript-cards input:invalid')) {
      setStatus('reviewFailed', {message: t('reviewInvalid')}, {titleKey: 'reviewFailedTitle', tone: 'error'});
      return;
    }
    // Style changes alone must not suppress replanning after subtitle edits.
    const content = plan => JSON.stringify({...plan, motion_style: undefined});
    body.keep_plan = content(body.plan) !== content(state.currentTask.plan);
    const keepResult = !refs.result.hidden;
    try {
      refs.saveReview.disabled = true;
      setWorkflowStage('processing', {preserveResult: keepResult});
      updateProgress('review_rendering');
      setStatus('validatingReview', {}, {titleKey: 'validatingReviewTitle', tone: 'info'});
      const response = await fetch(`/api/videos/${encodeURIComponent(state.taskId)}/review`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
      if (!response.ok) throw new Error(await responseError(response));
      const payload = await response.json();
      if (payload.replanned) setStatus('replanned', {}, {titleKey: 'renderingStatusTitle', tone: 'info'});
      rememberTask(state.taskId, {status: 'rendering'});
      watchTask(state.taskId);
    } catch (error) {
      if (keepResult) setWorkflowStage('review');
      else setWorkflowStage('upload');
      setStatus('reviewFailed', {message: error.message}, {titleKey: 'reviewFailedTitle', tone: 'error'});
    } finally {
      refs.saveReview.disabled = false;
    }
  });

  refs.searchMedia.addEventListener('click', async () => {
    if (!state.taskId || !refs.mediaQuery.value.trim()) return;
    try {
      refs.searchMedia.disabled = true;
      setStatus('searching', {}, {titleKey: 'searchingTitle', tone: 'info'});
      const response = await fetch(`/api/videos/${encodeURIComponent(state.taskId)}/media/search`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({query: refs.mediaQuery.value.trim(), asset_kind: refs.mediaKind.value})});
      if (!response.ok) throw new Error(await responseError(response));
      const payload = await response.json();
      renderMediaReview(currentPlan(), payload.candidates || []);
      setStatus('foundCandidates', {count: (payload.candidates || []).length}, {titleKey: 'foundCandidatesTitle', tone: 'success'});
    } catch (error) {
      setStatus('searchFailed', {message: error.message}, {titleKey: 'searchFailedTitle', tone: 'error'});
    } finally {
      refs.searchMedia.disabled = false;
    }
  });

  refs.addManualMedia.addEventListener('click', async () => {
    if (!state.taskId || !refs.manualMediaUrl.value.trim()) return;
    try {
      refs.addManualMedia.disabled = true;
      const query = refs.mediaQuery.value.trim() || t('manualVisual');
      const response = await fetch(`/api/videos/${encodeURIComponent(state.taskId)}/media/candidates`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({query, source_url: refs.manualMediaUrl.value.trim(), title: query, asset_kind: refs.mediaKind.value, mime_type: refs.mediaKind.value === 'external_video' ? 'video/mp4' : 'image/jpeg'})});
      if (!response.ok) throw new Error(await responseError(response));
      const payload = await response.json();
      renderMediaReview(currentPlan(), [payload.candidate]);
      refs.manualMediaUrl.value = '';
      setStatus('foundCandidates', {count: 1}, {titleKey: 'foundCandidatesTitle', tone: 'success'});
    } catch (error) {
      setStatus('manualFailed', {message: error.message}, {titleKey: 'searchFailedTitle', tone: 'error'});
    } finally {
      refs.addManualMedia.disabled = false;
    }
  });

  refs.cancelTask.addEventListener('click', async () => {
    if (!state.taskId) return;
    try {
      refs.cancelTask.disabled = true;
      const response = await fetch(`/api/videos/${encodeURIComponent(state.taskId)}/cancel`, {method: 'POST'});
      if (!response.ok) throw new Error(await responseError(response));
      setStatus('event_cancel_requested', {}, {titleKey: 'cancelRequestedTitle', tone: 'warning'});
    } catch (error) {
      setStatus('cancelFailed', {message: error.message}, {titleKey: 'failedTitle', tone: 'error'});
    } finally {
      refs.cancelTask.disabled = false;
    }
  });

  refs.restoreForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const id = refs.restoreTaskId.value.trim();
    if (!id) return;
    refs.restoreError.textContent = t('restoringTask');
    try {
      const response = await fetch(`/api/videos/${encodeURIComponent(id)}`);
      if (!response.ok) throw new Error(await responseError(response));
      const task = await response.json();
      rememberTask(id, {status: task.status, metadata: task.metadata});
      refs.restoreError.textContent = '';
      refs.restoreTaskId.value = '';
      openTask(id);
    } catch (error) {
      refs.restoreError.textContent = t('restoreFailed', {message: error.message});
    }
  });

  refs.input.addEventListener('change', updateFileName);
  function updateAIHelp() {
    $('#ai-help').hidden = refs.processingProfile.value !== 'ai';
  }
  refs.processingProfile.addEventListener('change', updateAIHelp);
  updateAIHelp();
  refs.workflowMode.addEventListener('change', () => updateWorkflowModeUI(refs.workflowMode.value));
  refs.directorInstruction.addEventListener('input', updateDirectorCount);
  $('#replan-scenes').addEventListener('click', () => submitApproval('replan'));
  refs.approvePlan.addEventListener('click', () => submitApproval('approve'));
  refs.editPlan.addEventListener('click', () => submitApproval('edit'));
  refs.rejectPlan.addEventListener('click', () => submitApproval('reject'));
  ['dragenter', 'dragover'].forEach((name) => refs.dropZone.addEventListener(name, (event) => { event.preventDefault(); refs.dropZone.classList.add('is-dragging'); }));
  ['dragleave', 'drop'].forEach((name) => refs.dropZone.addEventListener(name, (event) => { event.preventDefault(); refs.dropZone.classList.remove('is-dragging'); }));
  refs.dropZone.addEventListener('drop', (event) => {
    if (event.dataTransfer?.files?.length) {
      refs.input.files = event.dataTransfer.files;
      updateFileName();
    }
  });

  document.querySelectorAll('[data-tab]').forEach((tab) => {
    tab.addEventListener('click', () => selectTab(tab.dataset.tab));
    tab.addEventListener('keydown', (event) => {
      const tabs = [...document.querySelectorAll('[data-tab]:not([hidden])')];
      const index = tabs.indexOf(tab);
      let next = null;
      if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
      if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === 'Home') next = tabs[0];
      if (event.key === 'End') next = tabs[tabs.length - 1];
      if (next) { event.preventDefault(); selectTab(next.dataset.tab, true); }
    });
  });

  refs.menuButton.addEventListener('click', () => {
    const open = !document.body.classList.contains('nav-open');
    document.body.classList.toggle('nav-open', open);
    refs.menuButton.setAttribute('aria-expanded', String(open));
    refs.navScrim.tabIndex = open ? 0 : -1;
  });
  refs.navScrim.addEventListener('click', closeNavigation);
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeNavigation(); });
  refs.languageSelect.addEventListener('change', () => applyLanguage(refs.languageSelect.value));
  refs.settingsLanguage.addEventListener('change', () => applyLanguage(refs.settingsLanguage.value));
  refs.newTaskButton.addEventListener('click', resetCreation);
  window.addEventListener('hashchange', () => renderRoute());
  window.addEventListener('beforeunload', closeEventSource);

  if (!ROUTES[window.location.hash]) history.replaceState(null, '', '#/home');
  selectTab('transcript');
  applyLanguage(state.language);
  renderRoute();
})();
