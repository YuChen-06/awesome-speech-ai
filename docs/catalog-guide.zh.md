# 按任务查找语音资源

[English](catalog-guide.md) · **简体中文**

从任务出发查目录。下方链接可以直接跳到对应栏目，不用翻完整清单。

| 我想做什么 | 从哪里开始 | 选型前核对 |
|---|---|---|
| 在本地做中文转写或语音合成 | [中文离线语音选型入门](offline-chinese-speech.zh.md) | 明确是普通话还是中英混说，记录硬件、具体模型和音色。 |
| 把中文口语整理成书面稿 | [FormalASR](https://arxiv.org/abs/2605.19266v4)与[成对标注数据集](https://huggingface.co/datasets/TaurenMountain/WenetSpeech-Formal) | 把产出标为整理稿；需要保留原话时，另存逐字稿。 |
| 做实时字幕 | [流式语音识别](../README.zh.md#asr--实时流式) | 看中间结果是否反复改写，首个结果和最终结果分别多久出现；用同一份标注音频测错误率。 |
| 做语音助手 | [回合管理与生态组件](../README.zh.md#语音大模型--回合管理与生态组件) | 分别测误判说完、长停顿、简短反馈和打断。 |
| 清理有噪声或多人重叠的录音 | [音频增强](../README.zh.md#音频增强) | 先区分背景噪声、混响和其他说话人，三者适合的工具不同。 |
| 比较论文结果或复用数据 | [评测基准与指标](../README.zh.md#数据集与评测--评测基准与指标)和[论文](../README.zh.md#论文-papers) | 检查任务、数据划分、获取方式和许可。只在口径一致时比较；普通话 CER、英语 WER 和延迟不是同一指标。 |

## 按发布物标注许可

准备复用什么，就核对那一项的许可。[本目录的 CC0 声明](../LICENSE)不适用于链接里的第三方项目。下表用 [SPDX 标识符](https://spdx.org/licenses/)，每个标签都链接到上游依据。`未标注`表示本表不对该项作判断，不代表未发布，也不代表可随意使用。能否下载和如何复用是两回事。

### 模型与工具

| 资源 | 代码 | 模型权重 | 数据 | 适用范围 |
|---|---|---|---|---|
| [Earlybird](https://github.com/sahilmahendrakar/earlybird) | [`MIT`](https://github.com/sahilmahendrakar/earlybird/blob/main/LICENSE) | [`MIT`](https://huggingface.co/sahilmahendrakar/Earlybird-29M) | 未标注 | 流式识别英语词，包括尚未说完的词；不是通用延迟基准。 |
| [SAVA](https://github.com/inworld-ai/sava) | [`Apache-2.0`](https://github.com/inworld-ai/sava)（推理） | [`Apache-2.0`](https://huggingface.co/inworld/sava) | 未标注 | 从音频流检测语音活动和回合结束；上游未发布训练流程或训练数据。 |
| [Whisper](https://github.com/openai/whisper) | [`MIT`](https://github.com/openai/whisper/blob/main/LICENSE) | [`MIT`](https://github.com/openai/whisper#license) | 未标注 | 仅指 OpenAI 原版，不涵盖第三方转换权重。 |
| [Qwen3-ASR](https://github.com/QwenLM/Qwen3-ASR) | [`Apache-2.0`](https://github.com/QwenLM/Qwen3-ASR/blob/main/LICENSE) | [`Apache-2.0`](https://huggingface.co/Qwen/Qwen3-ASR-0.6B) (0.6B); [`Apache-2.0`](https://huggingface.co/Qwen/Qwen3-ASR-1.7B) (1.7B) | 未标注 | 权重标签仅适用于所列的两个版本。 |
| [Piper (maintained)](https://github.com/OHF-Voice/piper1-gpl) | [`GPL-3.0-or-later`](https://pypi.org/project/piper-tts/) | 未标注 | [未知（Huayan medium）](https://huggingface.co/rhasspy/piper-voices/blob/main/zh/zh_CN/huayan/medium/MODEL_CARD) | 引擎许可不代表各音色的许可。Huayan medium 模型卡注明训练数据许可未知。 |
| [Oruk Fourier 2B](https://huggingface.co/oruk/oruk-fourier-2b) | 未标注 | [`CC-BY-NC-4.0`](https://huggingface.co/oruk/oruk-fourier-2b) | 未标注 | 发布者另许在 Hex 和 VocaPhone 内本地用于工作听写，并非通用商业许可。 |
| [Whisper-small Cantonese W500](https://huggingface.co/cantonese-asr-lab/whisper-small-cantonese-w500-adaptive) | 未标注 | [`Apache-2.0`](https://huggingface.co/cantonese-asr-lab/whisper-small-cantonese-w500-adaptive) | 未标注 | 仅指 W500 权重，不涵盖训练数据。 |
| [Babelfish-SimulST](https://github.com/timekettle/Babelfish-SimulST) | [`Apache-2.0`](https://github.com/timekettle/Babelfish-SimulST/blob/main/LICENSE) | [`Apache-2.0`](https://github.com/timekettle/Babelfish-SimulST#license) | 未标注 | 发布的是语音到文本的同传模型；演示中的语音合成依赖外部 TTS，不在本次发布范围内。 |
| [Hy-SimulMT](https://github.com/Tencent-Hunyuan/Hy-SimulMT) | [`Apache-2.0`](https://github.com/Tencent-Hunyuan/Hy-SimulMT/blob/main/LICENSE-Hy-SimulMT.txt)（公开推理代码） | [`Apache-2.0`](https://huggingface.co/tencent/Hy-SimulMT-30B-A3B) | 未标注 | 权重列只指所链 BF16 权重；第三方组件仍按各自条款。 |

### 数据集与评测

| 资源 | 代码 | 模型权重 | 数据 | 适用范围 |
|---|---|---|---|---|
| [MultiTalkBench](https://huggingface.co/datasets/MultiTalk/MultiTalkBench) | [`Apache-2.0`](https://github.com/multitalk-ai/MultiTalk)（评测） | 未标注 | [`CC-BY-SA-4.0`](https://huggingface.co/datasets/MultiTalk/MultiTalkBench) | 评测中英文长对话，包括多人场景中说话者在对谁说话；不衡量部署延迟。 |
| [FLEURS](https://huggingface.co/datasets/google/fleurs) | 未标注 | 未标注 | [`CC-BY-4.0`](https://huggingface.co/datasets/google/fleurs#licensing-information) | 多语种语音识别评测数据。 |
| [LibriSpeech](https://www.openslr.org/12) | 未标注 | 未标注 | [`CC-BY-4.0`](https://www.openslr.org/12) | 适用于英语识别语料，不代表下游模型的许可。 |
| [GigaSpeechBench](https://huggingface.co/datasets/speechcolab/GigaSpeechBench) | 未标注 | 未标注 | [`CC-BY-4.0`](https://huggingface.co/datasets/speechcolab/GigaSpeechBench) | 当前版本有 54 个测试子集，含老年人与儿童语音。 |
| [VIVOS](https://zenodo.org/records/7068130) | 未标注 | 未标注 | [`CC-BY-NC-SA-4.0`](https://zenodo.org/records/7068130) | 越南语识别语料；发布页另注明仅限学术用途。 |
| [Casablanca](https://huggingface.co/datasets/UBC-NLP/Casablanca) | 未标注 | 未标注 | [`CC-BY-NC-ND-4.0`](https://huggingface.co/datasets/UBC-NLP/Casablanca) | 阿拉伯语方言识别语料；公布的许可不允许分发改编版本。 |
| [ASCEND](https://huggingface.co/datasets/CAiRE/ASCEND) | 未标注 | 未标注 | [`CC-BY-SA-4.0`](https://huggingface.co/datasets/CAiRE/ASCEND#licensing-information) | 中英对话数据，包含中英混说。 |
| [CS-Dialogue](https://huggingface.co/datasets/BAAI/CS-Dialogue) | 未标注 | 未标注 | [`CC-BY-NC-SA-4.0`](https://huggingface.co/datasets/BAAI/CS-Dialogue) | 公开可下载不等于允许商业使用。 |

`未知`表示上游明确说不清楚；与本表的`未标注`不同。

[第三方许可核对记录](license-audit.md)追踪全目录的核对进度。这里的说明不代表模型实测或排名。
