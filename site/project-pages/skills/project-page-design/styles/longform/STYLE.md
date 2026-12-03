# longform · 长文/博客风（π0 博客、Lil'Log、Distill 家族）

**何时用**：模型发布、技术报告、开源公告、方法讲解；需要把“为什么”讲清楚。
**参考**：Physical Intelligence 博客、Lil'Log、Distill/Tufte 的阅读体验：720px 正文栏、18px 大行高、宽幅图出血、左侧悬浮目录、旁注、深色代码块、脚注与引用。未复制文字或图片。

## Tokens

| 变量 | 值 | 用途 |
| --- | --- | --- |
| `--pp-font` | 系统字体栈 + 中文（无网络字体，最快） | 全站 |
| `--pp-bg` / `--pp-bg2` | #ffffff / #f5f5f5 | 页面 / 行内代码、callout |
| `--pp-ink` / `--pp-ink2` | #1f1f1f / #6c6c6c | 正文 / 元信息 |
| `--pp-hair` | #e8e8e8 | 分隔 |
| `--pp-accent` | #1f1f1f | 链接用正文色 + 灰下划线 |
| `--lf-main` / `--lf-wide` | 720px / 1040px | 正文 / 宽幅图 |
| `--lf-code-dark` | #1c1d21 | 代码块底色 |

正文 18px / 1.75；h2 26px；标题 clamp(32px, 5vw, 44px) / 700。≥1280px 时目录固定在左侧页边。

## 组件 Components

| 文件 | 内容 | 行为 |
| --- | --- | --- |
| `post-header.html` | 栏目、标题、导语、可折叠作者列表、元信息行（日期/阅读时长/链接） | — |
| `toc.html` | `<details>` 目录；宽屏固定左侧并滚动高亮 | `data-pp-spy` |
| `figure.html` | 宽幅视频/图 + 编号图注 | `data-pp-video` |
| `aside.html` | Callout 提示框 + Tufte 式旁注（窄屏内联） | — |
| `task-tabs.html` | 任务选项卡，每个面板一段视频 + 说明 | `data-pp-tabs` |
| `code-cite.html` | 深色代码块 + 复制、引用块、脚注 | `data-pp-copy` |

## v2 新增：暖色变体 + 3 个组件

在 `<html>` 上加 `data-theme="warm"` 即得到 π0 博客式暖色：底色 #f5f4ef、衬线标题（Source Serif 4 → Georgia → 宋体）、等宽元信息、米黄信息卡（#e6e0cb）与荧光标记（#fbd45b）。完整示例：`template/warm.html`。

| 文件 | 内容 |
| --- | --- |
| `meta-grid.html` | 等宽元信息：Published / Contact / Paper |
| `infographic-card.html` | 米黄圆角信息卡 + 荧光标记的流程要点 |
| `bar-results.html` | 纯 CSS 横向柱状图，Ours 行高亮 |

## Do / Don't

- ✅ 每节开头一句结论；图注写成完整句子。
- ✅ 一行 60–80 个英文字符（中文约 35–40 字）。
- ✅ 视频用 figure 包裹并编号，正文中引用“图 3”。
- ❌ 不要在正文栏里放三列视频墙——用宽幅 figure 或链接到 demo-grid 页。
- ❌ 不要加网络字体；系统字体对中英文混排最稳。

## 使用 How to use

1. 复制 `template/index.html`、`style.css` 与 `../../shared/`（base.css、pp.js、需要时 assets/）。
2. 修改模板中的三处路径：`../../../shared/base.css`、`../style.css`、`../../../shared/pp.js`。
3. 单独取用组件：打开 `components/<name>.html`，复制 `<main>` 内的片段；组件只依赖 base.css + 本风格 style.css + pp.js。
4. 换皮只改 `:root` 里的 token；组件里不写死颜色。
