# 占位素材 / Placeholder assets

全部为本仓库原创生成，可自由替换：

- `clip-1..4.{mp4,webm,jpg}`：ffmpeg lavfi 程序化生成（gradients / mandelbrot / life / testsrc2），640×360、4 秒、无音轨，jpg 为首帧 poster。
- `cube.glb`：Python 手写的单位立方体 glTF，用于测试 3D 组件。

替换成真实 demo 时的建议：

- 视频导出 H.264 mp4（`-crf 23~28 -movflags +faststart`）+ VP9/AV1 webm；循环片段 ≤ 8 秒、≤ 2 MB。
- 每个视频配一张 poster（首帧或代表帧，jpg/webp）。
- 手机端可另出一份竖版/小尺寸，用 `data-src-sm`。
- 不要把他人项目的视频、logo、论文图放进来。
