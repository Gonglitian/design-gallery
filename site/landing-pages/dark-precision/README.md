# Dark Precision — 深色工具型产品页（Linear / Raycast 路线）

近黑色背景、发丝线边框、顶部一道光晕渐变；hero 下面直接放一个能真正用键盘操作的命令面板 demo；Bento 网格展示能力；动效克制。适合给研究工具、数据平台或 robot fleet 产品做落地页。

## 文件
`index.html` · `tokens.css` · `style.css` · `app.js`（命令面板的过滤、方向键、Enter、Esc、⌘K/Ctrl K；指针跟随光晕；fleet 点阵；进场动画）· `assets/`

## 区块（SLOT）
| SLOT | 怎么改 |
|---|---|
| hero | 公告 pill、渐变标题（`.grad`）、两个 CTA |
| command palette | ARIA combobox + listbox。在 `#cmd-list` 里加 `<li role="option" data-hint>` 就能增加一条命令；Enter 会弹出 toast（demo 用，可以换成真实跳转） |
| logo wall | 目前是纯文字占位；换成灰度 SVG logo 时注意 `opacity` 统一 |
| bento | `.t-a … .t-e` 五个格子，跨度在 style.css 的 grid-area 里；每格放一张小“产品截图”（回放图 / SVG 折线 / diff / 点阵 / 快捷键） |
| metrics | 数值全部是占位，不要编造真实数据 |
| changelog / CTA | 日期和版本号都是占位 |

## Tokens
文字层级 `--t1/--t2/--t3`（t3 已经是正文能用的最暗灰度，对比度 ≈7:1）；背景层级 `--layer-1/2/3`（白色叠加 3–10% 透明度）；`--border` 是 8% 透明度的发丝线；`--accent`（紫）和 `--accent-2`（青）只用在高亮处；`--glow` 是顶部光晕。缓动 `--ease-spring`，时长 160/320ms。

## 断点
1024（bento 3→2 列）· 768（→1 列，隐藏导航链接，changelog 改成上下排列）。

## 适用 / 不适用
- 适用：开发者工具、平台型 SaaS、需要显得“专业、快”的研究基础设施。
- 不适用：需要温度和信任感的 C 端产品、内容很多的文档站；渐变文字在 Windows 高对比度模式下会退回纯色。
