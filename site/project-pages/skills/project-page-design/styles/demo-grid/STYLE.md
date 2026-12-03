# demo-grid · 真机 demo 墙（UMI / Diffusion Policy 家族）

**何时用**：真机视频多、系统或硬件类工作（采集设备、遥操作、模仿学习策略）；读者想“看机器人干活”。
**参考**：UMI、Diffusion Policy 项目页的信息架构——人类示范 vs 策略执行并排、按任务分块（任务描述 + 挑战点 + 视频）、表格、资源下载区。窄栏（980px）、大量 2×2 视频网格、克制的排版。未复制任何视频与 logo。

## Tokens

| 变量 | 值 | 用途 |
| --- | --- | --- |
| `--pp-font` | Source Sans 3 → 系统 → 中文 | 全站 |
| `--pp-bg` / `--pp-bg2` | #ffffff / #f5f6f6 | 页面 / 面板 |
| `--pp-ink` / `--pp-ink2` | #262626 / #6b6b6b | 正文 / 次要、小节标题 |
| `--pp-hair` | #e4e4e4 | 小节分隔 |
| `--pp-accent` | #1f9e80 | 链接（虚线下划线）、选中态 |
| `--dg-title` | #2f5d8a | 主标题（换成实验室色） |
| `--pp-radius` / `--pp-gap` | 6px / 12px | 视频圆角 / 网格间距 |

标题 clamp(32px, 5.4vw, 52px) **字重 400**（这一风格的标志）；副标题 300；正文 17px / 1.65；容器 980px；断点 640。

## 组件 Components

| 文件 | 内容 | 行为 |
| --- | --- | --- |
| `header.html` | 机构 logo 占位、标题、作者、资源链接行 | — |
| `human-vs-policy.html` | 左 1 段人类示范，右 2×2 策略 rollout | `data-pp-video` |
| `task-block.html` | 任务名 + 定义列表（任务/挑战/设置）+ 视频（徽章见 rollout-gallery） | — |
| `sync-player.html` | 多视角（第三人称 / 腕部 / 侧视）同步播放、拖动、1×/2×/4× | `data-pp-sync` |
| `rollout-gallery.html` | 筛选 chips（全部/成功/失败/泛化…）+ 计数 + 倍速 + 视频墙 | `data-pp-filter`、`data-pp-speed-scope` |
| `metrics-table.html` | 成功率表，最佳加粗，ours 行高亮，横向滚动容器 | — |
| `trajectory-plot.html` | 内联 SVG 轨道/曲线占位 + 图例（可换成 Plotly/图片） | — |
| `resources.html` | 代码、数据、硬件、教程卡片 | — |

## v2 新增组件

| 文件 | 内容 | 行为 |
| --- | --- | --- |
| `qualitative-grid.html` | 行 = 任务、列 = 方法（Ours / Baselines）的定性对比矩阵，列头粘性，整体倍速，成功/失败徽章 | `data-pp-speed-scope` |

用法：模板里放在指标表之前。列数由 `style="--cols:3"` 控制。

## Do / Don't

- ✅ 每个任务都给失败案例，并在徽章里写“失败”而不只是红色。
- ✅ 标注倍速（徽章 `4×`）和是否剪辑。
- ✅ 视频墙 > 12 段时把 `<html data-pp-max-videos>` 设为 4–6。
- ✅ 多视角若不需要交互，可用 ffmpeg hstack 离线拼成一段（见 SKILL.md）。
- ❌ 不要所有视频都开 `controls`，墙会变成控件海洋；只在 sync-player 里给控制。
- ❌ 不要把标题加粗到 800，这一风格靠细标题 + 密集视频建立“工程感”。

## 使用 How to use

1. 复制 `template/index.html`、`style.css` 与 `../../shared/`（base.css、pp.js、需要时 assets/）。
2. 修改模板中的三处路径：`../../../shared/base.css`、`../style.css`、`../../../shared/pp.js`。
3. 单独取用组件：打开 `components/<name>.html`，复制 `<main>` 内的片段；组件只依赖 base.css + 本风格 style.css + pp.js。
4. 换皮只改 `:root` 里的 token；组件里不写死颜色。
