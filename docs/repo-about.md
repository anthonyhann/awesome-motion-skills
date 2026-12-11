# GitHub About 配置

仓库主页右侧的 About 不会自动从 README 读取，需要手动设置或调用 API。

## 建议填写

**Description**

> A curated list of open-source agent skills, code-driven video engines and AI editing workflows.

中文备用：

> 精选开源 Agent Skills、编程视频引擎与 AI 剪辑工作流：8 个环节、50+ 仓库、4 套可落地工作流。

**Topics**

```text
awesome-list
video
motion-graphics
remotion
hyperframes
ai-video
ffmpeg
agent-skills
threejs
blender
```

**Homepage**

如果暂时没有独立落地页，可以留空，或填：

```text
https://github.com/anthonyhann/awesome-motion-skills
```

**Social preview**

上传 `assets/hero.png`（1280×640 或更大，GitHub 会自动裁切）。它同时是深色模式 hero。

## 用 gh 设置

需要先 `gh auth login`。

> 如果返回 `403 Resource not accessible by personal access token`，说明当前 PAT 没有仓库 Administration 写权限；请在 GitHub 仓库页右侧 **About** 手动粘贴，或换一个有 `repo`/Administration 权限的 token。

```bash
gh api -X PATCH repos/anthonyhann/awesome-motion-skills \
  -f description="A curated list of open-source agent skills, code-driven video engines and AI editing workflows."

gh api -X PUT repos/anthonyhann/awesome-motion-skills/topics \
  -f names[]=awesome-list \
  -f names[]=video \
  -f names[]=motion-graphics \
  -f names[]=remotion \
  -f names[]=hyperframes \
  -f names[]=ai-video \
  -f names[]=ffmpeg \
  -f names[]=agent-skills \
  -f names[]=threejs \
  -f names[]=blender
```

