# 按任务查找语音资源

[English](catalog-guide.md) · **简体中文**

从任务出发查目录。下方链接可以直接跳到对应栏目，不用翻完整清单。

| 我想做什么 | 从哪里开始 | 选型前核对 |
|---|---|---|
| 在本地做中文转写或语音合成 | [中文离线语音选型入门](offline-chinese-speech.zh.md) | 明确是普通话还是中英混说，记录硬件、具体模型和音色。 |
| 做实时字幕 | [流式语音识别](../README.zh.md#asr--实时流式) | 看中间结果是否反复改写，首个结果和最终结果分别多久出现；用同一份标注音频测错误率。 |
| 做语音助手 | [回合管理与生态组件](../README.zh.md#语音大模型--回合管理与生态组件) | 分别测误判说完、长停顿、简短反馈和打断。 |
| 清理有噪声或多人重叠的录音 | [音频增强](../README.zh.md#音频增强) | 先区分背景噪声、混响和其他说话人，三者适合的工具不同。 |
| 比较论文结果或复用数据 | [评测基准与指标](../README.zh.md#数据集与评测--评测基准与指标)和[论文](../README.zh.md#论文-papers) | 检查任务、数据划分、获取方式和许可。只在口径一致时比较；普通话 CER、英语 WER 和延迟不是同一指标。 |

## 按发布物标注许可

准备复用什么，就核对那一项的许可。[本目录的 CC0 声明](../LICENSE)不适用于链接里的第三方项目。下表用 [SPDX 标识符](https://spdx.org/licenses/)，每个标签都链接到上游依据。`未标注`表示本表不对该项作判断，不代表未发布，也不代表可随意使用。能否下载和如何复用是两回事。

| 资源 | 代码 | 模型权重 | 数据 | 适用范围 |
|---|---|---|---|---|
| [Earlybird](https://github.com/sahilmahendrakar/earlybird) | [`MIT`](https://github.com/sahilmahendrakar/earlybird/blob/main/LICENSE) | [`MIT`](https://huggingface.co/sahilmahendrakar/Earlybird-29M) | 未标注 | 流式识别英语词，包括尚未说完的词；不是通用延迟基准。 |
| [SAVA](https://github.com/inworld-ai/sava) | [`Apache-2.0`](https://github.com/inworld-ai/sava)（推理） | [`Apache-2.0`](https://huggingface.co/inworld/sava) | 未标注 | 从音频流检测语音活动和回合结束；上游未发布训练流程或训练数据。 |
| [MultiTalkBench](https://huggingface.co/datasets/MultiTalk/MultiTalkBench) | [`Apache-2.0`](https://github.com/multitalk-ai/MultiTalk)（评测） | 未标注 | [`CC-BY-SA-4.0`](https://huggingface.co/datasets/MultiTalk/MultiTalkBench) | 评测中英文长对话，包括多人场景中说话者在对谁说话；不衡量部署延迟。 |

这张表只记录上游许可，不代表模型实测或排名。
