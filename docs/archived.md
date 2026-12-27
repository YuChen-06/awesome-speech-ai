# Archived Speech AI Resources / 已归档的语音 AI 资源

[English](#english) | [简体中文](#简体中文)

## English

Archived or unmaintained resources. [Back to the English list](../README.md).

### Foundation Models & Frameworks

- [fairseq](https://github.com/facebookresearch/fairseq) - Sequence modeling toolkit that includes common speech SSL implementations (e.g., wav2vec 2.0 / HuBERT).
- [UniSpeech](https://github.com/microsoft/UniSpeech) - Microsoft speech SSL research codebase (UniSpeech / UniSpeech-SAT); archived upstream in 2024.
- [SpeechT5](https://github.com/microsoft/SpeechT5) - Unified speech-text pretraining codebase; the repository was archived in 2024, while the paper and published checkpoints remain available.
- [SpeechT5 checkpoints](https://huggingface.co/microsoft/speecht5_tts) - Official SpeechT5 TTS, ASR, and voice-conversion checkpoints on Hugging Face (MIT); the original training code repository is archived.

### Text-to-Speech (TTS)

- [Mimic 3](https://github.com/MycroftAI/mimic3) - Local neural text-to-speech engine that is no longer maintained; upstream recommends Piper.
- [VALL-E X](https://github.com/Plachtaa/VALL-E-X) - Zero-shot TTS reproduction (unofficial) supporting cross-lingual voice cloning.
- [Supertonic](https://github.com/supertone-oss-archive/supertonic) - On-device ONNX text-to-speech, including the 31-language Supertonic 3 weights; the official repository and weights were archived in 2026 and remain on Hugging Face.

### Voice Cloning

- [so-vits-svc](https://github.com/svc-develop-team/so-vits-svc) - SoftVC VITS singing voice conversion system.
- [Seed-VC](https://github.com/Plachtaa/seed-vc) - Zero-shot voice conversion and singing voice conversion with real-time support.
- [Diff-SVC](https://github.com/prophesier/diff-svc) - Early diffusion-based singing voice conversion implementation with preprocessing, training and inference scripts; no longer actively maintained.

### Audio Enhancement

- [DTLN-aec](https://github.com/shiguredo/dtln-aec) - Deep-learning-based AEC for browser usage.

### Automatic Speech Recognition (ASR)

- [stable-ts](https://github.com/jianfch/stable-ts) - Whisper alignment and timestamp toolkit; archived upstream in 2026.

### Audio Engineering Tools

- [WavAugment](https://github.com/facebookresearch/WavAugment) - Meta time-domain audio and speech data augmentation library built on PyTorch and libsox.
- [REAPER](https://github.com/google/REAPER) - Speech analysis tool for glottal closure instants, voicing state, and fundamental frequency; archived upstream.

### Datasets & Benchmarks

- [Libri-Light](https://github.com/facebookresearch/libri-light) - Large-scale unlabeled English speech dataset for self-supervised learning.
- [VoxPopuli](https://github.com/facebookresearch/voxpopuli) - Multilingual speech corpus from European Parliament recordings for ASR/ST research.
- [SCTK](https://github.com/usnistgov/SCTK) - NIST scoring toolkit (`sclite`, `asclite`, `rover`) for ASR hypothesis scoring; archived upstream.
- [CVSS (Massively Multilingual Speech-to-Speech Translation Corpus)](https://github.com/google-research-datasets/cvss) - Speech-to-speech translation corpus covering 21 languages to English, built from Common Voice and CoVoST 2 (repository archived; corpus remains available), with canonical-voice (CVSS-C) and voice-transferred (CVSS-T) targets of about 1,900 hours each, released under CC BY 4.0.

## 简体中文

以下资源已归档或停止维护。[返回中文主列表](../README.zh.md)。

### 语音基础模型与框架

- [fairseq](https://github.com/facebookresearch/fairseq) - 序列建模工具箱，包含常用语音 SSL 实现（如 wav2vec 2.0 / HuBERT）。
- [UniSpeech](https://github.com/microsoft/UniSpeech) - 微软语音自监督研究代码库（UniSpeech / UniSpeech-SAT）；上游已于 2024 年归档。
- [SpeechT5](https://github.com/microsoft/SpeechT5) - 统一的语音-文本预训练代码库；仓库已于 2024 年归档，论文与已发布检查点仍可用。
- [SpeechT5 checkpoints](https://huggingface.co/microsoft/speecht5_tts) - 微软在 Hugging Face 发布的 SpeechT5 TTS、ASR 与声音转换检查点（MIT）；原训练代码仓库已归档。

### 文本转语音 TTS

- [Mimic 3](https://github.com/MycroftAI/mimic3) - 已停止维护的本地神经语音合成引擎；上游推荐使用 Piper。
- [VALL-E X](https://github.com/Plachtaa/VALL-E-X) - 零样本 TTS 复现（非官方），支持跨语言语音克隆。
- [Supertonic](https://github.com/supertone-oss-archive/supertonic) - 端侧 ONNX 文本转语音，包括覆盖 31 种语言的 Supertonic 3 权重；官方仓库与权重已于 2026 年归档，仍保留在 Hugging Face。

### 声音克隆

- [so-vits-svc](https://github.com/svc-develop-team/so-vits-svc) - 基于 SoftVC VITS 的歌声转换系统。
- [Seed-VC](https://github.com/Plachtaa/seed-vc) - 零样本语音转换与歌声转换，支持实时。
- [Diff-SVC](https://github.com/prophesier/diff-svc) - 早期基于扩散模型的歌声转换实现，包含预处理、训练与推理脚本；目前不再活跃维护。

### 音频增强

- [DTLN-aec](https://github.com/shiguredo/dtln-aec) - 基于深度学习的 AEC（浏览器端用例）。

### 自动语音识别 ASR

- [stable-ts](https://github.com/jianfch/stable-ts) - Whisper 对齐与时间戳工具；上游已于 2026 年归档。

### 音频工程与开发工具

- [WavAugment](https://github.com/facebookresearch/WavAugment) - Meta 时域音频/语音数据增强库，基于 PyTorch 与 libsox。
- [REAPER](https://github.com/google/REAPER) - 用于估计声门闭合时刻、清浊音状态和基频的语音分析工具；上游已归档。

### 数据集与评测基准

- [Libri-Light](https://github.com/facebookresearch/libri-light) - 大规模未标注英语语音数据集，常用于自监督预训练。
- [VoxPopuli](https://github.com/facebookresearch/voxpopuli) - 多语种语音语料（欧盟议会录音），常用于 ASR/语音翻译研究。
- [SCTK](https://github.com/usnistgov/SCTK) - NIST 评分工具集（`sclite`、`asclite`、`rover`），用于 ASR 假设转写评分；上游已归档。
- [CVSS (Massively Multilingual Speech-to-Speech Translation Corpus)](https://github.com/google-research-datasets/cvss) - 基于 Common Voice 与 CoVoST 2 的 21 语种到英语语音翻译语料（仓库已归档，语料仍可用），提供统一音色（CVSS-C）与音色迁移（CVSS-T）两种目标语音，各约 1,900 小时，采用 CC BY 4.0 许可。
