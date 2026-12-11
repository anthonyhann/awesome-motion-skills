# 视频动效工具：完整指南

> 本文件是 [README](../README.md) 的完整版，保留更细的选型分析、替代关系、许可证说明和工作流。更新时间：2026-12-11。
>
> 整合来源：
> 1. 前两份分析：《8 种代码视频工具深度解析》《8 种工具开源 Skill 与工作流清单》
> 2. X：[@double_burger_2 的 Neon / 动效工具清单](https://x.com/double_burger_2/status/2127239413810000052)
> 3. 中文社区笔记《视频动效 skill》
>
> 选优原则：**成熟度 > 能力覆盖 > 可组合性 > 许可证 > 维护状态**。Star 数只作参考，不作为推荐依据。

---

## 0. 最终答案：S 级 10 件套

如果你不想看长文，先装这一套。它覆盖“参考拆解 → 素材 → 动效 → 3D → 剪辑 → 字幕 → 导出”的完整链路。

| # | 工具 | 角色 | 为什么是它 | GitHub |
|---|---|---|---|---|
| 1 | **HyperFrames** | 主引擎 | HTML/CSS/JS + GSAP，能剪实拍、做动效、加字幕、渲染 MP4；Apache-2.0，生态最完整 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) |
| 2 | **Remotion** | React 引擎 | 数据视频、批量模板、长视频最稳；官方 14 个 Skill | [remotion-dev/remotion](https://github.com/remotion-dev/remotion) · [skills](https://github.com/remotion-dev/skills) |
| 3 | **GSAP** | 动效底层 | 时间轴/缓动/ScrollTrigger 的行业标准，HyperFrames 默认引擎 | [greensock/GSAP](https://github.com/greensock/GSAP) |
| 4 | **iart Motion Skills** | 动效配方库 | 56 个 Skill，含 lower-thirds、talking-head B-roll、图表动画 | [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) |
| 5 | **Video ShotCraft** | 镜头配方 + 剪映 | 124 张镜头卡/150 个镜头，Remotion 渲染，直接导出剪映草稿 | [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) |
| 6 | **pyJianYingDraft** | 剪映自动化 | Python 生成剪映草稿，批量出片、模板替换、SRT 导入 | [GuanYixuan/pyJianYingDraft](https://github.com/GuanYixuan/pyJianYingDraft) |
| 7 | **Blender MCP + Blender Skills** | 3D 生产 | Agent 直接操控 Blender 建模、材质、灯光、动画、渲染 | [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) · [blender-skills](https://github.com/EL4CTEO/blender-skills) |
| 8 | **Three.js Skills** | Web 3D / 透明素材 | 三维场景、TSL 材质、粒子、相机动画，输出透明通道 | [mrdoob/three.js](https://github.com/mrdoob/three.js) · [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) |
| 9 | **Faster-Whisper** | 字幕 / 卡点 | 本地逐字时间轴，口播动效和字幕的底座 | [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) |
| 10 | **FFmpeg** | 交付 | 拼接、转码、压缩、字幕、响度、批量多版本 | [FFmpeg/FFmpeg](https://github.com/FFmpeg/FFmpeg) |

> 这套是“主力组合”，不是“全部”。OpenMotion、Motion Canvas、ManimGX、EffectCraft、SeeCut、Editroom 等按需加，不要一次全装。
>
> 用国际版 CapCut 的话，把第 6 项 `pyJianYingDraft` 替换为 `pyCapCut`；它同源，但目前不能自动导出，且许可证未标注。

---

## 0.5 GitHub 仓库总索引

> 每个工具都给出仓库地址；`[Skill]` 表示这是 Agent Skill/工作流仓库，不是工具本体。

### 主引擎与工作流

- **HyperFrames**（HTML→MP4 引擎）：https://github.com/heygen-com/hyperframes
- **HyperFrames Launches**（HeyGen 发布片源码）：https://github.com/heygen-com/hyperframes-launches
- **Remotion**（React 视频引擎）：https://github.com/remotion-dev/remotion
- **Remotion 官方 Skills**：https://github.com/remotion-dev/skills
- **OpenMotion**（参考视频复刻）：https://github.com/nexu-io/openmotion
- **Motion Canvas**（技术科普）：https://github.com/motion-canvas/motion-canvas
- **ManimGX**（GPU 数学/3D 动画）：https://github.com/academa-labs/manimgx
- **Manim**（3Blue1Brown 原版）：https://github.com/3b1b/manim
- **RAEA**（GPU 视频/3D/游戏）：https://github.com/shinyobjectz/raea
- **EffectCraft**（Rust 动效/合成）：https://github.com/storytold/effectcraft
- **Bang Motion**（单 HTML 动效）：https://github.com/bangtutorial/bang-motion
- **Brag**（一键项目发布片）：https://github.com/latent-spaces/brag
- **Vibe Motion Skills**（已停维护，仅参考）：https://github.com/vibe-motion/skills

### 动效、设计与镜头配方

- **GSAP**：https://github.com/greensock/GSAP
- **iart Motion Skills**：https://github.com/iart-ai/motion-skills
- **Video ShotCraft**：https://github.com/Vincentwei1021/video-shotcraft
- **Theatre.js**：https://github.com/theatre-js/theatre
- **React Bits**：https://github.com/DavidHDev/react-bits
- **Magic UI**：https://github.com/magicuidesign/magicui
- **transitions.dev**：https://github.com/Jakubantalik/transitions.dev
- **design-motion-principles**（Emil Kowalski 等动效原则）：https://github.com/kylezantos/design-motion-principles
- **Anime.js**：https://github.com/juliangarnier/anime
- **Tween.js**：https://github.com/tweenjs/tween.js
- **Ammo.js**：https://github.com/kripken/ammo.js
- **TSL Textures**：https://github.com/boytchev/tsl-textures

### 3D、Blender 与 Three.js

- **Blender MCP**：https://github.com/ahujasid/mcp-for-blender
- **Blender Skills（EL4CTEO，28 个）**：https://github.com/EL4CTEO/blender-skills
- **Blender Skills（arjun988，95 个）**：https://github.com/arjun988/blender-skills
- **Three.js**：https://github.com/mrdoob/three.js
- **CloudAI-X/threejs-skills**：https://github.com/CloudAI-X/threejs-skills
- **cesartevisual/threejs-skills**：https://github.com/cesartevisual/threejs-skills
- **open-3d-skills**（逐帧录制/透明视频/reel）：https://github.com/Moh4696/open-3d-skills
- **threejs-cinematic**（电影感 Three.js）：https://github.com/michaelheina/threejs-cinematic-skill-for-agents
- **img2threejs**：https://github.com/img2threejs/img2threejs
- **Anatomy**（等距机械插画）：https://github.com/wheresryan22/anatomy

### 剪辑、口播与自动化

- **Video ShotCraft**：https://github.com/Vincentwei1021/video-shotcraft
- **pyJianYingDraft**：https://github.com/GuanYixuan/pyJianYingDraft
- **pyCapCut**（CapCut 草稿）：https://github.com/GuanYixuan/pyCapCut
- **SeeCut**（非商用许可）：https://github.com/YeJe-cpu/SeeCut
- **Editroom**（Mac 原生 AI 剪辑）：https://github.com/robbietilton/editroom
- **OpenMontage**（AGPL 全自动管线）：https://github.com/OpenMontageInc/OpenMontage
- **gbro-collage-broll**（纸拼贴 B-roll）：https://github.com/pyang5166/gbro-collage-broll

### 音频、字幕与卡点

- **Faster-Whisper**：https://github.com/SYSTRAN/faster-whisper
- **Tone.js**：https://github.com/Tonejs/Tone.js
- **SuperCollider**：https://github.com/supercollider/supercollider
- **SuperCollider Skill**：https://github.com/auto-duan/supercollider-skill
- **Gemini API CLI**：https://github.com/google-gemini/gemini-api-cli
- **Gemini Skills**：https://github.com/google-gemini/gemini-skills
- **Gemini DemoLab**：https://github.com/google-gemini/demolab

### 素材、生成与算力

- **gflow-cli**（Google Flow/Veo/Omni）：https://github.com/ffroliva/gflow-cli
- **Google Colab CLI**：https://github.com/googlecolab/google-colab-cli
- **Real-ESRGAN**：https://github.com/xinntao/Real-ESRGAN

### 导出、剪辑手艺与索引

- **FFmpeg**：https://github.com/FFmpeg/FFmpeg
- **Vidmoat Skills**（字幕/混音/卡点/调色）：https://github.com/vidmoat/skills
- **Awesome Claude Video Skills**（视频 Skill 索引）：https://github.com/zhuyansen/awesome-claude-video-skills

---

## 1. 全景管线

```mermaid
flowchart LR
  A[参考视频 / 脚本 / 分镜] --> B[OpenMotion 拆解参考]
  A --> C[Gemini DemoLab / HyperFrames Launches 参考]
  B --> D[HyperFrames / Remotion 主引擎]
  C --> D
  D --> E[GSAP / iart Motion Skills 动效]
  D --> F[Blender / Three.js 3D]
  D --> G[Tone.js / SuperCollider 声音]
  E --> H[Video ShotCraft / SeeCut 剪辑]
  F --> H
  G --> H
  H --> I[pyJianYingDraft / pyCapCut 草稿]
  I --> J[FFmpeg 交付 / 多平台版本]
```

对应的 8 个生产环节：

| 环节 | 主力 | 专项补强 |
|---|---|---|
| 参考拆解 | OpenMotion | Gemini DemoLab、HyperFrames Launches |
| 主引擎 | HyperFrames、Remotion | RAEA、Motion Canvas、ManimGX |
| 动效/设计 | GSAP、iart Motion Skills | Theatre.js、React Bits、Magic UI、transitions.dev |
| 3D | Blender MCP + Skills、Three.js | img2threejs、Anatomy、TSL Textures、Ammo.js |
| 剪辑/口播 | Video ShotCraft、pyJianYingDraft | pyCapCut（CapCut 版）、SeeCut、Editroom、OpenMontage |
| 音频 | Tone.js、SuperCollider | Gemini API CLI 的 TTS/音乐 |
| 字幕/卡点 | Faster-Whisper | Gemini API CLI transcribe、Whisper.cpp |
| 导出 | FFmpeg | HyperFrames/Remotion 内置渲染、RAEA |

---

## 2. 主引擎层：只选 1～2 个，不要全上

### S+：HyperFrames（综合能力最强）

**定位**：HeyGen 开源的 AI 视频编辑器/框架，用 HTML、CSS、JavaScript 写画面，渲染成 MP4。它不是 Remotion 的封装，也不是“只能生成不能剪”的工具；它能处理实拍素材、加字幕、加 TTS/音乐、做动效。

**GitHub**：[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) · **发布片源码**：[hyperframes-launches](https://github.com/heygen-com/hyperframes-launches)

**能力**
- HTML/CSS/JS + GSAP 时间轴；`data-*` 属性控制时间。
- 实拍素材剪辑、字幕、TTS、音乐、音效、208 种 Hyper Effects。
- Agent Skills：计划 → 写 HTML → 校验 → 预览 → 渲染。
- Studio 桌面版 + 浏览器编辑器；MCP/CLI。
- 本地渲染无水印，Apache-2.0，可商用。

**最适合**
- 产品发布片、品牌片、网页风格动效。
- 有实拍/口播素材，想用 AI 自动加动效和字幕。
- 想把“网页动效”直接变成 MP4。

**不适合**
- 复杂 React 数据组件/长视频批量模板（用 Remotion 更稳）。
- 需要 Blender 级写实 3D（用 Blender + Three.js）。

**安装**
```bash
npx skills add heygen-com/hyperframes
# 选择 Core Skills；然后
npx hyperframes init my-video
```

---

### S：Remotion（React / 数据 / 批量最强）

**定位**：用 React 组件写视频，Chromium 逐帧渲染 + FFmpeg 编码。适合“结构化视频”，不适合剪真人素材。

**GitHub**：[remotion-dev/remotion](https://github.com/remotion-dev/remotion) · **官方 Skills**：[remotion-dev/skills](https://github.com/remotion-dev/skills)

**能力**
- `Composition`、`Sequence`、`Series`、`useCurrentFrame`、`interpolate`、`spring`。
- 字幕、音频、视频、图片、图表、Three.js、Lottie。
- 参数化、批量渲染、Lambda/Cloud Run、透明视频。
- 官方 14 个 Skill：create/markup/render/captions/maps/elements/license/upgrade 等。

**最适合**
- 数据视频、榜单、比分、课程章节、批量营销视频。
- 口播视频的“包装层”（字幕、章节卡、图表），导出 Alpha 后叠进剪映/Premiere。
- 需要长期维护的模板化视频产品。

**许可证**
- Remotion 本身是 **source-available**，不是 OSI 开源；个人/≤3 人公司免费，4 人以上公司需要 Company License。
- `remotion-dev/skills` 仓库没有单独 LICENSE 文件，严格说不是 MIT；按 Remotion 条款使用。

**安装**
```bash
npx skills add remotion-dev/skills
# 或在 Remotion 项目里
npx remotion skills add
```

---

### S（专项）：OpenMotion（参考视频复刻最强）

**定位**：Apache-2.0 的全栈 Agentic 视频工作室，上传参考视频/链接，拆解镜头、转场、节奏，用你的品牌资产重建为可编辑的 HTML 动效项目。

**GitHub**：[nexu-io/openmotion](https://github.com/nexu-io/openmotion)

**能力**
- 参考视频拆解为 `Motion.md`（镜头顺序、时间、转场、音效线索）。
- HTML/CSS/JS 场景，Studio 可视化编辑，渲染 MP4。
- 品牌套件、设计规则、300+ Motion.md 指南。
- BYOA（自带 Agent）+ BYOK（自带模型 Key），支持 Claude Code、Codex、WorkBuddy。

**最适合**
- “我喜欢这条片，换成我的产品/品牌”类需求。
- 品牌发布片、社交媒体复刻、广告概念验证。

**不适合**
- 从零写复杂数据视频（Remotion 更合适）。
- 需要成熟稳定的大团队生产管线（它还比较新）。

**和 Video ShotCraft 的分工**
- 有参考视频 → OpenMotion。
- 有产品截图/页面，要现成镜头配方和剪映草稿 → Video ShotCraft。

---

### A+（专项）：Motion Canvas（技术科普最强）

**GitHub**：[motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas)

- TypeScript 生成器写动画 + 可视化时间轴，专为“信息型矢量动画 + 旁白同步”设计。
- MIT，成熟，适合技术解释、架构图、代码/流程演示。
- 不适合真人剪辑、复杂 3D。

### A+（专项）：ManimGX（数学/3D 科普最强）

**GitHub**：[academa-labs/manimgx](https://github.com/academa-labs/manimgx) · **原版 Manim**：[3b1b/manim](https://github.com/3b1b/manim)

- 兼容 Manim CE API，Rust + wgpu GPU 渲染，比 ManimCE 快很多。
- 2D/3D、公式、相机、旁白同步、浏览器运行。
- 代码 MIT；带 x264 的原生 wheel 整体 GPL-3.0-or-later。
- 适合数学、物理、算法、3D 讲解；不适合品牌片。

### A（实验）：RAEA（GPU 3D/游戏型视频）

**GitHub**：[shinyobjectz/raea](https://github.com/shinyobjectz/raea)

- React/TypeScript + Rust/Bevy，GPU 渲染视频、动效、3D、游戏。
- 适合 3D 产品、游戏感画面、实时交互式视频。
- FSL-1.1-ALv2：源码可见，免费使用，但不能做与 RAEA 竞争的产品；每个版本两年后转 Apache-2.0。
- 新，生态小；适合探索，不建议作为唯一主力。

### A-（Alpha）：EffectCraft（AE 替代品，值得关注）

**GitHub**：[storytold/effectcraft](https://github.com/storytold/effectcraft)

- 纯 Rust 动效/合成软件：图层、关键帧、308 个效果、表达式、3D 相机、Lottie、ProRes 4444 Alpha。
- MIT/Apache 双许可，无 FFmpeg 依赖。
- 目前是 alpha，官方明确说“不适合生产客户项目”；适合实验、低成本 AE 替代、Windows/Linux 用户。

### A-（轻量）：Bang Motion

**GitHub**：[bangtutorial/bang-motion](https://github.com/bangtutorial/bang-motion)

- MIT，单个 `index.html` 输出，GSAP + 浏览器动效，5 种讲解风格。
- 适合 15～40 秒 opener/promo/kinetic type；比 HyperFrames 轻，但生态小。

### A-（一键）：Brag

**GitHub**：[latent-spaces/brag](https://github.com/latent-spaces/brag)

- MIT，`/brag` 一条命令把项目网站变成 20 秒发布片，底层用 HyperFrames。
- 适合独立开发者/开源项目发布；不适合复杂品牌片。

### B（仅参考）：Vibe Motion Skills

**GitHub**：[vibe-motion/skills](https://github.com/vibe-motion/skills)

**重要降级**：你的 Obsidian 笔记把它列为第 1，但当前仓库 README 已明确写 **“no longer maintained”**，且仓库**没有 LICENSE 文件**（默认保留所有权利）。其中透视错觉、鱼眼、3D Chladni、地球飞线等单点效果仍有参考价值，但**不要作为核心依赖，也不要在商业项目里直接复用**。

**替代**：
- 单点效果 → Bang Motion / iart Motion Skills / HyperFrames。
- 3D 地球 → Three.js Skills + `threejs-earth` 类项目。
- 鱼眼/透视 → GSAP/CSS/Three.js 自己实现。

---

## 3. 动效与设计层

### S：GSAP

**GitHub**：[greensock/GSAP](https://github.com/greensock/GSAP)

- Web 动效底层王者：timeline、easing、ScrollTrigger、SplitText、MorphSVG。
- HyperFrames 默认引擎；Bang Motion 也用它。
- 许可证是 Webflow 的 custom “no charge” license：**商用免费**，但不能做与 Webflow 视觉动画构建器竞争的产品。
- 不是 MIT/OSI，但商业使用友好。

```bash
npm install gsap
```

### S：iart Motion Skills

**GitHub**：[iart-ai/motion-skills](https://github.com/iart-ai/motion-skills)

- MIT，56+ Skill，19 个 pack。
- 直接相关：`lower-thirds`（透明字幕条/ProRes 4444）、`talking-head-b-roll`（口播 B-roll）、`chart-animation`、`explainer-video`、`remotion-video`、`motion-art-direction`、`animation-principles`。
- 适合“有口播，想让画面跟着每句话走”的包装。

```bash
npx skills add iart-ai/motion-skills
```

### S：Video ShotCraft（镜头配方 + 剪映）

**GitHub**：[Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft)

- Apache-2.0，124 张镜头卡/150 个镜头，10 类：开场、相机、转场、字体、UI 入场、交互、数据、光效、节奏、结尾。
- Remotion 渲染，声音设计、卡点、逐帧 QA。
- 输出 MP4 + Remotion 工程 + Motion Workbench + **剪映草稿**。
- 适合产品宣传、App 推广、口播包装；依赖 Remotion 的许可证。

```bash
npx skills add Vincentwei1021/video-shotcraft
```

### A：Theatre.js

**GitHub**：[theatre-js/theatre](https://github.com/theatre-js/theatre)

- Web 端 2D/3D 关键帧时间轴编辑器，和 Three.js 配合好。
- 核心 `@theatre/core` 是 Apache-2.0；Studio 是 AGPL-3.0（只在开发时用，最终 bundle 只含 core）。
- 适合“AI 写代码 + 人手调曲线”的混合流程。

### A-：React Bits

**GitHub**：[DavidHDev/react-bits](https://github.com/DavidHDev/react-bits)

- 215+ 动画 React 组件、背景、文字效果；还有 Center Stage（截图→产品展示图）、Texture Lab、Sound Lab。
- MIT + Commons Clause：可商用，但不能转售/再分发组件本身。
- 适合 AI/SaaS 产品演示、UI 动效；不是视频引擎，配合 HyperFrames/Remotion 使用。

### A-：Magic UI

**GitHub**：[magicuidesign/magicui](https://github.com/magicuidesign/magicui)

- MIT，150+ React/Tailwind/Motion 动画组件。
- 适合产品官网、App 演示、UI 动效素材；同样不是视频引擎。

### A-：transitions.dev

**GitHub**：[Jakubantalik/transitions.dev](https://github.com/Jakubantalik/transitions.dev)

- 43+ 精调 UI 转场 + Agent Skill。
- 转场库允许个人/商业项目使用，但不能把转场库本身重新打包成竞品；工具是 MIT。
- 适合网页/产品演示的细节转场。

```bash
npx skills add Jakubantalik/transitions.dev
```

### A：Emil Kowalski / design-motion-principles

**GitHub**：[kylezantos/design-motion-principles](https://github.com/kylezantos/design-motion-principles)

- 不是引擎，是“动效品味”Skill：缓动、时长、层级、克制动效。
- `kylezantos/design-motion-principles` 蒸馏了 Emil Kowalski、Jakub Krehel、Jhey Tompkins 的动效原则。
- 适合让 AI 不要做“AI 味动效”；做品牌片/产品片前值得读。

### B：Anime.js / Tween.js

**GitHub**：[juliangarnier/anime](https://github.com/juliangarnier/anime) · [tweenjs/tween.js](https://github.com/tweenjs/tween.js)

- Anime.js：DOM/SVG/时间线，MIT；但社区 Skill 多为 v3，v4 API 已变（`animate`/`createTimeline`/`stagger`）。
- Tween.js：数值补间，MIT；没有独立活跃 Skill，通常被 Three.js/游戏类 Skill 覆盖。
- 结论：**不是主力**。Web 动效用 GSAP；Three.js 相机/物体用 Tween.js 就够，不必单独装 Skill。

### B：Ammo.js / TSL Textures

**GitHub**：[kripken/ammo.js](https://github.com/kripken/ammo.js) · [boytchev/tsl-textures](https://github.com/boytchev/tsl-textures)

- Ammo.js：Bullet 物理移植，zlib；通过 `threejs-physics` Skill 使用，不必单独装。
- TSL Textures：Three.js TSL 程序化纹理集合，MIT；用 `boytchev/tsl-textures` + Three.js TSL Skill。
- 它们是“底层能力”，不是独立视频工具。

---

## 4. 3D 与空间层

### S：Blender MCP（桥）+ Blender Skills（配方）

**Blender MCP**
- GitHub：[ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender)
- `ahujasid/mcp-for-blender`，GPL-3.0+（v2.4 起；旧版 MIT）。
- Agent 可写 Blender Python、控制对象/材质/灯光/相机、多角度检查、生成/导入模型、渲染。
- 注意：`execute_blender_code` 能跑任意 Python，务必先保存工程。

**Blender Skills**
- GitHub：[EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) · [arjun988/blender-skills](https://github.com/arjun988/blender-skills)
- `EL4CTEO/blender-skills`：28 个测试过的 Blender 5.3 Skill，建模、UV、PBR、烘焙、绑定、动画、渲染、视频、模拟、QA，MIT。
- `arjun988/blender-skills`：95 个 Skill，覆盖更广（硬表面、角色、环境、风格、导出），MIT。
- 建议二选一：要“精而稳”选 EL4CTEO；要“全覆盖”选 arjun988。

**组合价值**
- Blender MCP 是“手”，Blender Skills 是“工艺手册”；两个一起用，Agent 才能真正完成 3D 生产。

### S：Three.js Skills

**GitHub**：[mrdoob/three.js](https://github.com/mrdoob/three.js) · [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) · [cesartevisual/threejs-skills](https://github.com/cesartevisual/threejs-skills) · [Moh4696/open-3d-skills](https://github.com/Moh4696/open-3d-skills)

- `CloudAI-X/threejs-skills`：13 个 Skill，r186，含 TSL/WebGPU、材质、灯光、动画、后期、性能，MIT。
- `cesartevisual/threejs-skills`：26 个 Skill，含 r187 升级、物理、TSL、产品查看器、游戏，MIT。
- `Moh4696/open-3d-skills`：9 个 Skill，含 `frame-capture`（虚拟时钟逐帧 60fps）、`alpha-cutout`（透明视频）、`render-reel`（产品 reel），MIT。
- `michaelheina/threejs-cinematic-skill-for-agents`：电影感 Three.js trailer，MIT。

```bash
npx skills add CloudAI-X/threejs-skills
npx skills add Moh4696/open-3d-skills
```

### A：img2threejs

**GitHub**：[img2threejs/img2threejs](https://github.com/img2threejs/img2threejs)

- Apache-2.0，一张参考图 → 代码-only、可动画的 Three.js 模型。
- 适合“没有 3D 模型，但想把产品图变成 3D”的场景；不是摄影测量，细节需要人工审。

### A：Anatomy

**GitHub**：[wheresryan22/anatomy](https://github.com/wheresryan22/anatomy)

- MIT，把技术概念画成可交互的等距机械插画（SVG + WebGL + 3D）。
- 适合知识解释、系统原理、硬件/机械/流程可视化；不是图表库。

### A（参考）：HyperFrames Launches

**GitHub**：[heygen-com/hyperframes-launches](https://github.com/heygen-com/hyperframes-launches)

- HeyGen 官方产品发布片的 HyperFrames 源码。
- 用来学镜头编排、节奏、转场，不是引擎；许可见仓库。

---

## 5. 剪辑、口播与自动化

### S：Video ShotCraft

见上。它是“镜头配方 + Remotion + 剪映草稿”的最强组合，适合产品/短视频。

### S：pyJianYingDraft

**GitHub**：[GuanYixuan/pyJianYingDraft](https://github.com/GuanYixuan/pyJianYingDraft)

- Apache-2.0，Python 直接生成剪映草稿；国际版 CapCut 用同源的 `pyCapCut`。
- 支持视频/图片、关键帧、蒙版、混合模式、特效、滤镜、转场、文本、SRT 字幕、模板替换、批量导出。
- Windows 支持自动导出；macOS/Linux 生成草稿后需在 Windows 剪映导出（新版剪映自动导出可能失效）。
- 适合“AI 粗剪/动效 → 剪映微调”的批量管线。

```bash
pip install pyJianYingDraft
```

### A（CapCut）：pyCapCut

**GitHub**：[GuanYixuan/pyCapCut](https://github.com/GuanYixuan/pyCapCut)

- 与 `pyJianYingDraft` **同源**，但面向 **CapCut** 草稿，不是剪映草稿。
- 支持视频/图片、关键帧、蒙版、色度抠图、混合模式、贴纸、音频淡入淡出、变速/变调、特效、滤镜、转场、文本、SRT 字幕、模板模式、多轨道、主轨磁吸。
- `pip install pycapcut`；Windows/Linux/macOS 都能生成和编辑草稿。
- **不支持自动导出**：生成草稿后，需要在 **Windows 版 CapCut** 中打开并手动导出视频。
- 0.1.0 会改轨道 API（`add_track` → `append_track(s)`/`insert_track(s)`）；依赖旧接口的脚本可锁定 `pip install pycapcut==0.0.4`。
- **许可证**：仓库没有 LICENSE 文件，PyPI 元数据也未声明 license；默认“保留所有权利”。商用/分发前需要向作者确认，不能因为和 `pyJianYingDraft` 同源就默认 Apache-2.0。

```bash
pip install pycapcut
```

### A（非商用）：SeeCut

**GitHub**：[YeJe-cpu/SeeCut](https://github.com/YeJe-cpu/SeeCut)

- 网感口播精剪：数字人/真人口播 → 自动找证据、编排、HyperFrames 渲染、AI 看片质检、迭代，最后可推剪映分层草稿。
- 能力非常强，但许可证是 **PolyForm Noncommercial 1.0.0**：**不能用于商业目的**。
- 商用替代：Video ShotCraft + iart + pyJianYingDraft；或 Editroom。

### A（Mac）：Editroom

**GitHub**：[robbietilton/editroom](https://github.com/robbietilton/editroom)

- MIT，7.5 MB 的 macOS 原生剪辑软件，4K 实时、调色、变速、转场、音频、响度、竖屏导出、逐字字幕。
- Claude/ChatGPT 可通过 MCP 直接编辑打开的时间线；有 AI 光标。
- 仅 macOS 14+ / Apple Silicon；适合 Mac 用户替代剪映做“AI 时间线编辑”。

### A（全自动，AGPL）：OpenMontage

**GitHub**：[OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage)

- 12 条制作管线、700+ Skill/知识文件，从脚本、素材、剪辑到 Remotion 合成。
- AGPL-3.0：修改后提供网络服务需要开放源码；个人本地用没问题。
- 适合“我想全自动出一条片”的实验；日常精细控制不如 HyperFrames/Remotion。

### B（垂直）：gbro-collage-broll

**GitHub**：[pyang5166/gbro-collage-broll](https://github.com/pyang5166/gbro-collage-broll)

- MIT，半调纸拼贴 B-roll：一句 5 秒口播 → 视觉隐喻 → 静帧 → Gemini Omni 首尾帧动画。
- 三闸门审批，默认 9:16/5s/24fps/无声。
- 适合网感口播的特定风格；不是通用剪辑工具。

---

## 6. 音频、字幕与卡点

### S：Faster-Whisper

**GitHub**：[SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper)

- MIT，本地极速转写，逐字时间轴；口播字幕、动效卡点、剪辑对齐的底座。
- 可输出 SRT/JSON，直接喂 Remotion/HyperFrames/pyJianYingDraft。

```bash
pip install faster-whisper
```

### S：Tone.js

**GitHub**：[Tonejs/Tone.js](https://github.com/Tonejs/Tone.js)

- MIT，浏览器 Web Audio 框架：合成器、采样器、效果、Transport、精确调度。
- 适合网页动效的交互声音、UI 音效、简单配乐；和 HyperFrames/Remotion 的浏览器渲染天然兼容。

```bash
npm install tone
```

### A：SuperCollider

**GitHub**：[supercollider/supercollider](https://github.com/supercollider/supercollider) · **Skill**：[auto-duan/supercollider-skill](https://github.com/auto-duan/supercollider-skill)

- GPL，深度声音合成/算法作曲/音景；NRT 离线渲染 WAV。
- 适合 whoosh/riser/impact/ambience/生成式音乐；学习曲线陡，最终混音还是交给 DAW/剪映。
- 有 `auto-duan/supercollider-skill`（MIT）可用。

```bash
npx skills add auto-duan/supercollider-skill
```

### S（如果你用 Gemini）：Gemini API CLI 的 TTS/音乐

- `gemini-api tts`、`gemini-api music`、`gemini-api video`、`gemini-api transcribe`。
- Apache-2.0，一条命令生成资产并返回文件路径，适合 Agent 直接调用。
- 需要 Gemini API Key，按量计费。

---

## 7. 素材、生成与算力

### S（如果你用 Gemini）：Gemini API CLI + Gemini Skills

**GitHub**：[google-gemini/gemini-api-cli](https://github.com/google-gemini/gemini-api-cli) · [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills)

- `google-gemini/gemini-api-cli`：图像、TTS、音乐、视频、分析、转写，Apache-2.0。
- `google-gemini/gemini-skills`：官方 Skill 包，含 `gemini-api-cli`、`gemini-omni-flash-api`、`gemini-api-dev`，Apache-2.0。
- 适合“Agent 自己生成素材/旁白/配乐/转写”，不用切换网页。

```bash
# 安装 CLI
curl -fsSL https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.sh | bash
# 安装 Skill
npx skills add google-gemini/gemini-skills --skill gemini-api-cli
```

### A：gflow-cli

**GitHub**：[ffroliva/gflow-cli](https://github.com/ffroliva/gflow-cli)

- MIT，Google Flow 的 CLI/MCP：Veo 3.1/Omni 文生视频、图生视频、首尾帧、延长、批量、4K 超分、角色一致性。
- 适合批量生成 B-roll/广告镜头；但依赖 Google Flow 账号与条款，生成内容版权归 Google 条款约束。

### A：Google Colab CLI

**GitHub**：[googlecolab/google-colab-cli](https://github.com/googlecolab/google-colab-cli)

- Apache-2.0，命令行开 L4/A100/H100/TPU，跑 Real-ESRGAN、Whisper、渲染等重活。
- 适合“本地没显卡，但想把会员算力接给 Agent”。

### A：Real-ESRGAN

**GitHub**：[xinntao/Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN)

- BSD-3-Clause，视频/图片超分修复；老片、外部素材、AI 生成低清素材拉高清。

### A（参考）：Gemini DemoLab

**GitHub**：[google-gemini/demolab](https://github.com/google-gemini/demolab)

- `google-gemini/demolab`：Gemini 官方演示的 Skill、提示词、脚本。
- 用来复现官方 demo 的交互/视觉，不是视频引擎。

---

## 8. 导出与渲染

### S：FFmpeg

**GitHub**：[FFmpeg/FFmpeg](https://github.com/FFmpeg/FFmpeg)

- LGPL/GPL，音视频处理的“总出口”：拼接、转码、压缩、滤镜、字幕、音频、响度、抽帧、代理、HLS。
- HyperFrames/Remotion 底层也都用 FFmpeg。
- 交付必备：H.264/H.265、ProRes 4444、Alpha、-14 LUFS、批量竖屏。

### S：HyperFrames / Remotion 内置渲染

- HyperFrames：`npx hyperframes render`，本地 MP4，无水印。
- Remotion：`npx remotion render`，支持 MP4/ProRes/WebM/PNG 序列/透明视频。

### A：RAEA

- 自有 GPU 渲染视频/动效/3D/游戏；FSL，免费但不可做竞品；新，适合探索。

### A：EffectCraft

- 纯 Rust 合成/渲染，ProRes 4444 Alpha、EXR、Lottie；alpha 阶段，适合实验。

---

## 9. 去重与替代关系（重要）

### 引擎：不要同时用 4 个

| 需求 | 首选 | 备选 | 不建议 |
|---|---|---|---|
| HTML/CSS/JS + 实拍 + 动效 | **HyperFrames** | Bang Motion | 用 Remotion 硬写 HTML |
| React/数据/批量/长视频 | **Remotion** | HyperFrames | 用 OpenMotion 做数据模板 |
| 参考视频复刻/品牌动效 | **OpenMotion** | Video ShotCraft | 自己从零拆参考 |
| 技术科普/矢量时间轴 | **Motion Canvas** | ManimGX | 用 HyperFrames 做复杂公式 |
| 数学/3D 讲解 | **ManimGX** | Manim | 用 Remotion 做公式动画 |
| GPU 3D/游戏型 | **RAEA** | Three.js + FFmpeg | 用 EffectCraft 做游戏 |
| AE 式合成 | **EffectCraft**（alpha） | After Effects | 现在就拿它做客户项目 |

### 动效：GSAP 为主，其他为辅

| 需求 | 首选 | 说明 |
|---|---|---|
| Web 时间轴/缓动/滚动 | **GSAP** | 行业标准，商用免费 |
| 口播包装/字幕条/B-roll | **iart Motion Skills** | 56 个现成配方 |
| 产品镜头配方/剪映 | **Video ShotCraft** | 124 张卡，直接出剪映 |
| 2D SVG/DOM 轻量动画 | Anime.js | 注意 v4 API，别用 v3 Skill |
| Three.js 数值补间 | Tween.js | 不必单独装 Skill |
| UI 组件/转场 | React Bits、Magic UI、transitions.dev | 组件库，不是视频引擎 |
| 动效品味 | Emil Kowalski / design-motion-principles | 让 AI 少做“AI 味” |

### 3D：Blender 与 Three.js 分工

| 需求 | 首选 | 说明 |
|---|---|---|
| 写实建模/复杂材质/角色/动画 | **Blender MCP + Blender Skills** | 完整 3D 生产 |
| Web 实时 3D/透明叠加/粒子 | **Three.js Skills** | 轻量、可渲染透明素材 |
| 图片 → 3D 模型 | **img2threejs** | 代码-only Three.js 模型 |
| 技术插画/机械原理 | **Anatomy** | 等距 SVG/WebGL |
| 程序化材质 | TSL Textures | Three.js TSL 库 |
| 物理碰撞 | Ammo.js | 通过 threejs-physics Skill |

### 剪辑：三条路线

| 需求 | 首选 | 说明 |
|---|---|---|
| 产品/短视频 + 剪映草稿 | **Video ShotCraft** | 镜头配方 + Remotion + 剪映 |
| 已有素材，Python 批量生成剪映 | **pyJianYingDraft** | 最灵活、最可控 |
| 已有素材，Python 批量生成 CapCut | **pyCapCut** | 与 pyJianYingDraft 同源，面向 CapCut |
| 口播自动精剪（非商用） | SeeCut | 能力强，但 PolyForm Noncommercial |
| Mac 上 AI 时间线剪辑 | Editroom | MIT，MCP，4K 实时 |
| 全自动一条龙 | OpenMontage | AGPL，重，适合实验 |

### 音频：Tone.js 与 SuperCollider 分工

| 需求 | 首选 | 说明 |
|---|---|---|
| 浏览器内 UI 音效/简单配乐 | **Tone.js** | 轻、Web Audio、MIT |
| 深度合成/音景/算法作曲 | **SuperCollider** | 强，但陡；GPL |
| 逐字时间轴/字幕 | **Faster-Whisper** | 不是生成，是 timing 底座 |
| 旁白/音乐生成 | Gemini API CLI | 需 API Key/计费 |

---

## 10. 四套落地方案

### 方案 A：商业产品片 / 品牌短片（最推荐）

```text
OpenMotion（拆参考）
  → HyperFrames + GSAP（搭画面/动效）
  → Video ShotCraft（镜头配方）
  → Blender/Three.js（需要 3D 时）
  → Tone.js/SuperCollider（声音）
  → pyJianYingDraft（剪映草稿）
  → FFmpeg（交付/多版本）
```

适合：产品发布、App 推广、品牌 15～30 秒片。

### 方案 B：口播 / 知识视频包装

```text
Faster-Whisper（逐字时间轴）
  → Remotion + iart Motion Skills（字幕/章节卡/图表/B-roll）
  → HyperFrames（需要 HTML/GSAP 镜头时）
  → pyJianYingDraft（叠进剪映精剪）
  → FFmpeg（响度/字幕/竖屏）
```

适合：真人口播、课程、知识科普、数字人视频。

### 方案 C：3D 产品 / 科技感 / 科普

```text
Blender MCP + Blender Skills（建模/材质/灯光/动画）
  → img2threejs / Three.js Skills（Web 3D/透明素材）
  → Motion Canvas 或 ManimGX（技术/数学解释）
  → HyperFrames/Remotion（合成）
  → FFmpeg（交付）
```

适合：3D 产品演示、机械原理、数学/物理讲解、科技感 opener。

### 方案 D：全自动 / 批量

```text
OpenMontage（全自动管线）
  或
Video ShotCraft + pyJianYingDraft（模板化批量）
  → FFmpeg（批量导出）
```

适合：批量短视频、矩阵账号、个性化营销；OpenMontage 注意 AGPL。
如果使用国际版 CapCut，把 `pyJianYingDraft` 换成 `pyCapCut`，但注意它目前不能自动导出。

---

## 11. 许可证红绿灯

| 颜色 | 项目 | 许可证 | 注意 |
|---|---|---|---|
| 🟢 | HyperFrames | Apache-2.0 | 商用友好，保留 NOTICE |
| 🟢 | OpenMotion | Apache-2.0 | 商用友好 |
| 🟢 | Video ShotCraft | Apache-2.0 | 依赖 Remotion，Remotion 授权另算 |
| 🟢 | pyJianYingDraft | Apache-2.0 | 商用友好 |
| 🟠 | pyCapCut | 未标注 LICENSE | 仓库/PyPI 未声明 license，默认保留所有权利；商用前向作者确认 |
| 🟢 | Editroom | MIT | 商用友好；内置 FFmpeg LGPL |
| 🟢 | iart Motion Skills | MIT | 商用友好 |
| 🟢 | Three.js / Anime.js / Tween.js / Tone.js | MIT | 商用友好 |
| 🟢 | Ammo.js | zlib | 商用友好 |
| 🟢 | TSL Textures | MIT | 商用友好 |
| 🟢 | Faster-Whisper | MIT | 商用友好 |
| 🟢 | Real-ESRGAN | BSD-3-Clause | 商用友好 |
| 🟢 | Blender Skills | MIT | 商用友好 |
| 🟢 | img2threejs / Anatomy / Bang Motion / Brag / gbro | Apache/MIT | 商用友好 |
| 🟢 | Gemini API CLI / Gemini Skills / DemoLab | Apache-2.0 | 商用友好；模型调用按 Google 条款 |
| 🟢 | gflow-cli / Colab CLI | MIT/Apache-2.0 | 工具商用友好；生成内容看平台条款 |
| 🟢 | Motion Canvas / Manim / Magic UI | MIT | 商用友好 |
| 🟡 | GSAP | custom “no charge” | 商用免费，但不能做与 Webflow 视觉动画构建器竞争的产品 |
| 🟡 | React Bits | MIT + Commons Clause | 可商用，但不能转售/再分发组件本身 |
| 🟡 | transitions.dev | custom | 可商用，但不能重新打包转场库成竞品 |
| 🟡 | Theatre.js | Apache core + AGPL studio | 最终 bundle 只用 core 时 Apache；Studio 开发时 AGPL |
| 🟡 | Blender MCP | GPL-3.0+ | v2.4 起 GPL；旧版 MIT；分发衍生作品注意 |
| 🟡 | ManimGX | MIT code + GPL wheels | 原生 wheel 含 x264，整体 GPL-3.0-or-later |
| 🟡 | RAEA | FSL-1.1-ALv2 | 免费，但不能做竞品；两年后转 Apache |
| 🟡 | EffectCraft | MIT/Apache 双许可 | 目前 alpha，不适合客户生产 |
| 🟠 | Remotion | Remotion License | source-available；个人/≤3 人公司免费，4+ 需商业授权 |
| 🟠 | Remotion 官方 Skills | 无单独 LICENSE | 按 Remotion 条款使用，不要当 MIT |
| 🔴 | SeeCut | PolyForm Noncommercial | **禁止商业使用**；商用选 Video ShotCraft/Editroom |
| 🔴 | Vibe Motion Skills | 无 LICENSE | 默认保留所有权利；已停止维护，不建议核心依赖 |
| 🔴 | OpenMontage | AGPL-3.0 | 修改后提供网络服务需开放源码 |
| 🔴 | SuperCollider | GPL | 分发衍生作品注意 |
| 🔴 | FFmpeg | LGPL/GPL | 取决于编译选项；分发注意 |

---

## 12. 安装清单

### 最小 6 件套（先跑起来）

```bash
# 1. 主引擎
npx skills add heygen-com/hyperframes
npx skills add remotion-dev/skills

# 2. 动效配方
npx skills add iart-ai/motion-skills
npx skills add Vincentwei1021/video-shotcraft

# 3. 3D（需要时）
npx skills add CloudAI-X/threejs-skills

# 4. 剪辑交付
npx skills add vidmoat/skills
```

### CLI / Python 依赖

```bash
brew install ffmpeg
pip install faster-whisper pyJianYingDraft

# 可选：国际版 CapCut 草稿
pip install pycapcut

# 可选：SuperCollider Skill
npx skills add auto-duan/supercollider-skill

# 可选：Gemini 资产生成
npx skills add google-gemini/gemini-skills --skill gemini-api-cli
```

### 不要一次装

- 不要同时装 HyperFrames、Remotion、OpenMotion、Motion Canvas、ManimGX、RAEA、EffectCraft 七个引擎。
- 不要装一堆 Anime.js v3 Skill；要 Web 动效就用 GSAP。
- 不要把 Vibe Motion Skills 当核心；它已停止维护且无许可证。
- 不要把 SeeCut 用于商业项目；它的许可证不允许。

---

## 13. 30 天学习 / 出片路线

### 第 1 周：HyperFrames + GSAP

- 目标：做一条 15 秒产品 promo。
- 学：`npx hyperframes init`、HTML 场景、GSAP timeline、`npx hyperframes render`。
- 产出：MP4 + 可编辑 HTML。

### 第 2 周：Remotion + iart

- 目标：给一条口播视频做包装层（字幕、章节卡、图表）。
- 学：`useCurrentFrame`、`Sequence`、`Audio`、SRT 字幕、ProRes 4444 Alpha。
- 产出：带 Alpha 的包装层，叠进剪映。

### 第 3 周：Blender MCP + Three.js

- 目标：做一个 3D 产品/机械镜头。
- 学：Blender MCP 连接、建模/材质/灯光、Three.js 透明渲染、逐帧导出。
- 产出：透明 PNG/ProRes 序列，进剪辑软件合成。

### 第 4 周：pyJianYingDraft + FFmpeg

- 目标：把前三周的素材批量成片。
- 学：剪映草稿生成、SRT 导入、批量替换、FFmpeg 响度/压缩/竖屏。
- 产出：3 个版本（16:9、9:16、1:1）+ 剪映草稿。

### 专项加练

- 技术科普：Motion Canvas 或 ManimGX。
- 参考复刻：OpenMotion。
- 声音设计：Tone.js 或 SuperCollider。
- 3D 资产：img2threejs、Anatomy、Blender Skills。

---

## 14. 一句话选型

| 你的情况 | 直接选 |
|---|---|
| 只装一个，做产品/品牌/实拍动效 | **HyperFrames** |
| 只做 React/数据/批量 | **Remotion** |
| 有参考视频想复刻 | **OpenMotion** |
| 只做中文口播/短视频，要剪映 | **Video ShotCraft + pyJianYingDraft** |
| 只做国际版 CapCut 草稿 | **pyCapCut**（注意不能自动导出、许可证未标注） |
| 只做 3D 产品/科技感 | **Blender MCP + Blender Skills + Three.js** |
| 只做数学/技术科普 | **Motion Canvas** 或 **ManimGX** |
| 只做自定义音效 | **SuperCollider** 或 **Tone.js** |
| 只想全自动出一条片 | **OpenMontage**（接受 AGPL） |
| 想找更多 Skill | `zhuyansen/awesome-claude-video-skills` |

**最终建议**：先用 **HyperFrames + GSAP + Video ShotCraft + pyJianYingDraft + FFmpeg** 跑通一条 15 秒片；再按需要加 Remotion、Blender、Three.js、iart、Faster-Whisper。不要从“收集 30 个工具”开始，从“完成一条片”开始。

