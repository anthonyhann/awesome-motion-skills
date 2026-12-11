# Contributing

感谢你愿意补充这个列表。请保持它“能实际出片、可维护、许可证清晰”。

提交前请同时阅读：

- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- [SECURITY.md](SECURITY.md)
- [CHANGELOG.md](CHANGELOG.md)

## 收录标准

新增项目至少满足：

1. 有公开 GitHub 仓库和 README。
2. 能实际生成/处理视频、动效、3D、音频或字幕。
3. 有明确入口：CLI、SDK、Skill、模板或可运行示例。
4. 仓库标明许可证；没有许可证的项目必须标记“未标注”。
5. 不是现有条目的简单重复；如果是替代/分支，写清关系。

## 不收录

- 只有截图/宣传视频，没有可用代码或模板。
- 纯 prompt 合集，不能落到视频文件。
- 需要邀请码/付费墙才能看到基本用法。
- 仓库长期不维护，且没有可运行示例。
- 没有许可证却声称“随便用”的项目（默认保留所有权利）。

## 新增条目格式

在 `README.md` 对应分类的表格末尾加一行：

```markdown
| **项目名** | 一句话能力 | 最适合场景 | MIT / Apache-2.0 / 未标注 | [owner/repo](https://github.com/owner/repo) |
```

如果项目足够重要，同时在 `docs/guide.md` 补一段详细说明：

```markdown
### 项目名

**GitHub**：[owner/repo](https://github.com/owner/repo)

- 能力：
- 最适合：
- 许可证：
- 注意事项：
```

## 许可证检查

- 打开仓库根目录 `LICENSE` / `LICENSE.md` / `COPYING`。
- 如果 PyPI/npm 有 license 字段，也要核对。
- 没有许可证：写“未标注”，不要写 MIT/Apache。
- 非商用/AGPL/FSL/Commons Clause 等限制，必须在“注意”里写清。

## 去重规则

- 同一引擎的多个 wrapper，只保留最成熟或最活跃的一个。
- 同一作者的同源项目（如 `pyJianYingDraft` / `pyCapCut`）可以作为“同源替代”并列，但必须说明分工。
- 组件库（React Bits、Magic UI）不算视频引擎，放在“动效与设计”而不是“引擎”。

## PR 检查清单

- [ ] 链接可访问
- [ ] 许可证已核对
- [ ] 分类正确
- [ ] 没有重复条目
- [ ] 一句话能力描述准确
- [ ] 没有把“未标注”写成 MIT/Apache
- [ ] 已更新 `CHANGELOG.md`（用户能感知的变化）
- [ ] 新增/替换图片时，Alt 文本含关键信息
- [ ] README 相对链接指向真实文件

## 视觉资产

- 新增截图/GIF 放到 `assets/`，源文件放 `assets/src/`。
- 图片必须能说明“能力/工作流/结果”，不要放纯装饰大图。
- GIF 控制在 5 MB 内，首帧要能看懂；超过 15 秒建议截短视频或拆图。
- 示意图必须标注“示意图”，不能冒充某个工具的实测画面。
- 重新生成：`NODE_PATH=... node scripts/render-assets.mjs`（需要 Playwright + 本地 Chrome）。

## 行为准则

讨论工具时对事不对人；不伪造 star/收入/背书；不提交恶意脚本、密钥、Cookie、私有素材。详见 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

Skill 可能包含脚本。提交前请检查 `scripts/`、`requirements.txt`、`package.json`，不要在仓库里放 API Key、Cookie、私有素材或未授权字体/音乐。

发现安全问题不要公开贴细节，按 [SECURITY.md](SECURITY.md) 报告。

