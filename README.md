# Awesome Motion Skills

> 精选开源 Agent Skills、编程视频引擎与 AI 剪辑工作流。  
> A curated list of open-source agent skills, code-driven video engines and AI editing workflows.

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![中文](https://img.shields.io/badge/README-%E4%B8%AD%E6%96%87-blue)](README.md)

---

## 这是什么

这不是“AI 视频工具大全”，而是一份**能真正串成生产管线**的精选列表。

它覆盖：

- 用代码做视频的引擎：HyperFrames、Remotion、Motion Canvas、ManimGX
- 动效与设计 Skill：GSAP、iart Motion Skills、Theatre.js、React Bits
- 3D 与 Blender：Blender MCP、Blender Skills、Three.js、img2threejs
- 剪辑自动化：Video ShotCraft、pyJianYingDraft、pyCapCut、SeeCut、Editroom
- 音频、字幕、素材、算力与导出：Faster-Whisper、Tone.js、SuperCollider、FFmpeg

**每个项目都给出 GitHub 地址、能力定位、适用场景和许可证。**

---

## 收录标准

一个项目要被收录，至少满足：

1. **公开可访问**：有公开 GitHub 仓库和 README。
2. **能实际出片**：不是纯 prompt 合集，能生成/处理视频、动效、3D 或音频。
3. **有明确入口**：CLI、SDK、Skill、模板或可运行示例至少有一个。
4. **许可证可查**：仓库必须标明许可证；没有许可证的默认“保留所有权利”，会在表中标注。
5. **不做重复堆叠**：同一能力优先收录更成熟、可组合性更强的项目；替代关系在文中说明。

> Star 数只作参考，不作为收录依据。成熟度、维护状态、许可证和实际工作流更重要。

---

## S 级 10 件套

如果你只想先跑通一条片，装这 10 个：

| # | 项目 | 角色 | 许可证 | GitHub |
|---|---|---|---|---|
| 1 | **HyperFrames** | HTML/CSS/JS + GSAP 主引擎，能剪实拍、做动效、加字幕、渲染 MP4 | Apache-2.0 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) |
| 2 | **Remotion** | React 数据视频、批量模板、长视频 | Remotion License | [remotion-dev/remotion](https://github.com/remotion-dev/remotion) |
| 3 | **GSAP** | Web 动效时间轴、缓动、ScrollTrigger | Custom free | [greensock/GSAP](https://github.com/greensock/GSAP) |
| 4 | **iart Motion Skills** | 56 个动效配方：字幕条、口播 B-roll、图表 | MIT | [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) |
| 5 | **Video ShotCraft** | 124 张镜头卡/150 个镜头，Remotion 渲染，导出剪映草稿 | Apache-2.0 | [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) |
| 6 | **pyJianYingDraft** | Python 生成剪映草稿，批量出片 | Apache-2.0 | [GuanYixuan/pyJianYingDraft](https://github.com/GuanYixuan/pyJianYingDraft) |
| 7 | **Blender MCP + Blender Skills** | Agent 操控 Blender 建模、材质、灯光、动画、渲染 | GPL-3.0+ / MIT | [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) · [blender-skills](https://github.com/EL4CTEO/blender-skills) |
| 8 | **Three.js Skills** | Web 3D、TSL 材质、粒子、透明通道 | MIT | [mrdoob/three.js](https://github.com/mrdoob/three.js) · [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) |
| 9 | **Faster-Whisper** | 本地逐字时间轴，字幕/卡点底座 | MIT | [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) |
| 10 | **FFmpeg** | 拼接、转码、压缩、字幕、响度、多版本 | LGPL/GPL | [FFmpeg/FFmpeg](https://github.com/FFmpeg/FFmpeg) |

> 国际版 CapCut 用户：把第 6 项换成 [pyCapCut](https://github.com/GuanYixuan/pyCapCut)。它和 pyJianYingDraft 同源，但目前不能自动导出，且许可证未标注。

---

## 目录

- [引擎与全流程](#引擎与全流程)
- [动效与设计](#动效与设计)
- [3D 与空间](#3d-与空间)
- [剪辑与口播](#剪辑与口播)
- [音频与字幕](#音频与字幕)
- [素材与算力](#素材与算力)
- [导出与后期](#导出与后期)
- [四套工作流](#四套工作流)
- [许可证红绿灯](#许可证红绿灯)
- [完整指南](#完整指南)
- [贡献](#贡献)

---

## 引擎与全流程

| 项目 | 能力 | 最适合 | 许可证 | 链接 |
|---|---|---|---|---|
| **HyperFrames** | HTML/CSS/JS + GSAP，实拍剪辑、字幕、TTS、音乐、208 种效果，渲染 MP4 | 产品片、品牌片、实拍动效 | Apache-2.0 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) |
| **Remotion** | React 组件写视频，数据/批量/长视频/透明视频 | 数据视频、模板化视频、包装层 | Remotion License | [remotion-dev/remotion](https://github.com/remotion-dev/remotion) |
| **OpenMotion** | 参考视频 → 可编辑 HTML 动效，Motion.md + 品牌套件 + Studio | 参考视频复刻、品牌片 | Apache-2.0 | [nexu-io/openmotion](https://github.com/nexu-io/openmotion) |
| **Motion Canvas** | TypeScript 生成器 + 可视化时间轴，信息型矢量动画 | 技术科普、架构/流程解释 | MIT | [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) |
| **ManimGX** | 兼容 Manim CE API，Rust + wgpu GPU 渲染，2D/3D/公式 | 数学、物理、算法讲解 | MIT（原生 wheel GPL） | [academa-labs/manimgx](https://github.com/academa-labs/manimgx) |
| **RAEA** | React/TypeScript + Rust/Bevy，GPU 渲染视频、动效、3D、游戏 | 3D 产品、游戏感画面 | FSL-1.1-ALv2 | [shinyobjectz/raea](https://github.com/shinyobjectz/raea) |
| **EffectCraft** | 纯 Rust 动效/合成：图层、关键帧、308 效果、Lottie、ProRes Alpha | AE 替代实验、Windows/Linux | MIT/Apache | [storytold/effectcraft](https://github.com/storytold/effectcraft) |
| **Bang Motion** | 单 HTML 输出，GSAP 浏览器动效，5 种讲解风格 | 15～40 秒 opener/promo | MIT | [bangtutorial/bang-motion](https://github.com/bangtutorial/bang-motion) |
| **Brag** | 一条命令把项目网站变成 20 秒发布片，底层 HyperFrames | 独立开发者/开源项目发布 | MIT | [latent-spaces/brag](https://github.com/latent-spaces/brag) |
| **OpenMontage** | 12 条制作管线、700+ Skill/知识文件，全自动成片 | 全自动实验、批量生产 | AGPL-3.0 | [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) |

---

## 动效与设计

| 项目 | 能力 | 最适合 | 许可证 | 链接 |
|---|---|---|---|---|
| **GSAP** | Timeline、easing、ScrollTrigger、SplitText、MorphSVG | Web 动效底层 | Custom free | [greensock/GSAP](https://github.com/greensock/GSAP) |
| **iart Motion Skills** | 56+ Skill：lower-thirds、talking-head B-roll、图表、讲解视频 | 口播包装、动效配方 | MIT | [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) |
| **Video ShotCraft** | 124 张镜头卡/150 个镜头，卡点、声音设计、逐帧 QA、剪映草稿 | 产品/短视频 | Apache-2.0 | [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) |
| **Theatre.js** | Web 端 2D/3D 关键帧时间轴编辑器 | AI 写代码 + 人手调曲线 | Apache core / AGPL studio | [theatre-js/theatre](https://github.com/theatre-js/theatre) |
| **React Bits** | 215+ 动画 React 组件、背景、文字效果、Center Stage | AI/SaaS 产品演示 | MIT + Commons Clause | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) |
| **Magic UI** | 150+ React/Tailwind/Motion 动画组件 | 产品官网、UI 动效 | MIT | [magicuidesign/magicui](https://github.com/magicuidesign/magicui) |
| **transitions.dev** | 43+ 精调 UI 转场 + Agent Skill | 产品演示细节转场 | Custom | [Jakubantalik/transitions.dev](https://github.com/Jakubantalik/transitions.dev) |
| **design-motion-principles** | 动效品味：缓动、时长、层级、克制动效 | 让 AI 少做“AI 味” | MIT | [kylezantos/design-motion-principles](https://github.com/kylezantos/design-motion-principles) |
| **Anime.js** | DOM/SVG/时间线动画，v4 API | 轻量 2D 动效 | MIT | [juliangarnier/anime](https://github.com/juliangarnier/anime) |
| **Tween.js** | 数值补间、缓动、链式调用 | Three.js 相机/物体动画 | MIT | [tweenjs/tween.js](https://github.com/tweenjs/tween.js) |
| **Ammo.js** | Bullet 物理引擎移植，刚体/碰撞/约束 | 3D 物理运动 | zlib | [kripken/ammo.js](https://github.com/kripken/ammo.js) |
| **TSL Textures** | Three.js TSL 程序化纹理集合 | 程序化材质/背景 | MIT | [boytchev/tsl-textures](https://github.com/boytchev/tsl-textures) |

---

## 3D 与空间

| 项目 | 能力 | 最适合 | 许可证 | 链接 |
|---|---|---|---|---|
| **Blender MCP** | Agent 写 Blender Python、控制场景/材质/灯光/相机、渲染 | 3D 生产桥 | GPL-3.0+ | [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) |
| **Blender Skills（EL4CTEO）** | 28 个测试过的 Blender 5.3 Skill：建模、UV、PBR、绑定、动画、渲染 | 精而稳的 3D 流程 | MIT | [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) |
| **Blender Skills（arjun988）** | 95 个 Skill，覆盖更广：硬表面、角色、环境、风格、导出 | 全覆盖 3D 流程 | MIT | [arjun988/blender-skills](https://github.com/arjun988/blender-skills) |
| **Three.js** | WebGL/WebGPU 3D 引擎 | Web 3D、透明素材 | MIT | [mrdoob/three.js](https://github.com/mrdoob/three.js) |
| **CloudAI-X/threejs-skills** | 13 个 Skill，r186，含 TSL/WebGPU、材质、动画、后期 | Three.js 系统基础 | MIT | [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) |
| **cesartevisual/threejs-skills** | 26 个 Skill，r187，含物理、TSL、产品查看器、游戏 | 最新 Three.js + 物理 | MIT | [cesartevisual/threejs-skills](https://github.com/cesartevisual/threejs-skills) |
| **open-3d-skills** | 9 个 Skill：逐帧 60fps、透明视频、产品 reel、爆炸图 | 3D 视频交付 | MIT | [Moh4696/open-3d-skills](https://github.com/Moh4696/open-3d-skills) |
| **threejs-cinematic** | 电影感 Three.js：镜头、体积云、god rays、4K 逐帧 | 电影感 3D trailer | MIT | [michaelheina/threejs-cinematic-skill-for-agents](https://github.com/michaelheina/threejs-cinematic-skill-for-agents) |
| **img2threejs** | 一张参考图 → 代码-only、可动画 Three.js 模型 | 图片转 3D 模型 | Apache-2.0 | [img2threejs/img2threejs](https://github.com/img2threejs/img2threejs) |
| **Anatomy** | 等距机械插画：SVG + WebGL + 3D | 技术原理解释 | MIT | [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) |
| **HyperFrames Launches** | HeyGen 发布片 HyperFrames 源码 | 镜头编排参考 | Apache-2.0（媒体另算） | [heygen-com/hyperframes-launches](https://github.com/heygen-com/hyperframes-launches) |

---

## 剪辑与口播

| 项目 | 能力 | 最适合 | 许可证 | 链接 |
|---|---|---|---|---|
| **Video ShotCraft** | 镜头配方 + Remotion + 剪映草稿 | 产品/短视频 | Apache-2.0 | [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) |
| **pyJianYingDraft** | Python 生成剪映草稿：轨道、关键帧、蒙版、特效、SRT、模板、批量导出 | 剪映批量自动化 | Apache-2.0 | [GuanYixuan/pyJianYingDraft](https://github.com/GuanYixuan/pyJianYingDraft) |
| **pyCapCut** | 与 pyJianYingDraft 同源，面向 CapCut 草稿；不支持自动导出 | 国际版 CapCut 自动化 | 未标注 | [GuanYixuan/pyCapCut](https://github.com/GuanYixuan/pyCapCut) |
| **SeeCut** | 口播自动精剪：找证据、编排、HyperFrames、AI 质检、剪映草稿 | 网感口播（非商用） | PolyForm Noncommercial | [YeJe-cpu/SeeCut](https://github.com/YeJe-cpu/SeeCut) |
| **Editroom** | macOS 原生 4K 剪辑，调色/变速/字幕/响度，Claude/ChatGPT 通过 MCP 剪 | Mac AI 时间线剪辑 | MIT | [robbietilton/editroom](https://github.com/robbietilton/editroom) |
| **OpenMontage** | 全自动管线：脚本 → 素材 → 剪辑 → Remotion 合成 | 全自动实验 | AGPL-3.0 | [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) |
| **gbro-collage-broll** | 半调纸拼贴 B-roll：口播 → 隐喻 → 静帧 → Gemini Omni 首尾帧 | 特定风格口播 | MIT | [pyang5166/gbro-collage-broll](https://github.com/pyang5166/gbro-collage-broll) |

---

## 音频与字幕

| 项目 | 能力 | 最适合 | 许可证 | 链接 |
|---|---|---|---|---|
| **Faster-Whisper** | 本地极速转写，逐字时间轴 | 字幕、卡点、剪辑对齐 | MIT | [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) |
| **Tone.js** | 浏览器 Web Audio：合成器、采样器、效果、Transport | Web 动效声音/UI 音效 | MIT | [Tonejs/Tone.js](https://github.com/Tonejs/Tone.js) |
| **SuperCollider** | 深度合成、算法作曲、音景、NRT 离线渲染 | 定制音效/音景 | GPL | [supercollider/supercollider](https://github.com/supercollider/supercollider) |
| **SuperCollider Skill** | 教 Agent 写/调试 SuperCollider | 音频 Agent 工作流 | MIT | [auto-duan/supercollider-skill](https://github.com/auto-duan/supercollider-skill) |
| **Gemini API CLI** | TTS、音乐、视频、图像、转写、分析 | Gemini 资产生成 | Apache-2.0 | [google-gemini/gemini-api-cli](https://github.com/google-gemini/gemini-api-cli) |

---

## 素材与算力

| 项目 | 能力 | 最适合 | 许可证 | 链接 |
|---|---|---|---|---|
| **Gemini Skills** | 官方 Gemini API/SDK/视频 Skill | Gemini 开发 | Apache-2.0 | [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) |
| **Gemini DemoLab** | Gemini 官方演示 Skill、提示词、脚本 | 复现官方 demo | Apache-2.0 | [google-gemini/demolab](https://github.com/google-gemini/demolab) |
| **gflow-cli** | Google Flow CLI/MCP：Veo/Omni 文生视频、图生视频、首尾帧、批量、4K | 批量 B-roll/广告镜头 | MIT | [ffroliva/gflow-cli](https://github.com/ffroliva/gflow-cli) |
| **Google Colab CLI** | 命令行开 L4/A100/H100/TPU，跑重活 | 无本地显卡 | Apache-2.0 | [googlecolab/google-colab-cli](https://github.com/googlecolab/google-colab-cli) |
| **Real-ESRGAN** | 视频/图片超分修复 | 老片/低清素材 | BSD-3-Clause | [xinntao/Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) |

---

## 导出与后期

| 项目 | 能力 | 最适合 | 许可证 | 链接 |
|---|---|---|---|---|
| **FFmpeg** | 拼接、转码、压缩、滤镜、字幕、音频、响度、抽帧、HLS | 最终交付 | LGPL/GPL | [FFmpeg/FFmpeg](https://github.com/FFmpeg/FFmpeg) |
| **Vidmoat Skills** | 剪辑 craft：字幕样式、audio ducking、beat sync、调色、去停顿 | 剪辑规范/Agent 工作流 | Apache-2.0 | [vidmoat/skills](https://github.com/vidmoat/skills) |
| **Awesome Claude Video Skills** | 600+ 视频 Skill 仓库索引，按用途分类并安全分级 | 找更多工具 | CC0 | [zhuyansen/awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills) |

---

## 四套工作流

### A. 商业产品片 / 品牌短片

```text
OpenMotion（拆参考）
  → HyperFrames + GSAP（搭画面/动效）
  → Video ShotCraft（镜头配方）
  → Blender/Three.js（需要 3D 时）
  → pyJianYingDraft / pyCapCut（草稿）
  → FFmpeg（交付/多版本）
```

### B. 口播 / 知识视频包装

```text
Faster-Whisper（逐字时间轴）
  → Remotion + iart Motion Skills（字幕/章节卡/图表/B-roll）
  → HyperFrames（需要 HTML/GSAP 镜头时）
  → pyJianYingDraft（叠进剪映精剪）
  → FFmpeg（响度/字幕/竖屏）
```

### C. 3D 产品 / 科技感 / 科普

```text
Blender MCP + Blender Skills（建模/材质/灯光/动画）
  → img2threejs / Three.js Skills（Web 3D/透明素材）
  → Motion Canvas 或 ManimGX（技术/数学解释）
  → HyperFrames/Remotion（合成）
  → FFmpeg（交付）
```

### D. 全自动 / 批量

```text
OpenMontage（全自动管线）
  或
Video ShotCraft + pyJianYingDraft（模板化批量）
  → FFmpeg（批量导出）
```

---

## 许可证红绿灯

| 颜色 | 含义 | 项目 |
|---|---|---|
| 🟢 | 商用友好 | HyperFrames、OpenMotion、Video ShotCraft、pyJianYingDraft、Editroom、iart、Three.js、GSAP（custom free）、Faster-Whisper、FFmpeg（LGPL/GPL） |
| 🟡 | 可用但有条件 | Remotion（4+ 人公司需授权）、React Bits（不可转售组件）、transitions.dev（不可重打包）、Theatre.js（Studio AGPL）、Blender MCP（GPL）、ManimGX（wheel GPL） |
| 🟠 | 许可证未标注 | **pyCapCut**（默认保留所有权利，商用前确认） |
| 🔴 | 非商用/强 copyleft | **SeeCut**（PolyForm Noncommercial）、**OpenMontage**（AGPL） |

> 许可证可能随版本变化。使用前请打开仓库 `LICENSE` 再确认。完整说明见 [docs/licensing.md](docs/licensing.md)。

---

## 完整指南

更长的选型分析、替代关系、许可证细节、30 天学习路线，见：

- [docs/guide.md](docs/guide.md) — 完整中文指南
- [docs/licensing.md](docs/licensing.md) — 许可证红绿灯
- [CONTRIBUTING.md](CONTRIBUTING.md) — 贡献指南

---

## 贡献

欢迎 PR。请先读 [CONTRIBUTING.md](CONTRIBUTING.md)。

简单规则：

- 只收录公开、可运行、有许可证的项目。
- 同一能力优先合并到现有条目，不重复堆叠。
- 新增条目必须给 GitHub 地址、许可证、适用场景。
- 没有 LICENSE 的项目标记“未标注”，不能默认可商用。

---

## Credits

- 灵感来源：[@double_burger_2 的 Neon / 动效工具清单](https://x.com/double_burger_2/status/2127239413810000052)
- 中文社区补充：`视频动效skill.md` 及其作者
- 所有被收录项目的作者与维护者

---

## Disclaimer

本列表只做信息整理，不构成法律建议。每个项目保留自己的许可证；使用、修改、商用、分发前请阅读对应仓库的 `LICENSE`。列表内容以 2026-12-11 的仓库状态为准，后续可能变化。

