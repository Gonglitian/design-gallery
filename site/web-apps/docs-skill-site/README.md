# Docs / Skill Site — 组件库 / 技能库文档站

首页用一面“组件墙”展示所有组件（每个都真的能交互）；下面是三栏文档（左边导航 / 正文 / 右边目录，目录随滚动高亮）；右上角 Theme 面板可以实时调整 accent 色、圆角、深浅色，并一键导出 CSS 变量。

## 文件
`index.html` · `tokens.css` · `style.css` · `app.js`（主题面板、文字颜色自动选择、token 导出、复制、Tabs、目录高亮、Switch）· `assets/`

## 区块（SLOT）
| SLOT | 怎么改 |
|---|---|
| hero + component wall | 12 个 `.panel`，每个放一个组件实例。增删 panel 不需要改 JS |
| three-column docs | 左边导航 `nav.side`、正文 `article.doc`（Preview / HTML 标签页、安装代码、variants 表、a11y、tokens、上一页/下一页）、右边目录 `.toc`（自动对应正文 h2 的 id） |
| theme panel | `<dialog id="themePanel">`：预设色块 + 自定义取色、圆角滑块、Light/Dark；设置保存在 `localStorage['kit-theme']` |

## Tokens
只有两个“源变量”需要改：`--accent` 和 `--radius`。其他都是派生出来的：`--accent-soft/line/text` 用 `color-mix(in oklab)` 计算，`--r-sm…--r-xl` 由 `--radius` 乘系数得到，`--accent-ink`（按钮文字是黑还是白）由 JS 按对比度自动选择。深色版本在 `[data-theme="dark"]` 里。

## 断点
1280（≥1280 时显示右侧目录）· 1024（<1024 时左侧导航变成正文上方横向滚动的 chips）· 768（隐藏顶部导航和搜索框）。组件墙是 CSS 多列瀑布流（`columns:4 260px`），最多 4 列，会随宽度自动减少。

## 适用 / 不适用
- 适用：组件库、prompt / skill 库、内部设计系统、SDK 文档。
- 不适用：长篇叙事内容；文档超过 50 页时，应该换成真正的静态站点生成器（Astro Starlight / VitePress），这个模板只当视觉参考。
- `color-mix()` 需要 2023 年以后的浏览器。
