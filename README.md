# 帧语工坊：本地 AI 视频语义动画平台

一个面向中文口播视频的本地 AI 创作工具。上传 MP4 后，系统可以完成语音识别、文本纠错、语义规划、动态字幕与知识动画渲染，最终输出完整视频。

项目优先在本地处理视频和音频，适合用于学习、原型验证和本地内容创作。

## 核心功能

- 上传中文口播 MP4 视频
- 使用 FFmpeg 提取音频
- 使用 faster-whisper 进行本地语音识别
- 根据上下文纠正常见中文识别错误
- 根据字幕内容生成语义动画计划
- 自动生成动态字幕、关键词强调、知识卡片和信息图
- 使用 Remotion 渲染动画
- 使用 FFmpeg 合成并检查最终视频
- 支持素材检索、替换、关闭和重新渲染
- 支持标准工作流和 Agent 工作流
- 支持任务暂停、审批、恢复、取消和结果下载
- 提供中英文网页界面

## 本地 AI 全文理解

网页默认选择「本地 AI 全文理解」与「智能匹配（仅本地）」。上传后，语音识别和词典校正先在本机完成。程序把编号和每段文字发给本机模型，检查返回的纠错、语气词删减和短标题，最后用原词时间安排动画。标准和 Agent 流程都支持，对应接口参数为 `processing_profile=ai`。API 省略参数时仍沿用原来的 `configured` 设置。

- **首次使用** 建议选「Agent 工作流」和「始终审批」。先看 AI 修改明细，再对照原话校对标题。选择「真实转写 + 规则规划」可以关闭这一步。
- **处理范围** 每条视频至多 120 个转写段、合计 4000 个字符，最多采纳 12 个候选重点，每段最多一处字幕修改。超限、模型不可用、超时或回复异常时，整条视频回退到规则流程。审批与结果面板显示实际情况。标题受镜头密度、时长、信息图和自有素材影响，采纳数量可能减少。
- **隐私** 全文模型只接收本地校正后的分段文字和序号。客户端限制在回环地址，禁用系统代理和 HTTP 重定向。选择外部素材来源仍可能联网，选择服务端配置模式时则沿用原有的模型与网络设置。请勿把本地素材、日志、模型或密钥提交到版本库。

### Windows 本地启动

