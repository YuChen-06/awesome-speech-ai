# 中文离线语音选型入门

[English](offline-chinese-speech.md) · [返回目录](../README.zh.md)

先分清需求：用**文本转语音（TTS）**做朗读，用**自动语音识别（ASR）**转写录音，还是用**流式 ASR**实时输出临时字幕。下面是从目录中挑出的试用起点，不是排行榜。重点是普通话和中英混说，不代表覆盖所有汉语方言或口音。

上游文档和模型卡最后核验于 **2026-12-02**。本指南没有运行模型或实测成绩。「离线」指先准备好模型和依赖，推理时不把音频或文本发给云端服务。请用你实际选择的版本验证。

## TTS：用预置音色朗读

| 可先试 | 适用场景 | 代码与模型或音色条款 |
| --- | --- | --- |
| [Kokoro](https://github.com/hexgrad/kokoro)、[82M v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh#usage) | 想用预置音色朗读普通话，可以先试这个版本。明确指定 v1.1-zh，它与 v1.0 的可用音色不同。 | 代码：Apache-2.0。发布者将 v1.1-zh 模型标为 Apache-2.0；另行获取的音色和素材需分别核对。 |
| [MeloTTS](https://github.com/myshell-ai/MeloTTS)、[MeloTTS-Chinese](https://huggingface.co/myshell-ai/MeloTTS-Chinese) | 句子中夹有英文时，试试 `ZH` 预置音色。模型卡提供了该权重的本地推理示例。 | 代码：MIT。发布者将中文权重标为 MIT，其他权重及第三方素材不沿用此结论。 |
| [Piper（维护版）](https://github.com/OHF-Voice/piper1-gpl)、[`zh_CN-huayan-medium`](https://huggingface.co/rhasspy/piper-voices/tree/main/zh/zh_CN/huayan/medium) | 想比较现成的本地引擎，可试这个预置 ONNX 音色。保留配套的 ONNX 模型和配置文件。 | 引擎：[GPL-3.0-or-later](https://pypi.org/project/piper-tts/)。[单音色模型卡](https://huggingface.co/rhasspy/piper-voices/blob/main/zh/zh_CN/huayan/medium/MODEL_CARD)将训练数据许可标为未知。不能从引擎许可或音色集合的总标签推断可重新分发该音色。 |

## ASR：录音转写或实时字幕

| 可先试 | 适用场景 | 代码与模型条款 |
| --- | --- | --- |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp)、转成 GGML 格式的[多语种 Whisper `base`](https://github.com/openai/whisper#available-models-and-languages) | 本地转写录好的音频，先从多语种 `ggml-base.bin` 开始，不要选仅支持英文的 `base.en`。上游麦克风示例按块处理，与按流式方式训练的 transducer 不同。 | whisper.cpp 代码：MIT。OpenAI 将 Whisper 原始代码和权重标为 MIT；转制文件仍要确认具体来源。 |
| [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx)、[中英双语流式 Zipformer zh-en，2023-02-20 版](https://huggingface.co/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20) | 想做中英实时字幕，可先试这个流式模型。tokens、encoder、decoder 和 joiner 都用同一发行包，按[上游流式示例](https://k2-fsa.github.io/sherpa/onnx/pretrained_models/online-transducer/zipformer-transducer-models.html)配置。实测停顿时临时字幕是否稳定，句尾是否正确出最终结果。 | 运行时代码：Apache-2.0。发布者将上述权重标为 Apache-2.0，不代表 sherpa-onnx 支持的其他权重也采用同一许可。 |

## 做一次可复现的小对比

1. **固定运行环境。** 记录系统、设备（含 CPU/GPU）、运行时版本、模型 revision，以及音色或量化版本。从上游下载所需文件并放到本机，断网复跑一次确认离线能力。用公开或经授权的音频，不要把私人录音传给网页演示。
2. **固定测试样本。** TTS 用含日期、人名和数字的普通话句子，再加一句中英混说，听读音、数字、停顿和截断。ASR 准备简短的干净、带噪和混说录音，人工核对参考稿。普通话报字错率（CER），注明标点和简繁规则；适合时单独报英文词错率（WER）。混说样本的错误单独看。
3. **在目标设备上计时。** 转写录音时分别记录实际运行时间和音频时长。流式识别时，把首次临时结果的等待时间和说完后到最终结果的时间分开记录。标明冷启动还是热运行，不把上游延迟数字当成自己的成绩。
