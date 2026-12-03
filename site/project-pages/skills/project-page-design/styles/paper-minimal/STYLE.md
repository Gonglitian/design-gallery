# paper-minimal · 纸面极简风（Google Robotics / Barron 家族）

**何时用**：方法或理论为主的论文；没有大量 demo 视频；读者是同行，想“先读完再看视频”；你想要最快上线、最不会出错的页面。
**参考**：RT-1 / RT-2 / RT-X、SayCan、Zip-NeRF、mip-NeRF 360、DreamFusion 这一批 Bootstrap “Flatly” 主题页面的结构：750px 窄栏、300 字重居中标题、蓝色文字链接、图标在上的链接行、三线表。只取规律，未复制素材（见 docs/SURVEY.md）。

## Tokens

| 变量 | 值 | 用途 |
| --- | --- | --- |
| `--pp-font` | Source Sans 3 → 系统 → 中文 | 全站 |
| `--pp-bg` / `--pp-bg2` | #ffffff / #f6f7f8 | 页面 / TL;DR、表格高亮 |
| `--pp-ink` / `--pp-ink2` | #333333 / #777777 | 正文 / 图注 |
| `--pp-hair` | #e2e2e2 | 分隔 |
| `--pp-accent` | #2780e3 | 文字链接、当前标签下划线 |
| `--pp-radius` | 3px | 几乎不圆角 |
| `--pm-col` / `--pm-wide` | 750px / 1080px | 正文栏 / 多图并排宽度 |
| `--pm-rule` | #333 | 三线表的粗线 |

标题 clamp(28px, 4.6vw, 40px) **字重 300**；正文 17px / 1.6；章节标题 26px / 400。断点只有 640。

## 组件 Components

| 文件 | 内容 | 行为 |
| --- | --- | --- |
| `masthead.html` | 细标题、作者（★ 共一）、单位、会议行、图标在上的链接行 | — |
| `abstract.html` | TL;DR 引用块 + 两端对齐摘要 | — |
| `figure.html` | 编号图（单图 / 3 列并排）+ 完整句子图注 | `data-pp-video` |
| `method-switcher.html` | 一个舞台 + 文字标签：Ours / Baseline / GT，切换时保持播放时间 | `data-pp-switch` |
| `video-pair.html` | 左右两段视频 + 方法名与指标行 | `data-pp-video` |
| `results-table.html` | 论文式三线表，最佳加粗，Ours 行浅底，表注 | — |
| `citation-footer.html` | BibTeX 可复制 + 致谢 + 页脚 | `data-pp-copy` |

## Do / Don't

- ✅ 用一个 `method-switcher` 代替 4 段并排视频：同样的信息，页面更短，手机上也舒服。
- ✅ 图注写完整句子，并告诉读者“看什么”。
- ✅ 表格只放最关键的 1–2 张；其余链接到论文。
- ❌ 不要加渐变、阴影、毛玻璃——这一风格的“设计感”来自层级与留白。
- ❌ 不要把 demo 视频墙塞进窄栏；换 `demo-grid` 或 `academic`。

## 使用 How to use

1. 复制 `template/index.html`、`style.css` 与 `../../shared/`（base.css、pp.js、需要时 assets/）。
2. 修改模板中的三处路径：`../../../shared/base.css`、`../style.css`、`../../../shared/pp.js`。
3. 单独取用组件：打开 `components/<name>.html`，复制 `<main>` 内的片段；组件只依赖 base.css + 本风格 style.css + pp.js。
4. 换皮只改 `:root` 里的 token；组件里不写死颜色。