已有 CPU 推理程序、模型和项目依赖时，在仓库根目录执行 `./Start-LocalAI.ps1`。脚本检查服务状态，按需启动本地模型和网页。打开 [帧语工坊](http://127.0.0.1:8000/#/tools/semantic-video)。

新环境需要先安装项目依赖（包括 `pypinyin`）、准备 faster-whisper 模型，并选择以下一种推理环境。

1. 将官方 [llama.cpp Windows CPU 发行包](https://github.com/ggml-org/llama.cpp/releases) 中的 `llama-server.exe` 和同目录依赖库放到 `storage/llama-cpu/`，将 [Qwen2.5 1.5B Instruct 的 Q4_K_M 文件](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF) 存为 `storage/models/qwen2.5-1.5b-instruct-q4_k_m.gguf`。脚本使用端口 18082、模型别名 `qwen-local`，只监听本机。运行程序和模型均未纳入仓库。
2. 自备在本机运行、支持 JSON 回复的 OpenAI 兼容服务，按 `.env.example` 设置进程环境变量 `FULLTEXT_BASE_URL` 和 `FULLTEXT_MODEL`，再启动后端。服务地址示例为 `http://127.0.0.1:11434/v1`。自定义服务需自行启动。Worker 模式下要在执行任务的进程中配置模型。

## 渲染前校对字幕和标题

- 选择「Agent 工作流」和「始终审批」。在「确认字幕与分镜」中，按时间对照口播和上屏文字。普通短标题可以直接改，时间轴等按口播原词生成的图形需要先改字幕。
- 展开「全部字幕」逐句改错。要按新字幕重新提炼标题，点「根据字幕生成分镜」。这会替换当前分镜草稿，包括手动修改的标题。核对后再确认。只想手工调整字幕和标题时，直接点「保存修改并继续」。
- 已完成的任务可在字幕和动画面板用表单修改。仅改字幕时重新规划，同时改动分镜时优先使用手动计划。开发者选项默认收起。旧成片不会自动更新。
- 词典和本地模型各有覆盖范围。复杂句与专有名词仍需校对。

## 选择全片动效风格

在上传页选择「极简」或「手绘」。Agent 审批期间也能更改。已完成的任务可以在「动画计划」切换风格，保存后渲染整片。只改风格时复用原转写、时间和分镜。保存会更新当前任务的输出，想保留两版可先下载上一版。

- **极简** 使用深色卡片、薄荷色线条和清晰的无衬线字。
- **手绘** 使用暖色纸张、手绘笔锋、圈号和胶带。中文字体按运行环境回退。
- 通过接口上传时可传表单字段 `motion_style=minimal` 或 `motion_style=sketch`。在审批重新规划时可传同名字段。修改分镜和成片时使用 `plan.motion_style`。未指定时默认极简。切换只影响图形和文字呈现，不会修改主视频的色调。

原理、例子和限制见 [动效指南](MOTION_GUIDE.md)。

## 全屏文字页

新任务默认勾选「自动插入全屏文字页」。系统会在素材排好后，从现有分镜中挑选部分重点、对比、章节和清单。选中的时段会完整覆盖原画面，保留口播和同步字幕，随后返回原片。它不会延长视频。没有合适时段时，成片可能只有叠字。

在审批或成片的「动画计划」里，可为单个合适的分镜切换「全屏文字页」。时间轴、素材、仅字幕和不足 0.9 秒的片段不提供开关。先按字幕重新规划，再做手动微调。旧任务可以直接勾选已有的文字分镜并重新渲染。

接口上传字段为 `auto_text_pages`，默认开启，传 `false` 可关闭自动选择。保存分镜时使用 `plan.animations[].text_page` 控制展示，未指定的旧分镜默认叠字。具体节奏与限制见 [动效指南](MOTION_GUIDE.md)。

## 用自己的素材跟随口播切换画面

1. 选择原片 MP4，处理模式选「本地 AI 全文理解」。默认「智能匹配（仅本地）」优先使用个人素材，再查本地图库，缺图时生成信息图。选择「智能匹配（允许联网搜索）」才会在本地未命中时查询外部图库。Mock 使用固定台词。
2. 在「我的素材（可选）」分批选择 JPG、PNG 或 MP4。最多 8 份，每份不超过 20 MB，合计不超过 50 MB。视频至少 0.5 秒。也可以在已完成的任务中点「用原片添加素材」，使用原始视频和本次选择的素材、设置生成新任务，原成片保留。
3. 如果希望指定位置，填写口播原词，例如「蓝色，海边」。每个关键词 2～32 个字符。手填后只按这些词找位置。留空先按文件名找，找不到再用本地视觉模型。可取消勾选「文件名没匹配时，在本机识别画面」。
4. 在「始终审批」或成片的「素材审核」里查看匹配方式、口播和时间。素材最多使用一次，静音全屏显示 0.5～3 秒，保留口播和字幕。插入时会替换重叠的自动动画。没有对应词、识别不确定、时间不足或镜头过密都可能跳过。
5. 时间对照、明确列举、简短的「不是…而是…」可以分别触发时间轴、清单和对比图。可在 [动效指南](MOTION_GUIDE.md) 查看示例与限制。

### 可选的本地画面识别

在项目根目录安装 Python 依赖后，如本机还没有视觉模型，可以执行以下命令。脚本从 [Xenova 的 CLIP ViT-B/32 仓库](https://huggingface.co/Xenova/clip-vit-base-patch32) 下载固定版本的两个 ONNX 文件和分词器，约 156 MB，逐个校验 SHA-256，保存到 `storage/models/clip-vit-base-patch32/`。下载需要联网，上传任务本身不会触发下载。

```powershell
.\.conda\python.exe scripts\install_material_vision.py
```

- CLIP 在本机 CPU 上将画面与 50 类常见事物和场景的描述做比较。照片取中心区域，视频只看开头最多 3 秒里的 3 帧，至少 2 帧一致才采纳。主角位于边缘、镜头频繁切换或话题超出词表时，建议手动填词。
- 标准和 Agent 共用同一套匹配。视觉模型和全文模型可独立使用，缺少视觉模型时仍能匹配手填词和文件名。识别流程不外传素材。选择外部素材源或外部规划服务时仍应注意原有网络设置。
- 接口仍为 `POST /api/videos`。用 multipart 提交原片 `file` 或已完成任务的 `source_task_id`，后者需要同时上传素材。按顺序重复 `materials` 和 `material_keywords` 字段，关键词可逐项留空或整组省略。可传 `material_vision=false` 关闭识别，默认开启。审批、审批重新规划和 `GET /api/videos/{task_id}/media` 的 `materials` 返回匹配来源、标签、使用片段或跳过原因。

## 处理流程

```text
上传 MP4
   ↓
视频检测与音频提取
   ↓
中文语音识别
   ↓
识别文本纠错
   ↓
语义动画规划
   ↓
计划校验与人工审批
   ↓
Remotion 动画渲染
   ↓
FFmpeg 视频合成与质量检查
   ↓
输出完整视频
```

## 技术栈

- 后端：FastAPI、Pydantic、SQLAlchemy、Alembic
- 前端：HTML、CSS、JavaScript
- 动画渲染：React、TypeScript、Remotion
- 视频处理：FFmpeg、ffprobe
- 语音识别：faster-whisper
- 数据存储：SQLite、本地文件系统
- 测试：pytest
- 可选语义规划：规则引擎、本地 LLM、DeepSeek

## 项目结构

```text
backend/app/          FastAPI 后端与视频处理服务
frontend/             浏览器网页界面
animation-renderer/   React/Remotion 动画模板
config/               中文识别纠错配置
assets/               本地知识素材
tests/                自动化测试
storage/              本地运行数据，不上传 GitHub
```

## 快速启动（Windows）

### 1. 安装运行环境

请先安装：

- Python 3.12
- Node.js 和 npm
- FFmpeg，并确保 `ffmpeg`、`ffprobe` 可以在命令行运行
- Git

### 2. 下载项目

```powershell
git clone https://github.com/betechleader/semantic-video-animation-agent.git
cd semantic-video-animation-agent
```

### 3. 创建 Python 环境

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade pip
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### 4. 安装动画渲染依赖

```powershell
cd animation-renderer
npm.cmd install
cd ..
```

### 5. 初始化数据库

```powershell
.\.venv\Scripts\python.exe -m alembic upgrade head
```

### 6. 启动服务

```powershell
.\.venv\Scripts\python.exe -m uvicorn backend.app.main:app --reload
```

浏览器打开：

http://127.0.0.1:8000

前端页面由 FastAPI 同时提供，不需要单独启动前端服务。

## 快速验证

第一次运行建议在上传页面选择 **Mock** 处理模式。

Mock 模式不需要 API Key，也不需要下载语音识别模型，适合快速检查：

- 视频上传
- 任务状态更新
- 字幕与语义计划生成
- Remotion 动画渲染
- FFmpeg 视频合成
- 结果预览与下载

真实语音识别模式使用本地 faster-whisper 模型。模型文件体积较大，因此不会上传到 GitHub，需要使用者自行准备。

## 工作流模式

### 标准模式

按照固定流程完成语音识别、语义规划、渲染和结果输出，适合稳定处理。

### Agent 模式

提供更完整的任务执行与校验流程，包括：

- 结构化语义计划
- 计划规则验证与有限次数修复
- 人工审批、编辑和拒绝
- 中断任务恢复
- 隐私安全的执行记录
- 防止重复审批触发多次渲染

## 本地知识库（P6）

P6 提供一个与视频任务目录分离、但仍位于项目 `storage/knowledge/` 内的受控知识库。它目前不接入 AnimationPlan 或 Agent planning；带引用的 RAG 规划属于后续 P7。

- 支持导入 UTF-8 编码的 `.txt`、`.md`、`.json`，单文件默认上限 5 MB。
- 文档和分块使用内容哈希生成稳定 ID；重复内容不会重复入库，索引版本变化时会原位重建分块。
- `keyword` 使用中文字符/双字词友好的 BM25，`vector` 使用本地向量余弦相似度，`hybrid` 合并两路分数并去重，可选词法重排。
- 默认 `local_hash` 向量后端完全离线、无需模型。可选 `bge_m3` 使用固定版本的 `sentence-transformers`，但只从本地缓存或本地路径加载，并强制 `local_files_only=True`、`trust_remote_code=False`；运行和测试都不会自动下载模型。
- 当前使用现有 SQLite 保存元数据、分块和向量。对于项目内小型知识库，这比增加常驻 Qdrant 服务更轻量且易恢复；如果语料规模显著增长，可以在保持 Provider 接口不变的前提下替换向量存储。

CLI 示例：

```powershell
.\.conda\python.exe -m alembic upgrade head
.\.conda\python.exe -m backend.app.knowledge_cli import assets\my-notes.md --metadata '{"topic":"demo"}'
.\.conda\python.exe -m backend.app.knowledge_cli list
.\.conda\python.exe -m backend.app.knowledge_cli search "需要检索的问题" --method hybrid --rerank
.\.conda\python.exe -m backend.app.knowledge_cli delete doc_0123456789abcdef01234567
```

API：

- `POST /api/knowledge/documents`：multipart 上传 `file`，可选 `metadata_json`。
- `GET /api/knowledge/documents`：列出来源、摘要、分块数、索引版本和 embedding 标识。
- `POST /api/knowledge/search`：提交 `query`、`keyword|vector|hybrid`、`limit` 和 `rerank`。
- `DELETE /api/knowledge/documents/{document_id}`：只删除知识库根目录内的指定文档及其分块。

若要启用预先放入本地缓存的 BGE-M3：

```powershell
$env:KNOWLEDGE_EMBEDDING_PROVIDER = 'bge_m3'
$env:KNOWLEDGE_EMBEDDING_MODEL = 'BAAI/bge-m3'
$env:KNOWLEDGE_EMBEDDING_LOCAL_FILES_ONLY = 'true'
```

## 带引用的 Agent 语义规划（P7）

P7 只把本地知识库接入 `agent` 工作流；`standard` 仍沿用原来的稳定规划与渲染链路，不要求知识库存在。

- planning 节点通过强类型 `retrieve_evidence` 工具对纠错后的转写分段执行有界混合检索，并把证据传给规则、本地 LLM 或 DeepSeek Planner。
- 需要事实支持的知识视觉会保存 `evidence_ids`、`confidence` 和 `selection_reason`，计划顶层保存来源、摘录、内容哈希和索引版本。没有支持证据时，事实视觉会降级为转写强调或明确的抽象视觉包装。
- validation、人工审批、正式 render 和审核重渲染都会重新解析当前知识索引。证据被删除、替换、改写，或计划摘录与当前 chunk 不一致时，旧计划会被判定为失效，不能继续渲染。
- `GET /api/videos/{task_id}/evidence` 返回审核用的来源、摘录、引用动画和 `valid|missing|stale` 状态；现有 Agent 审批区和完成页“知识证据”标签会展示这些真实数据。
- Agent Trace 记录查询哈希、查询长度、召回数量和采用的 evidence ID，不记录查询正文、转写正文、证据正文、绝对路径或内部思维链。
- 如果选择远程 DeepSeek Planner，纠错转写、导演指令、修复违规项以及检索到的证据摘录会发送到固定官方端点；本地 Mock、规则 Planner 和本地 LLM 不改变其既有网络边界。

离线评测新增 `evidence_retrieval_hit_rate` 和 `citation_correctness_rate`，使用自造知识片段与内存 Fake 检索，不读取用户 `storage` 内容，也不访问网络。

## 本地 MCP 工具服务（P9）

P9 使用官方 MCP Python SDK `2.1.1` 提供本地 `stdio` 服务，不增加 HTTP 监听端口，也不改变普通网页和 FastAPI API。启动命令：

```powershell
.\.conda\python.exe -m backend.app.mcp_server
```

MCP 工具包括 `create_video`、`get_video_status`、`get_agent_trace`、`search_asset`、`get_pending_approval`、`approve_plan`、`replace_asset`、`rerender_video` 和 `download_result`。资源模板包括任务状态、脱敏 Agent Trace 和完成视频：

- `video://tasks/{task_id}`
- `video://tasks/{task_id}/trace`
- `video://tasks/{task_id}/result`

工具参数和返回值由 Pydantic 生成明确 JSON Schema。只读查询与有副作用的创建、审批、素材搜索缓存、替换和重渲染在 MCP 注解中分开标记；注解只是客户端提示，真正的权限边界仍由服务端任务状态、原子审批更新、规划/证据/安全区校验和任务内素材清单保证。

`create_video` 只接受有大小上限的 base64 MP4，不接受客户端文件路径。`replace_asset` 只接受当前任务候选清单中的 `candidate_id`，不接受任意 URL。下载工具只返回 MCP 资源 URI，结果资源返回 `video/mp4` 字节，不公开 `storage` 绝对路径。所有写操作继续写入现有任务事件审计。本阶段没有增加 HTTP transport；如果后续增加，必须先加入认证并限制绑定地址。

SDK 版本选择依据：[MCP Python SDK 2.1.1](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.1.1) 和 [官方工具/Schema 文档](https://py.sdk.modelcontextprotocol.io/servers/tools/)。

## 持久 Worker 与部署（P10）

默认 `EXECUTION_MODE=local` 完整保留原来的单进程轻量运行方式。需要进程崩溃恢复时，可设置 `EXECUTION_MODE=worker`，分别启动 API 与本地持久 Worker：

```powershell
$env:EXECUTION_MODE = 'worker'
.\.conda\python.exe -m uvicorn backend.app.main:app --reload
# 另一个终端
$env:EXECUTION_MODE = 'worker'
.\.conda\python.exe -m backend.app.worker
```

Worker 使用现有 `storage/tasks.sqlite3` 保存执行任务、幂等键、有限尝试次数、租约和心跳。Worker 崩溃后，另一 Worker 会在租约过期后接管；Agent 继续使用节点 Checkpoint，standard/review 使用固定任务产物路径安全重试。当前项目是单机本地工具，因此没有把 Redis 设为默认依赖；如果未来扩展为多主机高并发，可在保持执行接口不变的前提下替换队列存储。

健康与本地指标端点：

- `GET /health/live`：进程存活。
- `GET /health/ready`：数据库可用；worker 模式还要求存在新鲜 Worker 心跳。
- `GET /metrics`：Prometheus 文本格式的任务/执行状态聚合，不包含任务 ID、转录、路径或用户内容。

Docker 开发/演示环境默认使用完全离线的 Mock Provider：

```powershell
docker compose up --build
```

Compose 只把 API 暴露到 `127.0.0.1:8000`，API 与 Worker 共享命名存储卷。CI 会运行 Python 测试、语法/格式/类型检查、数据库迁移、离线 Eval、Renderer build 和 Compose 配置校验。

## 测试

运行 Python 测试：

```powershell
.\.venv\Scripts\python.exe -m pytest -vv
```

验证 Remotion 构建：

```powershell
cd animation-renderer
npm.cmd run build
```

当前测试基线见 [开发状态](DEVELOPMENT_STATUS.md)。

## 渲染失败和磁盘空间

- 打开「设置 → 本地数据」查看渲染盘的剩余空间和可清理大小。点击「清理临时文件」仅清除已结束任务的临时动画图层，以及成功任务的提取音频和渲染参数。原片、个人素材、成片、字幕、分镜和审批记录都会保留。
- 打开「最近任务」中的失败记录。如果已有原片和可用的字幕、分镜，并且任务已进入渲染阶段，可以点击「沿用字幕和分镜重新渲染」。重试会重新生成动画和成片，无需再做语音识别。上传或识别阶段失败的任务需要重新创建。
- 渲染临时帧与动画文件位于任务目录。导出通过质量检查后自动移除动画图层。空间估算受分辨率、时长、帧率和内容复杂度影响，多个任务同时运行时仍需留出额外空间。

## 隐私与本地数据

以下运行数据保存在本地 `storage/` 目录，不会提交到 GitHub：

- 用户上传的视频
- 提取的音频
- 语音识别文本
- SQLite 数据库
- 动画中间文件
- 最终生成的视频
- 任务日志与本地模型

仓库不包含演示者的真实视频、私人邮箱、API Key 或历史任务数据。

## 外部素材说明

外部图片和视频素材仅用于原型验证。系统会记录素材来源、查询关键词和使用区间，但使用者仍需自行检查版权、人物肖像、商标和发布平台规则。

仓库中的书籍封面参考素材不代表已经取得商业使用授权，不建议直接用于商业发布。

## 当前状态

当前版本已经完成本地语义视频动画的基础工作流、Agent 审批流程、任务恢复、素材审核和中英文网页界面。

这是一个本地工程原型，不提供云端账户、在线同步、订阅或托管服务。
