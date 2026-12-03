# academic · 学术默认风（Nerfies 家族，现代化）

**何时用**：绝大多数会议论文主页；一个人半天要上线；读者主要是同行。
**参考**：Nerfies / eliahuhorwitz Academic Project Page Template 的结构（居中标题 → 作者 → 黑色胶囊按钮 → teaser → 摘要 → 结果 → BibTeX），换成更现代的 slate 配色、圆角和阴影。只学结构，未复制素材。

## Tokens

| 变量 | 值 | 用途 |
| --- | --- | --- |
| `--pp-font` | Inter → 系统字体 → 中文字体栈 | 正文/标题 |
| `--pp-bg` / `--pp-bg2` | #ffffff / #f8fafc | 页面 / 交替色带 |
| `--pp-ink` / `--pp-ink2` | #1e293b / #64748b | 正文 / 次要 |
| `--pp-hair` | #e2e8f0 | 分隔线 |
| `--pp-accent` | #2563eb | 作者链接、焦点 |
| `--ac-pill` | #1e293b | 链接胶囊按钮 |
| `--pp-radius` | 12px（小 8px） | 媒体、卡片 |

字号：标题 clamp(30px, 5vw, 48px) / 800；正文 16px / 1.65；容器 ≈ 960px（正文 760px）。断点 600 / 768。

## 组件 Components

| 文件 | 内容 | 行为 |
| --- | --- | --- |
| `header.html` | 会议徽章、标题+副标题、作者（上标单位、共一标记）、胶囊按钮（含“即将发布”态） | — |
| `teaser.html` | 16:9 主视频 + 一句加粗结论 | `data-pp-video` |
| `abstract.html` | 灰色带中的摘要 | — |
| `video-carousel.html` | 横向 scroll-snap 轮播，箭头+圆点，键盘可用 | `data-pp-carousel` |
| `compare-slider.html` | baseline vs ours 拖动对比，两段视频同步 | `data-pp-compare` |
| `model-3d.html` | 懒加载 `<model-viewer>` 3D 查看 | `data-pp-model` |
| `bibtex.html` | 代码块 + 复制按钮 | `data-pp-copy` |
| `footer.html` | 致谢 + 模板来源说明 | — |

## v2 新增组件

| 文件 | 内容 | 行为 |
| --- | --- | --- |
| `logo-wall.html` | 机构 logo 占位栅格（请用你有权使用的 logo） | — |
| `stat-strip.html` | 3–4 个大数字：回合数 / 场景 / 任务 / 机构 | — |
| `lite-embed.html` | 点击前零网络请求的 YouTube / Bilibili 外链视频门面 | `data-pp-embed` |

**Token 变体**：调研的 Bulma 系页面大多只在字体、链接色和圆角上不同，直接改 `--pp-font` / `--pp-accent` / `--pp-radius` 即可（例如 Open Sans + #00b803 链接色；Jost + 圆角 10px）。

## Do / Don't

- ✅ 首屏控制在：标题、作者、按钮、teaser。
- ✅ 按钮顺序固定；没有的资源用 `.is-soon` 灰显。
- ✅ 结果区可直接插入 demo-grid 的 `rollout-gallery` / `sync-player`。
- ❌ 不要在作者行放 20 个 logo；单位用上标数字。
- ❌ 不要把 Bulma 整包引进来——本风格不依赖任何 CSS 框架。

## 使用 How to use

1. 复制 `template/index.html`、`style.css` 与 `../../shared/`（base.css、pp.js、需要时 assets/）。
2. 修改模板中的三处路径：`../../../shared/base.css`、`../style.css`、`../../../shared/pp.js`。
3. 单独取用组件：打开 `components/<name>.html`，复制 `<main>` 内的片段；组件只依赖 base.css + 本风格 style.css + pp.js。
4. 换皮只改 `:root` 里的 token；组件里不写死颜色。
