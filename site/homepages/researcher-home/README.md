# Researcher Home — 个人学术主页

双栏布局：左边固定显示身份信息和导航（导航随滚动高亮当前章节），右边是 About / News / Publications / Experience。代表作用荧光底色高亮；论文缩略图平时是静态图，鼠标悬停或键盘聚焦时才播放视频。窄屏下变成单栏，导航吸顶。

## 文件
`index.html` · `tokens.css` · `style.css` · `app.js`（滚动高亮导航、悬停播放视频、深浅色切换）· `assets/`

## 区块（SLOT）
| SLOT | 怎么改 |
|---|---|
| identity | 头像目前是字母缩写占位（`.avatar`），可换成 `<img>`；名字、一句话简介、社交图标（inline SVG，自己画的）、深色模式开关 |
| about | 2–3 段；`<mark>` 不要用太多 |
| news | `<li><time>` 列表，建议最多 6 条，其余放进 More |
| publications | 一篇论文一个 `<article class="paper">`；`.featured` 会加高亮底色；`data-video="assets/x.mp4"` 会在悬停时加载并播放视频（触屏设备和开启“减少动态效果”的用户只看到静态图）；作者里自己的名字用 `<b class="me">` |
| experience | 时间线；`.logo` 是带颜色的字母占位，可换成单色 SVG logo |
| misc | More / 页脚 |

## Tokens
`--accent`（墨绿 #0f6b5f）、`--hl`（代表作高亮底色）、`--font-serif`（Newsreader，用于名字和标题）、`--aside`/`--main`（两栏宽度）。`[data-theme="dark"]` 是深色版本，用户的选择存在 `localStorage['rh-theme']`。

## 断点
1024（双栏 → 单栏，aside 用 `display:contents` 拆开，导航吸顶）· 640（论文卡、News、More 改成单列，时间线收窄）。

## 适用 / 不适用
- 适用：PhD / 研究员主页、求职季的作品集，论文数量在 3–15 篇之间。
- 不适用：论文 30 篇以上（改成按年份分组的紧凑列表）、需要博客系统的情况。
