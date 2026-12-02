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

## License labels by artifact

Check the license for what you actually plan to reuse. The [catalog's CC0 dedication](../LICENSE) does not cover linked projects. The IDs below use the [SPDX License List](https://spdx.org/licenses/) and link to upstream evidence. `Not labeled` means this table makes no claim about that artifact; it does not mean unavailable or unrestricted. A download gate and a license are separate checks.

| Resource | Code | Model weights | Data | Scope |
|---|---|---|---|---|
| [Earlybird](https://github.com/sahilmahendrakar/earlybird) | [`MIT`](https://github.com/sahilmahendrakar/earlybird/blob/main/LICENSE) | [`MIT`](https://huggingface.co/sahilmahendrakar/Earlybird-29M) | Not labeled | Streaming English word recognition, including partial words. Not a general latency benchmark. |
| [SAVA](https://github.com/inworld-ai/sava) | [`Apache-2.0`](https://github.com/inworld-ai/sava) (inference) | [`Apache-2.0`](https://huggingface.co/inworld/sava) | Not labeled | Detects speech activity and end of turn from a stream. Upstream does not release the training recipe or training data. |
| [MultiTalkBench](https://huggingface.co/datasets/MultiTalk/MultiTalkBench) | [`Apache-2.0`](https://github.com/multitalk-ai/MultiTalk) (evaluation) | Not labeled | [`CC-BY-SA-4.0`](https://huggingface.co/datasets/MultiTalk/MultiTalkBench) | Tests long English and Chinese conversations, including who is being addressed. Does not measure deployment latency. |

These are upstream license notes, not model tests or rankings.
