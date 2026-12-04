# Find a speech tool

**English** · [简体中文](catalog-guide.zh.md)

| What you need | Start here | What to try first |
|---|---|---|
| Run Mandarin ASR or TTS locally | [Offline Chinese speech](offline-chinese-speech.md) | Try your own Mandarin and code-switched samples. Note the model, voice, and hardware. |
| Turn spoken Chinese into prose | [FormalASR](https://arxiv.org/abs/2605.19266v4) and [WenetSpeech-Formal](https://huggingface.co/datasets/TaurenMountain/WenetSpeech-Formal) | Label edited text. Keep a verbatim copy if the wording matters. |
| Add live captions | [Streaming ASR](../README.md#asr--real-time--streaming) | Time the first and final text; check how often partial text changes. |
| Build a voice assistant | [Turn-taking](../README.md#speech-llm--turn-taking--ecosystem-components) | Try a long pause, a quick “mm-hm,” and an interruption. Check for false cutoffs. |
| Fix a recording | [Audio enhancement](../README.md#audio-enhancement) | Decide whether the problem is noise, echo, or another speaker. |
| Compare systems | [Benchmarks](../README.md#datasets--benchmarks--evaluation-metrics) and [papers](../README.md#papers) | Match the task and split. Mandarin CER, English WER, and latency are not interchangeable. |

## Before reusing a release

Look up the exact code, weights, voice or dataset in the [license audit](license-audit.md). Read the linked terms, including any download requirements. For example, Piper's engine license does not establish the terms for the Huayan voice or its training data. The [catalog's CC0 dedication](../LICENSE) does not apply to linked projects.
