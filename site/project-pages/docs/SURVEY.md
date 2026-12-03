# 项目页调研 v2 · Survey v2

2026-12-03 抓取（无头 Chrome，桌面 1440 / 手机 390）。**只记录结构与 token，不含任何第三方素材**；原始 HTML 与截图未放入本仓库（第三方页面）。数值来自浏览器计算样式（computed style），“正文宽”是段落宽度中位数。

本轮共分析 27 个新页面（第一轮已分析 OpenVLA / Octo / UMI / SuperMimic / Figure 等，见 NOTICE）。

## 结论

| 家族 | 页面 | 处理 |
|---|---|---|
| Bulma / Nerfies 模板的变体 | Mobile ALOHA、HumanPlus、GR-1、Eureka、VoxPoser、OpenVLA-OFT、Expressive Humanoid、3DGS、DROID、Dobb·E | 属于已有 **academic**；新增组件 `logo-wall`、`stat-strip`、`lite-embed` |
| Bootstrap “Flatly” 窄栏论文页 | RT-1 / RT-2 / RT-X、SayCan、Zip-NeRF、mip-NeRF 360、DreamFusion、ALOHA | **新风格 paper-minimal** |
| 暖色编辑风 | π0、π0.5、GR00T N1.5 | 并入 **longform**，新增 `data-theme="warm"` 变体与 3 个组件 |
| 暗色电影风 | Helix、Gemini Robotics | **新风格 cinematic** |
| 可交互 / 试玩 | DreamFusion 提示词画廊、Genie（可玩 demo）、3DGS / DROID 查看器入口 | **新风格 playground** |
| 定性对比矩阵 | DROID 的 “Ours / Open-X / No co-train” 三列 | 并入 **demo-grid** 的 `qualitative-grid` |
| 未采纳 | LIBERO（SPA 空壳）、Genesis（跳转到 GitHub） | 信息不足 |

## 明细

