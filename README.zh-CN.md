# Interface Motion · 界面动效

**简体中文** · [English](README.en.md)

一组可按需引入网页应用的 CSS 动效和原生 JavaScript 辅助函数。它们处理弹窗开关、面板展开、列表重排和滑块反馈，让使用键盘、触屏或减少动态效果的用户都能完成同样的操作。颜色、字体和布局沿用现有产品的设计。

[交互示例](interface-motion/assets/demo.html) · [CSS 变量](interface-motion/assets/motion.css) · [JavaScript 模块](interface-motion/assets/motion.mjs) · [动效规范](interface-motion/references/motion-spec.md) · [验收清单](interface-motion/references/review-checklist.md)

## 运行示例

使用支持原生 `<dialog>` 的现代浏览器。示例通过 ES 模块加载脚本，请从本地 HTTP 服务打开。使用 Python 3 时运行以下命令，在 Windows 上可以用 `py -3` 替换 `python3`。

```sh
git clone https://github.com/matin-lauds/interface-motion.git
cd interface-motion
python3 -m http.server 8000 --bind 127.0.0.1 --directory interface-motion/assets
```

访问 [本地示例](http://127.0.0.1:8000/demo.html)。页面仅使用本地资源，无需安装前端依赖。

| 操作 | 观察重点 |
| --- | --- |
| 点击 **Open dialog**，用 Esc 关闭 | 原生弹窗退出后，焦点回到先前的触发控件。 |
| 展开 **Options**，再选择条目、点击外部或按 Esc | 面板关闭。再次展开时，内部按钮恢复可用。 |
| 连续点击 **Reverse items** | Alpha、Beta、Gamma 依次交换位置，最后的顺序与实际 DOM 一致。 |
| 用方向键调整 **Level** | 可见标签、进度和 `aria-valuetext` 同步变化，范围从 Fast 到 Maximum。 |

## 为一个展开面板添加动效

把下面的 HTML 与 `motion.css`、`motion.mjs` 放在同一目录，通过 HTTP 打开。按钮负责展开和收起，选择 **Compact** 后焦点返回 **Options**。

```html
<link rel="stylesheet" href="./motion.css">
<button id="options" class="im-press" aria-controls="panel">Options</button>
<div id="panel" hidden inert>
  <button id="choose">Compact</button>
</div>
<script type="module">
  import { bindPanel } from './motion.mjs'
  const byId = id => document.getElementById(id)
  const panel = bindPanel(byId('options'), byId('panel'))
  byId('choose').onclick = () => panel.set(false, { restoreFocus: true })
</script>
```

这是包含普通按钮的展开区。若应用已有遵循特定键盘规范的菜单或弹窗组件，保留其焦点和键盘逻辑，只复用动效参数。

## 按场景选用接口

| 接口 | 接入要点 |
| --- | --- |
| `bindDialog(dialog, opener, closeButton)` | 返回 `open`、`close` 和 `destroy`。由原生弹窗处理模态语义，辅助函数协调退出与焦点恢复。 |
| `bindPanel(trigger, panel)` | `set(open, options)` 同步 `aria-expanded`、`hidden` 和 `inert`。关闭时可指定 `restoreFocus`。 |
| `animateLayout(elements, mutate)` | 在同步执行 `mutate` 前后测量位置，以 FLIP 的方式补偿平移。不会插值宽高。异步框架需要先确认实际 DOM 更新时机。 |
| `bindRange(input, output, labels)` | 监听 `input` 事件。用脚本赋值后可调用 `update()`。标签数组按最小值起算，适合步长为 1 的整数滑块。 |

组件卸载时，对弹窗、面板和滑块的绑定对象调用 `destroy()`。重排时使用独立包裹层处理位移，避免悬停和布局动画同时写入同一个 `transform`。

## 调整节奏与验证

`.im-press`、`.im-card-motion` 和 `.im-page-enter` 可单独使用。覆盖根节点 `--im-` 变量即可调整节奏。默认页面进入为 160 ms / 6 px，弹窗进入为 185 ms / 0.986 倍起始缩放，控件过渡为 240 ms。宽度 ≤ 760 px 时，页面进入调整为 185 ms / 9 px，弹窗进入调整为 230 ms。中等宽度的粗指针设备另有一组参数。

[规范](interface-motion/references/motion-spec.md) 还介绍折叠区、提示消息、错峰进入和数字变化。示例页集中演示上表四种交互。

在仓库根目录使用 Node.js 20 或更高版本运行纯函数测试。

```sh
node --test interface-motion/assets/motion.test.mjs
```

测试覆盖时长解析、错峰延迟上限、布局位移与滑块比例。另请在浏览器中快速反复开关面板，在动画中途启用减少动态效果，确认界面停在正确状态，隐藏内容不可聚焦，且操作无需等待过渡结束。

## 在编程助手中使用

将仓库内的 [`interface-motion/`](interface-motion/) 整个目录复制到目标项目的 `.agents/skills/`，保留 [`SKILL.md`](interface-motion/SKILL.md)、`assets/` 和 `references/` 的相对位置。如需跨项目使用，可安装到 `~/.agents/skills/`。下面的示例可直接用于 Codex。

> $interface-motion 保留现有视觉样式，为弹窗和展开面板补充退出动效，检查连续触发、Esc、焦点恢复和减少动态效果。

## 许可证

[MIT](LICENSE)。
