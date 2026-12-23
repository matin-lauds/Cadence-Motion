# Interface Motion · 界面动效

简体中文 · [English](README.en.md)

为网页应用构建统一、自然且克制的界面动效，涵盖页面过渡、弹窗、菜单、卡片、滑杆和交互反馈。在保留既有视觉设计的同时，让操作响应更连贯，并兼顾减少动态效果的无障碍偏好。

## 功能范围

- 自适应时长变量、单调收敛的拟弹簧缓动、按压与悬停反馈。
- 页面进入、原生弹窗进出、锚定展开面板、卡片与布局连续性。
- 离散滑块反馈、测量高度的折叠区、提示消息，以及可选的错峰进入和数字滚动效果。
- 减少动态效果、键盘焦点、动画打断和审查指南。

CSS 和 JavaScript 示例无需外部依赖，按需启用。它们是通用参考，不是应用框架、视觉主题或生产级组件库。示例实现弹窗、面板、布局平移、滑块绑定和 CSS 微交互；其他模式在规范中详细说明。无需远程服务、账号信息、外部资源或密钥。

## 为编程智能体安装

将完整的 `interface-motion/` 目录（而不仅是 SKILL.md）复制到你的智能体平台的本地技能目录。对于支持从仓库安装的工具，选择该目录作为技能根目录。若目录位置有所不同，请参照客户端的技能识别说明。随后可向智能体提出要求：

> 使用 interface-motion 技能，为现有应用实现统一的弹窗、导航和菜单动效，不改变主题或布局，并验证减少动态效果和键盘操作。

智能体读取 SKILL.md，并按需查看引用文件。安装技能只提供设计及实现指引，不会自动修改应用。

## 运行示例

需要支持原生 dialog 的现代浏览器，以及用于启动示例服务器的 Python 3。

```sh
python3 -m http.server 8000 --directory interface-motion/assets
```

访问 http://localhost:8000/demo.html。测试打开与关闭、Escape、点击外部、反转条目和键盘滑块操作。尝试开启或关闭系统或开发者工具中的减少动态效果选项。示例只使用虚构标签与本地资源。

## 在 Web 应用中使用

1. 阅读 `references/motion-spec.md` 并检查宿主应用现有规范。保留应用原有字体、颜色及其他视觉规则。
2. 导入或复制按需应用的 CSS。根节点动效变量以 `--im-` 开头，动效类需显式启用。
3. 将原生弹窗和展开面板辅助函数接入框架的生命周期，卸载时释放事件监听。
4. 为 FLIP 和动画面板提供独立的 transform 容器，不要让多个动画系统同时控制同一 transform。
5. 若宿主已有无障碍组件，应保留该组件，仅适配动效。
6. 执行检查清单，并在真实桌面与移动浏览器中测试快速打断、焦点及减少动态效果切换。

默认动效短而克制：桌面端页面进入为 160ms/6px，弹窗进入为 185ms、缩放 .986，控件收敛为 240ms。触屏场景使用略长的进入时长，避免无意义的大幅位移。

## 文件结构

| 路径 | 用途 |
|---|---|
| interface-motion/SKILL.md | 智能体技能指引 |
| interface-motion/agents/openai.yaml | 可选的智能体界面元信息 |
| interface-motion/references/motion-spec.md | 精确动效变量与组件模式 |
| interface-motion/references/review-checklist.md | 无障碍、快速打断及视觉验收 |
| interface-motion/assets/motion.css | 按需启用的 CSS 与微交互 |
| interface-motion/assets/motion.mjs | 原生动效参考辅助函数 |
| interface-motion/assets/demo.html | 虚构数据交互示例 |
| interface-motion/assets/motion.test.mjs | 纯函数单元测试 |

## 测试

Node.js 20 或以上版本：

```sh
node --test interface-motion/assets/motion.test.mjs
```

单元测试覆盖时长转换、错峰延迟上限、位移差值和滑块值归一化。它不代表已经验证浏览器兼容性、无障碍焦点或实际动画顺滑度。请依照检查清单进行真实浏览器验收。

## 许可

MIT，详见 [LICENSE](LICENSE)。
