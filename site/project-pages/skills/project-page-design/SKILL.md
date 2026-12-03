---
name: project-page-design
description: Use when building, redesigning or reviewing a research project page — especially robot-learning / VLA / manipulation / humanoid papers — or when the user wants a reusable component (video wall, human-vs-policy grid, sync multi-view player, before/after slider, BibTeX copy, sticky storytelling). Routes to one of seven styles (academic, paper-minimal, demo-grid, apple, cinematic, longform, playground) with ready templates, vanilla components and shared performance/accessibility rules.
---

# 研究项目页设计 · Project Page Design

七套**零构建、无依赖**的项目页风格，每套 = 设计 token + 一组组件 + 一个可直接跑的模板。共享一个行为脚本 `shared/pp.js`（data-attribute 驱动）和 `shared/base.css`。

```
project-page-design/
├── SKILL.md                ← 你在这里：选风格、共享原则、内容清单
├── shared/  base.css · pp.js · assets/（原创占位视频 / 3D）
└── styles/
    ├── academic/       STYLE.md · style.css · components/*.html · template/index.html
    ├── paper-minimal/  …
    ├── demo-grid/      …
    ├── apple/          …
    ├── cinematic/      …
    ├── longform/       …（含 template/warm.html 暖色变体）
    └── playground/     …
```

## 1. 选风格 Decision guide

| 目标 | 选 | 理由 |
| --- | --- | --- |
| 普通会议/期刊论文的默认主页 | `academic` | 社区一眼认出是论文页；作者、链接、BibTeX 齐全；半天能上线 |
| 方法/理论为主、demo 不多，想最快最稳 | `paper-minimal` | 750px 窄栏、三线表、方法切换舞台；几乎不会出错 |
| 真机 demo 很多、系统/硬件类论文（采集设备、遥操作、模仿学习） | `demo-grid` | 人 vs 策略对照、视频墙、同步多视角、成功/失败筛选、定性对比矩阵 |
| 旗舰工作、想在社区出圈、有设计/剪辑预算（浅色） | `apple` | 一屏一个主张、滚动讲故事，第一印象上限最高；文案与视频成本也最高 |
| 产品级发布、有高质量剪辑视频（暗色大片感） | `cinematic` | 全幅封面、胶囊目录、卡片轨道；视频不够好时会暴露 |
| 模型发布、技术报告、开源公告、博客 | `longform` | 窄栏长文、目录、宽幅图、旁注、代码块；`data-theme="warm"` 给出 π0 博客式暖色 |
| 成果可交互：文生 3D、世界模型、选任务/策略看 rollout | `playground` | 提示词选择、3D 查看器、策略控制台、动作面板 |

拿不准时：先用 `academic`，把 `demo-grid` 的 `rollout-gallery`、`sync-player` 组件挂进去；某个成果可交互时再从 `playground` 借一个组件。各风格组件可以混用——它们只读同名的 `--pp-*` 变量，换皮即可。

快速判断问题：
1. 读者 10 秒内要看到什么？一个数字 → apple；一段机器人视频 → demo-grid / academic / cinematic；一句结论 → longform / paper-minimal；一个可操作的东西 → playground。
2. 有多少段 demo？0–3 → paper-minimal；< 6 → academic；6–40 → demo-grid；精选 3–5 段 + 大量叙事 → apple / cinematic。
3. 谁来维护？只会改 HTML 的同学 → paper-minimal / academic / demo-grid。
4. 想借鉴某个具体页面？看 `docs/SURVEY.md`（仓库根目录）：每个被调研页面归属哪种风格、token 是多少。

## 2. 工作流 Workflow (for an agent)

