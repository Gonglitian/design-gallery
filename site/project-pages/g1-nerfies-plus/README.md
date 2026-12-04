# G1 · Nerfies++ — 论文 / 机器人 project page

在 Nerfies 式学术项目页的基础上补齐了现代版本：全屏视频 hero + 超大标题、可折叠作者、TL;DR 三张结论卡、带倍速标注的视频墙、标题写成“问题”的章节、对比表、quickstart、FAQ、BibTeX 一键复制。

## 文件
```
index.html   结构与内容（所有可替换区块都有 <!-- SLOT: ... --> 注释）
tokens.css   设计 token（颜色 / 字体 / 字号 / 间距 / 圆角 / 缓动 / 断点说明）
style.css    组件样式，只引用 token
app.js       hero 播放/暂停、滚过 hero 后出现的 mini nav、视频懒加载、进场动画、复制按钮
assets/      示例图与视频（来源见 ../ASSETS.md）
```

## 区块（SLOT）
| SLOT | 怎么改 |
|---|---|
| mini-nav | 链接锚点对应各 `section` 的 id；滚过 hero 后才出现，出现前对键盘不可见 |
| hero | `data-variant="video"` 是视频背景；改成 `"brand"` 就是纯色品牌底（没有视频时用）。换视频：改 `<video poster src>`；pills 是 Paper / arXiv / Code / Video / Dataset 链接 |
| authors | 前 4–6 位直接列出，其余放进 `<details>`（“Show N more contributors”） |
| TL;DR + 3 卡 | 每张卡写一句结论 + 一个数字。示例里的数字都是占位，标了 `placeholder` |
| chapter ×N | 标题用问题（“Does it transfer to a new robot?”），正文 2–3 句回答，下面放证据。视频写成 `<video data-src>`，进入视口才加载；角标 `1×/2×/4×` 写真实倍速 |
| comparison table | 自己的方法那一行加 `class="ours"`，会高亮显示 |
| quickstart / BibTeX | 改 `<pre><code>` 内容；复制按钮会自动复制同一个 `.code` 容器里的代码 |
| FAQ | 每条是一个 `<details>` |

## Tokens
- 换品牌色：`--brand`（按钮、强调色）、`--brand-ink`（品牌色上的文字颜色，需保证对比度 ≥4.5）。
- hero 遮罩：`--veil`。背景视频越亮，遮罩要越深；当前设置下，hero 文字与背景的对比度实测 ≥9:1。
- 字体：`--font-display / --font-body / --font-mono`。Google Fonts 加载失败时退回系统字体，版式不会乱。
- 动效：`--dur-*`；开启 `prefers-reduced-motion` 时全部归零，hero 视频也不会自动播放。

## 断点
1024（视频网格 3→2 列）· 768（结论卡和视频网格都改成单列，mini nav 隐藏链接只保留标题和按钮）。内容最大宽度由 `--page`（1120px）控制，tokens.css 里也预留了 640 / 1280 两个断点。

## 适用 / 不适用
- 适用：有视频证据的机器人 / 视觉论文、需要在 10 秒内讲清贡献的项目页。
- 不适用：没有视频、只有表格的理论工作（hero 改用 `brand` 变体，或换用 scrollytelling 模板）。
