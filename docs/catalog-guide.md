# Find a speech tool

**English** · [简体中文](catalog-guide.zh.md)

| What you need | Start here | What to try first |
|---|---|---|
| Run Mandarin ASR or TTS locally | [Offline Chinese speech](offline-chinese-speech.md) | Try your own Mandarin and code-switched samples. Note the model, voice, and hardware. |
| Turn spoken Chinese into prose | [FormalASR](https://arxiv.org/abs/2605.19266v4) and [WenetSpeech-Formal](https://huggingface.co/datasets/TaurenMountain/WenetSpeech-Formal) | Label edited text. Keep a verbatim copy if the wording matters. |
| Add live captions | [Streaming ASR](../README.md#asr--real-time--streaming) | Time the first and final text; check how often partial text changes. |
| Identify who spoke | [Speaker diarization](../README.md#asr--speaker-diarization) | Test overlapping speech and short backchannels; report diarization error rate with the collar used. |
| Label emotion in speech | [Speech emotion recognition](../README.md#speech-emotion-recognition) | Fix the label set and language first; categorical and dimensional outputs are not interchangeable. |
| Translate speech | [Speech translation](../README.md#asr--speech-translation) | Decide whether you need text or synthesized speech; check latency separately from translation quality. |
| Build a voice assistant | [Turn-taking](../README.md#speech-llm--turn-taking--ecosystem-components) | Try a long pause, a quick “mm-hm,” and an interruption. Check for false cutoffs. |
| Build a full-duplex agent | [Full-duplex systems](../README.md#speech-llm--full-duplex-dialogue-systems) | Check whether the model emits audio, whether it can be interrupted, and what runs locally. |
| Fix a recording | [Audio enhancement](../README.md#audio-enhancement) | Decide whether the problem is noise, echo, or another speaker. |
| Run speech models on-device | [On-device ASR](../README.md#asr--on-device--edge) and [local TTS deployment](../README.md#tts--server--deployment) | Check quantization format, memory, and per-artifact terms; measure latency on the target hardware. |
| Transcribe clinical or domain speech | [ASR foundation models](../README.md#asr--foundation-models) and [speech datasets](../README.md#datasets--benchmarks--speech-datasets) | Compare an in-domain evaluation set first; licenses and gating differ from general ASR models. |
| Evaluate safety, privacy, or synthetic speech | [Anti-spoofing tools](../README.md#audio-engineering--watermarking--anti-spoofing) and [evaluation benchmarks](../README.md#datasets--benchmarks--evaluation-metrics) | Check gated access and acceptable-use terms; do not assume evaluation data permits training. |
| Compare systems | [Benchmarks](../README.md#datasets--benchmarks--evaluation-metrics) and [papers](../README.md#papers) | Match the task and split. Mandarin CER, English WER, and latency are not interchangeable. |

## Before reusing a release

Check the exact release in the [license summary](license-summary.md) and the [audit method](license-audit.md). Code, weights, voices and training data can have different terms.