1. **收集内容**：按第 5 节清单向用户要齐材料；缺的用占位并列出来。
2. **选风格**：按第 1 节；把理由写一句给用户。
3. **复制**：`styles/<style>/template/index.html` + `styles/<style>/style.css` + `shared/`。复制到新仓库后，把 `../../../shared/` 与 `../style.css` 路径改成新位置（常见做法：`assets/pp/base.css`、`assets/pp/pp.js`、`assets/style.css`）。
4. **替换占位**：标题、作者、链接、BibTeX、视频（见第 4 节命令）。删掉用不到的 section，不要留空壳。
5. **自检**：本地 `python3 -m http.server` 打开；桌面 1440 与手机 390 两种宽度截图；控制台 0 报错；首屏 < 2 MB；Lighthouse 可选。
6. **部署**：GitHub Pages / Cloudflare Pages，纯静态，相对路径即可。

## 3. 共享原则 Shared principles

**第一印象（首屏）**
- 首屏只放：标题（或一句主张）+ 作者/机构 + 链接按钮 + 一段最强视频。论文全文、方法图下移。
- 主视频 3–8 秒循环、无字幕也能看懂；第一帧就要有机器人在动。
- 链接按钮固定顺序：Paper · arXiv · Code · Video · Data/Models；没有的写“即将发布”而不是死链。

**视频性能（最重要）**
- 统一写法：`<video data-pp-video muted playsinline loop preload="none" poster="…">` + `<source data-src="x.webm" type="video/webm"><source data-src="x.mp4" type="video/mp4">`。
- `pp.js` 只在视频接近视口时才加载 `data-src`，进入视口才播放，离开即暂停；同时播放数上限默认 6（`<html data-pp-max-videos="4">` 可改）。
- 必须 `muted playsinline`，否则 iOS 不会自动播放。
- 每段都要 poster（首帧或代表帧）；`preload="none"`。
- 手机端可用 `data-src-sm` 指向竖版/小尺寸文件。
- 单段循环 ≤ 2 MB；长片放 YouTube/Bilibili 并 `loading="lazy"`。
- 尊重 `prefers-reduced-motion`：不自动播放，显示 poster + 控件（pp.js 已处理）。

**可访问性 Accessibility**
- 每个视频有 `aria-label` 说明内容；图有 alt；图注写成完整句子。
- 交互组件全部可键盘操作：tabs 支持方向键，before/after 用 `<input type=range>`，菜单 Esc 关闭并还焦点。
- 颜色不是唯一信号：成功/失败徽章同时有文字。
- 对比度 ≥ 4.5:1；不要用浅灰写正文。

**移动端 Mobile**
- 断点：≤ 734 / 735–1068 / ≥ 1069（apple）；academic 600 / 768，demo-grid 640，longform 1280（目录移到页边）。
- 视频墙在手机上 ≤ 2 列；同步播放器在手机上纵向堆叠。
- 不要出现横向滚动条（模板已自检 overflow-x = 0）。
- 字体：系统字体栈优先并包含中文（PingFang SC / Microsoft YaHei / Noto Sans CJK SC）；Google Fonts 仅作渐进增强。

## 4. 媒体处理速查 Media recipes

```bash
# 循环片段：裁 6 秒、去音轨、宽 1280、H.264 + faststart
ffmpeg -ss 00:00:12 -t 6 -i raw.mov -an -vf "scale=1280:-2,fps=30" -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart clip.mp4
# 同一片段的 VP9 webm（通常更小）
ffmpeg -i clip.mp4 -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 -an clip.webm
# poster（第一帧）
ffmpeg -i clip.mp4 -frames:v 1 -q:v 4 clip.jpg
# 2×/4× 加速版（若不想依赖播放器倍速）
ffmpeg -i clip.mp4 -vf "setpts=PTS/2" -an -c:v libx264 -crf 26 clip-2x.mp4
# 多视角拼接成一段（替代 sync-player 的离线方案）
ffmpeg -i a.mp4 -i b.mp4 -i c.mp4 -filter_complex hstack=inputs=3 -an -c:v libx264 -crf 26 views.mp4
```

## 5. 内容清单 Content checklist

