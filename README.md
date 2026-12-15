<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero.png">
  <img src="assets/hero-light.png" alt="Awesome Motion Skills：8 个视频生产环节、50+ 开源仓库、4 套工作流" width="100%">
</picture>

# Awesome Motion Skills

### 做视频、做动效，不再从 30 个工具里迷路

一份按生产管线整理的精选列表：从参考拆解、编程视频、动效、3D、声音、字幕，到剪映/CapCut 草稿和 FFmpeg 交付。
**50+ 个开源仓库，7 个分类，4 套能直接开工的工作流。**

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Categories](https://img.shields.io/badge/categories-7-5ee7ff)](#-分类目录)
[![Repos](https://img.shields.io/badge/repos-50%2B-9b8cff)](#-可枚举数据)
[![Stacks](https://img.shields.io/badge/stacks-4-b7ff6a)](#-四条工作流)
[![Updated](https://img.shields.io/badge/updated-2026--12--11-ffb86b)](#-更新日志)
[![Agent-ready](https://img.shields.io/badge/agent--ready-8b5cf6)](#-agent-使用场景)

[30 秒选型](#-30-秒选型) · [工作流](#-四条工作流) · [S 级 10 件套](#-s-级-10-件套) · [Agent 场景](#-agent-使用场景) · [分类目录](#-分类目录) · [许可证](#-license) · [关于](#-关于这个仓库) · [贡献](#-贡献)

</div>

---

## 🎯 30 秒选型

先按你的处境选一条路，不要从“装哪个工具”开始。

| 你的处境 | 直接看 | 推荐起点 |
|---|---|---|
| 我有一条参考视频，想换成自己的产品/品牌 | [四条工作流 A](#a-商业产品片--品牌短片) | `OpenMotion` → `HyperFrames + GSAP` |
| 我要做产品发布片/品牌短片，最后进剪映 | [四条工作流 A](#a-商业产品片--品牌短片) | `HyperFrames` + `Video ShotCraft` + `pyJianYingDraft` |
| 我是真人口播/数字人，想加字幕、章节卡、B-roll | [四条工作流 B](#b-口播--知识视频包装) | `Faster-Whisper` + `Remotion` + `iart Motion Skills` |
| 我要做 3D 产品、机械原理、数学/物理讲解 | [四条工作流 C](#c-3d-产品--科技感--科普) | `Blender MCP + Skills` + `Three.js` / `ManimGX` |
| 我要批量出片、矩阵账号、模板化生产 | [四条工作流 D](#d-全自动--批量) | `Video ShotCraft` + `pyJianYingDraft` 或 `OpenMontage` |
| 我只想知道“到底装哪几个” | [S 级 10 件套](#-s-级-10-件套) | 先装 10 个核心，其余按需 |

> 国际版 CapCut 用户：把 `pyJianYingDraft` 换成 `pyCapCut`。它同源，但目前不能自动导出，且许可证未标注。

---

## 🎞 四条工作流

![四条工作流路线：商业产品片、口播包装、3D/科普、全自动批量](assets/stacks.png)

> 示意图：工具链选型，不代表某个工具的实测画面。完整工具表见[分类目录](#-分类目录)。

### A. 商业产品片 / 品牌短片

```text
OpenMotion（拆参考）
  → HyperFrames + GSAP（搭画面/动效）
  → Video ShotCraft（镜头配方）
  → Blender/Three.js（需要 3D 时）
  → pyJianYingDraft / pyCapCut（草稿）
  → FFmpeg（交付/多版本）
```

**适合**：产品发布、App 推广、品牌 15～30 秒片。**不适合**：真人长视频多机位精剪；那仍然用 Premiere/Resolve/剪映。

### B. 口播 / 知识视频包装

```text
Faster-Whisper（逐字时间轴）
  → Remotion + iart Motion Skills（字幕/章节卡/图表/B-roll）
  → HyperFrames（需要 HTML/GSAP 镜头时）
  → pyJianYingDraft（叠进剪映精剪）
  → FFmpeg（响度/字幕/竖屏）
```

**适合**：真人口播、课程、知识科普、数字人视频。**不适合**：完全不想写代码/不想装环境；直接用剪映模板更快。

### C. 3D 产品 / 科技感 / 科普

```text
Blender MCP + Blender Skills（建模/材质/灯光/动画）
  → img2threejs / Three.js Skills（Web 3D/透明素材）
  → Motion Canvas 或 ManimGX（技术/数学解释）
  → HyperFrames/Remotion（合成）
  → FFmpeg（交付）
```

**适合**：3D 产品演示、机械原理、数学/物理讲解、科技感 opener。**不适合**：没有 GPU/不想学 Blender；先用 Three.js 做轻量版本。

### D. 全自动 / 批量

```text
OpenMontage（全自动管线）
  或
Video ShotCraft + pyJianYingDraft（模板化批量）
  → FFmpeg（批量导出）
```

**适合**：批量短视频、矩阵账号、个性化营销。**不适合**：需要强创意控制、逐帧审片；全自动仍需人工终审。

---

## 🔁 8 环节动态管线

![从参考到成片的 8 环节工作流示意](assets/workflow.gif)

> 示意图：从参考拆解 → 主引擎 → 动效 → 3D → 声音/字幕 → 剪辑 → 草稿 → 交付。
> 这不是某个工具的实测录像，而是本仓库的选型顺序。

对应 8 个环节：

| 环节 | 主力 | 专项补强 |
|---|---|---|
| 1. 参考拆解 | OpenMotion | HyperFrames Launches、Gemini DemoLab |
| 2. 主引擎 | HyperFrames、Remotion | RAEA、Motion Canvas、ManimGX |
| 3. 动效/设计 | GSAP、iart Motion Skills | Theatre.js、React Bits、Magic UI、transitions.dev |
| 4. 3D/空间 | Blender MCP + Skills、Three.js | img2threejs、Anatomy、TSL Textures、Ammo.js |
| 5. 声音/字幕 | Tone.js、SuperCollider、Faster-Whisper | Gemini API CLI、Whisper.cpp |
| 6. 剪辑/口播 | Video ShotCraft、SeeCut | Editroom、OpenMontage |
| 7. 草稿/精剪 | pyJianYingDraft、pyCapCut | 剪映/CapCut 手动精剪 |
| 8. 导出/交付 | FFmpeg | HyperFrames/Remotion 内置渲染、RAEA |

---

## 🧰 S 级 10 件套

如果你只想先跑通一条片，装这 10 个。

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

---

## ✨ 这个仓库能给你什么

这不是一个工具，也不是“最佳榜单”。它是一张**选型地图**：

| 你能得到 | 具体是什么 |
|---|---|
| **按目标选工具** | 4 套工作流，分别对应产品片、口播、3D/科普、批量生产 |
| **不重复安装** | 同一能力只保留更成熟/更可组合的项目，写清替代关系 |
| **许可证预警** | 商用、非商用、AGPL、FSL、未标注，全部标出 |
| **能直接点开** | 每个项目都有 GitHub 地址、能力定位、适用场景 |
| **可复现视觉** | `assets/src/` 里是 hero、路线图、GIF 的源文件；`scripts/render-assets.mjs` 可重录，说明见 [assets/README.md](assets/README.md) |
| **AI 可读** | 给 Agent 一段口令，或直接读 [llms.txt](llms.txt)，让它按你的目标选 stack 并给 15 秒测试片方案 |

### 怎么用这个仓库

**方式 1：人工选型（3 分钟）**

1. 在[30 秒选型](#-30-秒选型)里找到你的处境。
2. 打开对应工作流，按链路点开 2～3 个仓库。
3. 先跑一条 15 秒测试片，再决定要不要加工具。

**方式 2：让 AI Agent 帮你选**

把下面这段直接粘给 Codex / Claude Code / Cursor：

```text
请阅读 https://github.com/anthonyhann/awesome-motion-skills 的 README 和 docs/guide.md。
我的目标是：{{产品片 / 口播包装 / 3D 科普 / 批量短视频}}。
请按我的目标推荐一套最小 stack（不超过 4 个工具），给出：
1) 每个工具的 GitHub 地址和许可证；
2) 安装命令；
3) 一条 15 秒测试片的制作步骤；
4) 哪些工具现在不要装，为什么。
```

**方式 3：先看完整指南**

- [docs/guide.md](docs/guide.md)：890 行完整选型分析、替代关系、许可证细节、30 天路线
- [docs/licensing.md](docs/licensing.md)：许可证红绿灯
- [CONTRIBUTING.md](CONTRIBUTING.md)：新增工具的标准

> 前提：你需要能装 Node/Python/FFmpeg 的环境。纯手机、无电脑、不想装环境，直接用剪映/CapCut 模板更快。

---

## 🤖 Agent 使用场景

这个仓库不只给人看，也给 Agent 读。推荐把 Agent 放在“选型、执行、质检”三个位置，而不是让它自由发挥。

| 场景 | 你对 Agent 说 | Agent 应该做什么 | 主要工具 | 交付物 |
|---|---|---|---|---|
| **选型顾问** | “我要做 20 秒产品片，预算 0，能商用” | 读 README / `llms.txt` / `docs/licensing.md`；按目标选 ≤4 个工具；先查许可证 | 本仓库 + 许可证表 | 一页 stack + 风险清单 |
| **安装搭建** | “按这个 stack 装好并跑通最小 demo” | 安装 skills/CLI；建项目；跑一条 15 秒测试片 | HyperFrames、Remotion、GSAP、FFmpeg | 可运行工程 |
| **分镜/镜头计划** | “把这段口播拆成 8 个镜头” | 读脚本/SRT；选镜头卡；输出分镜表和时间线 | Video ShotCraft、iart、OpenMotion | `storyboard.md` / 时间线 |
| **素材与声音** | “给这 8 个镜头配 B-roll、音效和字幕” | 生成/检索素材；TTS/音乐；逐字时间轴 | Gemini API CLI、gflow-cli、Tone.js、Faster-Whisper | 素材包 + SRT/WAV |
| **代码实现/渲染** | “按分镜实现并渲染 15 秒版本” | 写 HTML/React/Three.js；渲染帧；合成音频 | HyperFrames、Remotion、Three.js、Blender MCP | MP4/ProRes/PNG |
| **质检/迭代** | “检查字幕、音画同步、黑边、响度” | `ffprobe` + 抽帧 + 音量分析；列问题；改一版再对比 | FFmpeg、Faster-Whisper | QA 报告 + 新版 |
| **交付/归档** | “出 16:9 / 9:16 / 1:1 三版” | 生成剪映/CapCut 草稿；批量转码、字幕、响度 | pyJianYingDraft、pyCapCut、FFmpeg | 多版本 + 可编辑草稿 |

### Agent 最小执行流程

1. **读三份文件**：`README.md` → `llms.txt` → `docs/licensing.md`。
2. **先问清三件事**：目标（产品片/口播/3D/批量）、时长与画幅、是否商用。
3. **选 ≤4 个工具**：先不装 Blender/ManimGX/OpenMontage 这类重工具。
4. **做 15 秒测试片**：先验证字幕、音画同步、透明通道、字体，不要直接上长片。
5. **机器质检**：`ffprobe` 看时长/帧率/分辨率；抽 3 帧看字幕/安全区；听一遍音频。
6. **人工终审后再批量**：品牌事实、版权、许可证、最终混音必须由人确认。

### Agent 执行口令

```text
你是视频制片 Agent。先读：
https://github.com/anthonyhann/awesome-motion-skills 的 README、llms.txt、docs/licensing.md

我的目标：{{产品片 / 口播包装 / 3D 科普 / 批量短视频}}
时长与画幅：{{15 秒 / 9:16}}
商用：{{是 / 否}}

请按以下格式输出：
1) 推荐 ≤4 个工具的 stack，逐个给 GitHub 和许可证；
2) 明确哪些工具现在不要装，为什么；
3) 15 秒测试片的分镜、时间线和安装/渲染命令；
4) 渲染后你要做的 3 项质检；
5) 必须由我人工确认的 3 件事。
```

### Agent 边界

- 不要一次装 8 个工具；先跑通一条片。
- 不要把“未标注 LICENSE”当 MIT；不要把 SeeCut 用于商业项目。
- 不要把“渲染成功”当成“内容正确”；必须抽帧、听音频、看字幕。
- 不要在未确认品牌事实、版权、肖像权的情况下发布。
- 不要把 API Key、Cookie、私有素材贴进仓库或公开 Issue。

---

## 📊 可枚举数据

| 指标 | 数值 | 复现方式 |
|---|---:|---|
| 生产环节 | 8 | 见[8 环节动态管线](#-8-环节动态管线) |
| 分类 | 7 | 见[分类目录](#-分类目录) |
| GitHub 仓库链接 | 50+ | `rg -o 'https://github.com/[^ )]+' README.md | sort -u | wc -l` |
| S 级核心 | 10 | 见[S 级 10 件套](#-s-级-10-件套) |
| 工作流 | 4 | 见[四条工作流](#-四条工作流) |
| 许可证核验日期 | 2026-12-11 | 每个项目的 `LICENSE` / PyPI / npm 元数据 |

> 这些数字都可以在仓库里数出来。没有 star、收入、用户数、benchmark 这类无法复现的“装饰性大数字”。

---

## 🧭 分类目录

### 引擎与全流程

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

### 动效与设计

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

### 3D 与空间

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

### 剪辑与口播

| 项目 | 能力 | 最适合 | 许可证 | 链接 |
|---|---|---|---|---|
| **Video ShotCraft** | 镜头配方 + Remotion + 剪映草稿 | 产品/短视频 | Apache-2.0 | [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) |
| **pyJianYingDraft** | Python 生成剪映草稿：轨道、关键帧、蒙版、特效、SRT、模板、批量导出 | 剪映批量自动化 | Apache-2.0 | [GuanYixuan/pyJianYingDraft](https://github.com/GuanYixuan/pyJianYingDraft) |
| **pyCapCut** | 与 pyJianYingDraft 同源，面向 CapCut 草稿；不支持自动导出 | 国际版 CapCut 自动化 | 未标注 | [GuanYixuan/pyCapCut](https://github.com/GuanYixuan/pyCapCut) |
| **SeeCut** | 口播自动精剪：找证据、编排、HyperFrames、AI 质检、剪映草稿 | 网感口播（非商用） | PolyForm Noncommercial | [YeJe-cpu/SeeCut](https://github.com/YeJe-cpu/SeeCut) |
| **Editroom** | macOS 原生 4K 剪辑，调色/变速/字幕/响度，Claude/ChatGPT 通过 MCP 剪 | Mac AI 时间线剪辑 | MIT | [robbietilton/editroom](https://github.com/robbietilton/editroom) |
| **OpenMontage** | 全自动管线：脚本 → 素材 → 剪辑 → Remotion 合成 | 全自动实验 | AGPL-3.0 | [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) |
| **gbro-collage-broll** | 半调纸拼贴 B-roll：口播 → 隐喻 → 静帧 → Gemini Omni 首尾帧 | 特定风格口播 | MIT | [pyang5166/gbro-collage-broll](https://github.com/pyang5166/gbro-collage-broll) |
| **Hookcut** | MCP server + 6 个 Claude Code skills：长视频切成带品牌字幕的竖屏短片，AI 挑选片段、本机剪辑、7 种动态字幕样式 | 播客/访谈/长视频转短视频切片 | MIT | [CancelYourSaas/hookcut-mcp](https://github.com/CancelYourSaas/hookcut-mcp) |

### 音频与字幕

| 项目 | 能力 | 最适合 | 许可证 | 链接 |
|---|---|---|---|---|
| **Faster-Whisper** | 本地极速转写，逐字时间轴 | 字幕、卡点、剪辑对齐 | MIT | [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) |
| **Tone.js** | 浏览器 Web Audio：合成器、采样器、效果、Transport | Web 动效声音/UI 音效 | MIT | [Tonejs/Tone.js](https://github.com/Tonejs/Tone.js) |
| **SuperCollider** | 深度合成、算法作曲、音景、NRT 离线渲染 | 定制音效/音景 | GPL | [supercollider/supercollider](https://github.com/supercollider/supercollider) |
| **SuperCollider Skill** | 教 Agent 写/调试 SuperCollider | 音频 Agent 工作流 | MIT | [auto-duan/supercollider-skill](https://github.com/auto-duan/supercollider-skill) |
| **Gemini API CLI** | TTS、音乐、视频、图像、转写、分析 | Gemini 资产生成 | Apache-2.0 | [google-gemini/gemini-api-cli](https://github.com/google-gemini/gemini-api-cli) |

### 素材与算力

| 项目 | 能力 | 最适合 | 许可证 | 链接 |
|---|---|---|---|---|
| **Gemini Skills** | 官方 Gemini API/SDK/视频 Skill | Gemini 开发 | Apache-2.0 | [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) |
| **Gemini DemoLab** | Gemini 官方演示 Skill、提示词、脚本 | 复现官方 demo | Apache-2.0 | [google-gemini/demolab](https://github.com/google-gemini/demolab) |
| **gflow-cli** | Google Flow CLI/MCP：Veo/Omni 文生视频、图生视频、首尾帧、批量、4K | 批量 B-roll/广告镜头 | MIT | [ffroliva/gflow-cli](https://github.com/ffroliva/gflow-cli) |
| **Google Colab CLI** | 命令行开 L4/A100/H100/TPU，跑重活 | 无本地显卡 | Apache-2.0 | [googlecolab/google-colab-cli](https://github.com/googlecolab/google-colab-cli) |
| **Real-ESRGAN** | 视频/图片超分修复 | 老片/低清素材 | BSD-3-Clause | [xinntao/Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) |

### 导出与索引

| 项目 | 能力 | 最适合 | 许可证 | 链接 |
|---|---|---|---|---|
| **FFmpeg** | 拼接、转码、压缩、滤镜、字幕、音频、响度、抽帧、HLS | 最终交付 | LGPL/GPL | [FFmpeg/FFmpeg](https://github.com/FFmpeg/FFmpeg) |
| **Vidmoat Skills** | 剪辑 craft：字幕样式、audio ducking、beat sync、调色、去停顿 | 剪辑规范/Agent 工作流 | Apache-2.0 | [vidmoat/skills](https://github.com/vidmoat/skills) |
| **Awesome Claude Video Skills** | 600+ 视频 Skill 仓库索引，按用途分类并安全分级 | 找更多工具 | CC0 | [zhuyansen/awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills) |

---

## ⚠️ 什么时候别用这个仓库

- **你想要“一键成片”且完全不想装环境**：先用剪映/CapCut 模板；这里大多数工具要 Node/Python/FFmpeg。
- **你要剪真人长视频、多机位、复杂调色**：用 Premiere/Resolve/剪映；这里的工具主要做包装层和生成层。
- **你没有 API Key/GPU，也不想折腾**：先从 HyperFrames + FFmpeg 开始，别一上来装 Blender/ManimGX/RAEA。
- **你需要法律保证**：本仓库只做许可证标注，不构成法律意见；商用前请读对应仓库 `LICENSE` 和模型服务条款。
- **你想要“无人值守全自动”**：OpenMontage 也仍需人工终审；全自动不等于零审片。

---

## 📜 License

本仓库内容采用 [MIT](LICENSE) © 2026 anthonyhann and awesome-motion-skills contributors。

**每个被收录项目保留自己的许可证。** 本仓库的 MIT 不改变第三方项目的授权；商用/分发前请打开对应仓库的 `LICENSE`。许可证红绿灯见 [docs/licensing.md](docs/licensing.md)。

---

## 🙋 关于这个仓库

我是 [anthonyhann](https://github.com/anthonyhann)，平时做视频内容脚本和 AI 工作流。这个列表来自我在 `视频内容脚本` 项目里的实际选型笔记：先被工具名淹没，后来按“参考 → 画面 → 声音 → 剪辑 → 交付”重新排了一遍，才发现真正需要的是**一条能跑通的管线**，不是 30 个收藏夹链接。

这个仓库的立场：

- **不是广告位**：没有付费上榜，也没有返佣链接；如果以后有赞助，会在条目里明确标注。
- **不是 benchmark**：不说“最强/最好”，只写“更适合什么场景”和“什么时候别用”。
- **不是法律意见**：许可证会变，商用前自己再核一遍。
- **会更新**：最后更新 2026-12-11；新增工具走 PR，标准见 [CONTRIBUTING.md](CONTRIBUTING.md)。

**联系**：GitHub Issues / Discussions。安全问题走 [SECURITY.md](SECURITY.md)，不要公开贴敏感信息。

About 的 Description / Topics 已设置；后续维护和 `gh api` 命令见 [docs/repo-about.md](docs/repo-about.md)。

---

## 🤝 贡献

欢迎 PR。请先读：

- [CONTRIBUTING.md](CONTRIBUTING.md) — 收录标准、格式、去重规则
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — 行为准则
- [SECURITY.md](SECURITY.md) — 安全问题报告
- [CHANGELOG.md](CHANGELOG.md) — 更新日志

一句话规则：**只收录公开、可运行、有许可证、能实际出片的项目；没有 LICENSE 就标“未标注”，不能默认可商用。**

---

## 📝 更新日志

见 [CHANGELOG.md](CHANGELOG.md)。最近：

- **2026-12-11**：初始版本；8 环节、7 分类、50+ 仓库、4 套工作流；补 hero、路线图、GIF。

