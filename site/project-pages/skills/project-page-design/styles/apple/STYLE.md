# apple · 产品发布风（SuperMimic 家族）

**何时用**：旗舰工作、需要出圈；有人能写一句话主张、剪 3–5 段高质量视频。
**参考**：SuperMimic 等“产品页式”项目页与 Apple 产品页的节奏：一屏一个主张、大字号紧字距、灰白交替色带、横向卡片轨道、粘性分步叙事、对比表、浮动 CTA。只取尺寸/节奏规律，字体用 Inter Tight / Inter 开源替代，未复制任何素材或文案。

## Tokens

| 变量 | 值 | 用途 |
| --- | --- | --- |
| `--ap-display` / `--pp-font` | Inter Tight 600 / Inter → SF → 中文 | 展示 / 正文 |
| `--pp-bg` / `--pp-bg2` / `--ap-fill` | #ffffff / #f5f5f7 / #e8e8ed | 页面 / 色带 / 卡片底 |
| `--pp-hair` | #d2d2d7 | 分隔 |
| `--pp-ink` / `--pp-ink2` | #1d1d1f / #6e6e73 | 正文 / 次要 |
| `--pp-accent` | #0071e3（hover #0077ed） | 唯一强调色：按钮、链接 |
| `--pp-radius` / `--ap-r-lg` | 18px / 28px | 卡片 / 大媒体 |
| `--ap-wide` / `--ap-copy` | 1180px / 820px | 内容宽 / 文案宽 |
| `--ap-sec` | 96 → 140 (≥735) → 160 (≥1069) | 小节上下留白 |
| `--pp-ease` | cubic-bezier(.28,.11,.32,1) | 所有过渡 |

字号：主标题 clamp(32px, 5vw, 56px) / 1.07 / -0.022em；正文 17px / 1.47。断点 **735 / 1069**。`--ap-edge` 让横向轨道左对齐内容、右侧出血。

## 组件 Components

| 文件 | 内容 | 行为 |
| --- | --- | --- |
| `nav.html` | 毛玻璃粘性导航 + 胶囊按钮 + 移动端菜单 | `data-pp-menu` |
| `hero.html` | 眼眉 + 一句话主张 + 全宽视频 + 播放/暂停 | `data-pp-video`、`data-pp-toggle` |
| `highlights.html` | 出血横向卡片轨道（视频卡 + 文字） | `data-pp-carousel` |
| `stats.html` | 大数字统计（数字 + 一句解释） | `data-pp-reveal` |
| `sticky-story.html` | 左侧文字分步滚动，右侧粘性媒体切换 | `data-pp-story` |
| `compare-table.html` | “Ours vs 其他”对比表，✓ / — | — |
| `faq-bibtex.html` | `<details>` FAQ + BibTeX 复制 | `data-pp-copy` |
| `sticky-cta.html` | 指定区域可见时底部浮出 CTA | `data-pp-cta` |
| `footer.html` | 链接列 + 版权 | — |

## Do / Don't

- ✅ 每节一个主张：眼眉（4 词）+ 标题（≤ 10 词）+ 一段 lede。
- ✅ 全站只有一个强调色；大量留白。
- ✅ 主视频必须有暂停按钮（WCAG 2.2.2）。
- ❌ 不要使用 Apple 的字体文件、图标或图片；SF Pro 只出现在系统字体栈里（用户本机有才会用到）。
- ❌ 不要在没有好视频时用这一风格——空洞的大字比朴素的学术页更糟。
- ❌ 不要把论文表格原样塞进来；改成 stats 或 compare-table，完整表格链接到论文。

## 使用 How to use

1. 复制 `template/index.html`、`style.css` 与 `../../shared/`（base.css、pp.js、需要时 assets/）。
2. 修改模板中的三处路径：`../../../shared/base.css`、`../style.css`、`../../../shared/pp.js`。
3. 单独取用组件：打开 `components/<name>.html`，复制 `<main>` 内的片段；组件只依赖 base.css + 本风格 style.css + pp.js。
4. 换皮只改 `:root` 里的 token；组件里不写死颜色。