| 页面 | id | 归属风格 | 字体（正文/标题） | 底色/正文色/链接色 | 标题 | 常见圆角 | 正文宽 px | 断点 px | video 数 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|
| RT-1 | `rt1` | paper-minimal | Source Sans Pro | #ffffff / #333333 / #2780e3 | 32px·300·center | – | 750 | 767,768,992,1200 | 6 | Bootstrap Flatly 主题 + Source Sans；750px 窄栏；视频与图交替 |
| RT-2 | `rt2` | paper-minimal | Source Sans Pro | #ffffff / #333333 / #2780e3 | 39px·300·start | 50%,2.5px | 750 | 575,576,767,768,991 | 11 | 同族；hero 为全幅图 + 白字标题，其后窄栏；章节图文并排 |
| Open X-Embodiment / RT-X | `rtx` | paper-minimal | Source Sans Pro | #ffffff / #333333 / #2780e3 | 32px·300·center | – | 750 | 767,768,992,1200 | 13 | 同族；数据集页，大量图表，正文窄栏 750px，图可到 1140px |
| SayCan | `saycan` | paper-minimal | Source Sans Pro | #ffffff / #333333 / #2780e3 | 32px·300·center | – | 750 | 767,768,992,1200 | 9 | 同族；视频墙 + 长图；纯文字链接 |
| Zip-NeRF | `zipnerf` | paper-minimal | Source Sans Pro | #ffffff / #333333 / #2780e3 | 32px·300·center | – | 750 | 767,768,992,1200 | 5 | Barron 风：图标在上的链接行、视频与对比图、表格；Lato 标题 |
| mip-NeRF 360 | `mipnerf360` | paper-minimal | Source Sans Pro | #ffffff / #333333 / #2780e3 | 32px·300·center | – | 750 | 767,768,992,1200 | 1 | 同 Zip-NeRF 模板 |
| DreamFusion | `dreamfusion` | playground + paper-minimal | Source Sans Pro | #ffffff / #212529 / #007bff | 40px·300·center | 4px,4.8px | 354 | 575,600,768 | 9 | Bootstrap；提示词卡片点击 → 切换 <model-viewer>/视频的“提示词画廊” |
| ALOHA | `aloha` | paper-minimal（原型） | Crimson Text / Source Sans Pro | 透明 / #000000 / #1367a7 | 36px·300·-webkit-center | 50%,0px 3px 3px 0px | 900 | 300,1279 | 19 | 最朴素的论文页：Crimson Text 衬线 + 居中；证明“内容>样式”；移动端有横向溢出（反例） |
| Mobile ALOHA | `mobile-aloha` | academic | Noto Sans / Google Sans | 透明 / #4a4a4a / #209cee | 48px·600·center | 10px,pill | 887 | 768,769,1023,1024,1215 | 16 | Bulma/Nerfies 家族：Google Sans 标题、10px 圆角、胶囊按钮、速度角标（如 6x） |
| HumanPlus | `humanplus` | academic | Noto Sans / Google Sans | 透明 / #4a4a4a / #209cee | 48px·600·center | 10px,pill | 887 | 768,769,1023,1024,1215 | 14 | 同 Mobile ALOHA 模板：胶囊链接 + 圆角视频 + 分段章节 |
| GR-1 | `gr1` | academic | Noto Sans | 透明 / #4a4a4a / #ffffff | 55px·700·center | 10px,pill | 1108 | 768,769,1023,1024,1215 | 56 | 同族；超大视频墙（56 个 video），白字胶囊链接，宽 1108px |
| Eureka | `eureka` | academic | Myriad-Pro | 透明 / #4a4a4a / #00b803 | 48px·600·center | 5px,10px | 1152 | 768,769,1023,1024,1215 | 35 | 同族；Myriad/Open Sans，绿色链接，任务网格视频 |
| VoxPoser | `voxposer` | academic | Noto Sans / Google Sans | 透明 / #4a4a4a / #b83a4b | 48px·600·center | 10px,pill | 1152 | 768,769,1023,1024,1215 | 33 | 同族；红棕链接色，视频 + iframe 嵌入 |
| H2O / Human2Humanoid | `h2o` | academic | Noto Sans / Google Sans | 透明 / #4a4a4a / #209cee | 48px·600·center | 10px,pill | 1344 | 768,769,1023,1024,1215 | 21 | 同族模板；视频多、正文宽 1344px 左右 |
| OpenVLA-OFT | `openvla-oft` | academic | Noto Sans / Google Sans | 透明 / #4a4a4a / #209cee | 48px·600·center | 10px,pill | 1200 | 768,769,1023,1024,1215 | 31 | 同族；表格 + 视频；本地测得手机端有横向溢出（反例） |
| Expressive Humanoid | `expressive-humanoid` | academic | -apple-system / Google Sans | #ffffff / #212529 / #209cee | 48px·600·center | 10px,pill | 867 | 768,769,1023,1024,1215 | 24 | 同族 + YouTube 嵌入（lite-embed 的来源） |
| 3D Gaussian Splatting | `3dgs` | academic | Jost | 透明 / #4a4a4a / #4a4a4a | 48px·500·center | 10px,3.2px | 1280 | 768,769,1023,1024,1215 | 15 | Bulma + Jost 字体；机构 logo 条、对比视频 |
| DROID | `droid` | academic（+ demo-grid） | -apple-system / Myriad-Pro | #ffffff / #212529 / #ffffff | 48px·600·center | 5px,pill | 358 | 768,769,1023,1024,1215 | 23 | Bulma+Bootstrap 混合；机构 logo 墙、数据集数字、可视化器入口、定性对比三列矩阵 |
| Dobb·E | `dobbe` | academic（变体） | Open Sans | 透明 / #4a4a4a / #4a4a4a | 80px·400·start | 4px | 1344 | 767 | 12 | Bulma；80px 左对齐大标题、粘性顶栏、数字行 “109 tasks / 10 homes” |
| π0（Physical Intelligence） | `pi0` | longform-warm | ui-monospace / signifier | #f5f4ef / #000000 / #000000 | 60px·400·start | 6px,pill | 768 | 452,640,680,767,768 | 19 | 暖米色 #f5f4ef、衬线 signifier 标题、等宽元信息；Tailwind；正文窄栏 768px、圆角 hero 图 |
| π0.5 | `pi05` | longform-warm | ui-monospace / signifier | #f5f4ef / #000000 / #000000 | 60px·400·start | 4px,8px | 768 | 452,640,680,767,768 | 30 | 同 π0：信息图卡片（#e6e0cb + 荧光黄 #fbd45b）、绿色柱状图、视频 |
| GR00T N1.5（NVIDIA Research） | `gr00t` | longform-warm | NVIDIA Sans | #f9f7f2 / #3a3a3a / #333333 | 40px·700·center | 3px,6px | 800 | 400,426,480,550,600 | 9 | 奶白 #f9f7f2、NVIDIA Sans、3px 圆角；表格与技术长文；有 cookie 弹层 |
| Helix（Figure） | `helix` | cinematic | neue-haas-grot-text / pp-neue-machina-plain | 透明 / #0c0c0c / #ffffff | 52px·400·left | 29px,50% | 965 | 0,768,1024,1280,1440 | 9 | 近黑 #0c0c0c + 米白 #f6f6ef，Neue Machina 展示体，全幅 hero 视频，Swiper 卡片，Next.js |
| Gemini Robotics（DeepMind） | `gemini-robotics` | cinematic | Google Sans Flex | #ffffff / #121317 / #121317 | 98px·500·center | 16px,pill | 624 | – | 8 | 浅色底但“电影式”：98px 白字 hero 叠在圆角媒体上、粘性胶囊 jumplinks、16px 圆角卡片轨道、pill 按钮 |
| Genie（Google Sites） | `genie` | playground | sans-serif / Lato | 透明 / #000000 / 透明 | 60px·300·center | 50%,24px | 1138 | 479,480,768,1280 | 0 | Google Sites 搭建：紫色标题 + 大量图片/GIF 网格（0 个 video 元素），样式不突出；“可玩”概念是采用它的原因 |
| LIBERO | `libero` | （未采纳） | BlinkMacSystemFont | 透明 / #4a4a4a / 透明 | –·–·– | pill | – | – | 1 | SPA（Bulma），源码为空壳，固定定位视频容器；信息太少，不作为样式依据 |
| Genesis | `genesis` | （未采纳） | Mona Sans VF | #ffffff / #1f2328 / #ffffff | 32px·600·start | 6px,50% | 838 | – | 0 | 项目页重定向到 GitHub README，没有独立页面 |

## 观察

- 机器人领域约一半的页面其实是同一个 Bulma 模板；差异主要在字体（Google Sans / Noto Sans / Open Sans / Jost）、链接色和圆角（10px / 胶囊），所以 **academic** 的 token 变体足以覆盖。
- Google 系（RT 系列、SayCan、Zip-NeRF）几乎没有装饰：750px 窄栏、300 字重标题、蓝色链接 `#2780e3`。这种“克制”本身就是风格。
- 公司发布页（Helix、Gemini、π0）都有独立的展示字体和更大的留白；暗色（Helix）与暖色（π0）是两个方向。
- 本机测得 ALOHA、OpenVLA-OFT、Zip-NeRF 在 390px 宽度下有横向溢出，可作为反面教材：新模板均自检 `overflow-x = 0`。
