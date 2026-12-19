# 中文离线语音选型入门

[English](offline-chinese-speech.md) · [返回目录](../README.zh.md)

先分清需求：用**文本转语音（TTS）**做朗读，用**自动语音识别（ASR）**转写录音，还是用**流式 ASR**实时输出临时字幕。下面是从目录中挑出的试用起点，不是排行榜。重点是普通话和中英混说，不代表覆盖所有汉语方言或口音。

上游文档和模型卡最后核验于 **2026-12-02**。本指南没有运行模型或实测成绩。「离线」指先准备好模型和依赖，推理时不把音频或文本发给云端服务。请用你实际选择的版本验证。

<!-- offline-speech-options:begin; edit offline-chinese-speech.options.json -->

## TTS：用预置音色朗读

| 可先试 | 语言与适用场景 | 代码、权重及音色条款 | 离线方式与核验 |
| --- | --- | --- | --- |
| [Kokoro](https://github.com/hexgrad/kokoro) · [Kokoro-82M v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh#usage) | 普通话 / 英语 · 预置音色. 想用预置音色朗读普通话，可以先试这个版本。明确指定 v1.1-zh，它与 v1.0 的可用音色不同。 | 代码：[Apache-2.0](https://github.com/hexgrad/kokoro). 权重：[Apache-2.0](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh#usage) (发布者标注). 音色：未知. 未单独核验预置音色条款。 | 下载依赖和权重后在本地运行; 已核对上游 2026-12-02; 未本地实测 |
| [MeloTTS](https://github.com/myshell-ai/MeloTTS) · [MeloTTS-Chinese](https://huggingface.co/myshell-ai/MeloTTS-Chinese) | 普通话 / 英语 · 预置音色. 句子中夹有英文时，试试 `ZH` 预置音色。模型卡提供该权重的本地推理示例。 | 代码：[MIT](https://github.com/myshell-ai/MeloTTS). 权重：[MIT](https://huggingface.co/myshell-ai/MeloTTS-Chinese) (发布者标注). 音色：未知. 未单独核验预置音色条款。 | 下载依赖和权重后在本地运行; 已核对上游 2026-12-02; 未本地实测 |
| [Piper](https://github.com/OHF-Voice/piper1-gpl) · [zh_CN-huayan-medium](https://huggingface.co/rhasspy/piper-voices/tree/main/zh/zh_CN/huayan/medium) | 普通话 · 预置音色. 使用维护中的 Piper 引擎。保留配套的 ONNX 音色模型和配置文件。v1.9 将 Python 包更名为 `piper_tts`，旧 `piper` 导入是将在 2.0 移除的弃用别名；不要从引擎许可或集合标签推断音色的分发权限。 | 代码：[GPL-3.0-or-later](https://pypi.org/project/piper-tts/). 权重：未知. 未单独确认该权重的条款。 音色：[未知](https://huggingface.co/rhasspy/piper-voices/blob/main/zh/zh_CN/huayan/medium/MODEL_CARD). 单音色模型卡将训练数据许可列为未知。 | 下载依赖和权重后在本地运行; 已核对上游 2026-12-19; 未本地实测 |

## ASR：录音转写或实时字幕

| 可先试 | 语言与适用场景 | 代码、权重及音色条款 | 离线方式与核验 |
| --- | --- | --- | --- |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) · [Whisper base (multilingual GGML)](https://github.com/openai/whisper#available-models-and-languages) | 普通话 / 英语 · 录音转写. 本地转写录音可从多语种 `ggml-base.bin` 开始，不要选仅支持英文的 `base.en`。上游麦克风示例按块处理，不等同于流式训练的 transducer。 | 代码：[MIT](https://github.com/ggml-org/whisper.cpp). 权重：[MIT](https://github.com/openai/whisper#license). 仅指 OpenAI 原始权重；转制文件仍要核对来源。 | 下载依赖和权重后在本地运行; 已核对上游 2026-12-02; 未本地实测 |
| [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) · [Zipformer zh-en (2023-02-20)](https://huggingface.co/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20) | 普通话 / 英语 · 流式识别. 中英实时字幕可先试这个流式模型。tokens、encoder、decoder 和 joiner 使用同一发行包；实测停顿时的临时字幕及句尾的最终结果。 | 代码：[Apache-2.0](https://github.com/k2-fsa/sherpa-onnx). 权重：[Apache-2.0](https://huggingface.co/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20) (发布者标注). 只适用于此导出版本，不代表全部 sherpa-onnx 模型。 | 下载依赖和权重后在本地运行; 已核对上游 2026-12-02; 未本地实测; [上游示例](https://k2-fsa.github.io/sherpa/onnx/pretrained_models/online-transducer/zipformer-transducer-models.html) |
| [FunASR](https://github.com/modelscope/FunASR) · [Fun-ASR-Nano-2512 (native)](https://huggingface.co/FunAudioLLM/Fun-ASR-Nano-2512) | 普通话 / 英语 · 录音转写. 想试较新的本地普通话录音转写可选它。使用原生 `Fun-ASR-Nano-2512` 权重和 FunASR 运行时；模型卡列出中文、英语、日语及粤语，并提供 CPU 示例。不要换成单独的 `-hf` Transformers 导出。 | 代码：[Apache-2.0](https://github.com/QwenAudio/Fun-ASR/blob/main/LICENSE). 仅指 QwenAudio/Fun-ASR 仓库代码；modelscope/FunASR 工具包另行采用 MIT 许可。 权重：[Apache-2.0](https://huggingface.co/FunAudioLLM/Fun-ASR-Nano-2512) (发布者标注). 仅指原生 Fun-ASR-Nano-2512 权重，依据其模型卡许可元数据；不包括单独的 -hf 导出。 | 下载依赖和权重后在本地运行; 已核对上游 2026-12-19; 未本地实测; [上游示例](https://github.com/QwenAudio/Fun-ASR) |

<!-- offline-speech-options:end -->

## 做一次可复现的小对比

选型前，用同一组样本在目标设备上比较。

<details>

<summary>展开：环境、样本和计时核验清单</summary>

1. **固定运行环境。** 记录系统、设备（含 CPU/GPU）、运行时版本、模型 revision，以及音色或量化版本。从上游下载所需文件并放到本机，断网复跑一次确认离线能力。用公开或经授权的音频，不要把私人录音传给网页演示。
2. **固定测试样本。** TTS 用含日期、人名和数字的普通话句子，再加一句中英混说，听读音、数字、停顿和截断。ASR 准备简短的干净、带噪和混说录音，人工核对参考稿。普通话报字错率（CER），注明标点和简繁规则；适合时单独报英文词错率（WER）。混说样本的错误单独看。
3. **在目标设备上计时。** 转写录音时分别记录实际运行时间和音频时长。流式识别时，把首次临时结果的等待时间和说完后到最终结果的时间分开记录。标明冷启动还是热运行，不把上游延迟数字当成自己的成绩。

</details>
