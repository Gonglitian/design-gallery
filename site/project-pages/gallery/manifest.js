/* generated list of styles & components (paths relative to repo root) */
window.PP_MANIFEST = [
 {
  "id": "academic",
  "name": "学术模板风 Academic (Nerfies family)",
  "desc": "默认论文项目页：一眼可识别、组件齐、最好复用。",
  "template": "styles/academic/template/index.html",
  "components": [
   {
    "id": "header",
    "name": "页眉：标题 + 作者 + 链接药丸 Header",
    "desc": "会议徽章、两行标题、作者上标单位、深色药丸链接（Paper / arXiv / Code / Video / Data）。",
    "file": "styles/academic/components/header.html"
   },
   {
    "id": "teaser",
    "name": "Teaser 视频 Teaser",
    "desc": "进入视口才加载并静音循环播放；下方一句加粗项目名的 tagline。",
    "file": "styles/academic/components/teaser.html"
   },
   {
    "id": "abstract",
    "name": "摘要 Abstract",
    "desc": "居中标题 + 两端对齐的窄栏正文。",
    "file": "styles/academic/components/abstract.html"
   },
   {
    "id": "video-carousel",
    "name": "视频轮播 Video carousel",
    "desc": "scroll-snap 横向轨道，箭头 + 圆点；只在可见时播放。",
    "file": "styles/academic/components/video-carousel.html"
   },
   {
    "id": "compare-slider",
    "name": "前后对比滑条 Before / after",
    "desc": "拖动中线比较 baseline 与 ours；两段视频自动同步。键盘可操作（range input）。",
    "file": "styles/academic/components/compare-slider.html"
   },
   {
    "id": "model-3d",
    "name": "3D 模型查看器 3D viewer",
    "desc": "滚到附近才加载 &lt;model-viewer&gt;（Google 开源 web component），可拖动旋转；适合放夹爪、场景重建、点云网格。",
    "file": "styles/academic/components/model-3d.html"
   },
   {
    "id": "bibtex",
    "name": "BibTeX + 一键复制 BibTeX",
    "desc": "代码块 + 复制按钮；剪贴板不可用时自动选中文本。",
    "file": "styles/academic/components/bibtex.html"
   },
   {
    "id": "footer",
    "name": "页脚 Footer",
    "desc": "致谢 + 模板来源说明 + 回到顶部。",
    "file": "styles/academic/components/footer.html"
   },
   {
    "id": "logo-wall",
    "name": "机构 logo 墙 Logo wall",
    "desc": "单位 logo 占位栅格（请换成你有权使用的 logo），适合多机构合作的数据集/平台论文。",
    "file": "styles/academic/components/logo-wall.html"
   },
   {
    "id": "stat-strip",
    "name": "数字条 Stat strip",
    "desc": "三到四个大数字（回合数 / 场景 / 任务 / 机构），数据集与平台类论文的“一眼规模”。",
    "file": "styles/academic/components/stat-strip.html"
   },
   {
    "id": "lite-embed",
    "name": "点击加载视频嵌入 Lite embed",
    "desc": "YouTube / Bilibili 外链视频的“门面”：点击前不发任何网络请求，点击后才加载 iframe（data-pp-embed）。",
    "file": "styles/academic/components/lite-embed.html"
   }
  ]
 },
 {
  "id": "paper-minimal",
  "name": "纸面极简风 Paper-minimal (Google Robotics / Barron family)",
  "desc": "文字优先的窄栏论文页：细标题、图标链接、三线表、方法切换。适合方法/理论为主的论文。",
  "template": "styles/paper-minimal/template/index.html",
  "components": [
   {
    "id": "masthead",
    "name": "页眉：细标题 + 图标链接 Masthead",
    "desc": "300 字重居中标题、作者（★ 共一）、单位、会议行、图标在上的链接行。",
    "file": "styles/paper-minimal/components/masthead.html"
   },
   {
    "id": "abstract",
    "name": "摘要 + TL;DR Abstract",
    "desc": "两端对齐的窄栏摘要，前置一句 TL;DR 引用块。",
    "file": "styles/paper-minimal/components/abstract.html"
   },
   {
    "id": "figure",
    "name": "编号图 Figure",
    "desc": "窄栏单图（视频或图片）+ 加粗编号的图注；can 2 / 3 列并排。",
    "file": "styles/paper-minimal/components/figure.html"
   },
   {
    "id": "method-switcher",
    "name": "方法切换舞台 Method switcher",
    "desc": "一个舞台、一排文字标签：点击切换 Ours / Baseline / GT，播放时间保持不变（data-pp-switch）。",
    "file": "styles/paper-minimal/components/method-switcher.html"
   },
   {
    "id": "video-pair",
    "name": "并排对比 Side-by-side pair",
    "desc": "左右两段视频 + 方法名/指标行；窄页也保持两列，手机堆叠。",
    "file": "styles/paper-minimal/components/video-pair.html"
   },
   {
    "id": "results-table",
    "name": "Booktabs 结果表 Results table",
    "desc": "论文式三线表：粗上下线 + 细表头线，最佳加粗，Ours 行浅底，表注。",
    "file": "styles/paper-minimal/components/results-table.html"
   },
   {
    "id": "citation-footer",
    "name": "引用 + 页脚 Citation & footer",
    "desc": "BibTeX（可复制）、致谢、模板来源说明。",
    "file": "styles/paper-minimal/components/citation-footer.html"
   }
  ]
 },
 {
  "id": "demo-grid",
  "name": "演示网格风 Demo grid (UMI / DP family)",
  "desc": "机器人 demo 密集页：人 vs 策略、视频墙、同步多视角、指标。",
  "template": "styles/demo-grid/template/index.html",
  "components": [
   {
    "id": "header",
    "name": "页眉：机构条 + 彩色标题 Header",
    "desc": "机构 logo 占位条、机构色大标题、细体副标题、作者行。logo 请换成你有权使用的图片。",
    "file": "styles/demo-grid/components/header.html"
   },
   {
    "id": "human-vs-policy",
    "name": "人类示范 vs 策略执行 Human vs. policy",
    "desc": "1 列人类示范 + 2 列自主 rollout 的对照网格，带倍速角标；一眼说明“从人到机器人”。",
    "file": "styles/demo-grid/components/human-vs-policy.html"
   },
   {
    "id": "task-block",
    "name": "任务块 + 消融对照 Task block",
    "desc": "任务名 + Task / Ablation 说明 + ours vs 消融并排视频。",
    "file": "styles/demo-grid/components/task-block.html"
   },
   {
    "id": "sync-player",
    "name": "多视角同步播放器 Multi-view sync player",
    "desc": "多路视频共享一个播放/暂停、进度拖动、1×/2×/4× 倍速；自动纠正漂移。适合腕部相机 + 第三视角 + 仿真。",
    "file": "styles/demo-grid/components/sync-player.html"
   },
   {
    "id": "rollout-gallery",
    "name": "Rollout 画廊 + 筛选 Rollout gallery",
    "desc": "成功/失败徽章、按任务或结果筛选、计数、倍速切换（作用于整个画廊）。失败案例也放出来更可信。",
    "file": "styles/demo-grid/components/rollout-gallery.html"
   },
   {
    "id": "metrics-table",
    "name": "指标表 Metrics table",
    "desc": "等宽数字、最佳值加粗、本方法行高亮；窄屏横向滚动。",
    "file": "styles/demo-grid/components/metrics-table.html"
   },
   {
    "id": "trajectory-plot",
    "name": "轨道/曲线图位 Trajectory &amp; plot slot",
    "desc": "内联 SVG 示例（轨迹或训练曲线）+ 图例；可整块替换为 Plotly / 自绘 canvas / 静态 SVG。",
    "file": "styles/demo-grid/components/trajectory-plot.html"
   },
   {
    "id": "resources",
    "name": "资源入口行 Resources row",
    "desc": "代码 / 硬件指南 / 数据 / 教程图标 + 教程视频嵌入位；硬件类项目最常被点开的区域。",
    "file": "styles/demo-grid/components/resources.html"
   },
   {
    "id": "qualitative-grid",
    "name": "定性对比矩阵 Qualitative grid",
    "desc": "行 = 任务，列 = 方法（Ours / Baselines），列头粘性；统一倍速（data-pp-speed-scope）。",
    "file": "styles/demo-grid/components/qualitative-grid.html"
   }
  ]
 },
 {
  "id": "apple",
  "name": "苹果叙事风 Apple narrative (SuperMimic family)",
  "desc": "旗舰发布：一屏一个主张，滚动讲故事。",
  "template": "styles/apple/template/index.html",
  "components": [
   {
    "id": "nav",
    "name": "毛玻璃胶囊导航 Glass pill nav",
    "desc": "固定悬浮、毛玻璃背景、Explore 下拉（Esc / 点外部关闭）、描边与实心胶囊按钮。",
    "file": "styles/apple/components/nav.html"
   },
   {
    "id": "hero",
    "name": "超大标题 Hero + 舞台视频",
    "desc": "一句主张做标题；圆角舞台视频（手机 4:5）+ 暂停按钮；下方胶囊说明条带 CTA。",
    "file": "styles/apple/components/hero.html"
   },
   {
    "id": "highlights",
    "name": "亮点横滑卡片 Highlights carousel",
    "desc": "全宽出血的大圆角卡片轨道，左缘与正文对齐；圆点 + 箭头。",
    "file": "styles/apple/components/highlights.html"
   },
   {
    "id": "stats",
    "name": "大数字 Stats band",
    "desc": "3 个渐变大数字 + 一行解释；滚动渐显。",
    "file": "styles/apple/components/stats.html"
   },
   {
    "id": "sticky-story",
    "name": "粘性叙事 Sticky storytelling",
    "desc": "左侧媒体粘住，右侧文字分步滚动；每一步切换对应视频层并只播放当前层。",
    "file": "styles/apple/components/sticky-story.html"
   },
   {
    "id": "compare-table",
    "name": "双栏对比 Side-by-side table",
    "desc": "Ours vs. 基线两列，逐行大数字；适合算力、数据量、成功率这类对比。",
    "file": "styles/apple/components/compare-table.html"
   },
   {
    "id": "faq-bibtex",
    "name": "问答 + BibTeX FAQ &amp; citation",
    "desc": "原生 &lt;details&gt; 手风琴（无 JS 也能用），下接圆角 BibTeX 卡片与复制按钮。",
    "file": "styles/apple/components/faq-bibtex.html"
   },
   {
    "id": "sticky-cta",
    "name": "悬浮行动按钮 Sticky CTA",
    "desc": "当指定区域（如对比表）在屏幕内时，底部浮出毛玻璃胶囊 CTA。",
    "file": "styles/apple/components/sticky-cta.html"
   },
   {
    "id": "footer",
    "name": "页脚 Footer",
    "desc": "浅灰小字页脚：脚注、版权、模板说明。",
    "file": "styles/apple/components/footer.html"
   }
  ]
 },
 {
  "id": "cinematic",
  "name": "暗色电影风 Cinematic (Figure Helix / Gemini Robotics family)",
  "desc": "全幅视频封面、暗色底、大字标题、胶囊目录与卡片轨道：产品级发布与公司博客。",
  "template": "styles/cinematic/template/index.html",
  "components": [
   {
    "id": "nav",
    "name": "透明导航 Overlay nav",
    "desc": "覆盖在 hero 之上的透明导航，滚动后变毛玻璃实底；窄屏折叠成菜单（data-pp-navsolid + data-pp-menu）。",
    "file": "styles/cinematic/components/nav.html"
   },
   {
    "id": "hero-cover",
    "name": "全幅封面 Hero cover",
    "desc": "全屏循环视频 + 渐变压暗 + 左下大标题；带暂停按钮。",
    "file": "styles/cinematic/components/hero-cover.html"
   },
   {
    "id": "jumplinks",
    "name": "粘性胶囊目录 Jumplinks",
    "desc": "页面内锚点的胶囊条，粘在顶部，滚动时当前章节反白（data-pp-spy）。",
    "file": "styles/cinematic/components/jumplinks.html"
   },
   {
    "id": "lede",
    "name": "大段导语 Lede",
    "desc": "居中的大号段落，部分文字灰化以突出重点；进入视口渐显。",
    "file": "styles/cinematic/components/lede.html"
   },
   {
    "id": "card-rail",
    "name": "模型卡片轨道 Card rail",
    "desc": "横向滚动的圆角竖卡：媒体 + 标签 + 标题 + 说明；箭头与圆点（data-pp-carousel）。",
    "file": "styles/cinematic/components/card-rail.html"
   },
   {
    "id": "feature-split",
    "name": "图文分栏 Feature split",
    "desc": "大圆角媒体 + 标题段落 + 带加粗引导语的要点列表；可左右翻转。",
    "file": "styles/cinematic/components/feature-split.html"
   },
   {
    "id": "chart-card",
    "name": "图表卡片 Chart card",
    "desc": "深色卡片内的原创内联 SVG 折线图（可换成你的图），含图例与图注。",
    "file": "styles/cinematic/components/chart-card.html"
   },
   {
    "id": "partners-cta",
    "name": "合作伙伴 + 行动号召 Partners & CTA",
    "desc": "logo 占位墙 + 浅色大圆角 CTA 面板（邮箱表单，仅示意）。",
    "file": "styles/cinematic/components/partners-cta.html"
   },
   {
    "id": "footer",
    "name": "页脚 Footer",
    "desc": "细分隔线 + 链接行 + 版权。",
    "file": "styles/cinematic/components/footer.html"
   }
  ]
 },
 {
  "id": "longform",
  "name": "长文博客风 Long-form (π0 blog / Lil'Log family)",
  "desc": "模型发布与技术长文：窄栏、目录、宽幅图。",
  "template": "styles/longform/template/index.html",
  "components": [
   {
    "id": "post-header",
    "name": "文章页眉 Post header",
    "desc": "顶栏 + kicker/日期 + 标题 + 导语 + 可折叠的长作者列表 + 元信息行。",
    "file": "styles/longform/components/post-header.html"
   },
   {
    "id": "toc",
    "name": "目录 + 滚动高亮 TOC",
    "desc": "窄屏是可折叠卡片；≥1280px 自动挪到左侧留白并跟随滚动高亮当前小节。",
    "file": "styles/longform/components/toc.html"
   },
   {
    "id": "figure",
    "name": "宽幅视频图 Wide figure",
    "desc": "比正文栏更宽的视频网格 + 编号图注；视频只在可见时播放。",
    "file": "styles/longform/components/figure.html"
   },
   {
    "id": "aside",
    "name": "提示框 + 旁注 Callout &amp; sidenote",
    "desc": "左边框提示框；Tufte 式旁注——宽屏浮到右侧页边，窄屏点数字展开（纯 CSS）。",
    "file": "styles/longform/components/aside.html"
   },
   {
    "id": "task-tabs",
    "name": "任务选项卡 Task tabs",
    "desc": "WAI-ARIA tabs（方向键切换），每个面板一段 demo + 一句说明；隐藏面板的视频会暂停。",
    "file": "styles/longform/components/task-tabs.html"
   },
   {
    "id": "code-cite",
    "name": "代码块 + 引用 + 脚注 Code, citation, footnotes",
    "desc": "深色代码块带语言标签与复制；文末引用卡片和脚注列表。",
    "file": "styles/longform/components/code-cite.html"
   },
   {
    "id": "meta-grid",
    "name": "等宽元信息表 Meta grid",
    "desc": "暖色长文的元信息：Published / Contact / Paper，等宽小字（需 data-theme=warm 才有暖色）。",
    "file": "styles/longform/components/meta-grid.html"
   },
   {
    "id": "infographic-card",
    "name": "信息卡 Infographic card",
    "desc": "米黄色圆角卡 + 荧光标记，用于概括“三步流程 / 关键要点”。",
    "file": "styles/longform/components/infographic-card.html"
   },
   {
    "id": "bar-results",
    "name": "纯 CSS 柱状图 Bar results",
    "desc": "无需图表库的横向柱状图，Ours 行高亮；进入页面即渐入宽度。",
    "file": "styles/longform/components/bar-results.html"
   }
  ],
  "variants": [
   {
    "id": "warm",
    "name": "暖色 Warm（π0 博客）",
    "file": "styles/longform/template/warm.html"
   }
  ]
 },
 {
  "id": "playground",
  "name": "交互试玩风 Playground (DreamFusion / Genie family)",
  "desc": "控件驱动媒体：提示词选择、3D 查看器、任务×策略控制台、动作面板。",
  "template": "styles/playground/template/index.html",
  "components": [
   {
    "id": "header",
    "name": "页眉 + 状态胶囊 Header",
    "desc": "状态胶囊（live / placeholder）、标题带强调色词、导语与链接按钮。",
    "file": "styles/playground/components/header.html"
   },
   {
    "id": "prompt-picker",
    "name": "提示词选择器 Prompt picker",
    "desc": "左侧列表、右侧暗色舞台：选择提示词即切换对应视频，保留播放时间；一键复制提示词（data-pp-switch）。",
    "file": "styles/playground/components/prompt-picker.html"
   },
   {
    "id": "viewer-stage",
    "name": "3D 查看器 Viewer stage",
    "desc": "懒加载 model-viewer + 工具条（自动旋转开关、重置视角）+ 底部状态栏。",
    "file": "styles/playground/components/viewer-stage.html"
   },
   {
    "id": "policy-console",
    "name": "策略控制台 Policy console",
    "desc": "任务 × 策略下拉 + 倍速：切换到对应 rollout，实时显示成功/失败徽章、成功率、试验数与学习曲线（data-pp-console）。",
    "file": "styles/playground/components/policy-console.html"
   },
   {
    "id": "action-pad",
    "name": "动作面板 Action pad",
    "desc": "世界模型式交互：方向键 / 按钮发出“潜动作”，小世界里的智能体移动并留下轨迹（data-pp-pad，示意实现，换成你的模型接口）。",
    "file": "styles/playground/components/action-pad.html"
   },
   {
    "id": "footer",
    "name": "页脚 Footer",
    "desc": "说明文字 + 引用入口。",
    "file": "styles/playground/components/footer.html"
   }
  ]
 }
];
