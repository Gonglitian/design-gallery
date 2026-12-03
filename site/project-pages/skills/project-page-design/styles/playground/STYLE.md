# playground · 交互试玩风（DreamFusion / Genie / 查看器家族）

**何时用**：成果本身“可探索”：文生 3D、世界模型、可选任务/策略的 rollout、可旋转的重建结果。让读者动手而不是只看视频。
**参考**：DreamFusion 的提示词画廊（点击卡片 → 切换 3D / 视频）、Genie 的“动作 → 下一帧”交互概念、3DGS / DROID 的查看器入口。外观是原创的 app 式面板 + 暗色舞台（见 docs/SURVEY.md）。

## Tokens

| 变量 | 值 | 用途 |
| --- | --- | --- |
| `--pp-font` / `--pp-mono` | Inter → 系统 → 中文 / JetBrains Mono → 系统等宽 | 正文 / 标签、提示词、指标 |
| `--pp-bg` / `--pp-bg2` | #f5f5f8 / #ebebf1 | 页面 / 次级底 |
| `--pg-panel` | #ffffff | 面板底 |
| `--pg-stage` / `--pg-stage-ink` | #0f1014 / #e9e9f1 | 暗色舞台与其文字 |
| `--pp-ink` / `--pp-ink2` / `--pp-hair` | #17171c / #636370 / #dcdce5 | 文字 / 次要 / 描边 |
| `--pp-accent` | #5b4ef0 | 选中态、主按钮、智能体 |
| `--pp-radius` | 12px（小控件 8–10px） | |
| `--pg-wide` | 1180px | 内容宽 |

正文 15px / 1.55；标题 clamp(30px, 4.6vw, 46px) / 700 / -0.03em；小标签用等宽 11px 大写。侧栏 300px，≥ 900px 才并排。

## 组件 Components

| 文件 | 内容 | 行为 |
| --- | --- | --- |
| `header.html` | 状态胶囊、带强调色词的标题、导语、链接按钮 | — |
| `prompt-picker.html` | 左列提示词、右侧舞台；点击切换并保持播放时间；一键复制提示词 | `data-pp-switch`、`data-pp-copy` |
| `viewer-stage.html` | 懒加载 model-viewer + 自动旋转 / 重置工具条 | `data-pp-model`、`data-model-ctl` |
| `policy-console.html` | 任务 × 策略 × 倍速下拉 → 对应 rollout；成功/失败徽章、成功率、试验数、曲线 | `data-pp-console` |
| `action-pad.html` | 方向键 / 按钮发出“潜动作”，玩具世界里的智能体移动并留下轨迹，触发 `pp:pad` 事件 | `data-pp-pad` |
| `footer.html` | 占位说明 | — |

## 接入你自己的内容

- **policy-console**：每个 `<video data-clip>` 带 `data-task / data-policy / data-result="ok|bad" / data-sr / data-n / data-curve="x,y x,y …"`；下拉的 `value` 与之对应。事件 `pp:console` 带 `{task, policy, ok}`。
- **action-pad**：`pp:pad` 的 `detail` 是 `{action, x, y, step}`。接入真实世界模型时监听它、请求下一帧；这里只是演示交互壳。
- **prompt-picker**：每个 `[data-switch-pane]` 的 `data-caption` 会显示在舞台底栏并可复制。

## Do / Don't

- ✅ 每个控件都有可见标签；所有交互可键盘操作（canvas 区域用 `tabindex=0` 并写 aria-label）。
- ✅ 预渲染结果要标明“这是预渲染 / 示例”，不要让读者误以为是实时推理。
- ✅ 结果区同时提供成功和失败案例。
- ❌ 不要在页面加载时自动开启多个 3D 查看器；`data-pp-model` 只在进入视口时才加载脚本。
- ❌ 不要把整个页面做成 app：保留标题、摘要、BibTeX 等论文信息。

## 使用 How to use

1. 复制 `template/index.html`、`style.css` 与 `../../shared/`（base.css、pp.js、需要时 assets/）。
2. 修改模板中的三处路径：`../../../shared/base.css`、`../style.css`、`../../../shared/pp.js`。
3. 单独取用组件：打开 `components/<name>.html`，复制 `<main>` 内的片段；组件只依赖 base.css + 本风格 style.css + pp.js。
4. 换皮只改 `:root` 里的 token；组件里不写死颜色。