- [ ] 标题（≤ 12 词）+ 一句话副标题 / 主张
- [ ] 作者、单位、共同一作/通讯标注、会议名
- [ ] 链接：Paper PDF、arXiv、Code、Video、Data/Models、硬件 BOM（如有）
- [ ] Teaser：一段 3–8 秒最强视频（+ poster）
- [ ] 摘要（120–200 词）
- [ ] 方法图（SVG/PNG，宽 ≥ 1600）+ 一句解释
- [ ] 真机结果：每个任务 1 段成功 + 至少 1 段失败；标注播放倍速、是否剪辑
- [ ] 对比：baseline vs ours（并排或 before/after）
- [ ] 定量表：成功率 + 试验次数
- [ ] 硬件/数据/教程入口（系统类论文）
- [ ] 局限 / FAQ
- [ ] BibTeX（可复制）、致谢、联系方式
- [ ] OG 图（1200×630）、`<meta name="description">`、favicon

## 6. pp.js 属性速查 Behaviour API

| 属性 | 作用 |
| --- | --- |
| `data-pp-video` | 懒加载 + 视口内自动播放（并发上限） |
| `data-pp-lazy` | 只懒加载（同步/对比组件内部用） |
| `data-pp-sync` + `data-pp-play` / `data-pp-scrub` / `data-pp-time` | 多视频同步播放器 |
| `data-pp-speed="2"`（在 `data-pp-sync` 或 `data-pp-speed-scope` 内） | 倍速 |
| `data-pp-compare` | before/after 滑条 |
| `data-pp-tabs`（role=tab / tabpanel） | 选项卡 |
| `data-pp-filter` + `data-filter` / `data-tags` / `data-pp-count` | 画廊筛选 |
| `data-pp-carousel` + `.pp-track` / `data-pp-prev` / `data-pp-next` / `.pp-dots` | 轮播 |
| `data-pp-copy="#id"` | 复制文本（BibTeX、代码） |
| `data-pp-reveal` | 滚动渐显 |
| `data-pp-spy` | 目录滚动高亮 |
| `data-pp-menu` + `aria-controls` | 下拉菜单 |
| `data-pp-model` + `data-src` | 懒加载 `<model-viewer>` 3D |
| `data-pp-story` + `data-step` / `data-layer` | 粘性分步叙事 |
| `data-pp-cta="#zone"` | 区域可见时浮出 CTA |
| `data-pp-toggle="#video"` | 单个视频播放/暂停按钮 |
| `data-pp-switch` + `data-switch-pane` / `data-switch-to` / `data-switch-caption` | 多选一舞台（方法 / 提示词），切换时保持播放时间；`data-switch-on="hover"` 悬停切换 |
| `data-pp-console` + `data-ctl` / `data-clip` / `data-out` | 任务×策略下拉 → 对应 rollout + 结果徽章 + 指标 + 曲线；事件 `pp:console` |
| `data-pp-pad` + `.pg-world` / `data-act` | 动作面板（方向键/按钮），事件 `pp:pad`；玩具世界，可换成真实模型 |
| `data-pp-embed="https://…"` | 点击加载 iframe 的外链视频门面，点击前零请求 |
| `data-pp-navsolid="40"` | 滚动超过 40px 后加 `.is-solid`（透明导航变实底） |
| `data-model-ctl="rotate"` / `"reset"`（在 `data-pp-model` 附近） | 3D 查看器工具条 |

## 7. 不要做 Don'ts

- 不要复制他人项目页的视频、logo、论文插图、文案；只学结构与手法（见仓库 NOTICE.md）。
- 不要十几路视频同时 `autoplay` 且无懒加载。
- 不要把 GIF 当视频（体积大 5–10 倍）。
- 不要只放成功案例；不要不标倍速。
- 不要为一个项目页引入前端框架和构建链，除非确有交互需求。

各风格细节：`styles/academic/STYLE.md`、`styles/demo-grid/STYLE.md`、`styles/apple/STYLE.md`、`styles/longform/STYLE.md`。
