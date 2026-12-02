# Find the right speech resource

**English** · [简体中文](catalog-guide.zh.md)

Use the catalog by task. The links below take you to the relevant section without moving or hiding the full list.

| I want to… | Start here | Check before choosing |
|---|---|---|
| Transcribe or synthesize Chinese speech locally | [Offline Chinese speech guide](offline-chinese-speech.md) | Specify Mandarin or code-switching, hardware, and the exact model or voice. |
| Build live captions | [Streaming recognition](../README.md#asr--real-time--streaming) | Check partial text stability and first/final text latency. Measure errors on the same labeled audio. |
| Build a voice assistant | [Turn-taking components](../README.md#speech-llm--turn-taking--ecosystem-components) | Test false cutoffs, long pauses, backchannels, and interruptions separately. |
| Clean a noisy or overlapping recording | [Audio enhancement](../README.md#audio-enhancement) | Separate background noise, reverberation, and competing speakers; they call for different tools. |
| Compare research results or reuse data | [Evaluation benchmarks](../README.md#datasets--benchmarks--evaluation-metrics) and [papers](../README.md#papers) | Check task, split, access and license. Compare matching conditions; Mandarin CER, English WER, and latency are different measures. |

## Three things to check in a release

Code, weights, and data can have different terms. These examples link to upstream documentation. They are not rankings or local test results.

| Resource | Public artifacts | Scope |
|---|---|---|
| [Earlybird](https://github.com/sahilmahendrakar/earlybird) | MIT code and [MIT weights](https://huggingface.co/sahilmahendrakar/Earlybird-29M) | Streaming English word recognition, including partial words. Not a general latency benchmark. |
| [SAVA](https://github.com/inworld-ai/sava) | Apache-2.0 inference code and [Apache-2.0 weights](https://huggingface.co/inworld/sava) | Detects speech activity and end of turn from a stream. Upstream does not release the training recipe or training data. |
| [MultiTalkBench](https://huggingface.co/datasets/MultiTalk/MultiTalkBench) | CC BY-SA 4.0 dataset; separate [Apache-2.0 evaluation code](https://github.com/multitalk-ai/MultiTalk) | Tests long English and Chinese conversations, including multi-party addressee selection. Does not measure deployment latency. |
