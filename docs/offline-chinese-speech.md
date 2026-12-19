# Getting started with offline Chinese speech

[简体中文](offline-chinese-speech.zh.md) · [Back to the catalog](../README.md)

First decide whether you need **text-to-speech (TTS)** for narration, **automatic speech recognition (ASR)** for files, or **streaming ASR** for live partial results. These are starting points drawn from the catalog, not a leaderboard. This guide focuses on Mandarin and Mandarin–English code-switching, not all Chinese languages or accents.

Upstream docs and model cards checked **2026-12-02**. Models were not run or benchmarked for this guide. “Offline” here means running inference without sending audio or text to a cloud service after you've downloaded the model and its dependencies. Verify that on the exact build you plan to use.

<!-- offline-speech-options:begin; edit offline-chinese-speech.options.json -->

## TTS: fixed voices for narration

| Start with | Language focus and use | Code, model and voice terms | Offline mode and evidence |
| --- | --- | --- | --- |
| [Kokoro](https://github.com/hexgrad/kokoro) · [Kokoro-82M v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh#usage) | Mandarin / English · Preset voice. Try it first for Mandarin narration with a preset voice. Select v1.1-zh explicitly; its voice inventory differs from v1.0. | Code: [Apache-2.0](https://github.com/hexgrad/kokoro). Weights: [Apache-2.0](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh#usage) (publisher label). Voice: unknown. Separate preset-voice terms not independently checked. | Local after downloading dependencies and weights; Upstream reviewed 2026-12-02; Not run locally |
| [MeloTTS](https://github.com/myshell-ai/MeloTTS) · [MeloTTS-Chinese](https://huggingface.co/myshell-ai/MeloTTS-Chinese) | Mandarin / English · Preset voice. Try the `ZH` preset for sentences that mix Mandarin and English. The model card shows local inference for this checkpoint. | Code: [MIT](https://github.com/myshell-ai/MeloTTS). Weights: [MIT](https://huggingface.co/myshell-ai/MeloTTS-Chinese) (publisher label). Voice: unknown. Separate preset-voice terms not independently checked. | Local after downloading dependencies and weights; Upstream reviewed 2026-12-02; Not run locally |
| [Piper](https://github.com/OHF-Voice/piper1-gpl) · [zh_CN-huayan-medium](https://huggingface.co/rhasspy/piper-voices/tree/main/zh/zh_CN/huayan/medium) | Mandarin · Preset voice. Use the maintained Piper engine. Keep the ONNX voice model and its matching configuration together. v1.9 renamed the Python package to `piper_tts`; legacy `piper` imports remain deprecated aliases until 2.0. Do not infer redistribution rights from the engine license or the collection tag. | Code: [GPL-3.0-or-later](https://pypi.org/project/piper-tts/). Weights: unknown. Specific checkpoint terms not independently confirmed. Voice: [unknown](https://huggingface.co/rhasspy/piper-voices/blob/main/zh/zh_CN/huayan/medium/MODEL_CARD). Voice card lists its training-data license as unknown. | Local after downloading dependencies and weights; Upstream reviewed 2026-12-19; Not run locally |

## ASR: file transcription or live captions

| Start with | Language focus and use | Code, model and voice terms | Offline mode and evidence |
| --- | --- | --- | --- |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) · [Whisper base (multilingual GGML)](https://github.com/openai/whisper#available-models-and-languages) | Mandarin / English · File transcription. Start here for local file transcription. Choose `ggml-base.bin`, not English-only `base.en`. The upstream microphone example processes chunks; it is not a streaming-trained transducer. | Code: [MIT](https://github.com/ggml-org/whisper.cpp). Weights: [MIT](https://github.com/openai/whisper#license). Original OpenAI weights; verify the source of the exact converted artifact. | Local after downloading dependencies and weights; Upstream reviewed 2026-12-02; Not run locally |
| [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) · [Zipformer zh-en (2023-02-20)](https://huggingface.co/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20) | Mandarin / English · Streaming ASR. Try this for Mandarin–English live captions. Match tokens and encoder/decoder/joiner files from the same export. Test whether pauses produce sensible partial and final results. | Code: [Apache-2.0](https://github.com/k2-fsa/sherpa-onnx). Weights: [Apache-2.0](https://huggingface.co/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20) (publisher label). Named export only, not all sherpa-onnx models. | Local after downloading dependencies and weights; Upstream reviewed 2026-12-02; Not run locally; [Upstream recipe](https://k2-fsa.github.io/sherpa/onnx/pretrained_models/online-transducer/zipformer-transducer-models.html) |
| [FunASR](https://github.com/modelscope/FunASR) · [Fun-ASR-Nano-2512 (native)](https://huggingface.co/FunAudioLLM/Fun-ASR-Nano-2512) | Mandarin / English · File transcription. Try this for newer local Mandarin file transcription. Use the native `Fun-ASR-Nano-2512` checkpoint with the FunASR runtime; the card lists Chinese, English, Japanese and Cantonese, with a CPU example. Do not substitute the separate `-hf` Transformers export. | Code: [Apache-2.0](https://github.com/QwenAudio/Fun-ASR/blob/main/LICENSE). QwenAudio/Fun-ASR repository code only; the separate modelscope/FunASR toolkit is MIT-licensed. Weights: [Apache-2.0](https://huggingface.co/FunAudioLLM/Fun-ASR-Nano-2512) (publisher label). Native Fun-ASR-Nano-2512 checkpoint only, per its model-card license metadata; not the separate -hf export. | Local after downloading dependencies and weights; Upstream reviewed 2026-12-19; Not run locally; [Upstream recipe](https://github.com/QwenAudio/Fun-ASR) |

<!-- offline-speech-options:end -->

## A small comparison you can repeat

Use the same inputs on your target device before choosing a model.

<details>

<summary>Show the setup, sample and timing checklist</summary>

1. **Fix the setup.** Record OS, device (including CPU/GPU), runtime version, exact model revision and voice or quantization. Use assets from the linked maintainers, stage them locally, then disconnect to confirm inference still works. Use public or consented audio; don't upload private recordings to a demo.
2. **Try the same inputs.** For TTS, include a Mandarin sentence with a date, a name and a number, plus a Mandarin–English sentence. Listen for pronunciation, numbers, pauses and clipped words. For ASR, prepare short clean, noisy and mixed-language clips with hand-checked transcripts. For Mandarin, report character error rate (CER) and state how you handle punctuation and simplified/traditional variants; report English word error rate (WER) separately where appropriate. Review mixed-language errors separately.
3. **Measure on your target device.** For files, record wall-clock time and audio duration. For live recognition, record time to first partial result and time from the end of speech to the final result separately. Mark cold and warm runs; no upstream latency claim substitutes for your numbers.

</details>
