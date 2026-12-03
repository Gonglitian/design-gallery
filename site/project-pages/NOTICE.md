# NOTICE · 设计参考与素材声明

本仓库的全部代码、样式、文案与占位媒体均为**原创（clean-room）**。我们阅读了以下公开项目页的前端结构，只总结了版式、节奏、交互模式与设计 token 的规律，**没有复制任何源代码、视频、图片、logo、字体文件或论文内容**。

| 风格 | 参考（仅学习结构与手法） |
| --- | --- |
| academic | [Nerfies](https://nerfies.github.io/)（[源码仓库](https://github.com/nerfies/nerfies.github.io)）· [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template) · [OpenVLA](https://openvla.github.io/) · [Octo](https://octo-models.github.io/) |
| demo-grid | [UMI](https://umi-gripper.github.io/) · [Diffusion Policy](https://diffusion-policy.cs.columbia.edu/) |
| apple | [SuperMimic](https://supermimic.github.io/) · [Figure](https://www.figure.ai/)（仅节奏参考） |
| longform | [Physical Intelligence π0 blog](https://www.physicalintelligence.company/blog/pi0) · [Lil'Log](https://lilianweng.github.io/) · [Distill](https://distill.pub/) · [Tufte CSS](https://edwardtufte.github.io/tufte-css/) |

第三方运行时（按需加载，不随仓库分发）：
- [`<model-viewer>`](https://modelviewer.dev/)（Apache-2.0），仅在页面出现 `data-pp-model` 时从 Google CDN 懒加载。
- Google Fonts：Inter、Inter Tight、Source Sans 3（SIL OFL），只作为渐进增强；加载失败时回落到系统字体。

占位素材：`skills/project-page-design/shared/assets/` 下的视频由 ffmpeg 程序化生成（渐变、Mandelbrot、生命游戏、测试图），`cube.glb` 由脚本生成，可随 MIT 许可使用。

所有商标归各自所有者。若你认为某处与原作过于相似，请提 issue，我们会修改。
