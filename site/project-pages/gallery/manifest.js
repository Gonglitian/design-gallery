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
   }
  ]
 }
];
