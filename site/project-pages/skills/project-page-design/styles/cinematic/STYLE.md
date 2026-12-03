# cinematic · 暗色电影风（Figure Helix / Gemini Robotics 家族）

**何时用**：有剪辑过的高质量视频；产品级发布、公司技术博客、需要“大片感”的 launch 页。
**参考**：Helix（近黑底、全幅 hero 视频、展示字体）、Gemini Robotics（大字白标题叠在圆角媒体上、粘性胶囊 jumplinks、圆角卡片轨道）的节奏。字体用 Space Grotesk / Inter 作为开源替代；未复制素材（见 docs/SURVEY.md）。

## Tokens

| 变量 | 值 | 用途 |
| --- | --- | --- |
| `--cn-display` / `--pp-font` | Space Grotesk 500 / Inter → 系统 → 中文 | 展示 / 正文 |
| `--pp-bg` / `--pp-bg2` / `--cn-surface` | #0c0c0c / #1a1a1a / #2a2a2a | 页面 / 卡片 / 悬浮层 |
| `--pp-ink` / `--pp-ink2` | #f6f6ef / #a3a39b | 正文 / 次要 |
| `--pp-hair` | rgba(246,246,239,.16) | 分隔线与描边 |
| `--pp-accent` | #f6f6ef（反白胶囊，文字 #0c0c0c） | 主按钮 |
| `--cn-signal` | #7ee0b0 | 数据高亮 / 成功 |
| `--pp-radius` | 16px（媒体 20–24px，面板 28px，按钮胶囊） | |
| `--cn-wide` / `--cn-copy` | 1280px / 880px | 内容宽 / 文案宽 |
| `--cn-sec` | 88 → 120 (≥768) → 150px (≥1024) | 小节上留白 |

标题 clamp(40px, 7.4vw, 104px) / .98 / -0.045em；正文 17px。断点 **768 / 1024**。`color-scheme: dark`。

## 组件 Components

| 文件 | 内容 | 行为 |
| --- | --- | --- |
| `nav.html` | 透明固定导航，滚动后变毛玻璃；窄屏折叠成菜单 | `data-pp-navsolid`、`data-pp-menu` |
| `hero-cover.html` | 全屏循环视频 + 渐变压暗 + 左下大标题 + 暂停按钮 | `data-pp-video`、`data-pp-toggle` |
| `jumplinks.html` | 粘性胶囊目录，当前章节反白 | `data-pp-spy` |
| `lede.html` | 居中大号导语，部分文字灰化 | `data-pp-reveal` |
| `card-rail.html` | 出血横向圆角竖卡（视频 + 标签 + 标题 + 说明） | `data-pp-carousel` |
| `feature-split.html` | 大圆角媒体 + 标题 + 带加粗引导语的要点；可翻转 | — |
| `chart-card.html` | 深色卡片 + 内联 SVG 折线图 + 图例 + 图注 | — |
| `partners-cta.html` | logo 占位墙 + 浅色大圆角 CTA（邮箱表单，仅示意） | — |
| `footer.html` | 分隔线 + 链接 + 版权 | — |

## Do / Don't

- ✅ 背景视频必须有暂停按钮；视频要 muted、有 poster，首屏压在 2 MB 以内。
- ✅ 文字永远叠在渐变压暗层上，保证对比度 ≥ 4.5:1。
- ✅ 全站只有一个“信号色”（--cn-signal），用在数据高亮上。
- ❌ 不要在没有高质量视频时使用——暗色会放大粗糙的素材。
- ❌ 不要用纯黑 #000 做底色，也不要纯白文字；#0c0c0c / #f6f6ef 更柔和。
- ❌ 不要使用他人的展示字体文件；这里用开源字体替代。

## 使用 How to use

1. 复制 `template/index.html`、`style.css` 与 `../../shared/`（base.css、pp.js、需要时 assets/）。
2. 修改模板中的三处路径：`../../../shared/base.css`、`../style.css`、`../../../shared/pp.js`。
3. 单独取用组件：打开 `components/<name>.html`，复制 `<main>` 内的片段；组件只依赖 base.css + 本风格 style.css + pp.js。
4. 换皮只改 `:root` 里的 token；组件里不写死颜色。
