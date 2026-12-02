# Getting started with offline Chinese speech

[简体中文](offline-chinese-speech.zh.md) · [Back to the catalog](../README.md)

First decide whether you need **text-to-speech (TTS)** for narration, **automatic speech recognition (ASR)** for files, or **streaming ASR** for live partial results. These are starting points drawn from the catalog, not a leaderboard. This guide focuses on Mandarin and Mandarin–English code-switching, not all Chinese languages or accents.

Upstream docs and model cards checked **2026-12-02**. Models were not run or benchmarked for this guide. “Offline” here means running inference without sending audio or text to a cloud service after you've downloaded the model and its dependencies. Verify that on the exact build you plan to use.

## TTS: fixed voices for narration

| Start with | When to try it | Code vs. model or voice terms |
| --- | --- | --- |
| [Kokoro](https://github.com/hexgrad/kokoro), [82M v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh#usage) | Try it first for Mandarin narration with a preset voice. Select the v1.1-zh model explicitly; its voice inventory differs from v1.0. | Code: Apache-2.0. The publisher labels the v1.1-zh model Apache-2.0. Check the terms of any separately sourced voices or assets. |
| [MeloTTS](https://github.com/myshell-ai/MeloTTS), [MeloTTS-Chinese](https://huggingface.co/myshell-ai/MeloTTS-Chinese) | Try the `ZH` preset for sentences that mix Mandarin and English. The model card shows local inference for this checkpoint. | Code: MIT. The publisher labels the Chinese checkpoint MIT; other checkpoints or third-party assets are separate. |
| [Piper (maintained)](https://github.com/OHF-Voice/piper1-gpl), [`zh_CN-huayan-medium`](https://huggingface.co/rhasspy/piper-voices/tree/main/zh/zh_CN/huayan/medium) | Compare a packaged local engine with a preset ONNX voice. Keep the ONNX model and its matching configuration together. | Engine: [GPL-3.0-or-later](https://pypi.org/project/piper-tts/). The [voice card](https://huggingface.co/rhasspy/piper-voices/blob/main/zh/zh_CN/huayan/medium/MODEL_CARD) lists its training-data license as unknown. Do not infer permission to redistribute this voice from the engine license or the voice collection's top-level tag. |

## ASR: file transcription or live captions

| Start with | When to try it | Code vs. model terms |
| --- | --- | --- |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp), multilingual [Whisper `base`](https://github.com/openai/whisper#available-models-and-languages) in GGML format | Start here for local transcription of a prepared audio file. Choose the multilingual `ggml-base.bin`, not the English-only `base.en`. The upstream microphone example processes chunks; it is not the same as a streaming-trained transducer. | whisper.cpp code: MIT. OpenAI labels the original Whisper code and weights MIT; verify the source of the particular converted artifact. |
| [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx), [streaming bilingual Zipformer zh-en, 2023-02-20](https://huggingface.co/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20) | Try this for Mandarin–English live captions. Use the named export, matching tokens and encoder/decoder/joiner files from the same package; follow the [upstream streaming recipe](https://k2-fsa.github.io/sherpa/onnx/pretrained_models/online-transducer/zipformer-transducer-models.html). Test whether pauses produce sensible partial and final results in your application. | Runtime code: Apache-2.0. The publisher labels this model card Apache-2.0; do not apply that label to all sherpa-onnx models. |

## A small comparison you can repeat

1. **Fix the setup.** Record OS, device (including CPU/GPU), runtime version, exact model revision and voice or quantization. Use assets from the linked maintainers, stage them locally, then disconnect to confirm inference still works. Use public or consented audio; don't upload private recordings to a demo.
2. **Try the same inputs.** For TTS, include a Mandarin sentence with a date, a name and a number, plus a Mandarin–English sentence. Listen for pronunciation, numbers, pauses and clipped words. For ASR, prepare short clean, noisy and mixed-language clips with hand-checked transcripts. For Mandarin, report character error rate (CER) and state how you handle punctuation and simplified/traditional variants; report English word error rate (WER) separately where appropriate. Review mixed-language errors separately.
3. **Measure on your target device.** For files, record wall-clock time and audio duration. For live recognition, record time to first partial result and time from the end of speech to the final result separately. Mark cold and warm runs; no upstream latency claim substitutes for your numbers.
