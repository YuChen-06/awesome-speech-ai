# Find the right speech resource

**English** · [简体中文](catalog-guide.zh.md)

Use the catalog by task. The links below take you to the relevant section without moving or hiding the full list.

| I want to… | Start here | Check before choosing |
|---|---|---|
| Transcribe or synthesize Chinese speech locally | [Offline Chinese speech guide](offline-chinese-speech.md) | Specify Mandarin or code-switching, hardware, and the exact model or voice. |
| Turn spoken Chinese into written prose | [FormalASR](https://arxiv.org/abs/2605.19266v4) and [paired reference dataset](https://huggingface.co/datasets/TaurenMountain/WenetSpeech-Formal) | Label the output as edited. Keep a verbatim transcript when the exact wording matters. |
| Build live captions | [Streaming recognition](../README.md#asr--real-time--streaming) | Check partial text stability and first/final text latency. Measure errors on the same labeled audio. |
| Build a voice assistant | [Turn-taking components](../README.md#speech-llm--turn-taking--ecosystem-components) | Test false cutoffs, long pauses, backchannels, and interruptions separately. |
| Clean a noisy or overlapping recording | [Audio enhancement](../README.md#audio-enhancement) | Separate background noise, reverberation, and competing speakers; they call for different tools. |
| Compare research results or reuse data | [Evaluation benchmarks](../README.md#datasets--benchmarks--evaluation-metrics) and [papers](../README.md#papers) | Check task, split, access and license. Compare matching conditions; Mandarin CER, English WER, and latency are different measures. |

## License labels by artifact

Check the license for what you actually plan to reuse. The [catalog's CC0 dedication](../LICENSE) does not cover linked projects. The IDs below use the [SPDX License List](https://spdx.org/licenses/) and link to upstream evidence. `Not labeled` means this table makes no claim about that artifact; it does not mean unavailable or unrestricted. A download gate and a license are separate checks.

### Models and tools

| Resource | Code | Model weights | Data | Scope |
|---|---|---|---|---|
| [Earlybird](https://github.com/sahilmahendrakar/earlybird) | [`MIT`](https://github.com/sahilmahendrakar/earlybird/blob/main/LICENSE) | [`MIT`](https://huggingface.co/sahilmahendrakar/Earlybird-29M) | Not labeled | Streaming English word recognition, including partial words. Not a general latency benchmark. |
| [SAVA](https://github.com/inworld-ai/sava) | [`Apache-2.0`](https://github.com/inworld-ai/sava) (inference) | [`Apache-2.0`](https://huggingface.co/inworld/sava) | Not labeled | Detects speech activity and end of turn from a stream. Upstream does not release the training recipe or training data. |
| [Whisper](https://github.com/openai/whisper) | [`MIT`](https://github.com/openai/whisper/blob/main/LICENSE) | [`MIT`](https://github.com/openai/whisper#license) | Not labeled | Official OpenAI release only; this does not cover third-party conversions. |
| [Qwen3-ASR](https://github.com/QwenLM/Qwen3-ASR) | [`Apache-2.0`](https://github.com/QwenLM/Qwen3-ASR/blob/main/LICENSE) | [`Apache-2.0`](https://huggingface.co/Qwen/Qwen3-ASR-0.6B) (0.6B); [`Apache-2.0`](https://huggingface.co/Qwen/Qwen3-ASR-1.7B) (1.7B) | Not labeled | Weight tags apply to the two named checkpoints only. |
| [Piper (maintained)](https://github.com/OHF-Voice/piper1-gpl) | [`GPL-3.0-or-later`](https://pypi.org/project/piper-tts/) | Not labeled | [Unknown (Huayan medium)](https://huggingface.co/rhasspy/piper-voices/blob/main/zh/zh_CN/huayan/medium/MODEL_CARD) | The engine license does not cover individual voices. The Huayan medium card says its training data license is unknown. |
| [Oruk Fourier 2B](https://huggingface.co/oruk/oruk-fourier-2b) | Not labeled | [`CC-BY-NC-4.0`](https://huggingface.co/oruk/oruk-fourier-2b) | Not labeled | The publisher separately permits local workplace dictation in Hex and VocaPhone; this is not a general commercial license. |
| [Whisper-small Cantonese W500](https://huggingface.co/cantonese-asr-lab/whisper-small-cantonese-w500-adaptive) | Not labeled | [`Apache-2.0`](https://huggingface.co/cantonese-asr-lab/whisper-small-cantonese-w500-adaptive) | Not labeled | W500 weights only; this label does not cover the training data. |
| [Babelfish-SimulST](https://github.com/timekettle/Babelfish-SimulST) | [`Apache-2.0`](https://github.com/timekettle/Babelfish-SimulST/blob/main/LICENSE) | [`Apache-2.0`](https://github.com/timekettle/Babelfish-SimulST#license) | Not labeled | The release is speech-to-text; the demo uses separate speech synthesis. |
| [Hy-SimulMT](https://github.com/Tencent-Hunyuan/Hy-SimulMT) | [`Apache-2.0`](https://github.com/Tencent-Hunyuan/Hy-SimulMT/blob/main/LICENSE-Hy-SimulMT.txt) (released inference code) | [`Apache-2.0`](https://huggingface.co/tencent/Hy-SimulMT-30B-A3B) | Not labeled | The weights column covers only the linked BF16 checkpoint; third-party components retain their own terms. |

### Datasets and benchmarks

| Resource | Code | Model weights | Data | Scope |
|---|---|---|---|---|
| [MultiTalkBench](https://huggingface.co/datasets/MultiTalk/MultiTalkBench) | [`Apache-2.0`](https://github.com/multitalk-ai/MultiTalk) (evaluation) | Not labeled | [`CC-BY-SA-4.0`](https://huggingface.co/datasets/MultiTalk/MultiTalkBench) | Tests long English and Chinese conversations, including who is being addressed. Does not measure deployment latency. |
| [FLEURS](https://huggingface.co/datasets/google/fleurs) | Not labeled | Not labeled | [`CC-BY-4.0`](https://huggingface.co/datasets/google/fleurs#licensing-information) | Multilingual ASR evaluation data. |
| [LibriSpeech](https://www.openslr.org/12) | Not labeled | Not labeled | [`CC-BY-4.0`](https://www.openslr.org/12) | Applies to the English ASR corpus, not downstream models. |
| [GigaSpeechBench](https://huggingface.co/datasets/speechcolab/GigaSpeechBench) | Not labeled | Not labeled | [`CC-BY-4.0`](https://huggingface.co/datasets/speechcolab/GigaSpeechBench) | 54 test subsets in the current release, including older-adult and child speech. |
| [VIVOS](https://zenodo.org/records/7068130) | Not labeled | Not labeled | [`CC-BY-NC-SA-4.0`](https://zenodo.org/records/7068130) | Vietnamese ASR corpus; the deposit also states academic use only. |
| [Casablanca](https://huggingface.co/datasets/UBC-NLP/Casablanca) | Not labeled | Not labeled | [`CC-BY-NC-ND-4.0`](https://huggingface.co/datasets/UBC-NLP/Casablanca) | Arabic dialect ASR data. The published license does not permit sharing adapted material. |
| [ASCEND](https://huggingface.co/datasets/CAiRE/ASCEND) | Not labeled | Not labeled | [`CC-BY-SA-4.0`](https://huggingface.co/datasets/CAiRE/ASCEND#licensing-information) | Chinese–English dialogue, including code-switching. |
| [CS-Dialogue](https://huggingface.co/datasets/BAAI/CS-Dialogue) | Not labeled | Not labeled | [`CC-BY-NC-SA-4.0`](https://huggingface.co/datasets/BAAI/CS-Dialogue) | Public download does not grant commercial use. |

`Unknown` means upstream explicitly reports that the terms are unknown. It is distinct from `Not labeled`.

The [third-party license audit](license-audit.md) tracks checks across the full catalog. These notes do not report runtime tests or rankings.
