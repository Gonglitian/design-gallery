# Scrollytelling — 方法讲解长文

左边是文字步骤，右边是固定不动的自绘 SVG 方法图。每滚到一个步骤，图就切换状态：observation → patches → tokens → policy → action → 闭环。正文里关键词的颜色和图中对应节点的颜色一致；图里的二连杆机械臂用解析 IK 沿轨迹运动。

## 文件
`index.html`（SVG 放在 `<template id="fig-tpl">` 里）· `tokens.css` · `style.css`（`.figure[data-step="N"]` 状态机）· `app.js` · `assets/`

## 工作方式
1. 图进入视口时才把 template 里的 SVG 挂载到页面上（懒渲染）。
2. IntersectionObserver 监听每个 `section.step`，当前步骤写到 `#fig` 的 `data-step` 属性上，图的状态完全由 CSS 切换（opacity / stroke / dashoffset 过渡）。
3. 机械臂动画只在图可见、当前步骤 ≥4、而且没有开启 reduced-motion 时才跑 rAF；开启 reduced-motion 时直接显示最终状态。

## 区块（SLOT）
| SLOT | 怎么改 |
|---|---|
| intro | 标题、作者占位、颜色图例 |
| steps | 一个步骤一个 `<section class="step" data-step="N">`；关键词用 `<span class="k k-obs">` 等。增删步骤时，同时修改 style.css 里的 `.figure[data-step]` 规则 |
| figure template | SVG viewBox 800×600；节点 `.n-obs/.n-enc/.n-tok/.n-pol/.n-act`，连线 `.f-*`，轨迹 `.traj`，机械臂 `#l1 #l2 #j1 #j2 #ee` |
| outro | 总结 + 链接 |

## Tokens
阶段色 `--c-obs/enc/tok/pol/act`（在白底上的对比度都 ≥4.5）；`--dim` 是未激活节点的透明度；`--dur` 600ms、`--ease` 是 in-out。

## 断点
900：双栏 → 图在上方吸顶、文字卡片在下面滚动（触发线移到视口下部，保证卡片不挡住图）。

## 适用 / 不适用
- 适用：方法有清晰流水线的论文讲解、blog、talk 的配套网页。
- 不适用：结果展示为主的页面（用 G1）；步骤超过 8 个时读者会迷失。手机上 SVG 里的小字偏小，正式使用时建议把注释放大或删掉。
