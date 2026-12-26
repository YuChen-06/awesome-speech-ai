# Awesome Speech AI [![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [![License: CC0-1.0](https://img.shields.io/badge/license-CC0--1.0-lightgrey.svg)](LICENSE) [![quality](https://github.com/YuChen-06/awesome-speech-ai/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/YuChen-06/awesome-speech-ai/actions/workflows/quality.yml)

简体中文 | [English](./README.md)

> 面向本地推理、研究复现与实时语音系统的 Speech AI 工具、模型、框架、数据集与论文目录。

目录同时收录公开代码、已发布权重与研究发布物；部分条目带非商业、仅限研究或需申请访问等条款。目录本身为 CC0-1.0，第三方代码、权重、数据与访问条件各自独立，统一记录在[许可台账](docs/license-audit.md)。

| 想做什么           | 从这里开始                                       |
| -------------- | ------------------------------------------- |
| 按任务选工具         | [场景指南](docs/catalog-guide.zh.md)            |
| 离线运行普通话或中英混说语音 | [中文离线语音](docs/offline-chinese-speech.zh.md) |
| 查代码、权重、数据或访问条款 | [许可摘要](docs/license-summary.md)             |
| 查看已移除或停止维护的项目  | [归档目录](docs/archived.md)                    |

## Contents

- [语音基础模型与框架](#语音基础模型与框架)
- [文本转语音 TTS](#文本转语音-tts)
- [自动语音识别 ASR](#自动语音识别-asr)
- [声音克隆 Voice Cloning](#声音克隆-voice-cloning)
- [音频增强](#音频增强)
- [语音情感识别](#语音情感识别)
- [音频工程与开发工具](#音频工程与开发工具)
- [数据集与评测基准](#数据集与评测基准)
- [语音大模型与实时系统](#语音大模型与实时系统)
- [论文 Papers](#论文-papers)

---

## 语音基础模型与框架

### 端到端工具箱

- [ESPnet](https://github.com/espnet/espnet) - 端到端语音处理工具箱（ASR/TTS/翻译/增强）。
- [FunASR](https://github.com/modelscope/FunASR) - 端到端语音工具箱，覆盖 ASR、VAD、标点恢复、说话人分段与部署流程。
- [NVIDIA NeMo Speech](https://github.com/NVIDIA-NeMo/Speech) - NVIDIA 语音框架，覆盖 ASR、TTS、说话人与语音大模型的训练和部署；v3.1.0（2026-12）新增 Nemotron 3.5 Transcribe（40 种语言）的推理与微调支持，以及缓存感知流式 ASR。
- [SpeechBrain](https://github.com/speechbrain/speechbrain) - 基于 PyTorch 的语音工具箱（ASR/说话人/增强/分离等）。
- [PaddleSpeech](https://github.com/PaddlePaddle/PaddleSpeech) - 语音工具箱，覆盖 ASR/TTS/说话人/KWS，提供 recipes 与部署工具。
- [Izwi](https://github.com/izwi-ai/izwi) - 本地语音工具箱，支持转写、说话人分段和语音合成，并提供可自托管的 OpenAI 兼容 API。
- [audio.cpp](https://github.com/0xShug0/audio.cpp) - 基于 C++ 和 ggml 的本地语音推理框架，支持语音识别、合成和活动检测（代码为 Apache-2.0，模型许可各异）。
- [SLAM-LLM](https://github.com/X-LANCE/SLAM-LLM) - 面向语音、音频与音乐大模型的训练推理框架，提供 ASR、语音翻译与语音到语音模型配方。
- [SlamKit](https://github.com/slp-rl/slamkit) - MIT 的语音语言模型训练工具包，覆盖纯语音预训练、偏好对齐与语音-文本交错训练，并包含单卡一天训练 SpeechLM 的 Slamming 配方（最后提交 2026-03-14）。

### 自监督预训练

- [S3PRL](https://github.com/s3prl/s3prl) - 自监督语音预训练与表征学习工具链。
- [WavLM（UniLM 仓库内）](https://github.com/microsoft/unilm/tree/master/wavlm) - WavLM 相关代码与资源（位于 UniLM 仓库）。
- [HuBERT (HF checkpoints)](https://huggingface.co/facebook/hubert-large-ls960-ft) - 在 LibriSpeech 960 小时上微调的 HuBERT-Large 语音识别检查点，通过 Transformers 分发；基础模型为掩码预测语音编码器。
- [wav2vec 2.0 (HF checkpoints)](https://huggingface.co/facebook/wav2vec2-large-960h-lv60-self) - 在 LibriSpeech 960 小时上自训练并微调为英语 ASR 的 wav2vec2-large 检查点，可用于 Transformers 流水线。
- [XLS-R (HF checkpoints)](https://huggingface.co/facebook/wav2vec2-xls-r-300m) - 300M 跨语言 wav2vec 2.0 编码器，在多语种音频上预训练，可用于低资源 ASR、翻译与说话人任务微调。
- [W2v-BERT 2.0](https://huggingface.co/facebook/w2v-bert-2.0) - 基于 Conformer 的多语种语音编码器，结合对比学习与掩码预测预训练，可用作特征提取器或微调底座。
- [data2vec-audio](https://huggingface.co/facebook/data2vec-audio-large-960h) - 在 LibriSpeech 960 小时上微调为英语 ASR 的 data2vec 音频模型，自监督目标为掩码隐层表征。
- [Kushinada HuBERT](https://huggingface.co/imprt/kushinada-hubert-base) - 在 Hugging Face 发布的日语 HuBERT base 语音表征模型，权重为 Apache-2.0，需要接受访问条件。
- [SpeechT5 checkpoints](https://huggingface.co/microsoft/speecht5_tts) - 微软在 Hugging Face 发布的 SpeechT5 TTS、ASR 与声音转换检查点（MIT）；原训练代码仓库已归档。
- [AudioSphere](https://github.com/labhamlet/AudioSphere) - 用于空间音频表征学习的自监督多通道掩码自编码器，提供 Hugging Face 官方权重及 NeurIPS 2026 论文。
- [WavJEPA](https://github.com/labhamlet/wavjepa) - 面向原始波形的自监督语音与音频表征学习框架，采用联合预测嵌入并发布 base 与 NAT 检查点。
- [Audio-JEPA](https://github.com/LudovicTuncay/Audio-JEPA) - 面向音频表征学习的联合嵌入预测架构，提供训练代码与预训练检查点。
- [GSLM2](https://github.com/facebookresearch/gslm2) - Meta FAIR 的多流语音表征学习与生成式口语语言建模框架，包含 SpidR 2.0 编码器、六层对齐语音单元流、单流 SLM 及 90M-6.5B 多流 GSLM2 模型，并提供评测与合成流水线；代码和公开检查点为 CC-BY-NC-4.0，训练语料不再分发。

## 文本转语音 TTS

### TTS > 基础模型

- [Chatterbox](https://github.com/resemble-ai/chatterbox) - Resemble AI 开源的 TTS 模型族，支持多语言、零样本克隆与副语言标签控制。
- [Coqui TTS](https://github.com/idiap/coqui-ai-TTS) - Idiap 维护的 Coqui TTS 工具分支，支持训练与推理；v0.28 增加从 Hugging Face Hub 下载模型，v0.29 将模型加载统一为 `load_model_by_name`（代码为 MPL-2.0，模型许可证各异）。
- [Bark](https://github.com/suno-ai/bark) - 文本提示驱动的语音/音频生成模型。
- [StyleTTS 2](https://github.com/yl4579/StyleTTS2) - 基于 style diffusion + adversarial training 的 TTS 实现。
- [Tortoise-TTS](https://github.com/neonbjb/tortoise-tts) - 多说话人 TTS 参考实现（推理速度相对较慢）。
- [Amphion](https://github.com/open-mmlab/Amphion) - 音频/音乐/语音生成工具箱，含多种 TTS 配方和模型。
- [CosyVoice](https://github.com/QwenAudio/CosyVoice) - 基于 LLM 的 TTS 全栈；Fun-CosyVoice 3.0 覆盖 9 种语言和 18 种以上中文方言，支持 150 ms 双向流式，并提供训练与部署代码。
- [Parler-TTS](https://github.com/huggingface/parler-tts) - 自然语言提示控制的 TTS 实现。
- [MeloTTS](https://github.com/myshell-ai/MeloTTS) - 多语言 TTS 库。
- [Fish Speech](https://github.com/fishaudio/fish-speech) - 多语言表现力语音合成工具；v3.0.0-beta 发布 Drama 3，采用 35B-A3B MoE 架构，覆盖约 80 种语言并以 44.1 kHz 输出。当前代码与 Drama 3 使用自定义社区协议，S2-Pro 权重另用研究协议。
- [KittenTTS](https://github.com/KittenML/KittenTTS) - 适合 CPU 运行的 TTS 库，提供 KittenTTS 2 Mini、Nano 和 Pico 多语种 ONNX 模型（仓库代码为 Apache-2.0；模型条款需分别核对，完整 KittenTTS 2 权重采用 Stellon Labs Community License）。
- [Orpheus-TTS](https://github.com/canopyai/orpheus-tts) - 基于 Llama-3b 的 TTS，支持情感控制与流式推理.
- [MOSS-TTSD](https://github.com/OpenMOSS/MOSS-TTSD) - 长时对话语音生成模型，支持多说话人表达式合成与零样本语音克隆。
- [CSM](https://github.com/SesameAILabs/csm) - Sesame 对话式语音生成模型，基于文本与语音上下文，采用 Llama 主干和 Mimi 音频解码器。
- [Dia](https://github.com/nari-labs/dia) - Nari Labs 1.6B TTS 模型，支持带音频条件与非语言标签的多说话人对话生成。
- [Kokoro](https://github.com/hexgrad/kokoro) - 轻量级 82M 开放权重 TTS 模型与推理库，采用 Apache 许可，适合高效部署。
- [Higgs Audio](https://github.com/boson-ai/higgs-audio) - Boson AI 文本-音频基础模型，支持富表现力 TTS、多说话人对话与零样本音色克隆。
- [MegaTTS3](https://github.com/bytedance/MegaTTS3) - 字节跳动轻量级扩散 Transformer TTS，支持口音强度控制与零样本音色克隆。
- [FireRedTTS-1S](https://github.com/FireRedTeam/FireRedTTS) - 仓库默认分支上的可流式 LLM TTS 系统；原 FireRedTTS v1 代码保留在独立分支。
- [OuteTTS](https://github.com/edwko/OuteTTS) - 纯语言模型 TTS，支持音色克隆，提供 llama.cpp / Transformers / vLLM 等推理后端。
- [Llasa](https://github.com/zhenye234/LLaSA_training) - 基于 LLaMA 与单码本 X-Codec2 token 的 TTS，研究训练与推理阶段的计算扩展。
- [SoulX-Podcast](https://github.com/Soul-AILab/SoulX-Podcast) - 多说话人、多方言的播客式长对话语音生成。
- [Step-Audio-EditX](https://github.com/stepfun-ai/Step-Audio-EditX) - 3B 参数大模型音频编辑模型，可编辑情感、说话风格与副语言特征，并支持零样本 TTS。
- [Inflect v3](https://github.com/owenawsong/Inflect) - 面向本地推理的轻量英语语音合成模型族，提供三种模型规模，Mini 支持 CPU 和 CUDA。
- [Ninada](https://github.com/hemanth/ninada) - 支持古典梵语、印度英语及另外十种印度语言的本地 ONNX 语音合成模型，提供浏览器、Node.js 和 Python 运行方式。
- [Libra-TTS](https://github.com/ekambrar100/Libra-TTS) - 基于 Qwen3-TTS 蒸馏，支持 16 种语言和 8 种预设音色，可通过 ONNX、MLX 或 CUDA 本地推理（权重为 Apache-2.0）。
- [Scylla's Band v4](https://github.com/lowkeytea/scyllasband) - 本地可控语音合成模型，提供 14 种预设音色，支持多语言朗读和按乐谱合成英语歌唱。
- [tiny-voca](https://github.com/n4ze3m/tiny-voca) - 拥有 450 万参数的美式英语 TTS，提供两种合成音色，支持 CPU 和浏览器推理并公开训练方案。
- [MagpieTTS Multilingual 357M](https://huggingface.co/nvidia/magpie_tts_multilingual_357m) - NVIDIA 多语言语音合成模型，覆盖 12 种语言和 5 种预设音色，支持长文本合成（权重采用 NVIDIA Open Model License）。
- [FireRedTTS3](https://github.com/FireRedTeam/FireRedTTS3) - 统一的语音生成与编辑模型，支持 24 种语言和 21 种中文方言的零样本克隆，以及指令引导的音色设计。
- [dots.tts](https://github.com/studio-dots-ai/dots.tts) - 全连续 2B 参数自回归 TTS，基于 48 kHz AudioVAE，提供预训练、MeanFlow 蒸馏与流式检查点。
- [ChatTTS](https://github.com/2noise/ChatTTS) - 面向对话场景的中英文 TTS，可建模笑声、停顿和语气词等韵律特征；代码为 AGPL-3.0，发布权重限非商业使用。
- [Style-Bert-VITS2](https://github.com/litagin02/Style-Bert-VITS2) - 日文 Bert-VITS2 变体，通过 BERT 条件控制情感强度，含训练代码、ONNX 转换与 CPU 推理。
- [Silero Models](https://github.com/snakers4/silero-models) - 面向 CPU 的多语言 TTS，支持 PyTorch Hub 与 pip 调用，含俄语重音处理和 CIS/印度语种音色。
- [Irodori-TTS](https://github.com/Aratako/Irodori-TTS) - 日语流匹配 TTS（在 DACVAE 隐变量上使用整流流 DiT），v5-Small 支持文本描述音色设计、参考音频克隆，单次最长生成 60 秒。
- [Maya-1](https://huggingface.co/maya-research/maya1) - 33 亿参数的 Llama 式 TTS 模型，根据文本与自然语言音色描述预测 SNAC 24 kHz 音频码，模型仓库内含参考推理代码。
- [MOSS-TTS-v1.5](https://huggingface.co/OpenMOSS-Team/MOSS-TTS-v1.5) - 8B 多语言长文本 TTS，支持 31 种语言的语音克隆；4B Local Transformer 变体面向更低显存部署（代码与权重 Apache-2.0）。
- [AuK](https://github.com/Tencent-Hunyuan/AuK) - 统一的 1.5B 语音生成与编辑模型，支持零样本合成、指令编辑、语音增强和音源分离，并发布 4 步蒸馏的 AuK-Flash 变体。
- [ZONOS3-Mini](https://github.com/Zyphra/ZONOS3-Mini) - 超紧凑零样本声音克隆 TTS，采用 886M 参数、每 token 激活 100M 的潜在 MoE 主干，配合 15 Hz 帧率、44.1 kHz 的 ZAC-1 音频编解码器，支持 43 种语言，面向手机、笔记本和浏览器实时推理。代码采用 MIT，权重采用 Apache-2.0。
- [Ming-3.0-TTS](https://github.com/inclusionAI/Ming-3.0-tts) - 开源多语言 TTS，支持自由形式的副语言控制；提供 0.5B 稠密模型和基于 Ling V3 的 MoE 模型。
- [Raon-OpenTTS](https://github.com/krafton-ai/Raon-OpenTTS) - 英文 TTS 模型系列（0.3B 与 1B），基于 510.1K 小时筛选语音训练，同时发布训练池和评测数据；权重采用 CC-BY-NC-4.0，数据各组件许可不一。
- [GPA](https://github.com/AutoArk/GPA) - 统一自回归语音模型，覆盖语音识别、文本转语音和语音转换，提供 GPA-v1.5 检查点以及 ONNX Runtime CLI、FastAPI 和 Web UI 服务方式。
- [Indic Parler-TTS](https://huggingface.co/ai4bharat/indic-parler-tts) - Hugging Face 上的 0.9B 参数 Parler-TTS 模型，覆盖 18 个语言标签（包含多种印度语言和英语），支持自然语言音色与风格提示条件控制；模型卡采用 Apache-2.0 且需申请访问权限。

### TTS > 零样本/少样本

- [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) - 开源 0.6B/1.7B TTS 系列，覆盖 10 种语言，支持语音克隆、自然语言音色设计与流式推理。
- [Zonos](https://github.com/Zyphra/Zonos) - 开源多语言 TTS，表现力强。
- [Index-TTS](https://github.com/index-tts/index-tts) - 可控零样本 TTS；IndexTTS-2.5 支持中、英、日、西、阿五种语言，提供情感、语速与发音控制，推理快于 IndexTTS-2，并支持 vLLM 部署。
- [VoxCPM](https://github.com/OpenBMB/VoxCPM) - 无 tokenizer 的 TTS 系列；VoxCPM2（2B）支持 30 种语言、48 kHz 输出、音色设计与短参考可控克隆。
- [GLM-TTS](https://github.com/zai-org/GLM-TTS) - 可控/情感表达零样本 TTS（多奖励 RL），支持流式推理.
- [Sopro](https://github.com/samuel-vitorino/sopro) - 轻量级实时 TTS + 零样本语音克隆。
- [Audio8 TTS Realistic-Air](https://huggingface.co/Edge0/Audio8-TTS-Realistic-Air) - 支持 23 种语言的 0.6B 零样本 TTS 模型（此版本权重为 Apache-2.0）。
- [ZeroTTS](https://github.com/zeroweight-ai/ZeroTTS) - 面向越南语的零样本语音合成模型，支持 CPU 上的 ONNX 流式推理。
- [VoiceCraft](https://github.com/jasonppy/VoiceCraft) - 用于零样本语音编辑与 TTS 的 token infilling codec 语言模型；代码为 CC BY-NC-SA 4.0，发布权重采用非商业的 Coqui Public Model License。
- [IndicF5](https://github.com/AI4Bharat/IndicF5) - 面向 11 种印度语言的零样本 TTS，使用 1,417 小时印度语语音训练，需参考音频及其转写文本。
- [VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) - 越南语端侧 TTS，支持即时声音克隆、48 kHz 输出与 25 个预设音色；v3 Turbo 是最新开源版本（权重 Apache-2.0），v4 仅提供 API。
- [Confucius4-TTS](https://github.com/netease-youdao/Confucius4-TTS) - 基于 LLM 的多语言零样本 TTS，使用可学习说话人编码器，支持 14 种语言的免转写跨语言声音克隆。
- [VoxMel](https://github.com/VoxDance-Lab/VoxMel) - 无分词器的连续自回归零样本 TTS，通过可逆 Haar 变换分解梅尔频谱，发布 0.3B 和 0.6B 权重。
- [BlueMagpie-TTS](https://github.com/OpenFormosa/BlueMagpie-TTS) - 基于 VoxCPM 的开放台湾华语 TTS 系统，支持零样本音色克隆、流式合成与 MLX 推理；代码和权重采用 Apache-2.0，但随附说话人向量仅限非商业研究。
- [VoiceTuT-TTS](https://github.com/MohammedAly22/VoiceTuT-TTS) - 基于 OmniVoice 微调的埃及阿拉伯语及阿拉伯语-英语语码转换 TTS 模型，内置 19 个音色并支持参考音频音色克隆（Apache-2.0）。
- [Habibi-TTS](https://github.com/SWivid/Habibi-TTS) - 覆盖现代标准阿拉伯语与 11 种方言变体的零样本阿拉伯语 TTS，提供开放训练/评测配方与已发布检查点。
- [Reverb-TTS](https://github.com/software-mansion-labs/Reverb-TTS) - 297M 参数零样本声音克隆 TTS 模型（另含 22M 参数编解码器解码器），支持英语、德语、法语、西班牙语、意大利语、波兰语和葡萄牙语，提供多种精度的 safetensors 权重以及面向 MLX、Vulkan 和 QNN 的 ExecuTorch 构建；代码采用 Apache-2.0，权重采用 CC-BY-NC-4.0。

### TTS > 扩散/流匹配方法

- [F5-TTS](https://github.com/SWivid/F5-TTS) - 基于流匹配的语音合成（代码：MIT；官方预训练权重：CC BY-NC 4.0）。
- [Matcha-TTS](https://github.com/shivammehta25/Matcha-TTS) - Conditional flow matching TTS（ICASSP 2024 官方实现）。
- [Grad-TTS](https://github.com/WelkinYang/GradTTS) - 扩散式 TTS（Grad-TTS）PyTorch 实现.
- [RapFlow-TTS](https://github.com/naver-ai/RapFlow-TTS) - Interspeech 2025 官方 TTS 实现，采用改进的一致性 flow matching，以更少步数实现快速高保真合成。
- [F5R-TTS](https://github.com/FrontierLabs/F5R-TTS) - 将 Group Relative Policy Optimization (GRPO) 应用于 flow-matching TTS 的训练与推理代码（MIT；未发布预训练 TTS checkpoint）。
- [FreyaTTS](https://github.com/freyavoiceai/FreyaTTS) - 面向土耳其语语音合成的紧凑型 183M 参数无分词器流匹配 Transformer，提供 Apache-2.0 检查点。
- [GibbsTTS](https://github.com/ydqmkkx/GibbsTTS) - 基于度量诱导离散流匹配的零样本 TTS；包含 0.4B 英/中文检查点、日语 LoRA 与推理代码。

### TTS > 声码器

- [HiFi-GAN](https://github.com/jik876/hifi-gan) - 基于 GAN 的神经声码器，高效生成高保真语音。
- [BigVGAN](https://github.com/NVIDIA/BigVGAN) - NVIDIA 大规模训练的通用神经声码器，对分布外音频鲁棒（ICLR 2023）。
- [Vocos](https://github.com/gemelo-ai/vocos) - 基于傅里叶频谱系数预测的神经声码器，快速且高质量。
- [Parallel WaveGAN](https://github.com/kan-bayashi/ParallelWaveGAN) - 与 ESPnet 配方配套的 PyTorch 声码器代码库，实现 Parallel WaveGAN 以及 MelGAN、多频带 MelGAN、HiFi-GAN 和 StyleMelGAN，README 提供 LJSpeech 预训练检查点。
- [MelGAN](https://github.com/descriptinc/melgan-neurips) - Descript 官方 MelGAN 仓库，torch.hub 入口可直接加载 `linda_johnson` 与 `multi_speaker` 两个预训练声码器用于梅尔频谱反演。
- [WaveGlow](https://github.com/NVIDIA/waveglow) - NVIDIA 的基于流的梅尔频谱声码器，用单个非自回归网络生成波形；README 发布了基于 LJSpeech 的 256 通道检查点 `waveglow_256channels.pt`。
- [WaveRNN](https://github.com/fatchord/WaveRNN) - DeepMind WaveRNN 的 PyTorch 实现并附带 Tacotron 前端；仓库 `pretrained/` 目录内置两个 LJSpeech 预训练模型（80 万步的 MoL 输出 WaveRNN 与 18 万步的 Tacotron）。
- [DiffWave](https://github.com/lmnt-com/diffwave) - LMNT 的扩散声码器，提供可 pip 安装的包和 31 MB 的 22.05 kHz LJSpeech 检查点；README 称发布模型的实时因子为 0.87。
- [WaveGrad](https://github.com/lmnt-com/wavegrad) - 官方 WaveGrad 扩散声码器，提供 24 kHz 预训练检查点、命令行工具与 pip 包（代码 Apache-2.0；检查点未单独声明条款）。
- [UnivNet](https://github.com/maum-ai/univnet) - UnivNet 的社区 PyTorch 实现，采用多分辨率频谱判别器生成高保真波形的 GAN 声码器。代码为 BSD-3-Clause，并注明部分改编文件采用 MIT 和 Apache-2.0；Google Drive 检查点未声明许可。
- [iSTFTNet-pytorch](https://github.com/rishikksh20/iSTFTNet-pytorch) - iSTFTNet（C8C8I）的社区 PyTorch 实现，将可学习上采样与短时傅里叶逆变换结合为轻量梅尔声码器。除采用 BSD-3-Clause 的 stft.py 外，代码为 Apache-2.0；预训练权重条款未注明。

### TTS > 低延迟/实时

- [Kyutai pocket-tts](https://github.com/kyutai-labs/pocket-tts) - CPU 友好的小型 TTS，适合端侧/低资源实时播放.
- [Kyutai delayed-streams-modeling](https://github.com/kyutai-labs/delayed-streams-modeling) - 延迟流建模（DSM）：统一流式 STT/TTS 框架.
- [Kyutai unmute](https://github.com/kyutai-labs/unmute) - 语音接口层，为文本 LLM 添加听/说能力.
- [LLMVoX](https://github.com/mbzuai-oryx/LLMVoX) - 面向 LLM 输出的自回归流式 TTS，支持 multi-queue 连续生成，端到端延迟低至 300ms。
- [MOSS-TTS-Realtime](https://github.com/OpenMOSS/MOSS-TTS#mosstts-realtime) - 面向低延迟语音 Agent 的多轮上下文感知实时流式 TTS，采用增量合成，TTFB 约 180ms。
- [RealtimeTTS](https://github.com/KoljaB/RealtimeTTS) - 低延迟流式 TTS 库，封装多种本地与云端引擎。
- [TontaubeV1.1 Flash](https://huggingface.co/TontaubeAI/TontaubeV1.1-Flash) - 单音色英语流式语音合成模型，支持本地 CPU、GPU 和浏览器推理。
- [Antalia-2 Mini](https://huggingface.co/cloud0day3/antalia-mini) - 约 760 万参数的单音色土耳其语合成模型，支持本地 CPU 或浏览器推理。
- [Phonon (xn-ptts)](https://github.com/gradium-ai/xn-ptts) - 面向 CPU 和浏览器的 Rust 流式 TTS 运行时；2026-12 新增采用 CC-BY-NC-4.0 且需在 Hugging Face 申请访问的 4.5M、6.8M 和 13.3M 英语模型，同时保留 Apache-2.0 许可的 31M 英语权重。
- [Flock Speech](https://github.com/flockspeech/flockspeech) - 使用 ONNX 模型在 CPU 本地合成语音，提供两种美式英语音色，适用于旁白和对话。
- [Paradee 8M](https://github.com/sahilmahendrakar/paradee) - 基于 Kokoro-82M 蒸馏的轻量端侧模型，8.5 MB INT8 ONNX 权重支持四种语言和八种预设音色。
- [sanoTTS](https://github.com/Ampixa/sanoTTS) - 微型端侧语音合成模型族，可在支持的 ESP32-S3 配置和浏览器 WebAssembly 中离线推理。
- [Maya 2 Native](https://github.com/MayaResearch/maya2-native) - 支持 11 种印度语言和英语的流式 TTS，提供 20 种内置音色和 WebSocket 接口。
- [canto-tts](https://github.com/typangaa/canto-tts) - 粤语（香港）TTS SDK，基于 ONNX Runtime 在 CPU 运行，使用粤拼音素输入和 0.1B MOSS-TTS-Nano 主干。
- [Breeze-TTS-2.cpp](https://github.com/HoppouAI/Breeze-TTS-2.cpp) - Breeze TTS 2 的 C++/ggml 运行时，支持 GGUF 权重、Vulkan 或 CPU 推理、音色设计与克隆及流式 HTTP/WebSocket 服务。
- [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) - Kokoro-82M 的 ONNX Runtime 实现，在 GitHub Release 发布约 300 MB 的 fp32 模型与约 80 MB 的量化模型，提供 pip 包，CPU 上接近实时。
- [LinnetTTS](https://github.com/VoxRT/LinnetTTS) - 轻量级端侧流式 TTS 运行时，包含 4100 万参数英语模型 linnet-en-35m、fp16 权重、两个内置合成音色、24 kHz 输出，并从首个 80 ms 步进开始流式生成。采用 25 Hz 连续潜变量编解码器上的因果 flow LM 与 Vocos 风格解码器，提供 Rust 运行时及 Python/Android/iOS 绑定。代码、权重、分词器和内置音色采用 Apache-2.0；用于从新录音克隆自定义音色的编码器未公开。
- [piper-plus](https://github.com/ayutaz/piper-plus) - Piper 的 MIT 分支，扩展至六种语言 TTS、流式合成与 ONNX 推理，覆盖 Python、C++、Rust、Go、WebAssembly 及 npm，可在 CPU 上运行。
- [LuxTTS](https://github.com/ysharma3501/LuxTTS) - 轻量级 ZipVoice 零样本 TTS，面向 CPU/GPU 快速声音克隆（代码与权重 Apache-2.0）。
- [Vui](https://github.com/fluxions-ai/vui) - 以 Vui Nano 为核心的实时语音助手服务；Vui Nano 是 219M 激活、305M 总参数的上下文感知 TTS 模型，支持声音克隆、流式音频与无依赖 C 语言 CPU 构建，单 Python 服务整合转写、本地 LLM 与 TTS。

### TTS > 服务端与部署

- [parler-tts-server](https://github.com/fedirz/parler-tts-server) - Parler-TTS 的 OpenAI 兼容 TTS API 服务（Docker 可部署）。
- [parler-tts-fastapi](https://github.com/parisneo/parler-tts-fastapi) - Parler-TTS 的 FastAPI 服务（含流式响应）。
- [Qwen3-TTS OpenAI FastAPI](https://github.com/groxaxo/Qwen3-TTS-Openai-Fastapi) - Qwen3-TTS 的 OpenAI 兼容接口服务端（FastAPI）。
- [faster-qwen3-tts](https://github.com/andimarafioti/faster-qwen3-tts) - Qwen3-TTS 的实时推理加速实现（CUDA Graph，MIT）。
- [Wyoming Piper](https://github.com/OHF-Voice/wyoming-piper) - Piper 的 Wyoming 协议服务端（Home Assistant 集成）。
- [TTS-WebUI](https://github.com/rsxdalv/TTS-WebUI) - 单一 WebUI 聚合多种 TTS/VC/Audio 模型（扩展式）。
- [Piper (维护版)](https://github.com/OHF-Voice/piper1-gpl) - 本地快速神经语音合成引擎，提供日语 OpenJTalk 与泰语 TLTK 音素化支持；v1.9 将 Python 包更名为 `piper_tts`，旧 `piper` 导入保留为已弃用别名（代码采用 GPL-3.0-or-later；音色模型须分别核对使用条款）。
- [Tsubaki TTS Engine](https://github.com/MrHryhorii/SmartStack/tree/main/ONNX_Runner) - 本地 C#/.NET TTS 服务端，结合 Piper 语音合成与 OpenVoice V2 声音克隆，支持实时流式输出、OpenAI 兼容 API，并可在 Windows 和 Linux 上运行。
- [VibeVoice](https://github.com/microsoft/VibeVoice) - 语音研究工具库，Realtime-0.5B 支持流式文本输入；原版长对话多说话人 TTS 代码已移除。
- [Parler-tts-streaming (SSE)](https://github.com/inferless/Parler-tts-streaming) - Parler-TTS 的 SSE 流式音频输出示例。
- [Home Assistant Piper Add-on](https://github.com/home-assistant/app-piper) - Home Assistant 官方 Piper 插件。
- [StyleTTS-WebUI](https://github.com/JarodMica/StyleTTS-WebUI) - StyleTTS2 的 WebUI 封装。
- [StyleTTS2_GUI](https://github.com/effusiveperiscope/StyleTTS2_GUI) - StyleTTS2 的 Windows GUI 打包（仓库无许可证文件）。
- [SilentVoice](https://github.com/blaite164/SilentVoice-TTS) - Windows 实时语音合成桌面应用，集成本地 CPU/GPU 模型、OpenVoice v2 和云端 TTS API，支持本地或云端大模型纠错、游戏内浮层和 OBS 字幕。
- [any-tts](https://github.com/Rheosoph/any-tts) - 通过统一接口在本地运行 Kokoro、Qwen3-TTS 等模型的 Rust 推理库（模型许可各异）。
- [Minimal TTS](https://github.com/alirezazd/minimal-tts) - 支持逐词同步高亮和命令行批量转换的离线桌面朗读工具，使用 Kokoro-82M 模型。
- [Inknarrate](https://github.com/NadirWeb-App/Inknarrate-OS) - 在浏览器本地运行的语音合成工作台，支持逐句编辑、导入文档并导出 WAV、MP3 或字幕。
- [Abogen](https://github.com/denizsafak/abogen) - 基于 Kokoro 的有声书转换工具，支持 EPUB、PDF 和文本输入，可导出分章节 M4B 及同步字幕。
- [Chickadee](https://github.com/sahilmahendrakar/chickadee) - 在 Chromium 浏览器内运行的网页朗读扩展，支持原页面逐句高亮，内置 CPU 版 Paradee，可选用 WebGPU 运行 Kokoro。
- [RHVoice](https://github.com/RHVoice/RHVoice) - 多语言语音合成器，可接入 NVDA、Speech Dispatcher、SAPI5 和 Android TTS（音色许可各异）。
- [VOICEVOX ENGINE](https://github.com/VOICEVOX/voicevox_engine) - 供 VOICEVOX 编辑器使用的本地日语语音合成 HTTP 引擎（代码可按 LGPL-3.0 使用，音色许可各异）。
- [mlx-audio](https://github.com/Neywa-Labs/mlx-audio) - Apple Silicon 上的 MLX 库，通过 OpenAI 兼容 API 服务和网页界面运行 TTS、STT 与语音转换模型。
- [Kokoro-FastAPI](https://github.com/remsky/Kokoro-FastAPI) - 面向 Kokoro-82M 的 Docker 化 OpenAI 兼容 `/v1/audio/speech` 服务，在 GHCR 发布 CPU、CUDA 与 ROCm 镜像，并对模型下载做哈希校验。
- [Chatterbox TTS Server](https://github.com/devnen/Chatterbox-TTS-Server) - 围绕 Chatterbox 系列的自托管 Web UI 与 OpenAI 兼容 API，支持 23 语言的 Multilingual 模型以及带副语言标签的 350M Turbo 模型。
- [ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) - 通过可插拔 TTS 引擎把 EPUB、PDF 和文本转换为分章 M4B 有声书，提供 GUI、命令行与 Docker 入口，可选声音克隆。
- [Audiblez](https://github.com/santinic/audiblez) - 可 pip 安装的 EPUB 转 M4B 有声书工具，基于 Kokoro-82M，v4 提供图形界面并可选 CUDA 加速。
- [Speech Note (dsnote)](https://github.com/mkiol/dsnote) - 面向 Linux 与 Sailfish OS 的离线语音转写、语音合成与翻译桌面应用，以 `net.mkiol.SpeechNote` Flatpak 分发，支持 Coqui、Parler-TTS、F5-TTS 与 Qwen3-TTS 引擎。
- [Voice-Pro](https://github.com/abus-aikorea/voice-pro) - 用于多语种配音与翻译的 Gradio WebUI，整合 Whisper 转写、Demucs 分离，以及 Edge-TTS、Kokoro、F5-TTS、CosyVoice、VoxCPM2 等合成与克隆引擎。
- [phoonnx](https://github.com/TigreGotico/phoonnx) - Python 端 ONNX TTS 语音运行时，可加载多个生态的语音模型，并提供构建和训练自定义语音包的配套工具。
- [VoiceStudio](https://github.com/debpalash/VoiceStudio) - 本地优先的语音工作室应用，通过可下载模型包提供声音克隆、音色设计、配音、听写、转写和有声书生成；仓库代码采用 AGPL-3.0，第三方模型仍适用各自条款。
- [Fish MCP](https://github.com/AceDataCloud/FishMCP) - 采用 MIT 许可的 Python MCP 服务端，可查询 Fish 音色、提交语音合成并回查任务结果，需调用 Ace Data Cloud 按量计费接口。

### TTS > 文本前端（G2P/文本归一化）

- [eSpeak NG](https://github.com/espeak-ng/espeak-ng) - 支持 100+ 种语言的紧凑共振峰合成器，常用作神经 TTS 的音素化后端。
- [phonemizer](https://github.com/bootphon/phonemizer) - 多语言文本转音素 Python 库，支持 eSpeak、Festival 等后端。
- [WeTextProcessing](https://github.com/wenet-e2e/WeTextProcessing) - 基于 WFST 的文本归一化与逆文本归一化（中文/英文/日文）。
- [NeMo Text Processing](https://github.com/NVIDIA/NeMo-text-processing) - NVIDIA 基于 WFST 的文本归一化与逆文本归一化工具，服务 ASR 与 TTS。
- [Misaki](https://github.com/hexgrad/misaki) - 为 Kokoro TTS 设计的字素转音素工具，提供按语言区分的音素转换。
- [RenikudPlus](https://github.com/maxmelichov/RenikudPlus) - 希伯来语文本前端，支持带重音标记的 IPA 和可选元音符号。
- [yomi](https://github.com/hdae/yomi) - 可在浏览器本地运行的 TypeScript 日语字素转音素前端，可输出音高重音位置和重音短语边界。
- [dizione](https://github.com/n4ze3m/dizione) - 结合发音词典、文本规则和小模型的英语音素转换工具，可处理词典未收录的词。
- [pyopenjtalk-plus](https://github.com/tsukumijima/pyopenjtalk-plus) - 基于 Open JTalk 的 Python 日语文本前端，支持音素转换和音高重音分析，提供改进的词典及预编译安装包。
- [Libtashkeel](https://github.com/mush42/libtashkeel) - 为阿拉伯语文本恢复元音及其他附加符号的 Rust 库和命令行工具，提供 Python 绑定用于文本预处理。
- [SEA-G2P](https://github.com/pnnbao97/sea-g2p) - 基于 Rust 的文本转音素工具，覆盖越南语、泰语和印尼语并支持英语混读，提供 Python 与 C 接口，也是 VieNeu-TTS 的音素前端。
- [CharsiuG2P](https://github.com/lingjzhu/CharsiuG2P) - 基于 ByT5 的多语种 G2P，通过 Hugging Face 检查点 `charsiu/g2p_multilingual_byT5_tiny_16_layers_100` 覆盖 100 种语言；README 明确提示其乌兹别克语词典有误。
- [Epitran](https://github.com/dmort27/epitran) - 基于规则的文字转 IPA 音标库，包含多种语言（含低资源语言）的映射表；中文与粤语需另配 CC-CEDICT/CC-Canto 词典，因授权限制不随包分发。
- [num2words](https://github.com/savoirfairelinux/num2words) - 用于 TTS 文本规整的数字转写库，可通过 Python API 或 `num2words` 命令转换基数词、序数词和小数；最新版本为 0.5.14（2024 年 12 月）。
- [pypinyin](https://github.com/mozillazg/python-pinyin) - 汉字转拼音工具，按词组选择读音以消解多音字，并支持注音与威妥玛拼音，常用于为普通话 TTS 前端准备文本。
- [MisakiSwift](https://github.com/mlalma/MisakiSwift) - Misaki 英文 G2P 转换器的 Swift 实现，为 Kokoro TTS 模型生成音标表示。

## 自动语音识别 ASR

### ASR > 基础模型

- [Whisper](https://github.com/openai/whisper) - 通用 ASR 基础模型，支持多语言和翻译能力.
- [Canary-1B-v2](https://huggingface.co/nvidia/canary-1b-v2) - NVIDIA 官方多语言 ASR + 语音翻译基础模型，支持词级时间戳与语言识别。
- [SenseVoice](https://github.com/QwenAudio/SenseVoice) - 语音基础模型，支持多语言 ASR、语种识别、情感识别与音频事件检测，并强调低延迟推理。
- [Kaldi](https://github.com/kaldi-asr/kaldi) - 经典 ASR 工具箱，学术/工业生态丰富.
- [WeNet](https://github.com/wenet-e2e/wenet) - 面向生产的端到端 ASR 工具箱，覆盖流式/非流式配方.
- [Vosk](https://github.com/alphacep/vosk-api) - 支持多语模型和流式识别的离线 ASR 接口（接口代码：Apache-2.0；模型条款各不相同）。
- [Voxtral Mini 3B](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) - Mistral 开源音频语言模型，支持多语言转写、翻译、长音频理解与语音驱动的 function calling。
- [VibeVoice-ASR](https://huggingface.co/microsoft/VibeVoice-ASR) - Microsoft 长音频语音识别模型，支持结构化的 Who/When/What 转写、多语言和自定义上下文。
- [FireRedASR2S](https://github.com/FireRedTeam/FireRedASR2S) - 一体化 ASR 系统，公开 ASR、VAD、语种识别与标点模块，提供可下载权重并覆盖多种中文方言/口音。
- [FireRedASR](https://github.com/FireRedTeam/FireRedASR) - 工业级普通话、中文方言与英语 ASR 模型（AED 与 LLM 两种结构），并支持歌词识别。
- [Distil-Whisper](https://github.com/huggingface/distil-whisper) - Whisper 蒸馏版本，速度约快 6 倍、体积减半，WER 差距在 1% 以内。
- [Oruk Fourier 2B](https://huggingface.co/oruk/oruk-fourier-2b) - 2B 参数英语语音识别开放权重模型（Qwen3-ASR 架构，CC BY-NC 4.0），在 Open ASR v1.16.3 上取得 5.52% 平均 WER，提供 BF16、GGUF、ONNX 与 MLX 权重。
- [Granite Speech 4.1 2B Plus](https://huggingface.co/ibm-granite/granite-speech-4.1-2b-plus) - 支持通过提示词切换带说话人标签的转写或词级时间戳（权重为 Apache-2.0）。
- [Canary-Qwen-2.5B](https://huggingface.co/nvidia/canary-qwen-2.5b) - NVIDIA 语音增强语言模型，将 FastConformer 编码器与 Qwen 解码器结合用于英语转写，并提供 NeMo 推理代码。
- [MMS-1B-all](https://huggingface.co/facebook/mms-1b-all) - Meta 的 1B 参数 MMS Wav2Vec2 ASR 检查点，通过切换各语言适配器覆盖 1162 种语言（权重 CC-BY-NC 4.0）。
- [Granite Speech 5.0](https://huggingface.co/ibm-granite/granite-speech-5.0-2b) - IBM 语音模型系列，包含面向 ASR、双向语音翻译和关键词偏置的 2B 语音语言模型，以及覆盖七种语言的 470M 非自回归 TurboCTC 模型。主权重采用 Apache-2.0，独立的 470M TurboCTC-NC 变体采用 CC-BY-NC-SA-4.0。
- [MiMo-V2.5-ASR](https://github.com/XiaomiMiMo/MiMo-V2.5-ASR) - 端到端 ASR 模型，面向普通话、英语、中文方言、中英混合、歌词以及噪声或多说话人语音。
- [Hojo-ASR](https://github.com/HojoAI/Hojo-ASR) - 对话语音识别模型，采用 encoder-adapter-LLM 架构和 Qwen3 解码器，支持普通话、英语、粤语和四川话。
- [Fun-ASR](https://github.com/QwenAudio/Fun-ASR) - 通义实验室端到端 ASR 系列，包含面向中英日及中文方言口音的 Fun-ASR-Nano-2512，以及覆盖 31 种语言的 800M 参数 Fun-ASR-MLT-Nano-2512 检查点，并集成 FunASR 服务。
- [MedASR](https://github.com/Google-Health/medasr) - 面向医疗听写的医疗领域自动语音识别模型；仓库代码采用 Apache-2.0，受限访问的 `google/medasr` 权重适用 Health AI Developer Foundations License。
- [GLM-ASR](https://github.com/zai-org/GLM-ASR) - GLM-ASR 官方仓库，提供 1.5B 参数的 GLM-ASR-Nano-2512 模型，支持中英文识别，并增强粤语、方言和低音量音频处理；仓库代码采用 Apache-2.0，Hugging Face 权重采用 MIT。
- [CrisperWhisper 2.0](https://github.com/nyrahealth/CrisperWhisper) - 可控逐字稿与整理稿英语/德语 ASR，支持词级时间戳和 verbatimize 任务，发布 small、medium、large、turbo 权重；推理代码为 MIT，模型权重及生成结果受 nyra health Non-Commercial Research License 非商业限制。
- [Omi Med STT v1](https://huggingface.co/omi-health/omi-med-stt-v1) - 基于 Parakeet TDT 0.6B v2 的 0.6B 级英语医疗 ASR 模型，面向本地临床听写与用药核对，提供 MIT 运行时（0.2.1）及 CUDA、CPU、Mac 可用的 NeMo、MLX、GGUF 权重；权重为 CC-BY-4.0，训练语料和封存评测集未公开发布。
- [EkaCare Parrotlet-a-en-5b](https://huggingface.co/ekacare/parrotlet-a-en-5b) - 面向印度医疗场景的受限访问 MIT 英语医疗 ASR 模型，组合 Whisper-large-v3 编码器与 MedGemma-4B 解码器，支持 30 秒以内的 16 kHz 短音频；附带建模代码为 MIT，训练数据未发布，可与 Eka 的 MIT 评测数据集配合使用。

### ASR > 实时/流式

- [Earlybird](https://github.com/sahilmahendrakar/earlybird) - 基于截断音频训练的轻量英语流式识别模型，可预测尚未说完的词并给出置信度（代码与权重均为 MIT）。
- [Kyutai Hibiki](https://github.com/kyutai-labs/hibiki) - 流式语音到语音翻译（S2ST）系统.
- [Hibiki-Zero](https://github.com/kyutai-labs/hibiki-zero) - 将法语、西班牙语、葡萄牙语和德语实时译为英语，支持音色迁移并输出文本（代码为 MIT，模型权重为 CC BY-NC-SA 4.0）。
- [NAST-S2x](https://github.com/ictnlp/NAST-S2x) - 非自回归端到端同时同传模型（S2S & S2T）。
- [SimulStreaming](https://github.com/ufal/SimulStreaming) - 基于 Whisper 的增量转写与翻译，可选接入 EuroLLM 翻译；为 [WhisperStreaming](https://github.com/ufal/whisper_streaming) 的后续项目。
- [sherpa](https://github.com/k2-fsa/sherpa) - 流式 ASR 推理/服务框架（PyTorch，部署友好）。
- [Nemotron Speech ASR (weights)](https://huggingface.co/nvidia/nemotron-speech-streaming-en-0.6b) - 超低延迟流式 ASR 权重。
- [StreamSpeech](https://github.com/ictnlp/StreamSpeech) - “All-in-One” 流式模型：ASR+ST+TTS（同声传译方向）。
- [RealtimeSTT](https://github.com/KoljaB/RealtimeSTT) - 低延迟语音转文字库，内置 VAD、唤醒词激活与即时转写。
- [WhisperLive](https://github.com/collabora/WhisperLive) - 近实时 Whisper 转写服务端与客户端，支持 faster-whisper / TensorRT 后端。
- [Voxtral Mini 4B Realtime](https://huggingface.co/mistralai/Voxtral-Mini-4B-Realtime-2602) - 支持 13 种语言的原生流式转写模型，解码延迟可配置（权重为 Apache-2.0）。
- [Hikari](https://github.com/sbintuitions/hikari) - 支持英语流式转写，以及英译日、德、俄和日译英的同声语音到文本翻译。
- [sys2txt](https://github.com/Joe-Heffer/sys2txt) - 通过 PulseAudio 或 PipeWire 捕获 Linux 系统音频并用本地 Whisper 转写的命令行工具，支持一次性或分段转写。
- [Nemotron 3.5 ASR Streaming 0.6B](https://huggingface.co/nvidia/nemotron-3.5-asr-streaming-0.6b) - 带缓存的 RNN-T 流式语音识别模型，32 个语言区域可直接转写，另有 8 个需微调（权重为 OpenMDW-1.1）。
- [Kyutai STT](https://huggingface.co/kyutai/stt-1b-en_fr) - 流式语音转写模型系列：1B 英法双语模型延迟 0.5 秒，另有 2.6B 英语模型，基于 Mimi 音频 token 与语义 VAD。
- [Vexa](https://github.com/Vexa-ai/vexa) - Apache-2.0 的会议转写 API，机器人可加入 Google Meet、Microsoft Teams 与 Zoom，并通过 WebSocket 推送转写；ASR 与 LLM 模型均由部署方自备（v0.12.28，2026-10-09）。
- [voxtral-mini-realtime-rs](https://github.com/TrevorS/voxtral-mini-realtime-rs) - Mistral Voxtral Mini 4B Realtime 模型的纯 Rust 实现，支持流式语音识别和文本转语音，提供原生与浏览器/WebAssembly 构建并使用转换后的 GGUF 权重；代码及提供的权重采用 Apache-2.0。
- [Typhoon ASR Edge Streaming](https://huggingface.co/typhoon-ai/typhoon-asr-edge-streaming) - 33M 参数泰语 FastConformer 流式 ASR，采用混合 TDT/CTC 输出头，支持 0.48 秒、0.96 秒和全上下文注意力模式、解码时关键词增强及面向 CPU 的 Rust 流式推理引擎；权重为 CC-BY-SA-4.0 并受 OpenTyphoon 条款约束，配套代码为 Apache-2.0。

### ASR > 端侧优化

- [whisper.cpp](https://github.com/ggml-org/whisper.cpp) - C/C++ 端侧 Whisper 推理，CPU/Metal 支持，含实时麦克风示例.
- [Argmax Open-Source SDK (WhisperKit)](https://github.com/argmaxinc/argmax-oss-swift) - 面向 Apple Silicon 的端侧 SDK，提供 WhisperKit 转写与流式推理、SpeakerKit 说话人分离与 TTSKit 语音合成（CoreML）。
- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) - 端侧/离线/流式 ASR+TTS+VAD+增强一体化（ONNX，无需联网）。
- [sherpa-ncnn](https://github.com/k2-fsa/sherpa-ncnn) - 端侧实时 ASR + VAD + TTS（ncnn，移动端友好，无需联网）。
- [Moonshine](https://github.com/moonshine-ai/moonshine) - 面向端侧设备优化的语音识别模型与工具（识别代码与权重默认 MIT；部分旧版非英语非流式权重另有限制）。
- [speech.cpp](https://github.com/nyosegawa/speech.cpp) - 基于 C++/ggml 的 MIT 许可本地运行时，支持 CPU、Metal 与 Vulkan 上的 TTS、ASR、VAD、说话人分离和增强，并提供 OpenAI 兼容服务；具体模型条款另行核对。
- [NeMo-Speech.cpp](https://github.com/NVIDIA/NeMo-Speech.cpp) - 原生 C++ 推理运行时，可在本地运行受支持的 Nemotron 和 Parakeet 语音模型。
- [Handy](https://github.com/cjpais/Handy) - 支持 Windows、macOS 和 Linux 的离线桌面听写应用，可将转写结果输入当前文本框。
- [FluidAudio](https://github.com/FluidInference/FluidAudio) - 面向 Apple 设备的 Swift 和 Core ML 工具包，支持端侧转写、语音活动检测和说话人分段。
- [Google AI Edge Gallery / LiteRT Speech](https://github.com/google-ai-edge/gallery)（[LiteRT](https://github.com/google-ai-edge/LiteRT)，[语音样例](https://github.com/google-ai-edge/litert-samples)）- 面向端侧的语音演示与运行时，覆盖 Parakeet、PocketTTS、Kokoro、Phonon 等 ASR/TTS bundle；Gallery/LiteRT 代码为 Apache-2.0，各模型 bundle 仍按自身条款执行。
- [Myna](https://github.com/canonical/myna) - Ubuntu 桌面语音听写技术预览，支持快捷键输入和本地 Whisper、Parakeet 或 FunASR 引擎。
- [Transcriptor](https://github.com/shimadachi/transcriptor) - 本地桌面录音与转写工具，支持说话人分段、词级时间戳和本地语言模型摘要（代码为 MIT）。
- [Hush (khawkins98)](https://github.com/khawkins98/Hush) - 本地按键听写与会议转写工具，macOS 可同时采集麦克风和系统音频（上游称 Apache-2.0 许可仍待最终确认）。
- [OSTT](https://github.com/kristoferlund/ostt) - 面向 Linux 和 macOS 的终端听写工具，支持本地 Parakeet 或 Whisper，并可配置转写结果的输出位置。
- [CrispASR](https://github.com/CrispStrobe/CrispASR) - 基于 whisper.cpp 分支的 C++ ggml 运行时，用单一二进制运行 Whisper、Parakeet、Canary、Voxtral、Qwen3 等 ASR 后端，并可编译为 WebAssembly；v0.8.59 于 2026-12-11 发布（代码 MIT）。
- [Transformers.js](https://github.com/huggingface/transformers.js) - 在浏览器中通过 ONNX Runtime WebAssembly/WebGPU 运行 Transformers 模型的 JavaScript 库，包含自动语音识别流水线；v4.3.2 于 2026-10-28 发布（Apache-2.0）。
- [PocketSphinx](https://github.com/cmusphinx/pocketsphinx) - 紧凑的 C 语音识别器，提供识别、实时与对齐模式，适合资源受限设备；v5.1.1 于 2026-06-06 发布（BSD-2-Clause）。
- [text-processing-rs](https://github.com/FluidInference/text-processing-rs) - NVIDIA NeMo Text Processing 的 Rust 移植，用于逆文本归一化与文本归一化；可选 NeMo WFST 语法在 en、de、es、fr、hi、ja、zh 上与 NeMo 输出一致；v0.3.5 于 2026-12-12 发布（Apache-2.0）。
- [Buzz](https://github.com/chidiwilliams/buzz) - 离线桌面 Whisper 转写应用，可导出 SRT 与 VTT 字幕，并支持麦克风实时输入（v1.4.5，MIT）。
- [OpenWhispr](https://github.com/OpenWhispr/openwhispr) - 跨平台语音转文字应用，支持本地 Parakeet 或 Whisper 模型、自带密钥的云端模型与会议转写（代码 MIT）。
- [FluidVoice](https://github.com/altic-dev/FluidVoice) - macOS 听写应用，提供端侧 Fluid Speech Pro/Mini 模型、本地文本清理与可检索的会议记录（代码 GPL-3.0；Pro 权重 CC-BY-4.0）。
- [voxtype](https://github.com/peteonrails/voxtype) - 面向 Wayland 合成器的 MIT 按键说话听写工具，可在九个本地引擎间切换，包括 Cohere Transcribe、Parakeet、Whisper 和 Moonshine（v1.3.2，2026-11-28）。
- [Meetily](https://github.com/Zackriya-Solutions/meetily) - MIT 的本地优先会议助手，支持 Windows 与 macOS，实时转写并用本地 Ollama 模型生成纪要；说话人识别属于付费 PRO 功能（v0.5.0，2026-11-14）。
- [whisper.rn](https://github.com/mybigday/whisper.rn) - whisper.cpp 的 MIT React Native 绑定，提供 RealtimeTranscriber、iOS Core ML 与 Android Hexagon NPU 路径，并集成 Silero 或 FireRedVAD 语音活动检测（v0.7.4，2026-08-27）。
- [VoiceInk](https://github.com/Beingpax/VoiceInk) - macOS 原生本地听写应用，可使用 whisper.cpp、FluidAudio/Parakeet 和 TranscribeCpp 等引擎。源代码采用 GPL-3.0，项目网站另行提供商业预编译版本，第三方本地模型保留各自条款。
- [tinyasr](https://github.com/dkaraush/tinyasr) - Rust 运行时与一组 INT4 量化 Zipformer 流式 ASR 模型，覆盖 75 种语言及文字变体，支持流式与二遍解码以及 WebAssembly。代码和模型文件采用 GPL-3.0-or-later；INT4 权重于 2026 年 12 月发布于 Hugging Face。
- [VibeASR.cpp](https://github.com/microsoft/VibeASR.cpp) - VibeVoice-ASR-BitNet 的官方 C++/ggml 推理运行时，采用 I8_S VAE 与 I2_S LM 量化实现多语言 CPU 识别。
- [transcribe.cpp](https://github.com/handy-computer/transcribe.cpp) - C/C++ 语音转写推理库，通过 ggml 运行多种 GGUF 模型系列，支持 Metal、Vulkan、CUDA 和 CPU 后端以及流式与批量模式。
- [Chaplin](https://github.com/amanvirparhar/chaplin) - 本地实时视觉语音识别工具，通过外部 Auto-AVSR LRS3 模型读取唇语并输出识别文本（MIT 代码）。
- [speech-android](https://github.com/soniqo/speech-android) - 基于 ONNX Runtime 与 speech-core 的 Android 端侧语音 SDK，支持流式 ASR、可选 TDT 模型、TTS、VAD 与降噪，覆盖 25 种欧洲语言。
- [Cactus](https://github.com/cactus-compute/cactus) - 本地文本、语音和视觉模型推理框架，支持工具调用、转写与微调，并包含支持七种语言、词级时间戳与语音嵌入的 Whistle 语音模型。
- [parakeet-rs](https://github.com/altunenes/parakeet-rs) - 面向本地 NVIDIA Parakeet 语音识别和说话人分离的 Rust 工具包，支持 ONNX Runtime 或纯 Rust burn 后端；模型需从 NVIDIA 仓库单独下载，工具包代码采用 MIT OR Apache-2.0。
- [VoxNexus-ASR-v1](https://github.com/VoxNexusAI/voxnexus-asr-bench) - 紧凑双语流式 ASR 模型家族，包含 24M 英语和 28M 普通话 Zipformer 转导模型，支持 0.96 秒因果流式与离线识别，并提供由 47 个公开测试集构建的 Open VN 可复现基准；仓库代码为 Apache-2.0，权重采用 VoxNexus ASR Community License 1.0 且 HF 访问需授权，Open VN 不再分发原始音频。

### ASR > 多语言

- [Whisper-small Cantonese W500](https://huggingface.co/cantonese-asr-lab/whisper-small-cantonese-w500-adaptive) - 粤语语音识别微调权重，论文分别报告朗读和自发对话结果（权重：Apache-2.0；下载需经 Hugging Face 授权流程）。
- [Omnilingual ASR](https://github.com/facebookresearch/omnilingual-asr) - 面向 1600+ 语种的开源多语言 ASR 框架，提供 CTC/LLM-ASR 模型与推理工具。
- [Parakeet-TDT-0.6B-v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) - 面向 25 种欧洲语言的官方多语种语音转文本模型，支持自动语种识别与时间戳输出。
- [Qwen3-ASR](https://github.com/QwenLM/Qwen3-ASR) - 面向 52 种语言与方言的开源多语言 ASR 模型，支持语种识别、强制对齐，以及流式与离线统一推理。
- [OWSM-CTC v4](https://huggingface.co/espnet/owsm_ctc_v4_1B) - 官方 open Whisper-style encoder-only 多语言 ASR 模型，采用非自回归 CTC 解码，并支持 ST/LID。
- [SeamlessM4T](https://github.com/facebookresearch/seamless_communication) - 多语言多模态翻译模型，支持语音到文本和语音到语音.
- [sherpa-onnx omnilingual ASR](https://huggingface.co/csukuangfj2/sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-v2-2026-02-05) - sherpa-onnx 1600+ 语种 ASR 权重（端侧/离线推理）。

多语言 ASR 基础模型请参见上方的 Whisper 与 Vosk。
- [Dolphin](https://github.com/DataoceanAI/Dolphin) - 多语言多任务 ASR 模型，侧重东方语言与中国方言。
- [GigaAM Multilingual](https://huggingface.co/ai-sage/GigaAM-Multilingual) - 基于 Conformer-CTC 的语音识别模型族，含 220M 与 600M 版本，在俄语、哈萨克语、吉尔吉斯语和乌兹别克语上提供评测（权重为 MIT）。
- [GigaAM Multilingual v2](https://huggingface.co/ai-sage/GigaAM-Multilingual-v2) - 覆盖 21 种语言的 776M RNN-T 语音识别模型，支持全上下文和流式识别，可输出原始或格式化转写（权重为 MIT）。
- [ufakzeka-kulak](https://github.com/ufakai/ufakzeka-kulak) - 小型土耳其语识别模型，支持 CPU 离线推理和 NeMo、ONNX、GGUF、MLX 格式。
- [ReazonSpeech](https://github.com/reazon-research/ReazonSpeech) - 日语识别工具和预训练模型，支持 sherpa-onnx、NeMo 和 ESPnet。
- [PhoWhisper](https://github.com/VinAIResearch/PhoWhisper) - 基于 Whisper 微调的越南语语音识别模型，训练语音覆盖多种越南语口音。
- [NavAI Whisper Small Uzbek](https://huggingface.co/navai-uz/whisper-small-uzbek) - 基于 Whisper Small 微调，使用人工转写语音训练，输出拉丁字母书写的乌兹别克语文本（权重为 Apache-2.0）。
- [BuzzASR](https://github.com/lemn-lab/buzzasr-code) - 覆盖 FLEURS 102 种语言的 Whisper large-v3 单语微调模型集合，并提供训练与评测代码。
- [Klang Pianissimo](https://klang.ai/pianissimo/) - 面向瑞典语、丹麦语和挪威语（书面挪威语与新挪威语）的 Parakeet v3 微调模型，支持词级时间戳（所列权重：CC BY 4.0）。
- [Cohere Transcribe 2 / 2 Nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0)（[Nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano)）- Cohere Labs 的 14 语言 ASR 模型，提供 2B 与 0.5B 版本，支持词级时间戳和自动语言识别（权重为 Apache-2.0）。
- [Breeze-ASR-26 (Taigi)](https://huggingface.co/MediaTek-Research/Breeze-ASR-26) - 基于 Whisper-large-v2 微调的台湾闽南语 ASR 模型，使用约 1 万小时合成台语语音训练，输出中文汉字转写（权重 Apache-2.0）。
- [Breeze-ASR-25](https://huggingface.co/MediaTek-Research/Breeze-ASR-25) - 基于 Whisper-large-v2 微调，面向台湾国语与中英混说场景，并增强时间戳对齐以便字幕生成（权重 Apache-2.0；代码 MIT）。
- [MMS-LID-256](https://huggingface.co/facebook/mms-lid-256) - MMS 语种识别检查点，输出 256 个语种类别，由 1B 参数 MMS Wav2Vec2 模型微调（CC-BY-NC 4.0）。
- [VoxLingua107 ECAPA LID](https://huggingface.co/speechbrain/lang-id-voxlingua107-ecapa) - SpeechBrain 的 ECAPA-TDNN 口语语种分类器，覆盖 107 种语言，在 VoxLingua107 开发集上错误率为 6.7%（Apache-2.0）。
- [IndicConformer](https://github.com/AI4Bharat/IndicConformerASR) - AI4Bharat 的 600M 参数混合 RNNT IndicConformer，覆盖印度全部 22 种官方语言，代码与权重均为 MIT 许可。
- [Cohere Transcribe Arabic](https://huggingface.co/CohereLabs/cohere-transcribe-arabic-07-2026) - Cohere Labs 的 Apache-2.0 阿拉伯语/英语 ASR 检查点，由 cohere-transcribe-03-2026 微调，带有 `arabic-dialect` 元数据标签；下载需申请访问。
- [Thonburian Whisper](https://github.com/biodatlab/thonburian-whisper) - 泰语 Whisper 微调模型，训练数据包括 Common Voice 13、Gowajee、Thai Elderly Speech 与 Thai Dialect 语料，代码 MIT、权重 Apache-2.0。
- [SunflowerASR 51 African Languages](https://huggingface.co/Sunbird/SunflowerASR-51-african-languages) - Sunbird 的 Apache-2.0 ASR 检查点，覆盖 51 种非洲语言，以 safetensors 格式发布并需申请访问。
- [gipformer](https://github.com/ggroup-ai-lab/gipformer) - 68M 参数的 Zipformer-RNNT 越南语 ASR 系列（gipformer 与 gipformer1.5），面向电话场景与端侧使用，权重以 MIT 发布在 Hugging Face（2026-09-17）。
- [Haas-ASR](https://github.com/third-intelligence/Haas-ASR) - 日语 FastConformer-TDT 识别器，作者报告在五个日语测试集上加权严格 CER 为 6.12%、RTFx 为 3,236，推理代码与权重均为 Apache-2.0（2026-10-30）。
- [Audar-ASR-V1](https://github.com/AudarAI/Audar-ASR-V1) - 阿拉伯语优先的生成式 ASR 系列，包含 0.78B 实时/端侧 Flash 与 2.35B Turbo 模型，覆盖现代标准阿拉伯语、主要方言、阿英混说及英语，支持 Transformers、GGUF/llama.cpp 与 vLLM（代码 Apache-2.0；模型许可独立）。
- [QwenCleo-ASR](https://github.com/MohammedAly22/QwenCleo-ASR) - 基于 Qwen3-ASR 构建的埃及阿拉伯语与阿拉伯语-英语语码转换 ASR 模型，Hugging Face 权重采用 Apache-2.0。
- [Ethio-ASR Multilingual 600M](https://huggingface.co/badrex/Ethio-ASR-multilingual-600M) - 基于 w2v-BERT 2.0 的语音模型，面向阿姆哈拉语、提格里尼亚语、奥罗莫语、锡达莫语与沃莱塔语的联合 ASR 和语种识别（CC-BY-4.0）。

### ASR > VAD 与语音活动检测

- [inaSpeechSegmenter](https://github.com/ina-foss/inaSpeechSegmenter) - 面向 VAD 与媒体音频切分的 CNN 语音/音乐/噪声分段工具。
- [Silero VAD](https://github.com/snakers4/silero-vad) - 轻量高质量 VAD（PyTorch/ONNX），适合流式切分（含 v5 版本）。
- [WebRTC VAD](https://github.com/wiseman/py-webrtcvad) - 经典高性能 VAD（WebRTC 实现），适合端侧/流式切分.
- [Frame-VAD Multilingual MarbleNet v2.0](https://huggingface.co/nvidia/Frame_VAD_Multilingual_MarbleNet_v2.0) - NVIDIA 的语音活动检测模型，以 20 毫秒为一帧输出语音概率，支持 PyTorch 推理和 ONNX 导出（权重采用 NVIDIA Open Model License）。
- [extract-speech](https://github.com/RustedBytes/extract-speech) - Rust 库和可选命令行工具，支持多种 VAD 模型，可定位语音区间并导出纯语音片段（代码声明为 MIT AND Apache-2.0，模型许可各异）。
- [Brouhaha](https://huggingface.co/pyannote/brouhaha) - 联合估计语音活动、语音信噪比和 C50 房间清晰度（OpenRAIL 权重需接受访问条件）。
- [FireRedVAD](https://github.com/FireRedTeam/FireRedVAD) - 独立发布的 DFSMN 语音活动与音频事件检测器，含模型权重，支持流式/非流式 VAD 及语音、歌声、音乐检测（代码与权重均为 Apache-2.0）。
- [@ricky0123/vad](https://github.com/ricky0123/vad) - 浏览器与 Node 端 VAD 包，通过 ONNX Runtime Web/Node 运行 Silero VAD 并回调语音段；vad-web v0.0.31 于 2026-09-12 发布（代码 ISC；Silero VAD 权重 MIT）。
- [auditok](https://github.com/amsehili/auditok) - 轻量音频活动检测库，通过能量阈值将音频流切分为事件，并可选用 WebRTC VAD 针对语音检测（v0.5.2，MIT）。

### ASR > 唤醒词/关键词检测

- [openWakeWord](https://github.com/dscripka/openWakeWord) - 唤醒词与短语检测框架，提供预训练模型并支持自定义训练（代码：Apache-2.0；随附权重：CC BY-NC-SA 4.0）。
- [microWakeWord](https://github.com/OHF-Voice/micro-wake-word) - 面向资源受限微控制器的端侧唤醒词训练工具，支持与 ESPHome 集成。
- [Rustpotter](https://github.com/GiviMAD/rustpotter) - Rust 唤醒词检测库，支持与参考录音匹配，也可训练自定义神经网络分类器（代码为 Apache-2.0）。
- [ESP-SR](https://github.com/espressif/esp-sr) - 乐鑫端侧语音框架，包含 WakeNet 唤醒词、MultiNet 命令词识别与 VADNet；ESP-SR 2.6.2 于 2026-11-11 发布到 ESP 组件仓库（ESPRESSIF MIT 许可，授权范围限定于乐鑫产品）。
- [WeKws](https://github.com/wenet-e2e/wekws) - WeNet 的端到端关键词唤醒工具包，面向 IoT 设备流式唤醒词检测，提供单唤醒词、多唤醒词、可定制与个性化配方（Apache-2.0）。
- [nanowakeword](https://github.com/arcosoph/nanowakeword) - Apache-2.0 框架，可从 Raspberry Pi Zero 级设备到服务器训练并部署自定义唤醒词模型，提供可选 DNN/CNN 结构与训练 Colab（v3.0.1，2026-08-28）。
- [Keyword Transformer](https://github.com/ARM-software/keyword-transformer) - ARM 官方的 Keyword Transformer 实现，提供 KWT 模型与关键词检测训练、评测代码（代码 Apache-2.0；预训练权重另行判断）。
- [kws_streaming](https://github.com/google-research/google-research/tree/master/kws_streaming) - TensorFlow/Keras 流式封装、层与模型脚本，用于训练关键词唤醒网络并转换为移动端有状态流式推理。仓库代码为 Apache-2.0；未发布独立预训练检查点。
- [MM-KWS](https://github.com/aizhiqi-work/MM-KWS) - Interspeech 2024 多模态文本与语音提示的多语言自定义关键词检测官方实现（代码 Apache-2.0；关联 WenetSpeech 派生数据另有限制）。
- [wakeword-forge](https://github.com/H-Ali13381/wakeword-forge) - 本地唤醒词训练工具，支持录制、TTS 增强与浏览器面板以构建自定义 ONNX 检测器（代码 Apache-2.0；不提供固定预训练唤醒词模型）。
- [onnx-wakeword](https://github.com/voicute/onnx-wakeword) - 面向桌面、移动端、浏览器与嵌入式目标的离线 ONNX/TFLite 唤醒词与关键词检测推理运行时（代码 MIT；演示模型包另行托管）。

### ASR > 说话人分离与 Diarization

- [pyannote-audio](https://github.com/pyannote/pyannote-audio) - 用 Python 标注谁在何时说话，可检测语音活动、说话人切换和语音重叠。
- [diart](https://github.com/juanmc2005/diart) - 随音频流实时标注说话人。
- [simple_diarizer](https://github.com/cvqluu/simple_diarizer) - 用预训练的语音检测和说话人嵌入模型，为音频文件标注说话人时间段（GPL-3.0）。
- [diarize](https://github.com/notch-up/diarize) - 在 CPU 上用 ONNX 标注说话人。每段只标一人，不处理多人同时说话。
- [3D-Speaker / CAM++](https://github.com/modelscope/3D-Speaker) - 提供说话人分段示例和 CAM++、ERes2Net 声纹验证模型，另有单独发布的语音语料库。
- [DiariZen](https://github.com/BUTSpeechFIT/DiariZen) - BUT 开源的说话人分段工具包，基于 Pyannote 3.1，使用 WavLM 驱动的局部端到端神经 diarization，并提供模型剪枝配方。
- [whisper-diarization](https://github.com/MahmoudAshraf97/whisper-diarization) - 用 Whisper 转写录音，并在转写稿里标出每段是谁说的。
- [Streaming Sortformer](https://huggingface.co/nvidia/diar_streaming_sortformer_4spk-v2) - NVIDIA NeMo 流式说话人分段模型（最多 4 人），使用按到达顺序排列的说话人缓存（CC-BY-4.0）。
- [pyannote community-1](https://huggingface.co/pyannote/speaker-diarization-community-1) - 可本地运行的说话人分段流水线，模型权重为 CC BY 4.0；下载前须接受 Hugging Face 的访问条件。
- [Nemotron 3 Diarization](https://huggingface.co/nvidia/Nemotron-3-Diarization) - 支持流式与离线说话人分段，最多区分 8 位说话人（权重为 OpenMDW-1.1）。
- [WhisperDRZ](https://github.com/fluxions-ai/whisperdrz) - 基于 Whisper large-v3 微调，输出带说话人标签和词级时间戳的转写，并标注非语音事件（代码与权重均为 MIT）。
- [MOSS-Transcribe-Diarize](https://github.com/OpenMOSS/MOSS-Transcribe-Diarize) - 联合完成长音频多语言转写和说话人分段，并输出时间戳（代码与权重均为 Apache-2.0）。
- [Pandemonium](https://github.com/BUTSpeechFIT/Pandemonium) - 输入英语会议录音和已有的说话人分段，输出按说话人标注的带时间戳文本（权重为 CC BY 4.0）。
- [VBx](https://github.com/BUTSpeechFIT/VBx) - 说话人分段参考实现，使用变分贝叶斯隐马尔可夫模型对说话人 x-vector 进行聚类（上游 README 声明 Apache-2.0，仓库无独立许可证文件）。
- [Sommelier](https://github.com/naver-ai/sommelier) - 面向播客与会议的音频流水线，组合 Sortformer 说话人分离、Whisper 系列 ASR（ROVER 投票）与基于 Demucs 的背景音乐去除。
- [aTrain](https://github.com/aTrainTranscription/aTrain) - 基于 faster-whisper 的离线转写 GUI，提供基于 pyannote.audio 的说话人检测模式；v1.5.0 于 2026-12-11 发布（AGPL-3.0）。
- [Sortformer 4spk v1 (offline)](https://huggingface.co/nvidia/diar_sortformer_4spk-v1) - NVIDIA 的 123M 参数离线 Sortformer 说话人分离模型，按到达顺序解决说话人排列问题，最多支持 4 位说话人（权重 CC-BY-NC 4.0）。
- [pyannote/segmentation-3.0](https://huggingface.co/pyannote/segmentation-3.0) - MIT 许可的 pyannote 分割检查点，任务标签覆盖说话人分割、说话人切换与重叠语音检测以及重分割；下载需申请访问。
- [senko](https://github.com/narcotic-sh/senko) - MIT 许可的说话人分离流水线，内置 CAM++ 说话人嵌入与 pyannote segmentation 3.0，在 VoxConverse 上报告 13.5% DER（PyPI 0.2.2）。
- [FASTDIAR](https://github.com/microsoft/fastdiar) - 微软的流式说话人分离器，采用置信度门控在线聚类，固定延迟 960 毫秒；v0.1.0 发布 2.4M、4.6M 与 10.4M 参数检查点（MIT）。
- [speakrs](https://github.com/avencera/speakrs) - Rust 实现的说话人分离（diarization）库，提供命令行与 Python 绑定、RTTM 输出、ONNX 说话人模型，以及 CPU、CUDA 和 CoreML 后端。

### ASR > 说话人验证/识别

- [WeSpeaker](https://github.com/wenet-e2e/wespeaker) - 面向研究与生产的说话人验证、识别与分段工具箱。
- [Resemblyzer](https://github.com/resemble-ai/Resemblyzer) - 提取说话人嵌入以比较与分析声音的 Python 库（上游自 2023 年起无新提交）。
- [TitaNet-Large (NeMo)](https://huggingface.co/nvidia/speakerverification_en_titanet_large) - NVIDIA NeMo 的 TitaNet-Large 英文说话人嵌入检查点，用于说话人确认与说话人分段；模型卡列出 VoxCeleb、Fisher、Switchboard、LibriSpeech 与 SRE 训练数据（权重 CC BY 4.0）。
- [WeSpeaker ResNet34 (pyannote)](https://huggingface.co/pyannote/wespeaker-voxceleb-resnet34-LM) - pyannote.audio 对 WeSpeaker wespeaker-voxceleb-resnet34-LM 说话人嵌入模型的封装，需 pyannote.audio 3.1+，可用于余弦距离说话人比对（权重 CC BY 4.0）。
- [ReDimNet2](https://github.com/PalabraAI/redimnet2) - ReDimNet2 说话人确认官方实现，v1.0.0 GitHub Release 提供 B0–B6 预训练检查点；在 ReDimNet 基础上加入时间池化维度重塑（代码 MIT）。
- [ECAPA-TDNN VoxCeleb (SpeechBrain)](https://huggingface.co/speechbrain/spkrec-ecapa-voxceleb) - 预训练 ECAPA-TDNN 说话人嵌入模型，在 VoxCeleb 1+2 上训练，清洗后的 VoxCeleb1 测试集 EER 为 0.80%（Apache-2.0）。
- [x-vector VoxCeleb (SpeechBrain)](https://huggingface.co/speechbrain/spkrec-xvect-voxceleb) - SpeechBrain 的 x-vector 说话人嵌入检查点（TDNN + 统计池化），在 VoxCeleb 1+2 上训练，VoxCeleb1 测试集 EER 为 3.2%（Apache-2.0）。
- [pyannote/embedding](https://huggingface.co/pyannote/embedding) - pyannote 的说话人嵌入检查点（pytorch_model.bin），在 VoxCeleb 上训练，用于说话人验证与识别；MIT 许可，但需在 Hugging Face 申请访问。
- [BUT Speech SSL Speaker Verification](https://github.com/BUTSpeechFIT/wespeaker_ssl_public) - 自监督 Transformer 说话人验证模型与 WeSpeaker 训练配方的公开发布（代码 Apache-2.0；预训练 checkpoint 另行链接）。
- [CAM++ Vietnamese Speaker Embeddings](https://github.com/hoannh2004/campplus-vi-spk) - 面向越南语的 CAM++ 说话人验证与嵌入模型，提供 PyTorch/ONNX 推理、微调配方与已发布权重（代码与权重 Apache-2.0）。

### ASR > 服务端/部署工具

- [WhisperX](https://github.com/m-bain/whisperX) - Whisper 对齐增强，词级时间戳 + 可选说话人分段。
- [whisper-timestamped](https://github.com/linto-ai/whisper-timestamped) - Whisper 词级时间戳与置信度。
- [faster-whisper](https://github.com/SYSTRAN/faster-whisper) - Whisper 加速推理，CTranslate2 实现，高效部署.
- [speaches](https://github.com/speaches-ai/speaches) - OpenAI API 兼容服务端，支持流式转写/翻译（STT 由 faster-whisper 驱动）。
- [whisper-websocket-server](https://github.com/rpdrewes/whisper-websocket-server) - Whisper WebSocket 语音识别服务，适合端到端语音助手.
- [whisper-cpp-server](https://github.com/litongjava/whisper-cpp-server) - 基于 whisper.cpp 的服务端（C++推理，浏览器展示）。
- [insanely-fast-whisper](https://github.com/Vaibhavs10/insanely-fast-whisper) - 基于 Transformers、批处理与 Flash Attention 的高速 Whisper 转写命令行工具。
- [WhisperLiveKit](https://github.com/QuentinFuxa/WhisperLiveKit) - 可自托管的 WebSocket 流式转写服务，支持可选的说话人分段和翻译。
- [Wyoming Faster Whisper](https://github.com/OHF-Voice/wyoming-faster-whisper) - 通过 Wyoming 协议把 faster-whisper 语音转写提供给 Home Assistant 等客户端的服务端；v3.12.0 于 2026-12-08 发布（MIT）。
- [punct_cap_seg_47_language](https://huggingface.co/1-800-BAD-CODE/punct_cap_seg_47_language) - 面向 47 种语言的标点恢复、大小写还原与句子边界检测 ONNX 模型，配套 punctuators 推理包（Apache-2.0）。
- [Qwen3-ASR Rust](https://github.com/second-state/qwen3_asr_rs) - Qwen3-ASR 的 Rust 本地推理运行时，提供命令行工具和 OpenAI 兼容 HTTP 服务，可直接加载 0.6B 与 1.7B safetensors 模型权重。

### ASR > 强制对齐

- [Montreal Forced Aligner](https://github.com/MontrealCorpusTools/Montreal-Forced-Aligner) - 基于 Kaldi 的命令行强制对齐工具，输出词级与音素级时间戳。
- [ctc-forced-aligner](https://github.com/MahmoudAshraf97/ctc-forced-aligner) - 基于 CTC 强制对齐的文本-语音对齐工具，支持多语言 wav2vec2 / MMS 模型。
- [easyaligner](https://github.com/kb-labb/easyaligner) - 支持 GPU 加速的语音与转写文本强制对齐，提供 wav2vec2 批量推理及可逆文本规范化（代码为 MIT，权重许可因模型而异）。
- [ctc-segmentation](https://github.com/lumaku/ctc-segmentation) - 使用 CTC 模型输出将语句与长录音对齐的 Python 库。
- [Batchalign](https://github.com/TalkBank/batchalign) - TalkBank 的录音转写与标注工具，为 CHAT 格式的转写稿添加词级强制对齐时间戳（BSD-3-Clause）。
- [Subaligner](https://github.com/baxtree/subaligner) - 字幕对齐工具，可用预训练 DNN、强制对齐与 Whisper 转写同步或生成字幕；v0.3.15 于 2026-06-01 发布（MIT）。
- [Pronunciada](https://github.com/moglearn/pronunciada) - 离线发音评分工具，可按音节、单词和句子打分，支持 10 种语言与 52 MB 默认声学模型，提供 Python API 和 CPU 计时数据（代码 Apache-2.0；模型与内置数据条款不同）。
- [OpenPronounce](https://github.com/OpenPronounce/OpenPronounce) - 音素级发音评测工具，可在 CPU 上输出整体、准确度、流利度和韵律分数及错词反馈，可选接入 espeak-ng 与 Piper 组件（AGPL-3.0-or-later；0.1–0.4 版本仍为 MIT）。
- [nyra forced aligner](https://github.com/nyrahealth/nyra-forced-aligner) - 面向 16 种语言的强制对齐器，可标注词及语气词、笑声、呼吸、咳嗽等发声事件的时间戳，支持长音频与可选降噪，可通过 pip 安装（代码 MIT；模型及输出采用非商业许可）。
- [Bournemouth Forced Aligner (BFA)](https://github.com/speech-industry/bournemouth-forced-aligner) - 支持 82 种语言的神经强制对齐器，可输出 Praat TextGrid 或 JSON 格式的音素与词边界，内置神经 G2P 及用于呼吸、噪声和停顿的 VAD（代码 GPL-3.0；模型卡为 AGPL-3.0）。
- [FuseAlign multilingual](https://github.com/Zyphra/fusealign-multilingual) - 多语言词级强制对齐工具，提供 PyTorch 与 ggml 实现、1 ms 输出网格和 presence head，并发布包含 v2 CJK 微调在内的模型权重。

### ASR > 语音翻译

- [VideoLingo](https://github.com/Huanshere/VideoLingo) - 自动化视频字幕切分、翻译、对齐与配音流水线。
- [pyvideotrans](https://github.com/jianchang512/pyvideotrans) - 视频翻译工具，可完成语音识别、翻译、配音并嵌入字幕（GPL-3.0）。
- [Babelfish-SimulST](https://github.com/timekettle/Babelfish-SimulST) - 中英双向同声语音翻译，输出只追加的译文；支持 vLLM 与打补丁的 llama.cpp（代码及权重：Apache-2.0）。
- [Hy-SimulMT](https://github.com/Tencent-Hunyuan/Hy-SimulMT) - 中英同声语音翻译；SGLang-Omni 的 BF16 路径输出译文，语音需另接 TTS（公开推理代码及权重：Apache-2.0）。
- [Canary-1B-Flash](https://huggingface.co/nvidia/canary-1b-flash) - NVIDIA NeMo FastConformer 语音识别与语音翻译模型，支持英语、德语、西班牙语和法语，模型卡给出 FLEURS 英→德翻译结果（权重 CC BY 4.0）。
- [whisper_streaming](https://github.com/ufal/whisper_streaming) - 基于 LocalAgreement 策略的实时 Whisper 流水线，可从麦克风或文件进行流式转写与语音翻译，附演示服务与命令行工具。
- [Sokuji](https://github.com/kizuna-ai-lab/sokuji) - AGPL-3.0 的双向实时语音翻译应用，提供桌面端与 Chrome/Edge 扩展，可通过 WebAssembly 与 WebGPU 在本机完成 ASR、翻译和 TTS（v0.56.0，2026-12-12）。
- [DuraS2ST](https://github.com/Mia11939/DuraS2ST) - 端到端语音到语音翻译框架，提供训练代码与 Hugging Face 权重，并配套 CC-BY-NC-4.0 许可的 DuraSet-440K 语料库。
- [StreamUni](https://github.com/ictnlp/StreamUni) - 基于 Phi-4-Multimodal 的流式语音翻译统一语音语言模型，提供分块推理、训练代码、模型权重和 StreamUni 数据集；权重与数据集为 Apache-2.0，仓库未声明代码许可。

### ASR > 训练与配方

- [k2](https://github.com/k2-fsa/k2) - 可微 FSA/FST 算法库（PyTorch 兼容），ASR recipes 基础组件.
- [icefall](https://github.com/k2-fsa/icefall) - 基于 k2 + lhotse 的语音 recipes 集合（含流式 transducer/zipformer 等）。
- [lhotse](https://github.com/lhotse-speech/lhotse) - 面向 ASR 训练的语音数据准备工具箱，提供 manifests、CutSet 抽象、dataset recipes 与采样工具。
- [NeMo Curator](https://github.com/NVIDIA-NeMo/Curator) - 可扩展的语音训练数据处理工具，支持转写、筛选及生成训练数据清单。
- [pyctcdecode](https://github.com/kensho-technologies/pyctcdecode) - 支持接入 KenLM 和热词加权的 Python CTC 束搜索解码器。
- [kaldifst](https://github.com/k2-fsa/kaldifst) - OpenFST 与 Kaldi FST 扩展的 Python 绑定，用于构建解码图并读写 Kaldi ark/scp 文件。
- [auto_avsr](https://github.com/mpc001/auto_avsr) - 伴随 Auto-AVSR 研究的 Apache-2.0 音视频语音识别代码库，提供 LRS3、LRS2 与 VoxCeleb2 相关训练配方和链接的模型检查点。
- [tiny-audio](https://github.com/alexkroman/tiny-audio) - 极简语音转文本 LLM 代码库，由预训练音频编码器、小型 MLP 投影层和开源 LLM 解码器组成，并提供单 GPU 训练、评测与部署课程。

## 声音克隆 Voice Cloning

### Voice Cloning > 零样本

- [MeanVC](https://github.com/ASLP-lab/MeanVC) - 轻量流式零样本语音转换系统，支持实时音色迁移与高效单步推理。
- [NeuTTS](https://github.com/neuphonic/neutts) - 面向端侧的 TTS 模型集合，支持 instant voice cloning、多语言变体与本地实时推理工作流。
- [OpenVoice](https://github.com/myshell-ai/OpenVoice) - 零样本跨语言语音克隆（风格可控）。
- [Real-Time-Voice-Cloning](https://github.com/CorentinJ/Real-Time-Voice-Cloning) - 用几秒参考音频完成声音克隆并生成任意文本语音；上游现已提示用户转向更新的研究。
- [ZipVoice](https://github.com/k2-fsa/ZipVoice) - 轻量高速的零样本语音克隆与 TTS，强调说话人相似度，并提供跨语言生成 demo。
- [ZeroVOX](https://github.com/gooofy/zerovox) - 零样本实时 TTS 系统，完全离线。
- [X-VC](https://github.com/Jerrister/X-VC) - 在编解码器空间执行的零样本流式声音转换，公开训练代码、检查点与在线实时演示。
- [MeanVC2](https://github.com/ASLP-lab/MeanVC2) - 基于条件流匹配的流式零样本声音转换，报告 40 ms 分块下 110 ms 端到端延迟，参数量 18M。
- [StreamVoiceAnon](https://github.com/Plachtaa/StreamVoiceAnon) - 面向说话人匿名化的实时流式声音转换，以参考语音为条件，公开训练代码与检查点。
- [kNN-VC](https://github.com/bshall/knn-vc) - 无需训练的任意到任意声音转换：将 WavLM 特征匹配到目标说话人帧，再用 HiFi-GAN 重合成；GitHub Releases 提供三个检查点（代码 MIT）。
- [FreeVC](https://github.com/OlaWod/FreeVC) - 无需文本的单样本声音转换：使用 WavLM 内容特征与 VITS 风格解码器，提供训练代码与单独托管的预训练检查点（代码 MIT）。
- [EZ-VC](https://github.com/EZ-VC/EZ-VC) - 无文本零样本 any-to-any 语音转换，采用蒸馏扩散推理；预训练权重采用 CC-BY-NC-4.0。

### Voice Cloning > 少样本微调

- [GPT-SoVITS](https://github.com/RVC-Boss/GPT-SoVITS) - 少样本 TTS/VC WebUI，支持快速声音克隆与跨语言克隆.
- [MetaVoice-1B](https://github.com/metavoiceio/metavoice-src) - 支持少样本微调与分钟级适配的语音克隆模型，并覆盖零样本克隆与跨语言克隆工作流。
- [MOSS-TTS-Nano](https://github.com/OpenMOSS/MOSS-TTS-Nano) - 多语言小型语音生成模型，支持语音克隆、finetuning、低延迟 CPU 友好推理与长文本分块 voice cloning。
- [VoxCPM2](https://huggingface.co/openbmb/VoxCPM2) - 无 tokenizer 多语言 TTS，支持可控语音克隆、SFT/LoRA 微调，以及 5-10 分钟音频级说话人适配。
- [Applio](https://github.com/IAHispano/Applio) - 语音转换工具包，包含训练/推理流程、交互界面与插件生态。

### Voice Cloning > 跨语言

- [OmniVoice](https://github.com/k2-fsa/OmniVoice) - 支持 600+ 语言的大规模多语言零样本 TTS 模型，具备语音克隆与跨语种语音生成能力。
- [Spark-TTS](https://github.com/SparkAudio/Spark-TTS) - 支持零样本跨语言语音克隆与 code-switching 语音生成，并提供官方 voice-cloning demo。
- [XTTS v2](https://coqui-tts.readthedocs.io/en/latest/models/xtts.html) - 支持 17 种语言的跨语言语音克隆和流式推理（权重采用限非商业用途的 Coqui Public Model License）。
- [YourTTS](https://github.com/Edresson/YourTTS) - 多语种零样本多说话人 TTS 与零样本语音转换模型，适合低资源跨语言说话人迁移。

更多跨语言语音克隆选项请参见上方的 OpenVoice 与 GPT-SoVITS。

### Voice Cloning > 歌声转换

- [RVC WebUI](https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI) - 基于检索的语音转换：训练 + 实时变声/歌声转换 WebUI.
- [DDSP-SVC](https://github.com/yxlllc/DDSP-SVC) - 基于 DDSP 的端到端实时歌声转换系统，强调较低硬件成本。
- [NeuCoSVC](https://github.com/thuhcsi/NeuCoSVC) - 官方 any-to-any 歌声转换系统，结合 neural concatenative 建模与基于 WavLM 的特征匹配。
- [SoulX-Singer-SVC](https://github.com/Soul-AILab/SoulX-Singer) - 零样本歌声转换模型，支持多语言音色/风格迁移与免转录 audio-to-audio 推理。
- [HQ-SVC](https://github.com/ShawnPi233/HQ-SVC) - 零样本歌声转换，面向单张消费级 GPU、少于 80 小时数据的低资源训练（AAAI 2026），提供推理代码与权重。
- [RIFT-SVC](https://github.com/Pur1zumu/RIFT-SVC) - 基于 rectified flow 的歌声转换实现，发布预训练 checkpoint（代码与权重 CC BY-NC-SA 4.0，非商用）。
- [kNN-SVC](https://github.com/SmoothKen/knn-svc) - 结合加法合成与拼接平滑优化的零样本歌声转换，ICASSP 2025 官方实现（代码 MIT；Release checkpoint 未单独声明许可）。
- [LeapSVC](https://github.com/ayutaz/LeapSVC) - 基于 LeapSinger 谐波激励与 rectified-flow 建模的歌声转换，提供训练/推理流程及第三方声明（代码 MIT；第三方声码器资产另有限制）。
- [FreeSVC](https://github.com/freds0/free-svc) - 基于增强 VITS 主干、SPIN 内容表征与 ECAPA2 说话人嵌入的零样本多语言歌声转换。
- [Diff-SVC](https://github.com/prophesier/diff-svc) - 早期基于扩散模型的歌声转换实现，包含预处理、训练与推理脚本；目前不再活跃维护。

## 音频增强

### 音频增强 > 去噪/降噪

- [RNNoise](https://github.com/xiph/rnnoise) - 经典实时语音降噪库（C 实现，端侧友好）。
- [DeepFilterNet](https://github.com/Rikorose/DeepFilterNet) - 基于深度滤波的噪声抑制模型.
- [DCCRN](https://github.com/wangtianrui/DCCRN) - 相位感知语音增强（Deep Complex CRN）参考实现.
- [MP-SENet](https://github.com/yxlu-0102/MP-SENet) - 面向高质量单通道语音增强的并行幅度谱与相位谱去噪模型。
- [FullSubNet+](https://github.com/RookieJunChen/FullSubNet-plus) - 带通道注意力的 FullSubNet 语音增强模型，提供训练、推理与评测工具，适用于带噪语音恢复。
- [CleanUNet](https://github.com/NVIDIA/CleanUNet) - 波形域语音去噪模型（ICASSP 2022）。
- [Enhanced-RNNoise](https://github.com/tannu64/Enhanced-RNNoise-Real-time-Audio-Noise-Suppression) - 增强版 RNNoise（反馈抑制+去混响+降噪）。
- [FastEnhancer](https://github.com/aask1357/fastenhancer) - 速度优化的流式神经语音增强网络。
- [GTCRN](https://github.com/Xiaobin-Rong/gtcrn) - 面向实时降噪的超轻量语音增强模型，在低算力条件下表现强劲。
- [noisereduce](https://github.com/timsainb/noisereduce) - 基于频谱门控的 Python 降噪工具，支持稳态及非稳态降噪，可用于语音和其他音频。
- [DPDFNet](https://github.com/ceva-ip/DPDFNet) - 流式语音降噪模型，提供 8、16 和 48 kHz 预训练权重及 ONNX/TFLite 推理导出。
- [Inworld Voice Isolator](https://github.com/inworld-ai/voice-isolator) - 48 kHz 语音降噪模型，分别提供面向离线录音和实时流式处理的预训练权重。
- [pb_bss](https://github.com/fgnt/pb_bss) - 面向多通道录音的 EM 盲源分离工具箱，可将 Deep Clustering 与概率空间混合模型结合（Interspeech 2017）；以 pb-bss 发布于 PyPI（MIT）。
- [UL-UNAS](https://github.com/Xiaobin-Rong/UL-UNAS) - IEEE TASLP 官方实现：用网络结构搜索得到的超轻量 U-Net 语音增强模型，附带已发布检查点（2026-02-01）与 ONNX 流式推理代码（2026-02-13）。
- [SEMamba](https://github.com/RoyChao19477/SEMamba) - IEEE SLT 2024 的 Mamba 语音增强模型，仓库内提供在 VCTK-DEMAND 与 DNS-2020 上训练的 ckpts/vd.pth 检查点及训练/评测脚本（MIT）。
- [AlKove](https://github.com/alkove-ai/alkove) - 端侧声音隔离、唤醒词检测、VAD 与声纹工具包，提供 Rust 核心及 Python、JavaScript、Android、iOS 绑定。

### 音频增强 > 音乐源分离

- [Ultimate Vocal Remover (UVR)](https://github.com/Anjok07/ultimatevocalremovergui) - 人声/伴奏分离 GUI（集成 Demucs/MDX/VR 等模型生态）。
- [Demucs](https://github.com/adefossez/demucs) - 混合时域/频域音乐源分离模型，提供预训练模型与训练代码（MIT）。
- [Open-Unmix](https://github.com/sigsep/open-unmix-pytorch) - MUSDB18 经典基线源分离实现.
- [Asteroid](https://github.com/asteroid-team/asteroid) - 基于 PyTorch 的音频源分离工具箱，提供 recipes 与预训练模型.
- [Spleeter](https://github.com/deezer/spleeter) - 经典源分离工具（2/4/5 stems；依赖偏旧，作为可选项）。
- [python-audio-separator](https://github.com/nomadkaraoke/python-audio-separator) - 多模型 stem 分离 CLI/库（UVR 模型生态聚合，便于工程集成）。
- [Music Source Separation Training (MSST)](https://github.com/ZFTurbo/Music-Source-Separation-Training) - 音乐源分离通用训练代码，可切换 MDX23C、Demucs4HT、BS-RoFormer、Mel-Band RoFormer 等架构，并维护预训练检查点清单。
- [AudioSep](https://github.com/Audio-AGI/AudioSep) - 基于语言查询的音源分离模型，通过自然语言描述和联合音频-文本嵌入从混合音频中分离任意声音事件。仓库代码及托管检查点的项目自有 Hugging Face Space 均为 MIT 许可。
- [DeFormer](https://github.com/facebookresearch/DeFormer) - 基于潜空间表示并扩展至四轨以上的音乐源分离，发布 12 类乐器族目标的 checkpoint（代码与权重 CC BY-NC 4.0）。
- [SubRoformer](https://github.com/ArchiMickey/SubRoformer) - 面向音乐源分离的子带时域 Transformer，提供实时应用与 GGUF checkpoint（代码与权重 MIT）。

### 音频增强 > 语音增强/超分

- [VoiceFixer](https://github.com/haoheliu/voicefixer) - 通用语音修复/增强，适合历史音频/老录音修复。
- [Resemble Enhance](https://github.com/resemble-ai/resemble-enhance) - 面向语音降噪、失真修复与带宽扩展的 AI 语音增强工具。
- [NovaSR](https://github.com/ysharma3501/NovaSR) - 音频超分模型（16kHz->48kHz，超轻量级）。
- [AP-BWE](https://github.com/yxlu-0102/AP-BWE) - 幅度与相位感知带宽扩展（BWE）用于音频超分.
- [BAE-Net](https://github.com/yuguochencuc/BAE-Net) - 带宽扩展网络，提升音频质量.
- [AudioSR](https://github.com/haoheliu/versatile_audio_super_resolution) - 基于扩散的音频超分辨率模型，可将任意输入采样率提升至 48 kHz，适用于语音、音乐与环境声；MIT 代码，并在 Hugging Face 提供基础版与语音版检查点。
- [WeSep](https://github.com/wenet-e2e/wesep) - 目标说话人提取工具箱，支持说话人、空间、视觉与文本线索；wesep_2024 分支提供预训练 BSRNN + ECAPA 提取器、LibriMix/VoxCeleb 配方以及目标说话人提取命令行工具。
- [Falcon (Audio-Visual Target Speaker Extraction)](https://github.com/JusperLee/Falcon) - 面向流式场景的因果音视频目标说话人提取模型，发布 Falcon 与 Falcon-Big 检查点、在线演示与 Studio 应用（NeurIPS 2026）。
- [Declipping toolbox (Rajmic et al.)](https://github.com/rajmic/declipping2020_codes) - 随 2021 年音频去削波综述（arXiv:2007.07663）发布的 MATLAB 工具箱，包含多种去削波算法实现与示例音频，并附带 crossfading 变体与分析型社会稀疏去削波器（GPL-3.0）。
- [TIGER](https://github.com/JusperLee/TIGER) - 时频交错语音分离网络，提供少于 100 万参数的变体，附 MIT 代码、Apache-2.0 检查点与 Apache-2.0 的 EchoSet 混响双说话人语料（2026-04-20）。
- [LavaSR](https://github.com/ysharma3501/LavaSR) - 轻量级 Vocos 语音增强与带宽扩展模型，面向低质量音频，支持 8 kHz 至 48 kHz 输入。
- [VoxLock](https://github.com/arbazsiddiqui/voxlock) - 语音分离模型，可从嘈杂或多人重叠语音中提取主叫说话人语音，支持流式与离线推理并提供 ONNX 导出。
- [HarmoChrono](https://github.com/vovanphuc/HarmoChrono) - 面向浏览器与 Python 的音频处理工具箱，支持语音清理、人声与伴奏分离及对话目标说话人保留，并提供 Chrome 扩展、WebGPU/WebAssembly 演示和 LiveKit 集成。
- [PASE](https://github.com/cisco-open/pase) - PASE 与 StuPASE 生成式语音增强的官方研究代码，结合 WavLM 语音学特征与双流声码器以降低生成幻觉。
- [IIANet](https://github.com/JusperLee/IIANet) - ICML 2024 提出的音视频语音分离模态内与模态间注意力网络官方实现（Apache-2.0 代码）。
- [DAVE](https://github.com/TaurenMountain/DAVE) - 面向真实场景语音分离的解耦音视频语音增强框架，提供模型代码、检查点与 DAVE-Corpus。
- [Stream.FM](https://github.com/sp-uhh/streamfm) - 基于流匹配的实时流式语音恢复与梅尔声码器实现；代码对应 Stream.FM 与 MelFlow 两项工作。
- [VoiceRestore](https://github.com/skirdey/voicerestore) - 基于流匹配的语音恢复模型，用于退化录音的降噪与修复，提供 301M 参数 Transformer 检查点。
- [SpeechLens](https://github.com/faraday/SpeechLens) - 面向 macOS 的端侧语音增强工具，提供 MLX 前端与 CLI；源码采用 Apache-2.0，默认转换的 RE-USE 权重仅限非商业用途。

### 音频增强 > 评测指标与基准

- [speechmetrics](https://github.com/aliutkus/speechmetrics) - 语音质量评测指标封装（PESQ/STOI/SI-SDR 等）。
- [pystoi](https://github.com/mpariente/pystoi) - STOI（Short-Time Objective Intelligibility）指标的 Python 实现.
- [PESQ](https://github.com/ludlows/PESQ) - PESQ（Perceptual Evaluation of Speech Quality）Python 封装.
- [ViSQOL](https://github.com/google/visqol) - Google 开源的全参考感知语音/音频质量指标，提供 MOS-LQO 评分、speech mode、CLI 与 C++/Python API。
- [fast_bss_eval](https://github.com/fakufaku/fast_bss_eval) - 基于 NumPy 和 PyTorch 实现 BSS Eval 指标，用参考信号评估源分离结果。
- [NISQA](https://github.com/gabrielmittag/NISQA) - 非侵入式语音质量评估框架，支持多维质量预测，并提供可复用的训练与微调流程。
- [SHEET](https://github.com/unilight/sheet) - 用于训练及评估语音 MOS 预测模型的工具箱，提供可复现训练配方和预训练模型。
- [torchaudio SQUIM](https://docs.pytorch.org/audio/stable/generated/torchaudio.pipelines.SQUIM_OBJECTIVE.html) - torchaudio 官方语音质量与可懂度估计工具，覆盖 objective / subjective 两类预测 bundle。
- [SIG-Challenge](https://github.com/microsoft/SIG-Challenge) - 官方实时语音信号改进 benchmark / challenge，提供测试资源与主观评测协议。
- [UrgentMOS](https://github.com/vvwangvv/URGENT-MOS) - VoiceMOS Challenge 的增强语音质量评估基线，可预测单段语音 MOS 及两段语音的比较评分 CMOS。
- [P.808 Toolkit](https://github.com/microsoft/P.808) - 用于按 ITU-T P.808 开展众包语音质量听测的工具包，支持 ACR、DCR 和 CCR 流程。
- [VERSA](https://github.com/wavlab-speech/versa) - 可配置的语音与音频评测工具，支持无参考、有参考及语料库级评测。
- [Meta Audiobox Aesthetics](https://github.com/facebookresearch/audiobox-aesthetics) - 统一的音频质量自动评估框架，提供语音、音乐与声音美学模型及评测代码。
- [UTMOSv2](https://github.com/sarulab-speech/UTMOSv2) - VoiceMOS Challenge 2024 T05 的语音自然度 MOS 预测系统，提供预训练模型与推理代码。

### 音频增强 > AEC 回声消除

- [speexdsp](https://github.com/xiph/speexdsp) - Speex DSP 库，包含 AEC/NS/AGC。
- [aec-rs](https://github.com/thewh1teagle/aec) - 基于 speexdsp 的 Rust AEC 库。
- [webrtcaec3.js](https://github.com/ennuicastr/webrtcaec3.js) - WebRTC AEC3 的 WebAssembly/JavaScript 移植。
- [aec3-rs](https://github.com/RubyBit/aec3-rs) - WebRTC AEC3 的 Rust 移植。
- [NKF-AEC](https://github.com/fjiang9/NKF-AEC) - 官方低复杂度神经 Kalman filtering 声学回声消除实现，提供预训练推理代码。
- [LocalVQE](https://github.com/localai-org/LocalVQE) - 基于 DeepVQE 的 16 kHz 流式回声消除、降噪与去混响模型，提供 C++/GGML 运行时、PyTorch 参考实现，以及 Hugging Face 上的 Apache-2.0 权重。
- [deepvqe-ggml](https://github.com/richiejp/deepvqe-ggml) - DeepVQE 声学回声消除的 PyTorch 与 GGML 实现，包含软延迟估计以支持实时处理（代码与 GGUF 权重 Apache-2.0）。
- [decibri-aec](https://github.com/decibri/decibri-aec) - 基于确定性信号处理的 Rust 实时声学回声消除库（Apache-2.0；不附带预训练模型权重）。
- [Auto-DSP Echo Cancellation](https://github.com/mahdieslaminet/echo_cancellation) - Auto-DSP 官方研究代码，通过元学习神经优化器更新自适应滤波器参数以实现声学回声消除（代码 MIT；未附预训练权重或数据）。

### 音频增强 > 去混响 (Dereverb)

- [ClearerVoice-Studio](https://github.com/modelscope/ClearerVoice-Studio) - 语音处理工具箱（增强/分离/超分）。
- [StoRM](https://github.com/sp-uhh/storm) - 基于扩散的语音增强与去混响。
- [SGMSE](https://github.com/sp-uhh/sgmse) - Score-based 生成式语音增强与去混响。
- [Uformer](https://github.com/felixfuyihui/Uformer) - UNet + Conformer 用于语音增强与去混响。
- [RVAE-EM](https://github.com/Audio-WestlakeU/RVAE-EM) - 基于 RVAE 语音先验与 CTF/EM 推断的生成式单通道语音去混响方法。
- [Neural-Speech-Dereverberation](https://github.com/DiegoLeon96/Neural-Speech-Dereverberation) - 语音去混响模型集合。
- [NARA-WPE](https://github.com/fgnt/nara_wpe) - 基于加权预测误差（WPE）的语音去混响工具，支持在线和离线处理。
- [NBSS / SpatialNet](https://github.com/Audio-WestlakeU/NBSS) - NBC/NBC2 与 SpatialNet 官方实现，用于多声道联合语音分离、降噪与去混响，包含 SMS-WSJ-Plus 房间冲激响应生成与训练脚本。
- [VINP](https://github.com/Audio-WestlakeU/VINP) - 基于变分贝叶斯推断与神经语音先验的语音去混响及盲房间冲激响应识别官方实现，仓库内附带 TCNSAS 与 oSpatialNet 预训练检查点。

## 语音情感识别

- [emotion2vec](https://github.com/ddlBoJack/emotion2vec) - 自监督预训练的通用语音情感表征模型（ACL 2024），支持跨数据集与多语言 SER 任务。
- [IEMOCAP](https://sail.usc.edu/iemocap/) - 南加州大学交互式情感双人动态捕捉数据库：12 小时多模态情感识别基准数据集。
- [RAVDESS](https://zenodo.org/records/1188976) - 包含 24 位演员的情感语音和歌声音视频数据集，语音含中性在内共八类（CC BY-NC-SA 4.0）。
- [CREMA-D](https://github.com/CheyneyComputerScience/CREMA-D) - 众包情感多模态演员数据集：91 位演员的 7,442 条视频片段，覆盖 6 种情绪，标签经众包验证。
- [MERaLiON-SER-v1](https://huggingface.co/MERaLiON/MERaLiON-SER-v1) - 309M 参数的多语种语音情感识别模型，输出七类离散情感以及效价、唤醒度和支配度。
- [EmoBox](https://github.com/emo-box/EmoBox) - INTERSPEECH 2024 的多语种多语料语音情感识别工具箱与基准，提供 32 个情感语料（覆盖 14 种语言）的数据准备脚本、统一划分以及语料内/跨语料排行榜。
- [audEERING Dimensional Emotion Model (Wav2Vec2)](https://huggingface.co/audeering/wav2vec2-large-robust-12-ft-emotion-msp-dim) - 在 MSP-Podcast v1.7 上微调的 Wav2Vec2-Large-Robust，输出 0–1 的唤醒度、支配度与效价并给出 Transformer 池化特征；模型卡注明仅限研究用途。
- [SpeechBrain Emotion Diarization (WavLM Large)](https://huggingface.co/speechbrain/emotion-diarization-wavlm-large) - WavLM-Large 检查点，为每个说话人片段预测情感标签（情感日志化），以情感日志化错误率 EDER 评估，并在五个情感语音语料上训练。
- [MELD](https://github.com/declare-lab/MELD) - 随 ACL 2019 MELD 论文发布的多方对话情感识别语料；音频、转写与视觉特征在 Hugging Face 分发，仓库提供基线代码与排行榜。
- [ESD (Emotional Speech Dataset)](https://github.com/HLTSingapore/Emotional-Speech-Data) - 情感语音数据集（ESD），包含 10 位中文与 10 位英文说话人的 350 条平行语句、五种情感，面向情感音色转换与 TTS；需签署研究许可后获取。
- [nkululeko](https://github.com/felixbur/nkululeko) - 面向说话人属性（如情感识别）的实验框架，把特征提取、模型训练与报告生成（含 emoDB 等语料的混淆矩阵）封装在高层次接口后，配套 JOSS 论文与在线文档（MIT）。
- [EmoDB (audEERING)](https://audeering.github.io/datasets/datasets/emodb.html) - audEERING 打包的柏林情感语音数据库 v2.0.0：10 名演员、七类情感的德语情感语音，元数据以 CC0-1.0 发布（与原始数据库发布物不同）。
- [EMO-SUPERB](https://github.com/ag027592/EMO-SUPERB) - 可复现的语音情感识别基准，对六个数据集提供标准化且避免数据泄漏的划分，并评估 15 个自监督语音模型。
- [KuralHub](https://github.com/aaivu/KuralHub) - 面向多语言语音情感数据集与 SER 模型的目录及可复现评测框架（代码 MIT；各数据集保留自身条款）。
- [FAS](https://github.com/24DavidHuang/FAS) - 融合声学与语义信息的语音情感识别框架，包含 CASE 冲突情感基准与训练代码（代码 Apache-2.0；checkpoint 与 CASE 数据条款未另行声明）。
- [EmoSphere-SER](https://github.com/Choddeok/EmoSphere-SER) - Interspeech 2025 球形情感表征方法的官方实现，使用监督对比学习与辅助情感分类（MIT）。
- [Whisper Large-v3 SER (firdhokk)](https://huggingface.co/firdhokk/speech-emotion-recognition-with-openai-whisper-large-v3) - 基于 Whisper large-v3 微调的语音情感识别模型，附 Transformers 推理示例（模型 Apache-2.0）。
- [Aniemore Cross-Lingual SER](https://huggingface.co/Aniemore/wav2vec2-emotion-v1-crosslingual) - 跨语言 wav2vec2 语音情感识别模型，面向多语言音频推理（模型 Apache-2.0）。
- [EmoNet-Voice](https://github.com/t1a5anu-anon/emonet-voice) - 合成多语种情感语音资源，包含覆盖 40 种细粒度情感、11 个声音与 4 种语言的 5,000 小时预训练语料，以及经专家验证的评测基准、Empathic-Insight-Voice 模型和 MIT 训练/推理代码；基准和 Large/Small 权重为 CC-BY-4.0，Plus 模型许可及关联基础语料来源条款仍需单独核对。

## 音频工程与开发工具

### 音频工程 > 神经音频编解码器

- [EnCodec](https://github.com/facebookresearch/encodec) - Meta 开源的高保真神经音频编解码器，支持 24 kHz 单声道与 48 kHz 立体声压缩（基于 RVQ）。
- [Descript Audio Codec (DAC)](https://github.com/descriptinc/descript-audio-codec) - 高保真神经音频编解码器，支持 44.1/24/16 kHz 单声道与立体声，压缩倍率达 90 倍。
- [SpeechTokenizer](https://github.com/ZhangXInFD/SpeechTokenizer) - 统一语音 tokenizer（ICLR 2024），通过残差向量量化桥接语义与声学表征。
- [SAC](https://github.com/Soul-AILab/SAC) - 语义-声学双流神经语音编解码器，公开训练与推理资源，用于不同码率下的离散语音表征。
- [SiTok](https://sitok-demo.github.io/) - 基于扩散自编码器的语音分词方法，作者提供论文和音频演示。
- [SNAC](https://github.com/hubertsiuzdak/snac) - 多尺度神经音频编解码器，为语音与音乐生成分层低码率 token。
- [WavTokenizer](https://github.com/jishengpeng/WavTokenizer) - 单码本声学编解码器，40/75 token/秒，面向音频语言建模（ICLR 2025）。
- [X-Codec-2.0](https://github.com/zhenye234/X-Codec-2.0) - 融合语义与声学的单码本语音编解码器，Llasa TTS 使用。
- [Stable Codec](https://github.com/Stability-AI/stable-codec) - Stability AI 基于 Transformer 的低码率语音编解码器。
- [AudioDec](https://github.com/facebookresearch/AudioDec) - 可流式处理的 48 kHz 神经语音编解码器，12.8 kbps、GPU/CPU 低延迟解码，附两阶段训练流程；以 CC BY-NC 4.0 发布并提供 v0.2 预训练模型。
- [BigCodec](https://github.com/Aria-K-Alethia/BigCodec) - 低码率神经语音编解码器，每帧仅输出一个 token，训练与推理代码为 MIT，发布的检查点采用 CC BY-SA 4.0。
- [FocalCodec](https://github.com/lucadellalib/focalcodec) - 基于 focal modulation 的单码本 16/24 kHz 语音编解码器，提供因果流式检查点、ONNX 导出与 SpeechBrain 训练配方（NeurIPS 2025）。
- [MuCodec](https://github.com/tencent-ailab/MuCodec) - 立体声 48 kHz 音乐编解码器，公开的 0.35 kbps 检查点在 Million Song Dataset 上训练；代码为 MIT，权重为 CC BY-NC 4.0。
- [SemantiCodec](https://huggingface.co/haoheliu/SemantiCodec) - 超低码率语义音频编解码器，MIT 许可的检查点提供 25/50/100 tokens/s 三档、覆盖 0.31-1.40 kbps；可通过 pip 安装的 SemantiCodec-inference 包在 CPU、CUDA 与 MPS 上自动下载权重。
- [DualCodec](https://github.com/jiaqili3/DualCodec) - 低帧率神经语音编解码器（12.5 Hz 或 25 Hz），引入 SSL 特征增强语义，配套 Interspeech 2025 论文、PyPI 包与 Hugging Face 上的 12hz_v1/25hz_v1 检查点（代码 MIT）。
- [HILCodec](https://github.com/aask1357/hilcodec) - arXiv:2405.04752 提出的轻量流式卷积神经音频编解码器，提供完整训练/推理代码与 ONNX 导出 notebook；检查点与训练日志通过 README 中的 Google Drive 链接发布（代码 MIT）。
- [SoCodec](https://github.com/hhguo/SoCodec) - 语义有序多流语音编解码器，以 0.47 kbps、120 ms 帧移把音频压缩为离散码，可直接替代语音语言模型中的 EnCodec 类多流编解码器。
- [S3Tokenizer](https://github.com/xingchensong/S3Tokenizer) - CosyVoice 监督语义语音分词器（S3Tokenizer）的独立纯 PyTorch 重实现，提供由 CosyVoice-300M ONNX 权重转换的 25 Hz 与 50 Hz 两个版本，README 称相比原始离线提取脚本约有 790 倍推理加速（Apache-2.0）。
- [OmniCodec](https://github.com/ASLP-lab/OmniCodec) - 低帧率通用音频编解码器，通过语义–声学解耦建模，提供训练代码、推理脚本和已发布检查点。
- [Unified Audio（QuarkAudio / UniSE）](https://github.com/alibaba/unified-audio) - 无提示词、仅解码器自回归的 QuarkAudio 与 UniSE 研究仓库，覆盖语音增强、分离、目标说话人提取、编辑、语音转换及神经音频编解码组件。
- [MOSS-Audio-Tokenizer](https://github.com/OpenMOSS/MOSS-Audio-Tokenizer) - 面向音频基础模型的开放离散音频分词器，提供多种规模权重与 ONNX 变体。
- [NeuCodec](https://github.com/neuphonic/neucodec) - 0.8 kbps 有限标量量化（FSQ）语音编解码器，以每 token 16 bit 生成每秒 50 个 token，并将 16 kHz 输入上采样至 24 kHz 输出；提供蒸馏模型和预编码 Emilia-YODAS 数据集，代码与权重采用 Apache-2.0，预编码数据集采用 CC-BY-4.0。
- [NVIDIA NeMo NanoCodec](https://huggingface.co/nvidia/nemo-nano-codec-22khz-1.78kbps-12.5fps) - 62M 参数 22.05 kHz 神经语音编解码器系列，结合有限标量量化与语音语言模型对抗训练，提供 0.6-1.89 kbps、12.5 或 21.5 fps 变体；NeMo 推理代码为 Apache-2.0，权重采用 NVIDIA Open Model License Agreement，训练数据不再分发。
- [LiquidCodec](https://huggingface.co/LiquidAI/Liquid-Codec) - 采用分组有限标量量化与并行码本预测的紧凑因果流式语音编解码器，面向低延迟端侧编解码，并作为 LFM3-Audio-2B 与 LFM3-Omni-2B 的音频分词器；自定义建模代码和权重采用带商业使用营收门槛的 LFM Open License v1.0，训练数据未披露。

### 音频工程 > I/O 与格式处理

- [python-soundfile](https://github.com/bastibe/python-soundfile) - 基于 libsndfile 的音频 I/O（WAV/FLAC/OGG 等）。
- [torchaudio](https://github.com/pytorch/audio) - PyTorch 官方音频库（I/O/特征/数据集/模型）。
- [FFmpeg](https://ffmpeg.org/) - 经典跨平台媒体工具链，覆盖录制、转换、流式传输、mux/demux 与容器/格式层音视频 I/O 工作流。
- [ffmpeg-python](https://github.com/kkroening/ffmpeg-python) - FFmpeg Python 绑定，支持复杂滤镜图.
- [libsndfile](https://github.com/libsndfile/libsndfile) - 跨平台 C 音频 I/O 库（WAV/AIFF/FLAC/OGG 等）。
- [Symphonia](https://github.com/pdeljanov/Symphonia) - 纯 Rust 音频解封装/解码库.
- [TorchCodec](https://github.com/meta-pytorch/torchcodec) - PyTorch 音视频读写库，支持将音频解码为张量，也可将音频张量编码成文件。
- [praatIO](https://github.com/timmahrt/praatIO) - 用于读取和编辑 Praat TextGrid 标注及关联音频的 Python 工具包（代码为 MIT）。
- [miniaudio](https://github.com/mackron/miniaudio) - 可嵌入的跨平台 C 音频库，支持播放与采集，内置 WAV、FLAC 和 MP3 解码。

### 音频工程 > 重采样与信号处理

- [resampy](https://github.com/bmcfee/resampy) - 高质量音频重采样（sinc 插值）。
- [libsamplerate](https://github.com/libsndfile/libsamplerate) - 高质量采样率转换（SRC）。
- [zita-resampler](https://kokkinizita.linuxaudio.org/linuxaudio/zita-resampler/resampler.html) - 面向实时处理的高质量 C++ 音频重采样库，提供固定比率与可变比率 SRC API。
- [libsoxr](https://sourceforge.net/projects/soxr/) - 高质量 SoX 重采样库，面向 PCM 音频提供可配置的固定比率与可变比率采样率转换。
- [python-soxr](https://github.com/dofuuz/python-soxr) - libsoxr Python 封装（高质量/流式重采样）。
- [Pedalboard](https://github.com/spotify/pedalboard) - Python 音频效果库，内置滤波、压缩和噪声门，并支持加载 VST3 与 Audio Unit 插件。
- [pyroomacoustics](https://github.com/LCAV/pyroomacoustics) - 用于房间声学仿真、麦克风阵列波束形成和声源定位的 Python 工具包。
- [Rubato](https://github.com/HEnquist/rubato) - 支持可调比例异步 sinc 重采样与同步 FFT 重采样的 Rust 音频库。
- [Cathar](https://github.com/vbasky/cathar) - 用于音频修复的 Rust 命令行工具与库，支持降噪、消除电源嗡声和响度归一化。
- [Rubber Band Library](https://github.com/breakfastquay/rubberband) - 可独立调节音频速度与音高的 C++ 库和命令行工具。
- [DisVoice](https://github.com/jcvasquezc/DisVoice) - MIT Python 工具包，可提取声门、发声、构音、韵律、音系及表征学习语音特征，用于临床与副语言分析。
- [SwiftF0](https://github.com/lars76/swift-f0) - 轻量级 14,386 参数神经基频检测器，面向单声部音频，提供 ONNX Runtime、Python 与 C 接口。

### 音频工程 > 歌声合成与制作（SVS/Vocal Synth）

- [DiffSinger](https://github.com/openvpi/DiffSinger) - 高保真可控 SVS 系统，浅层扩散机制。
- [NNSVS](https://github.com/nnsvs/nnsvs) - 研究向歌声合成工具箱，含完整 recipes，可自建 voicebank.
- [OpenUtau](https://github.com/openutau/OpenUtau) - 开源 UTAU 编辑器/歌声合成平台（跨平台 GUI），支持 DiffSinger 集成.
- [Sinsy](https://github.com/r9y9/sinsy) - 经典 HMM/DNN 歌声合成系统（Sinsy 系）。
- [TuneLab](https://github.com/LiuYunPlayer/TuneLab) - 歌声合成/调音编辑器（工程软件工具）。
- [utaformatix3](https://github.com/sdercolin/utaformatix3) - 多歌声合成软件工程文件格式互转。
- [vLabeler](https://github.com/sdercolin/vlabeler) - 用于标注歌唱录音及编辑 UTAU 音色库时序的图形工具，支持自定义标注器。
- [Cantor](https://github.com/apothecary103/Cantor) - Rust 本地歌声合成工作站，提供浏览器钢琴卷帘编辑器和内置 UTAU 重采样器，支持导入 MIDI、USTX 和 MusicXML。
- [YingMusic-Singer-Plus](https://github.com/ASLP-lab/YingMusic-Singer-Plus) - 可控歌声合成系统，支持灵活歌词编辑与无需标注的旋律引导，提供训练/推理代码、权重与演示（CC BY 4.0；随附 Stable Audio VAE 与 LyricEditBench 另有条款）。
- [UtaiSynthesizer](https://github.com/yasoukyoku/UtaiSynthesizer) - Windows 歌声合成 DAW，提供钢琴卷帘编辑器、Score2ConVec 到 SVC 的演唱渲染、逐片段节点工作流、原生人声分离和端侧声音模型训练。

### 音频工程 > 可视化与数据分析

- [librosa](https://github.com/librosa/librosa) - 音频/音乐分析库（特征提取/可视化/工具集）。
- [openSMILE](https://github.com/audeering/opensmile) - 从录音或实时音频提取声学特征。audEERING 研究许可对商业使用有限制。
- [Praat](https://github.com/praat/praat.github.io) - 语音学“做语音分析的工具箱”，支持语音分析/标注/可视化。
- [Parselmouth](https://github.com/YannickJadoul/Parselmouth) - Praat 的 Python 接口：以 Pythonic 方式调用 Praat 语音分析算法。
- [Sonic Visualiser](https://github.com/sonic-visualiser/sonic-visualiser) - 音频（含语音）可视化/分析/标注桌面工具。
- [AudioLens](https://github.com/SimZhou/vscode-audiolens) - VS Code 音频检查扩展，支持逐声道波形、频谱、原始 PCM 参数及 Remote SSH，适用于语音数据集排障。
- [pyloudnorm](https://github.com/csteinmetz1/pyloudnorm) - 实现 ITU-R BS.1770-4 综合响度测量和响度归一化的 Python 工具，可用于音频质检。
- [ELAN](https://archive.mpi.nl/tla/elan) - 桌面音视频标注工具，支持多层时间对齐的转写和分析。
- [Audino](https://github.com/midas-research/audino) - 浏览器端音频标注工具，v2.0 重写版加入转写与标签项目，覆盖 VAD、说话人分离、说话人识别和情感等任务（LICENSE 为 CC BY-NC 4.0，README 徽章写作 MIT）。
- [whombat](https://github.com/mbsantiago/whombat) - 基于 Web 的音频标注与数据集管理工具，用于审阅、标注和探索生物声学及音频数据集。

### 音频工程 > 数据增强

- [audiomentations](https://github.com/iver56/audiomentations) - Python 音频数据增强库。
- [torch-audiomentations](https://github.com/iver56/torch-audiomentations) - PyTorch 音频数据增强库。
- [AugLy](https://github.com/facebookresearch/AugLy) - Meta 开源的多模态增强库，含专门的音频模块、可组合变换与变换元数据，适合鲁棒性训练与评测。
- [TorchRIR](https://github.com/taishi-n/torchrir) - 基于 PyTorch 的房间脉冲响应仿真工具，支持静态场景、移动声源或移动麦克风（两者不同时移动）。
- [wav2aug](https://github.com/gfdb/wav2aug) - 任务无关的语音数据增强库，提供可组合策略与训练集成（代码 Apache-2.0；外部增强语料保留自身条款）。
- [Semantic Audio Filtering](https://github.com/my-north-ai/semantic_audio_filtering) - 利用 LLM 语义过滤与增强 ASR 训练音频的管线，并在 Hugging Face 发布微调 Whisper 模型（代码与权重 Apache-2.0）。
- [audiotools](https://github.com/descriptinc/audiotools) - Python 音频处理工具包，提供 AudioSignal 抽象、变换、数据增强、批处理与数据集工具。

### 音频工程 > 降噪插件

- [DeepFilterNet LADSPA Plugin](https://github.com/Rikorose/DeepFilterNet/tree/main/ladspa) - 支持 PipeWire 虚拟麦克风集成的实时 LADSPA 降噪插件。
- [noise-suppression-for-voice](https://github.com/werman/noise-suppression-for-voice) - 基于 RNNoise 的实时降噪插件（VST2/VST3/LV2/LADSPA/AU/AUv3）。
- [IPlugRNNoise](https://github.com/olilarkin/IPlugRNNoise) - iPlug2 框架 RNNoise 降噪插件.
- [ReNameNoise](https://github.com/mumble-voip/ReNameNoise) - RNNoise fork，符号不冲突，CMake 支持。
- [DeepFilterAU](https://github.com/junyudev/DeepFilterAU) - 将 DeepFilterNet3 语音增强接入宿主音频应用的 macOS Audio Unit v2 插件（插件代码 Apache-2.0；上游权重 Apache-2.0 OR MIT）。
- [HushMic](https://github.com/Fovty/HushMic) - Linux 实时麦克风降噪前端，基于 PipeWire 滤镜链与 DPDFNet LADSPA 插件，提供虚拟麦克风、看门狗恢复以及浏览器端录音清理。
- [PodcastPlugins](https://github.com/trummerschlunk/PodcastPlugins) - 开源 CLAP、VST、VST3、LV2 与 AU 语音增强插件套件，提供分轨与母带播客处理功能。

### 音频工程 > 实时音频处理

- [RTNeural](https://github.com/jatinchowdhury18/RTNeural) - 面向实时音频处理与插件场景的轻量 C++ 神经网络推理引擎。
- [Neutone SDK](https://github.com/Neutone/neutone_sdk) - 将 PyTorch 神经音频模型部署到实时/离线 DAW 宿主插件的开源框架。
- [webrtc-audio-processing](https://github.com/alfatraining/webrtc-audio-processing) - WebRTC 音频处理（AEC/NS/AGC 3A）独立库.
- [Lyra](https://github.com/google/lyra) - Google 开源的超低码率实时语音编解码器，适用于实时语音通信与端侧场景。
- [Opus codec](https://github.com/xiph/opus) - 低延迟音频编解码器，用于 VoIP/WebRTC 实时传输.
- [tpt-dsp](https://github.com/tpt-solutions/tpt-dsp) - 用于实时音频处理图的 Rust DSP 库，支持音频效果、动态处理和 WebAssembly。
- [Codec 2](https://github.com/drowe67/codec2) - LGPL-2.1 的开源语音编解码器，面向 700-3200 bit/s 的通信质量语音，仍在积极开发并用于 FreeDV 短波无线系统。
- [CamillaDSP](https://github.com/HEnquist/camilladsp) - Rust 实时 DSP 引擎，按固定块长处理音频，通过 YAML 配置的 IIR/FIR 滤波器流水线运行，可用于麦克风路径 EQ 与房间校正；GPL-3.0 / MPL-2.0 双许可。
- [fast-dpdfnet](https://github.com/suyash-singh101/fast-dpdfnet) - 可直接替换上游模型的 CPU 优化 DPDFNet 语音降噪运行时，支持离线 ONNX 图优化、分块流式处理与 INT8 权重。

### 音频工程 > 水印与防伪检测

- [AudioSeal](https://github.com/facebookresearch/audioseal) - Meta 开源的 AI 生成语音局部水印方案，可在样本级定位带水印片段（MIT）。
- [WavMark](https://github.com/wavmark/wavmark) - 神经网络音频水印工具，可抵抗噪声、MP3 压缩、滤波和变速等攻击（MIT）。
- [SilentCipher](https://github.com/sony/silentcipher) - Sony 开源的深度音频水印方法，支持 16 kHz 和 44.1 kHz 音频，可通过 PyPI 安装（MIT）。
- [Perth](https://github.com/resemble-ai/Perth) - Resemble AI 开源的音频水印 Python 库与命令行工具，用于嵌入和检测不可感知的水印（MIT）。
- [AASIST](https://github.com/clovaai/aasist) - 官方实现的频谱-时序图注意力防伪检测模型，常用作 ASVspoof 基线（MIT）。
- [SSL_Anti-spoofing](https://github.com/TakHemlata/SSL_Anti-spoofing) - 以 wav2vec 2.0 为前端、AASIST 为后端并结合数据增强的语音伪造与 deepfake 检测（MIT）。
- [deepfake-whisper-features](https://github.com/piotrkawa/deepfake-whisper-features) - 利用 Whisper 编码器特征进行音频 deepfake 检测，对应 Interspeech 2023 论文（MIT）。
- [AntiDeepfake](https://github.com/nii-yamagishilab/AntiDeepfake) - Yamagishi 实验室基于自监督表征的语音深伪检测项目，提供 BSD-3-Clause 的训练/评估代码，以及在 Zenodo 归档的 CC BY-NC-SA 4.0 检查点。
- [audiowmark](https://github.com/swesterfeld/audiowmark) - C++ 音频水印库与命令行工具，嵌入 128 位消息并可盲解，经 MP3/OGG 转码后通常仍可读取。
- [AudioMarkBench](https://github.com/mileskuo42/AudioMarkBench) - 音频水印鲁棒性基准，针对黑盒对抗攻击，包含攻击实现与评测所用的音频集合。
- [SA-toolkit](https://github.com/deep-privacy/SA-toolkit) - 用于拼装说话人匿名化流水线的 PyTorch 工具箱（说话人嵌入、ASR、TTS 等模块），提供 anonymize 命令行、可 TorchScript 化的模型、Colab notebook 与 Gradio 演示（Apache-2.0）。
- [Speaker Anonymization Pipeline (DigitalPhonetics)](https://github.com/DigitalPhonetics/speaker-anonymization) - GPL-3.0 的说话人匿名化流水线，将 Whisper-large-v3 识别与 IMS-Toucan 合成栈串联以隐藏说话人身份，预训练组件从 IMS-Toucan v2.5 发布资源下载，并提供多语种配置变体。
- [VoicePrivacy Challenge 2026](https://github.com/Voice-Privacy-Challenge/Voice-Privacy-Challenge-2026) - VoicePrivacy Challenge 2026 的 GPL-3.0 基线方案，提供各 Track 的匿名化系统、模型与试次数据下载脚本，以及 2026-09-01 更新的官方匿名化评测代码。
- [PartialSpoof](https://github.com/nii-yamagishilab/PartialSpoof) - 部分伪造语音数据库（Zenodo，CC BY 4.0）与 BSD-3-Clause 反欺骗基线配套，并加入 SegmentEER 与 RangeEER 用于片段级伪造定位。
- [VeriSpoof](https://github.com/swagshaw/VeriSpoof) - 面向语音深度伪造取证的统一音频 LLM，不仅判断真伪，还识别生成系统并提供证据。
- [FakeMark](https://github.com/nii-yamagishilab/fakemark) - 基于水印的深度伪造语音溯源框架，通过嵌入系统特定的声学痕迹并由 MMS-300M 协作分类器识别来源生成系统（代码 BSD-3-Clause；权重 CC BY 4.0）。
- [SafeEar](https://github.com/LetterLiGo/SafeEar) - ACM CCS 2024 内容隐私保护音频深度伪造检测官方实现，利用神经音频编解码器在不暴露语音内容的情况下检测合成语音；采用带第三方材料排除条款的 CC-BY-4.0 自定义条款。
- [DeepFense](https://github.com/Yaselley/deepfense-framework) - Apache-2.0 模块化音频深度伪造检测训练与评测框架，可配置前端与后端模型，并在 Hugging Face 发布预训练模型与数据集。
- [SpAnE](https://github.com/carlosfranzreb/spane) - MIT 说话人匿名化评测框架，提供语音内容与说话人隐私指标，并集成 VoicePrivacy Challenge 工作流。
- [Deepfake-Eval-2024](https://huggingface.co/datasets/nuriachandra/Deepfake-Eval-2024) - 人工标注的真实场景多模态深度伪造基准，包含来自 88 个网站、覆盖 52 种语言的 44 小时视频、56.5 小时音频和 1,975 张图像，用于评测对口型、换脸和扩散生成等真实世界操纵的检测；数据为 CC-BY-SA-4.0 且人工审核仅限评测（禁止训练），未发布评测代码或权重。

## 数据集与评测基准

### 数据集与评测 > 语音数据集

- [Emilia Dataset](https://huggingface.co/datasets/amphion/Emilia-Dataset) - 大规模多语种语音生成数据集（6 种语言，101k+ 小时），含 Emilia-Pipe 预处理；需申请访问，数据集卡标注 CC BY 4.0，但相关文档描述为 CC BY-NC 4.0。
- [LibriSpeech](https://www.openslr.org/12) - 英语 ASR 数据集（语音-文本对齐），常用于训练与评测.
- [Common Voice](https://github.com/common-voice/common-voice) - 社区驱动的多语种语音数据集。
- [FLEURS](https://huggingface.co/datasets/google/fleurs) - 多语种语音数据集（覆盖多语言），常用于 ASR 评测.
- [IndicVoices](https://huggingface.co/datasets/ai4bharat/IndicVoices) - 覆盖印度 22 种语言的朗读、即兴与对话语音语料（CC BY 4.0，需接受访问协议）。
- [Multilingual LibriSpeech (MLS)](https://www.openslr.org/94) - 大规模多语种语音数据集（ASR）。
- [VCTK Corpus](https://datashare.ed.ac.uk/handle/10283/3443) - 经典英语多说话人语音语料，覆盖 110 位不同口音说话人与约 400 句每人录音，常用于 TTS 与语音克隆。
- [VoxpopuliTTS](https://voxpopulitts.github.io/) - 基于 VoxPopuli 精炼得到的 30K 小时多语种 TTS 语料，适用于零样本语音生成及相关合成任务。
- [AISHELL-1](https://www.openslr.org/33) - 普通话语音识别数据集.
- [ASCEND](https://huggingface.co/datasets/CAiRE/ASCEND) - 在香港采集的中英对话语料，总计 10.62 小时，包含中英混说（数据：CC BY-SA 4.0）。
- [CS-Dialogue](https://huggingface.co/datasets/BAAI/CS-Dialogue) - 104 小时自发中英对话，提供整段音频和转写（数据：CC BY-NC-SA 4.0）。
- [Kazakh Speech Corpus (KSC)](https://www.openslr.org/102) - 面向哈萨克语 ASR 的众包朗读语料，含约 332 小时已转写语音（CC BY 4.0）。
- [GigaSpeech](https://github.com/SpeechColab/GigaSpeech) - 大规模英语语音语料，用于 ASR/SLU 研究.
- [AMI Meeting Corpus](https://groups.inf.ed.ac.uk/ami/corpus/) - 100 小时多模态会议语料，包含近讲与远场音频以及丰富的会议标注。
- [Switchboard-1 Release 2](https://catalog.ldc.upenn.edu/LDC97S62) - 经典英语电话会话语音语料，约 260 小时、2,400 通双声道通话，广泛用于 ASR 与说话人研究。
- [VoxKnesset](https://huggingface.co/datasets/ivrit-ai/VoxKnesset) - 带年龄与人口统计元数据的希伯来语议会纵向语音数据集，适用于说话人与语音建模研究。
- [Samrómur Milljón](https://huggingface.co/datasets/language-and-voice-lab/samromur_milljon) - 冰岛语朗读语料，含约 100 万条经自动核验的录音（CC BY 4.0）。
- [GigaSpeech2](https://github.com/SpeechColab/GigaSpeech2) - 面向低资源语言的官方大规模多领域 ASR 语料库，含自动爬取与转写修正流程。
- [LEMAS](https://lemas-project.github.io/LEMAS-Project/) - 150K 小时多语种音频套件，带词级时间戳，适用于 TTS、语音编辑与生成式语音任务。
- [Swivuriso](https://huggingface.co/datasets/dsfsi-anv/za-african-next-voices) - 面向 7 种南非语言、目标规模 3,000 小时的大型多语种语音数据集，适合低资源 ASR 研究。
- [WAXAL](https://huggingface.co/datasets/google/WaxalNLP) - 面向 27 种非洲语言的开放多语种语音语料，提供 ASR 与 TTS 子集，适合低资源语音研究。
- [WenetSpeech-Chuan](https://github.com/ASLP-lab/WenetSpeech-Chuan) - 面向四川话的大规模语音语料库，含丰富标注信息与公开 ASR/TTS 评测资源。
- [WenetSpeech-Formal](https://huggingface.co/datasets/TaurenMountain/WenetSpeech-Formal) - 含逐字转写和大语言模型辅助整理的书面语标注，用于中文口语转书面语（数据集为 CC BY 4.0）。
- [WenetSpeech-Wu](https://github.com/ASLP-lab/WenetSpeech-Wu-Repo) - 面向吴语的多维标注大规模语音语料库，含转写、翻译、情感标签与说话人属性。
- [WenetSpeech-Yue](https://github.com/ASLP-lab/WenetSpeech-Yue) - 面向粤语的大规模语音语料库，含丰富标注信息与公开 ASR/TTS 基准资源。
- [SynParaSpeech](https://github.com/ShawnPi233/SynParaSpeech) - 面向语音生成与理解的副语言语音数据集与合成流程，提供带时间戳的非言语事件标注。
- [NaijaS2ST](https://huggingface.co/datasets/McGill-NLP/NaijaS2ST) - 多口音平行语音翻译基准，将豪萨语、伊博语、约鲁巴语和尼日利亚皮钦语分别与英语配对。
- [TamilEOT](https://huggingface.co/datasets/santhosh-005/tamil-eot) - 从泰米尔语电话对话中标注的回合边界，可用于训练语义回合结束检测器（CC BY 4.0）。
- [Google Speech Commands v2](https://huggingface.co/datasets/google/speech_commands) - 用于关键词检测的众包英语单词短音频及背景噪声，选用 v0.02 版本（CC BY 4.0）。
- [Multilingual Spoken Words Corpus](https://mlcommons.org/datasets/multilingual-spoken-words/) - 覆盖 50 种语言的带对齐信息的口语词汇数据，用于关键词检测和语音词项检索（CC BY 4.0）。
- [Zeroth-Korean](https://www.openslr.org/40) - 带转写的韩语语料，提供独立的训练集和测试集，以及词典和语言模型（CC BY 4.0）。
- [VIVOS](https://zenodo.org/records/7068130) - 用于自动语音识别的越南语朗读语料，包含独立的训练集和测试集（CC BY-NC-SA 4.0，限学术用途）。
- [LibriTTS-R](https://www.openslr.org/141) - 对约 585 小时的 LibriTTS 多说话人英语语料进行音质修复，保留原有话语和文本，采样率为 24 kHz（CC BY 4.0）。
- [Casablanca](https://huggingface.co/datasets/UBC-NLP/Casablanca) - 覆盖八种阿拉伯语方言的带转写语料，提供方言和语码切换标注（CC BY-NC-ND 4.0）。
- [GTSinger](https://huggingface.co/datasets/GTSinger/GTSinger) - 多语种歌声语料，含乐谱、配对朗读和六种演唱技巧的音素级标注（CC BY-NC-SA 4.0）。
- [EmiliaDuplex](https://huggingface.co/datasets/AmphionLive/EmiliaDuplex) - 面向全双工语音模型的 5.58 万小时双声道对话语料，覆盖十种语言。
- [DuplexChat](https://github.com/sarulab-speech/DuplexChat) - 日英双语双说话人全双工对话语料，仅以重建元数据发布，不重新分发源音频。
- [VoxConverse](https://github.com/joonson/voxconverse) - 基于 YouTube 多说话人片段的音视频说话人分离数据集，超过 50 小时并附带 RTTM 标注（CC BY 4.0）。
- [CN-Celeb](https://cnceleb.org/) - 多场景中文名人说话人识别语料：3,000 名说话人、60 万+ 条语音、1,200+ 小时，覆盖 11 类场景，分为互不重叠的 CN-Celeb1（997 人）与 CN-Celeb2（1,996 人）。对研究机构与个人免费，禁止商用，版权仍归原始媒体所有者。
- [AliMeeting](https://www.openslr.org/119/) - 面向 ICASSP 2022 M2MeT 挑战赛的中文会议语料，共 118.75 小时：8 通道远场麦克风阵列加每位参会者耳麦，212 个训练、8 个验证、20 个测试会话，每段 15-30 分钟、2-4 人，附高质量转写（CC BY-SA 4.0）。
- [CHiME-6](https://www.openslr.org/150/) - CHiME-6 挑战赛使用的英语多通道远场会议数据，由 CHiME-5 修正阵列同步问题而来；包含训练/开发/测试音频、JSON 转写与会话平面图（CC BY-SA 4.0）。
- [AISHELL-3](https://www.openslr.org/93/) - 面向多说话人 TTS 的普通话语料：218 名母语说话人、88,035 条语句、约 85 小时，附性别与年龄段等属性和转写（Apache-2.0）。
- [AISHELL-4](https://www.openslr.org/111/) - 用 8 通道环形麦克风阵列实录的普通话会议语料：211 个会话、4-8 名说话人、共 120 小时，面向语音增强、分离、识别与说话人日志（CC BY-SA 4.0）。
- [MUSAN](https://www.openslr.org/17/) - 常用于 ASR、说话人与增强系统数据增强和噪声鲁棒性训练的音乐、语音与噪声语料，以单个 11 GB 压缩包分发（CC BY 4.0）。
- [LibriTTS](https://www.openslr.org/60/) - 由 LibriSpeech 有声书材料衍生的约 585 小时、24 kHz 英语多说话人朗读语料，按句切分并提供原始与规整文本，面向 TTS 研究（CC BY 4.0）。
- [Hi-Fi Multi-Speaker English TTS Dataset (Hi-Fi TTS)](https://www.openslr.org/109/) - 基于 LibriVox 有声书与 Project Gutenberg 文本的英语多说话人 TTS 语料：10 名说话人、约 291.6 小时（每人至少 17 小时）、44.1 kHz 采样（CC BY 4.0）。
- [CoVoST 2](https://huggingface.co/datasets/facebook/covost2) - 基于 Common Voice 的大规模语音翻译语料，覆盖 21 种语言到英语、英语到 15 种语言，约 2,880 小时、7.8 万说话人。许可记录不一致：GitHub 仓库标注 CC0-1.0，而 Hugging Face 数据集卡片元数据为 CC BY-NC 4.0，商用前需确认。
- [WenetSpeech](https://github.com/wenet-e2e/WenetSpeech) - 多领域普通话语料，共 2.24 万小时，其中 1 万小时以上为标注语音，来自 YouTube 与播客，转写由 OCR/ASR 生成并带置信度标注；下载需申请密码（CC BY 4.0）。
- [NOTSOFAR-1](https://huggingface.co/datasets/microsoft/NOTSOFAR) - CHiME-8 NOTSOFAR-1 远场会议语料：315 场约 6 分钟的会议、覆盖 30 个会议室，按 CC BY 4.0 提供多通道与单通道开发集，并配套 MIT 基线系统。
- [WenetSpeech4TTS](https://huggingface.co/datasets/Wenetspeech4TTS/WenetSpeech4TTS) - 由 WenetSpeech 重新切分、重新转写并按质量过滤得到的 12,800 小时普通话 TTS 语料，按质量分档发布，附 VALL-E 与 NaturalSpeech 2 基线；数据集卡的 CC BY 4.0 元数据与“仅限非商业研究”的使用条款并存。
- [MAGICDATA Mandarin Chinese Read Speech Corpus](https://www.openslr.org/68/) - 1,080 位母语者录制的 755 小时普通话朗读语音，转写准确率高于 98%，含训练/开发/测试集与说话人元数据，许可为 CC BY-NC-ND 4.0。
- [KeSpeech](https://github.com/KeSpeech/KeSpeech) - 覆盖普通话及八种官话次方言，27,237 位说话人、约 1,542 小时；采用自定义许可，仅限非商业使用、禁止再分发且不允许演绎。
- [Multilingual TEDx](https://www.openslr.org/100/) - 八种源语言的 TEDx 演讲，句子级对齐转写与目标语言译文，提供多向平行开发/测试集用于 ASR 与语音翻译（CC BY-NC-ND 4.0）。
- [VoxLingua107](https://cs.taltech.ee/staff/tanel.alumae/data/voxlingua107/) - 覆盖 107 种语言、共 6,628 小时的 YouTube 自动采集语音，用于语种识别，另含 33 种语言、1,609 条经志愿者核验的开发集。
- [VoxBlink2](https://voxblink2.github.io/) - 约 1,000 万条标注语音、11 万余名真实场景说话人（项目页称约 1.6 万小时），并提供开集说话人识别基准；仅发布 YouTube 链接、时间戳与标签。
- [CVSS (Massively Multilingual Speech-to-Speech Translation Corpus)](https://github.com/google-research-datasets/cvss) - 基于 Common Voice 与 CoVoST 2 的 21 语种到英语语音翻译语料（仓库已归档，语料仍可用），提供统一音色（CVSS-C）与音色迁移（CVSS-T）两种目标语音，各约 1,900 小时，采用 CC BY 4.0 许可。
- [Europarl-ST](https://www.mllp.upv.es/europarl-st/) - 2008–2012 年欧洲议会辩论，覆盖九种语言、72 个语音翻译方向；v1.1 新增罗马尼亚语、波兰语、荷兰语以及 train-noisy 数据集。
- [The People's Speech](https://huggingface.co/datasets/MLCommons/peoples_speech) - 三万小时英文对话语音语料，自带转写文本，以 CC BY-SA（含 CC BY 子集）许可允许学术与商业使用。
- [SPGISpeech](https://huggingface.co/datasets/kensho/spgispeech) - 5,000 小时专业转写的英文财报电话会议语音，转写为完整格式化文本（含大小写与标点），需接受 Kensho 条款、限非商业使用。
- [ICSI Meeting Corpus](https://groups.inf.ed.ac.uk/ami/icsi/) - 约 70 小时多通道近讲会议录音，附逐字转写、对话行为与语音质量标注，以 CC BY 4.0 公开发布。
- [AISHELL-2](https://www.aishelltech.com/aishell_2) - 1,000 小时 iOS 录制的清晰普通话朗读语音，另含 Android 与麦克风通道的开发/测试集，学术免费并提供工业级 ASR 配方。
- [EasyCall](https://huggingface.co/datasets/changelinglab/easycall-dysarthria) - 意大利语命令语音料，含 21 名健康说话人与 26 名构音障碍患者的 16,683 条录音，并附神经科医生的严重度评估，以 CC BY-NC 2.0 发布（2026-01-26）。
- [LJ Speech Dataset](https://keithito.com/LJ-Speech-Dataset/) - 美国公有领域的英语单说话人 TTS 语料，含 13,100 条朗读音频、约 24 小时及转写文本。
- [THCHS-30](https://www.openslr.org/18) - 清华大学 CSLT 发布的普通话朗读语料，约 30 小时音频及转写；OpenSLR 标注 Apache-2.0，发布说明面向研究用途。
- [ST-CMDS](https://www.openslr.org/38) - 含 855 名说话人、102,600 条普通话语音的语料，以 CC BY-NC-ND 4.0 发布，仅限非商业使用。
- [JSUT](https://sites.google.com/site/shinnosuketakamichi/publication/jsut) - 约 10 小时的日语单说话人 TTS 语料；音频限研究与个人使用，商业使用需另行联系，文本组件另有条款。
- [JVS Corpus](https://sites.google.com/site/shinnosuketakamichi/research-topics/jvs_corpus) - 约 30 小时的日语多说话人语料，含 100 名专业说话人的普通、耳语与假声语音；音频与文本条款分开。
- [Primewords Chinese Corpus Set 1](https://www.openslr.org/47) - 上海 Primewords 发布的 100 小时普通话朗读语音及转写，采用 CC BY-NC-ND 4.0 许可。
- [YODAS v3](https://huggingface.co/datasets/espnet/yodas3.1) - 网络抓取的多语言语音语料库，包含超过 110 万小时高带宽立体声音频，覆盖 100 多种语言并附带元数据与转写。
- [VoxCanvas-41M](https://huggingface.co/datasets/zkniu/VoxCanvas) - 中英双语指令式语音编辑数据集，包含约 4100 万个编辑对，涵盖内容编辑与副语言人声编辑。
- [TAGARELA](https://huggingface.co/datasets/freds0/TAGARELA) - 葡萄牙语播客语音数据集，包含 8,972 小时巴西葡萄牙语与欧洲葡萄牙语音频，并提供 ASR 子集和干净 TTS 子集。
- [AffectSpeech](https://github.com/jeremychee4/AffectSpeech) - 英语情感语音数据集，包含 253,799 条语音和 152 万条细粒度文本描述，用于语音情感描述生成与情感 TTS。
- [OMPAL Corpus](https://github.com/phantomhsieh/OMPAL-corpus) - 普通话发音评测语料库，包含 49 名说话人的 1,850 条语音（82 条母语者、1,768 条法语母语学习者录音），附专家词级准确度、流利度与韵律标注（CC BY 4.0）。
- [Granary-v2](https://huggingface.co/datasets/nvidia/Granary-v2) - 仅发布清单文件的语音数据集，覆盖 48 种语言、16 个来源语料的约 41.99 万小时标注数据，提供规范化转写、ITN、字幕、语码转换文本、语音问答与翻译等六类文本目标。
- [CVSS-X](https://huggingface.co/datasets/lgris/CVSS-X) - 涵盖 28 种语言、总时长超过 16,000 小时的合成语音到语音翻译数据集，采用 CC-BY-NC-4.0 许可面向非商业研究发布。
- [EmoTa](https://huggingface.co/datasets/aaivu-labs/EmoTa) - 泰米尔语情感语音语料库，包含 22 名说话人的 936 条语音及 9 类情感和 19 个语义标签，需接受学术/商业许可后通过 gated access 获取。
- [KasaSpeech](https://huggingface.co/datasets/Kennethdot/Ghana_English-Twi_Code-switching_Speech) - 英语-契维语语码转换语音语料库，含 54,855 条人工转写录音（95.58 小时），适用于 ASR、TTS 与多语言语音研究（Apache-2.0）。
- [Korean-Japanese Code-Switching Speech](https://huggingface.co/datasets/thetaone-ai/Korean-Japanese-Code-Switching-Speech) - 小型韩语-日语语码转换 ASR 评测集，包含 450 条语音及句子级转写（Apache-2.0）。
- [Zambia Multilingual ASR Dataset](https://huggingface.co/datasets/buumba641/Zambia-MultiLingual-ASR-Dataset) - 来自 ZamVoice 项目的 Bemba、Nyanja 与 Tonga 社区共建语音语料库，结合基准录音与持续扩充的真实场景语音（CC-BY-4.0）。
- [AV-Deepfake1M](https://github.com/ControlNet/AV-Deepfake1M) - ACM MM 2024 提出的大规模音视频深度伪造基准，包含超过 100 万段视频及时间定位标注；数据需签署 EULA 获取且限非商业用途。
- [Open Yap 1K](https://huggingface.co/datasets/TheAgenticDataCompany/open-yap-1k) - 1,000 小时、48 kHz 双声道英语全双工自然对话语料库；Hugging Face 公开样本包含 8.92 小时、16 段对话，以 CC-BY-4.0 发布，完整语料需按 Open Yap 1K Data Use Agreement 申请获取。
- [WorldSpeech](https://huggingface.co/datasets/disco-eth/WorldSpeech) - 65,072 小时多语言 ASR 语料库，含人工转写，覆盖 88 种语言、127 个语言区域变体，采样率 24 kHz，素材来自议会、公共广播、公有领域有声书和国际机构；采用 CC-BY-NC-4.0 许可。
- [GigaSpeech 3](https://huggingface.co/datasets/speechcolab/gigaspeech3) - 39,000 小时弱标注阿拉伯语 ASR 语料库，约 1,000 万条语音片段，覆盖阿尔及利亚、埃及、伊拉克、沙特和叙利亚方言；以仅限研究用途的条款发布。
- [Basis Global Emotions](https://huggingface.co/datasets/basis-ai/basis-global-emotions) - 525 小时多语言表现力语音数据集，包含 137,696 条录音、54,575 个系列、10,420 位说话人和 108 个语言区域，配有情绪或表达方式指令，需人工审核访问申请并遵循 Basis Data License 1.0。
- [ParaSpeechCaps](https://huggingface.co/datasets/ajd12342/paraspeechcaps) - 大规模语音风格标注资源，覆盖 59 个说话人级与情境级风格标签，包含 282 小时人工标注和 2,427 小时自动标注训练数据；仅提供标注、不包含源音频，采用 CC-BY-NC-SA-4.0 许可。
- [AppTek Call-Center Dialogues](https://huggingface.co/datasets/apptek-com/apptek_callcenter_dialogues) - 128.6 小时长时英语呼叫中心语料，覆盖 14 种口音群体和 16 个服务领域，提供用于 ASR 与说话人分离的分离声道音频标注；采用 CC-BY-SA-4.0。
- [DongLaoAudio Vi-En 2000h](https://huggingface.co/datasets/DongLao/DongLaoAudio-Vi-En-2000h) - 约 2,009 小时的合成越南语-英语语码转换语音数据集，覆盖 4,690 个声音和 24 kHz FLAC 音频；采用 CC-BY-4.0。
- [Kazakh Speech Dataset](https://huggingface.co/datasets/Flamme-VRM/kazakh-speech-dataset) - 约 726 小时众包哈萨克语 ASR 语料，采用 16 kHz FLAC，基于 KSC2 语料构建；数据集卡声明采用 CC-BY-4.0。
- [Latin-Audio](https://huggingface.co/datasets/Ken-Z/Latin-Audio) - Vox Classica 古典拉丁语语音-文本数据集，包含约 73 小时音频与转写文本（Parquet 格式），音频来自 DCC、Nuntii Latini 与 LibriVox 拉丁语收藏；采用 CC-BY-4.0。
- [Svarah](https://huggingface.co/datasets/ai4bharat/Svarah) - 9.6 小时印度口音英语转写基准，覆盖 19 个邦 65 个地区的 117 名说话人和朗读、自发对话场景；数据采用 CC BY 4.0 并需申请访问，AI4Bharat/Svarah 仓库提供评测脚本。
- [MultiMed](https://huggingface.co/datasets/leduckhai/MultiMed) - 多语言医疗语音识别数据集，覆盖越南语、英语、德语、法语和普通话，包含口音与临床录音条件、基线和已发布检查点（数据与权重为 MIT；仓库代码未声明许可）。
- [VietMed](https://huggingface.co/datasets/leduckhai/VietMed) - 越南语医疗 ASR 数据集与基准，提供标注语音、未标注医疗/通用语音、ICD-10 与说话人元数据，以及更新后的音频转写对齐；数据卡声明 MIT，代码和检查点条款未声明。
- [Eka Medical ASR Evaluation Dataset](https://huggingface.co/datasets/ekacare/eka-medical-asr-evaluation-dataset) - 公开医疗 ASR 评测集，包含 3,619 条英语和 320 条印地语录音，共 3,939 条，覆盖药物与疾病名称、医疗句子口述及即兴对话，附带医学实体标注和公开排行榜结果；数据为 MIT。
- [NE-MultiSpeech](https://huggingface.co/datasets/MWirelabs/northeastbench-speech) - 面向印度东北部语言的社区语音语料、八语言 ASR 基准和基于 Whisper-medium 微调的模型，覆盖卡西语、加罗语、米佐语、那加梅斯语、科克博罗克语、阿萨姆语、查克马语和万乔语；基准、受限访问语料与模型权重均为 CC-BY-4.0。
- [VoxTubeS](https://huggingface.co/datasets/nii-yamagishilab/VoxTubeS) - 源自 129 万条 VoxTube 英语话语的七个说话人匿名化语音变体隐私基准，人工审核访问，用于研究不可关联性、会话级关联、说话人验证、语言一致性与公平性；数据为 CC-BY-NC-SA-4.0，匿名化代码与模型权重未发布。
- [MGhana-ST](https://huggingface.co/datasets/adwumatech-ai/mghana-st) - CC-BY-4.0 低资源加纳语言语音到英语翻译数据集，将加语、契维语（阿夸皮姆与阿散蒂）、埃维语和芳蒂语语音与母语标注者直接从音频翻译的英文译文配对，并附带语音与非语音事件标注。

### 数据集与评测 > 分离/增强数据集

- [DNS Challenge](https://github.com/microsoft/DNS-Challenge) - 深度噪声抑制挑战赛数据集，用于语音增强评测.
- [AEC Challenge](https://github.com/microsoft/AEC-Challenge) - 官方声学回声消除挑战数据集，包含来自海量设备、说话人与真实环境的真实与合成录音。
- [Clarity Enhancement Challenge (CEC)](https://claritychallenge.org/docs/cec3/cec3_intro) - 官方助听器语音增强挑战系列，提供可下载数据集、真实/模拟场景与面向可懂度/音质的评测赛道。
- [WHAM! / WHAMR!](http://wham.whisper.ai/) - 经典带噪/带混响语音分离数据集，在 WSJ0-2mix 基础上引入真实环境噪声与房间混响。
- [VoiceBank + DEMAND (VBD)](https://datashare.ed.ac.uk/handle/10283/2791) - 经典成对干净/带噪数据集，常用于语音增强.
- [LibriCSS](https://github.com/chenzhuo1011/libri_css) - 面向长时重叠远场 LibriSpeech 风格录音的连续语音分离 benchmark 与评测流水线。
- [RIR-Mega-Speech](https://huggingface.co/datasets/mandipgoswami/rir-mega-speech) - 带逐文件声学元数据的混响语音语料库，适合稳健 ASR 与去混响评测。
- [URGENT 2026 Track 1](https://huggingface.co/datasets/lichenda/urgent26_track1_universal_se) - ICASSP 2026 URGENT 挑战 Track 1 的通用语音增强预模拟训练与验证集。
- [LibriMix](https://github.com/JorisCos/LibriMix) - 基于 LibriSpeech 与 WHAM 噪声构建的开源语音分离数据集，覆盖带噪双说话人与三说话人混合场景。
- [MUSDB18](https://sigsep.github.io/datasets/musdb.html) - 音乐源分离评测数据集（人声/伴奏等）。
- [Treble10-Speech](https://huggingface.co/datasets/treble-technologies/Treble10-Speech) - 采用仿真房间声学生成的远场语音录音，提供单声道和六通道版本（音频为 CC BY 4.0）。

### 数据集与评测 > 评测基准与指标

- [MultiTalkBench](https://huggingface.co/datasets/MultiTalk/MultiTalkBench) - 评测中英文长语音对话，包含多人场景的受话者选择与轮次交接（数据为 CC BY-SA 4.0）。
- [LibriSpeech-Real-QA](https://huggingface.co/datasets/light1726/librispeech-realtime-qa) - 基于 LibriSpeech 的流式评测，检查模型能否在音频流结束前识别目标词并作答（音频与标注：CC BY 4.0）。
- [HearInContext](https://huggingface.co/datasets/OPPOer/HearInContext) - 用同一条合成语音配对不同语境，考查普通话及英语 ASR 的同音词消歧能力（新增内容：Apache-2.0；源材料沿用各自条款）。
- [DAI-ASR-I18N](https://huggingface.co/datasets/davidai-labs/DAI-ASR-I18N) - 面向 21 种语言双人对话的转写与说话人分段评测；双声道音频需按专门的数据使用协议申请。
- [SUPERB](https://superbbenchmark.github.io/) - 自监督语音表征评测基准套件，覆盖多任务.
- [HEAR Benchmark](https://hearbenchmark.com/) - 音频表征评测基准套件，覆盖多种下游任务.
- [SpeechEval](https://huggingface.co/datasets/Hui519/SpeechEval) - 大规模多语种可解释语音质量评测基准，覆盖质量评估、成对比较、改进建议与深伪检测。
- [MCL-MLAAD](https://github.com/xuanxixi/Multilingual-Source-Tracing) - 面向语音深伪源追踪的多语种基准，覆盖 6 种语言下的单语与跨语种评测协议。
- [IndicSynth](https://github.com/vdivyas/IndicSynth) - 面向多语种深伪检测与反伪造研究的大规模合成语音数据集，覆盖 12 种低资源印度语言。
- [XMAD-Bench](https://github.com/ristea/xmad-bench) - 跨域多语种音频深伪基准，训练/测试划分在说话人、生成器和真实音源上显式隔离，用于检验真实场景鲁棒性。
- [ASVspoof](https://www.asvspoof.org/) - 语音深伪检测与防伪说话人验证领域的经典 anti-spoofing 基准与评测协议，配套官方 baseline 与 scoring package。
- [TidyVoice 2026 Challenge](https://tidyvoice2026.github.io/) - 基于多语言 TidyVoiceX 数据集的 Interspeech 2026 跨语言说话人验证基准，提供公开评测协议、baseline 与 leaderboard。
- [UltraEval-Audio](https://github.com/OpenBMB/UltraEval-Audio) - 面向语音理解与语音生成模型的统一评测框架，覆盖 34+ 基准任务。
- [CV3-Eval](https://github.com/QwenAudio/CV3-Eval) - 面向真实场景零样本语音合成的开源评测基准与工具包，覆盖多语言、跨语言与情感克隆设置。
- [Open ASR Leaderboard](https://github.com/huggingface/open_asr_leaderboard) - 可复现 ASR 基准与排行榜，覆盖英语短音频、长音频和多语种赛道，并统一 WER / RTFx 评测。
- [Open TTS Leaderboard](https://github.com/huggingface/open-tts-leaderboard) - 可复现的 TTS 评测脚本，支持在多个基准数据集上评估可懂度、生成速度和流式延迟。
- [FA-Bench](https://github.com/olewave/fa-bench) - 评测干净和含噪语音的词级及音素级时间戳准确度；需自行获取 TIMIT 和 Buckeye 语料。
- [JiWER](https://github.com/jitsi/jiwer) - 轻量级 Python ASR 误差评测工具，覆盖 WER、MER、WIL、WIP 与 CER，并基于快速最小编辑距离计算。
- [MeetEval](https://github.com/fgnt/meeteval) - 面向会议转写评测的工具箱，覆盖 cpWER、ORC WER、MIMO WER、时间约束变体与 DER 包装器。
- [pyannote.metrics](https://github.com/pyannote/pyannote-metrics) - 面向说话人分离系统的可复现评测、诊断与误差分析工具箱，覆盖检测、分段与 diarization 等任务。
- [DIHARD Challenge](https://dihardchallenge.github.io/dihard3/) - 说话人分离领域的经典 hard-domain benchmark/challenge 系列，覆盖多域音频、标准化评分协议与 shared-task 排行。
- [VocalBench](https://github.com/SJTU-OmniAgent/VocalBench) - 语音交互模型口语对话能力评测基准，覆盖语义、声学、聊天质量、鲁棒性与延迟。
- [MMSU](https://huggingface.co/datasets/ddwang2000/MMSU) - 多任务口语理解与推理评测基准，覆盖 17 个语音数据集上的 47 项任务，包含指令跟随、知识理解、推理、安全与情感识别。
- [VoiceBench](https://github.com/MatthewCYM/VoiceBench) - LLM语音助手综合评测基准.
- [VoiceAssistant-Eval](https://github.com/mathllm/VoiceAssistant-Eval) - 面向语音助手的评测基准与代码，覆盖听、说、看三类能力。
- [VoiceAgentBench](https://huggingface.co/datasets/krutrim-ai-labs/VoiceAgentBench) - 面向语音助手 agentic 任务的评测基准，覆盖多语种口语工具调用、多轮工作流与安全请求。
- [VoxEval](https://huggingface.co/datasets/qqjz/VoxEval) - 面向端到端 spoken language model 的纯语音知识理解基准，覆盖口语问答、口语数学推理，并提供公开数据与已发布评测代码。
- [WildSpeech-Bench](https://huggingface.co/datasets/tencent/WildSpeech-Bench) - 面向端到端 Speech LLM 的真实场景评测基准，覆盖真实对话音频、语音特有现象与 query-aware 评测。
- [LongSpeech](https://huggingface.co/datasets/ATH-MaaS/Marco_Longspeech) - 面向长时语音理解的多任务 benchmark，覆盖十万级约 10 分钟音频，并统一评测 ASR、翻译、摘要、问答、说话人数统计与语言理解。
- [MTalk-Bench](https://huggingface.co/datasets/FreedomIntelligence/MTalk-Bench) - 面向多轮 speech-to-speech 对话的评测基准，覆盖语义、副语言与环境声能力，并结合 arena 与 rubric 两类评测协议。
- [EchoMind](https://huggingface.co/datasets/hlt-cuhksz/EchoMind) - 面向共情语音大模型的多层级评测基准，串联内容理解、声学线索感知、推理与响应生成。
- [PARSA-Bench](https://huggingface.co/datasets/MohammadJRanjbar/PARSA-Bench) - 面向波斯语音频语言模型的综合评测基准，覆盖 16 个任务，横跨语音理解、副语言分析与文化音频推理。
- [SpeechParaling-Bench](https://speechparaling-bench.github.io/) - 面向副语言感知语音生成的中英双语评测基准，覆盖 100+ 特征、动态控制与情境适配。
- [HumDial Challenge](https://aslp-lab.github.io/HumDial-Challenge/) - 类人语音对话基准/挑战赛，覆盖情感智能与全双工交互两条主线。
- [Full-Duplex-Bench-v3](https://daniellin94144.github.io/FDB-v3-demo/) - 面向全双工语音 Agent 的评测基准，覆盖真实口吃/自我修正、多步工具调用与延迟分析。
- [WearVox](https://github.com/facebookresearch/WearVox) - 面向 AI 眼镜等可穿戴场景的第一批多通道自我视角语音助手评测基准。
- [CS3-Bench](https://huggingface.co/datasets/VocalNet/CS3-Bench) - 面向中英混说 speech-to-speech 系统的评测基准，覆盖知识问答与开放式对话。
- [ContextASR-Bench](https://huggingface.co/datasets/MrSupW/ContextASR-Bench) - 面向上下文感知语音识别的大规模基准，聚焦命名实体识别与领域相关转写能力。
- [Voxlect](https://github.com/tiantiaf0627/voxlect) - 面向全球方言与区域语言的语音基础模型评测基准，建立在 30 个公开语料之上。
- [SimbaBench](https://huggingface.co/datasets/UBC-NLP/SimbaBench_dataset) - 面向非洲语音技术的大规模评测基准，覆盖 61 种语言与 ASR、TTS、口语语种识别任务。
- [NADI 2025](https://nadi.dlnlp.ai/2025/index.html) - ArabicNLP 2025 官方多方言阿拉伯语语音处理 shared task，覆盖方言识别、ASR 与口语加注恢复。
- [Bambara ASR Benchmark](https://huggingface.co/datasets/MALIBA-AI/bambara-asr-benchmark) - 面向 Bambara 语的标准化 ASR 基准，配套公开排行榜，用于受控低资源识别评测。
- [NV-Bench](https://huggingface.co/datasets/CharlesNi/NV-Bench) - 面向表达型 TTS 的非言语发声基准，含真人参考音频、14 类非语言事件与可控性/逼真度评测。
- [InstructTTSEval](https://huggingface.co/datasets/CaasiHUANG/InstructTTSEval) - 面向指令跟随 TTS 的评测基准，含 6k 条中英测试样本，覆盖声学参数、描述性风格与角色扮演提示。
- [TTS General Benchmark](https://huggingface.co/datasets/sarvamai/tts-general-benchmark) - 覆盖 11 种印度语言的 TTS 多语种评测基准，含高质量与电话语音场景子集。
- [TTS Robustness Benchmark](https://huggingface.co/datasets/sarvamai/tts-robustness-benchmark) - 面向多语种 TTS 鲁棒性的压力测试基准，覆盖数字、缩写、代码混合、命名实体、URL 等难例。
- [TTSDS2](https://github.com/ttsds/ttsds) - 持续更新的多语种 TTS 评测基准与工具链，结合主观评分、抗泄漏测试集与接近人类判断的综合评分。
- [VoiceMOS Challenge](https://sites.google.com/view/voicemos-challenge/) - 面向合成语音自动 MOS 预测的官方评测基准系列，提供 shared task 赛道与语音质量评测协议。
- [WenetSpeech-Wu-Bench](https://huggingface.co/datasets/ASLP-lab/WenetSpeech-Wu-Bench) - 吴语语音处理综合基准，覆盖 ASR、AST、说话人属性、情感识别、TTS 与指令 TTS。
- [GigaSpeechBench](https://huggingface.co/datasets/speechcolab/GigaSpeechBench) - 人工标注的多语种语音识别与语音翻译基准，共 54 个测试子集，覆盖方言、口音、垂直领域及老年人与儿童语音（数据集为 CC BY 4.0）。
- [Puno Quechua ASR benchmark](https://github.com/QuechuaBase/asr-puno-quechua) - 提供普诺克丘亚语朗读和自发语音的可复现 ASR 数据划分与评测，Common Voice 音频需单独获取。
- [Whisper-RIR-Mega](https://huggingface.co/datasets/mandipgoswami/whisper-rirmega-bench) - 成对干净/混响语音基准，用于评测 Whisper 类 ASR 在房间声学条件下的鲁棒性。
- [UTMOS22](https://github.com/sarulab-speech/UTMOS22) - 基于自监督模型的 MOS 预测系统，常用作 TTS 自然度自动指标。
- [SpeechMOS](https://github.com/tarepan/SpeechMOS) - 易用的语音 MOS 预测器封装（torch.hub），包括 UTMOS 等。
- [OpenSTBench](https://github.com/sjtuayj/OpenSTBench) - 面向离线和流式语音翻译的评测工具，覆盖翻译质量、语音质量和延迟。
- [OmniSTEval](https://github.com/pe-trik/OmniSTEval) - 评测短音频和长音频的同声语音翻译，重新切分长段输出后衡量翻译质量与延迟。
- [voicetest](https://github.com/voicetestdev/voicetest) - 通过命令行运行基于场景的语音智能体回归测试，支持导入配置、模拟对话与可选的音频检查。
- [Duplex-MPE](https://huggingface.co/datasets/ChengqianMa/Duplex-MPE) - 通过配对的合成英语多人对话，评测全双工语音助手何时回答、保持沉默或停止说话。
- [BenchmarkSTT](https://github.com/ebu/benchmarkstt) - 欧洲广播联盟的转写评测命令行工具，支持可配置的文本归一化、词错误率计算和差异可视化。
- [VoxMem](https://github.com/swagshaw/voxmem) - 跨会话语音对话记忆基准，考查对话内容、说话人、声音线索和环境音的记忆。
- [LiveKit eot-bench](https://github.com/livekit/eot-bench) - 使用 14 种语言的人机对话真实停顿，比较回合结束检测的延迟和误判截断情况。
- [PASQA](https://huggingface.co/ly-corporation/PASQA) - 面向日语合成语音的质量预测模型，重点评估音高重音是否正确。
- [EdAcc](https://groups.inf.ed.ac.uk/edacc/) - 包含多种国际口音的双人英语对话语料，并提供自动语音识别评测脚本。
- [dscore](https://github.com/nryant/dscore) - 说话人日志评分参考工具，可从 RTTM 参考与系统输出计算 DER 与 JER，并做最优说话人映射（BSD-2-Clause）。
- [sacreBLEU](https://github.com/mjpost/sacrebleu) - 可复现的 BLEU 实现，内置标准分词器与测试集管理，常用于语音翻译、描述生成等文本生成任务的评测打分（Apache-2.0）。
- [MIVAS Bench](https://github.com/bluejay-ai-dev/mivas-bench) - MIT 许可的基准，将语音到语音模型放入医疗、法律和客服等多智能体行业工作流，用确定性验证器评分工具使用、转接路径和最终数据库状态。
- [AudioBench](https://github.com/AudioLLMs/AudioBench) - 面向音频大模型的评测框架与基准，覆盖语音、音频场景与声音理解，聚合 50+ 数据集并提供公开榜单；源码为 CC BY-NC（非商业），各数据集沿用各自条款。
- [NVIDIA NeMo Voice Agent](https://github.com/NVIDIA-NeMo/labs-Voice-Agent) - Apache-2.0 的 NVIDIA NeMo 框架：用 Nemotron 等开放模型跑 WebSocket 语音 Agent（流式 ASR、话轮结束检测、TTS、说话人分离），并附带语音 Agent 评测工具，含 4 个基准套件（eva_airline、tau2_airline、tau2_retail、tau2_telecom）共 328 个场景。
- [AIR-Bench](https://github.com/OFA-Sys/AIR-Bench) - 面向大型音频语言模型的音频指令基准：19 项基础任务（约 1.9 万道单选）与 2,000 条开放式对话实例，由 GPT-4 类裁判打分；代码采用 Apache-2.0。
- [Dynamic-SUPERB](https://github.com/dynamic-superb/dynamic-superb) - 面向通用语音语言模型的协作式指令基准，按阶段扩展（Phase-2 含 180 项任务），并开放社区贡献新任务。
- [Higgs-Multilingual-Eval](https://huggingface.co/datasets/bosonai/Higgs-Multilingual-Eval) - 面向 110 种语言、8000 多名说话人的零样本语音克隆 TTS 开放基准：每种语言 100 条评测样本，包含 16 kHz 参考音频、转写和不同的目标文本，素材来自 13 个公开语料库。评测代码采用 Apache-2.0，数据集采用 CC-BY-SA-4.0。
- [μ-Bench](https://huggingface.co/datasets/linqihao/mu-bench) - 闭环全双工多用户语音智能体基准，模拟参与者拥有彼此隔离的目标、知识和权限：覆盖 20 个领域的 100 个场景、800 个基础用例，以会话级 Joint Task Success、Pure JTS 和 ATC 诊断评分。发布包包含模拟器/运行器、用例数据、参考音频、系统适配器与评审器；代码和原创基准内容采用 Apache-2.0。
- [FMSU-Bench](https://github.com/ASLP-lab/FMSU-Bench) - 细粒度多维语音理解的数据管线、评测基准与基于 Qwen3-Omni 的 FM-Speech 模型，代码、权重与数据集均已发布（Apache-2.0）。
- [SoulX-Singer-Eval](https://github.com/Soul-AILab/SoulX-Singer-Eval) - 零样本歌声合成评测套件，覆盖美感质量、信号质量、发音、说话人相似度与旋律精度，提供 MOS 预测模型与 MCD 指标（代码 Apache-2.0；数据集 CC BY-NC 4.0）。
- [tts-bench](https://github.com/5uck1ess/tts-bench) - 本地 TTS 基准，在 CPU、CUDA 与 Apple Silicon 上评测 109 个模型的首包时间、实时因子、内存、WER、相似度与听感偏好（代码 MIT；各 TTS 模型许可独立）。
- [HiKE](https://github.com/ThetaOne-AI/HiKE) - 韩语-英语语码转换 ASR 基准，包含 1,121 条测试语音及短语级与句子级分层评测指标（Apache-2.0）。
- [MSEB Simple Voice Questions（MSEB SVQ）](https://huggingface.co/datasets/google/mseb_svq) - Massive Sound Embedding Benchmark 的短音频问题评测集，覆盖 26 个地区、17 种语言及多种声学条件，用于音频问答、检索、分类与聚类等任务。
- [AU-Harness](https://github.com/ServiceNow/AU-Harness) - 面向音频大语言模型的开源评测工具包，支持跨任务与推理后端的统一高效评测。
- [Nanori](https://huggingface.co/datasets/fishaudio/nanori) - 面向日语 TTS 专有名词发音评测的基准，包含 777 个覆盖地名、药名和企业名的句子，评测代码采用 Apache-2.0，数据采用 CC-BY-4.0。
- [Yomiwake](https://huggingface.co/datasets/fishaudio/yomiwake) - 面向日语 TTS 上下文读音评测的基准，包含 500 个评分句子，覆盖日语、西班牙语和英语，并标注 577 处数字与缩写片段；评测代码采用 Apache-2.0，数据采用 CC-BY-4.0。
- [VoxSafeBench](https://github.com/AmphionTeam/VoxSafeBench) - 面向语音语言模型社会对齐的两层基准，从安全性、公平性和隐私三个维度评估内容相关风险与音频条件风险；仓库代码和受限访问的数据集采用 Apache-2.0。
- [Codec-SUPERB](https://github.com/voidful/Codec-SUPERB) - 面向语音、音频和音乐任务的神经音频编码器评测基准与 Python 工具库，提供统一数据集和排行榜；README 声明 MIT 代码许可，但核对版本根目录没有 LICENSE 文件，集成编码器和数据集另受各自条款约束。
- [SpeechJudge](https://github.com/AmphionTeam/SpeechJudge) - 语音自然度评测套件，包含 9.9 万条人类偏好对、评测基准与基于 Qwen2.5-Omni 的生成式奖励模型，用于比较零样本 TTS 输出；权重和数据为 CC BY-NC 4.0（数据需申请访问），未声明代码许可。
- [MTR-DuplexBench](https://github.com/ZhangHe0918/MTR-DuplexBench) - 多轮全双工语音对话评测基准，覆盖对话质量、对话特征、指令遵循与安全性；代码为 Apache-2.0，非 CANDOR 基准数据为 CC BY 4.0，CANDOR 派生片段需按 CANDOR Corpus License 人工申请。
- [RedVox](https://github.com/hlt-mt/redvox) - 多语种语音安全与公平性红队基准，包含英语、德语、西班牙语、法语和意大利语共 3,414 条真实人声测试样本，覆盖语音、静音和噪声条件；评测代码为 Apache-2.0，人工审核数据集未声明明确许可并禁止用于训练、声音克隆和身份识别，且未发布模型权重。

## 语音大模型与实时系统

### 语音大模型 > 端到端语音模型

- [Mini-Omni2](https://github.com/gpt-omni/mini-omni2) - 全模态交互模型，支持端到端语音对话、实时语音输出，以及可打断的 duplex 语音交互。
- [Fun-Audio-Chat](https://github.com/QwenAudio/Fun-Audio-Chat) - 面向自然低延迟语音交互的大型音频语言模型，支持语音 function calling、音频理解与口语问答。
- [Qwen2.5-Omni](https://github.com/QwenLM/Qwen2.5-Omni) - 端到端多模态模型，支持实时流式语音生成.
- [Baichuan-Audio](https://github.com/baichuan-inc/Baichuan-Audio) - 端到端语音交互框架（理解+生成一体）。
- [LLaMA-Omni](https://github.com/ictnlp/LLaMA-Omni) - 基于 Llama-3.1 的低延迟端到端语音交互模型。
- [Ming-UniAudio](https://github.com/inclusionAI/Ming-UniAudio) - 统一语音理解、生成与自由编辑的 Speech LLM，采用连续语音 tokenizer。
- [Step-Audio-R1](https://github.com/stepfun-ai/Step-Audio-R1) - 实时语音交互模型（开源推理代码与权重）。
- [Step-Audio2](https://github.com/stepfun-ai/Step-Audio2) - 面向语音对话、音频理解、情感推理与工具调用的端到端多模态音频模型。
- [VocalNet](https://github.com/SJTU-OmniAgent/VocalNet) - 语音大模型：多 token 预测提升实时生成速度与质量.
- [LLaSO](https://github.com/EIT-NLP/LLaSO) - 可复现实验栈：开放数据+基准+参考模型。
- [Freeze-Omni](https://github.com/VITA-MLLM/Freeze-Omni) - 冻结 LLM 的低延迟语音对话。
- [MooER](https://github.com/MooreThreads/MooER) - 基于 LLM 的 ASR/AST，小数据伪标签训练.
- [ESPnet-SpeechLM](https://github.com/espnet/espnet/tree/master/egs2/TEMPLATE/speechlm1) - ESPnet 官方 SpeechLM 工具包。
- [TADA](https://github.com/humeai/tada) - Hume AI TTS，Text-Acoustic Dual Alignment（实时系数 0.09）。
- [speech-to-speech](https://github.com/huggingface/speech-to-speech) - Hugging Face 端到端语音对话管线（STT+LLM+TTS）。
- [Voice Agent With NVIDIA Open Models](https://github.com/pipecat-ai/nemotron-january-2026) - 使用 Nemotron Speech ASR + Nemotron 3 Nano LLM + Magpie TTS 的语音 Agent 样例工程（参考实现）。
- [Ultravox](https://github.com/fixie-ai/ultravox) - 面向实时语音的开源多模态 LLM，将语音直接映射到 LLM 表示空间，无需独立 ASR 阶段。
- [GLM-4-Voice](https://github.com/zai-org/GLM-4-Voice) - 智谱 AI 端到端中英语音模型，支持实时对话以及情感、语调、语速和方言控制。
- [Qwen3-Omni](https://github.com/QwenLM/Qwen3-Omni) - Qwen 端到端多语言全模态模型，支持文本、音频、图像和视频输入，以及实时文本与语音输出。
- [MiniCPM-o 4.5](https://huggingface.co/openbmb/MiniCPM-o-4_5) - OpenBMB 高效全模态模型，支持实时流式音视频交互以及文本和语音输出。
- [Kimi-Audio](https://github.com/MoonshotAI/Kimi-Audio) - 开源音频基础模型，覆盖音频理解、生成与语音对话。
- [Qwen2-Audio](https://github.com/QwenLM/Qwen2-Audio) - 可分析音频、接收语音指令，以文字作答。7B 和 7B-Instruct 权重采用 Apache-2.0。
- [Audio Flamingo](https://github.com/NVIDIA/audio-flamingo) - NVIDIA 音频理解大模型系列，覆盖语音、声音与音乐；权重仅限非商业用途。
- [Mini-Omni](https://github.com/gpt-omni/mini-omni) - 实时端到端语音大模型，可边思考边说话并流式输出音频。
- [LLaMA-Omni2](https://github.com/ictnlp/LLaMA-Omni2) - 基于大模型的模块化实时语音对话系统，采用自回归流式语音合成；模型仅限学术研究。
- [VITA-Audio](https://github.com/VITA-MLLM/VITA-Audio) - 快速交错跨模态 token 生成，实现低首包延迟的语音大模型（NeurIPS 2025）。
- [LFM3-Audio-2B](https://huggingface.co/LiquidAI/LFM3-Audio-2B) - 支持多语言转写、合成和翻译的音频语言模型；流式识别和语音对话仅支持英语（LFM Open License v1.0）。
- [Westlake-Omni](https://github.com/xinchen-ai/Westlake-Omni) - 中文情感语音交互模型，使用统一的离散语音与文本 token，并同时输出文本和语音。
- [Phi-4-multimodal-instruct](https://huggingface.co/microsoft/Phi-4-multimodal-instruct) - 微软多模态模型，接受语音与图像输入并输出文本，覆盖多语种 ASR、语音翻译与语音摘要。
- [MERaLiON-3-10B](https://huggingface.co/MERaLiON/MERaLiON-3-10B) - A*STAR 的语音文本大模型，面向英语、中文及五种东南亚语言的 ASR、语音翻译与副语言问答，采用公开的点击确认许可。
- [Covo-Audio-Chat](https://github.com/Tencent/Covo-Audio) - 腾讯的 7B 端到端音频语言模型，直接接收连续音频并在统一架构内生成语音；模型卡另述全双工 Chat-FD 变体，但本次只发布 Chat 检查点。代码和权重仅限学术用途。
- [MiMo-Audio](https://github.com/XiaomiMiMo/MiMo-Audio) - 小米的音频语言模型系列，配备自研 RVQ tokenizer；Base 与 Instruct 检查点覆盖音频理解与语音生成，支持零样本音色转换和语音续写。音频输入，文本与语音输出。
- [MOSS-Audio](https://github.com/OpenMOSS/MOSS-Audio) - OpenMOSS 的音频理解大模型，提供 4B/8B 的 Instruct 与 Thinking 版本；音频输入、文本输出，面向语音、环境声和音乐理解、音频描述、带时间戳 ASR 与时间感知问答，不合成语音。
- [Apriel Voice 27B Preview](https://huggingface.co/ServiceNow-AI/Apriel-Voice-27B-preview) - ServiceNow 基于 Gemma 4 主干的 27B 语音接口模型：音频输入，输出文本与工具调用，支持多语种 ASR、语音翻译和语音函数调用；它不是原生全双工语音生成模型，需要外接 TTS。
- [LFM3-Omni-2B](https://huggingface.co/LiquidAI/LFM3-Omni-2B) - Liquid AI 的 2B 端侧全模态模型，接收文本、图像、视频和音频，以文本或 24 kHz 语音作答，用单模型替代独立的 ASR、VLM、LLM 与 TTS；权重采用 LFM Open License v1.0。
- [Baichuan-Omni-1.5](https://github.com/baichuan-inc/Baichuan-Omni-1.5) - 百川 7B 全模态模型，基于 Qwen2.5-7B 主干，音频侧使用 12.5 Hz、8 层 RVQ tokenizer：输入文本、图像、视频与音频，输出文本与语音；代码与权重均为 Apache-2.0。
- [VITA-1.5](https://github.com/VITA-MLLM/VITA) - 腾讯 VITA-1.5 面向实时视觉与语音交互的全模态模型：音频与图像/视频输入，输出文本与语音，语音由接收 LLM embedding 的端到端 TTS 模块生成。代码与权重采用 VITA1.5 自定义条款，仅限学术、科研与教育用途。
- [Voxtral Small 24B](https://huggingface.co/mistralai/Voxtral-Small-24B-2507) - Mistral 基于 Mistral Small 3 的 24B 音频-文本模型：32k 上下文可处理最长 30 分钟音频，支持多语种转写/翻译、音频问答与语音触发 function calling；仅音频输入、文本输出，权重为 Apache-2.0。
- [Gemma 3n E4B](https://huggingface.co/google/gemma-3n-E4B-it) - Google Gemma 3n E4B 全模态模型，接受音频、图像、视频与文本输入，仅输出文本，覆盖多语种 ASR 与语音翻译；权重需申请访问，采用 Gemma Terms of Use。
- [LongCat-Flash-Omni](https://github.com/meituan-longcat/LongCat-Flash-Omni) - 全模态模型，560B 参数（27B 激活），支持流式语音生成与低延迟音视频交互（代码与权重均为 MIT）。
- [FlashLabs Chroma 1.0](https://github.com/FlashLabs-AI-Corp/FlashLabs-Chroma) - FlashLabs 的 4B 英文口语对话模型，由 Qwen2.5-Omni-3B 推理器、Llama3 风格骨干与 24 kHz Mimi 编解码器组成，可输出文本与参考音频克隆语音（代码与权重 Apache-2.0）。
- [UniAudio 2.0](https://github.com/yangdongchao/UniAudio2) - 面向语音、音效和音乐的统一音频语言模型，通过文本对齐的因子化音频分词组合推理 token 与重建 token。检查点以 MIT 发布；代码仓库未声明许可证。
- [Qwen-Audio-Jev](https://github.com/QwenAudio/Qwen-Audio-Jev) - 统一的音频决策接口，可在单次前向计算中对一段或两段录音完成选择、匹配、评分和流式查询，并提供可在 CPU 上运行的 Tiny 检查点。
- [Liquid Audio](https://github.com/Liquid4All/liquid-audio) - Liquid AI 端到端语音到语音及音频-文本模型官方代码库，包含 LFM2.5-Audio-1.5B 及其日语版本，支持交错与顺序生成及微调；仓库与权重采用 LFM Open License v1.0。
- [FlexiSLM](https://github.com/AmphionTeam/FlexiSLM) - 支持动态可控帧率语音输入与输出的语音语言模型，发布训练与推理代码以及 0.5B 和 7B Stage-2 权重；代码采用 MIT，Stage-2 权重采用 Apache-2.0。
- [d1-Omni-2B](https://huggingface.co/LiquidAI/d1-Omni-2B) - 基于 LFM3-Omni-2B 的音频-文本决策模型，可在单次前向计算中返回校准答案，用于文本、图像和音频的分类、抽取与路由；并非生成式对话模型，采用 LFM Open License v1.0。

### 语音大模型 > 全双工对话系统

- [Moshi](https://github.com/kyutai-labs/moshi) - 语音-文本基础模型与全双工口语对话框架，面向实时语音对话，基于 Mimi 流式神经音频编解码器。
- [ELLSA](https://github.com/bytedance/SALMONN/tree/ELLSA) - 流式全双工多模态交互模型，在端到端框架中统一语音、文本、视觉与动作。
- [PersonaPlex](https://github.com/NVIDIA/personaplex) - 全双工 speech-to-speech 对话模型（可控 voice + role）。
- [J-Moshi](https://github.com/nu-dialogue/j-moshi) - 日语全双工语音对话系统。
- [FLM-Audio](https://github.com/cofe-ai/flm-audio) - 原生全双工音频-语言模型（同时听/说/内心独白）。
- [FireRedChat](https://github.com/FireRedTeam/FireRedChat) - 全双工语音交互自托管方案（含 ASR/TTS/回合管理）。
- [Sophon-Realtime](https://github.com/adventists-ai/sophon-realtime) - 可自托管的全双工语音到语音系列；v2 为 29B 模型，在并行思考流推理时持续发声，提供 4-bit、MLX 与 GGUF 版本（代码与权重 Apache-2.0）。
- [Haru-122B-A10B-Preview / Haru-4B](https://github.com/higurashi-ai/Haru) - 支持多语言全双工语音对话，提供 PyTorch、MLX、vLLM-Omni 与 llama.cpp 实现，原生 7.5 Hz 音频/文本全双工；仓库与列出的发布物采用 Apache-2.0，转换版本和依赖仍须分别核对。
- [RightNow Duplex v0](https://huggingface.co/RightNowAI/duplex-v0) - 采用 Apache-2.0 的全双工语音推理与回合控制层，运行时原样依赖 Step-Audio R1.1；该依赖不包含在本项目中，许可需单独核对。
- [AmphionLive](https://github.com/AmphionTeam/AmphionLive) - 开源全双工语音助手栈，包含 0.6B 至 9B 语音模型、EmiliaDuplex 数据集，以及面向本地编码代理的运行框架。
- [hertz-dev](https://github.com/Standard-Intelligence/hertz-dev) - 面向全双工对话音频的开源基础模型，提供流式麦克风与 WebRTC 推理客户端。
- [Gander (Omni-Interaction-Agent)](https://github.com/Omni-Interaction-Gander/Omni-Interaction-Agent) - 开源的原生双工音视频交互智能体，基于 MiniCPM-o 4.5 主干：流式 Talker 输出语音，Thinker 异步运行智能体循环，具备学习式轮次切换、打断、附和与函数调用能力。
- [X-Talk](https://github.com/xcc-zach/xtalk) - 纯 Python 的全双工级联对话框架，支持可打断流式交互、并行副语言信息编码、WebSocket 传输和单脚本替换模型；它是 ASR+LLM+TTS 级联系统，不是端到端语音模型。
- [Raon-Speech / Raon-SpeechChat](https://github.com/krafton-ai/Raon-Speech) - KRAFTON 的 9B 英/韩语音语言模型：Raon-Speech 覆盖 STT、TTS、语音对话与文本问答，Raon-SpeechChat 检查点提供全双工对话，处理停顿、附和与打断。仓库代码为 Apache-2.0，9B 权重为 CC BY-NC 4.0。
- [Fish Audio Realtime1-Mini](https://github.com/fishaudio/fish-realtime) - 开放权重的全双工语音智能体栈：因果流式音频编码器搭配 35B-A3B 混合线性注意力 MoE Realtime1-Mini-Thinker（语音输入、文本输出）、320 ms ATD 流式轮次检测器，以及兼容 OpenAI Realtime 协议的本地服务，并与 S2-Pro TTS 组合输出语音。Thinker 与 ATD 采用 Fish Audio 社区许可 1.1（研究/非商业免费；商用受年营收 50 万美元门槛限制；托管服务须另行授权）。
- [Sage-Interaction](https://github.com/InternLM/Sage-Interaction) - 基于 MiniCPM-o 4.5 的 9B 全模态交互模型，将全双工音视频流式交互与异步智能体任务委托结合，采用角色扮演多智能体数据和非对称音视频监督。代码与权重采用 Apache-2.0。
- [Realtime-Venus](https://github.com/inclusionAI/Realtime-Venus) - 全双工交互系统，包含分别训练的 9B Realtime-Venus-Omni（音视频）与 Realtime-Venus-Audio（语音）模型，并配有双循环运行时与 Harness，支持异步后台任务委托、原生流式语音生成和可处理打断的对话。代码与权重采用 Apache-2.0，第三方组件保留各自声明。
- [caramel-1](https://github.com/naklecha/caramel) - 413M 参数的全双工语音到语音模型，以两条输入流分别接收模型自身与对方语音，仅使用口语对话音频训练，不使用文本或转写。模型直接从音频学习轮次时机、打断和反馈信号，无需 VAD 或外部轮次切换规则。代码与权重采用 Apache-2.0。
- [MoshiRAG](https://github.com/kyutai-labs/moshi-rag) - 基于 Moshi 的全双工语音大模型，在响应延迟内异步检索外部知识以提升事实依据。
- [TurnGuide](https://github.com/dreamtheater123/TurnGuide) - 基于 GLM-4-Voice 的全双工语音对话模型，采用动态回合级文本-语音交错生成，提供推理代码、演示和 2:1/3:1 两种损失权重检查点；代码为 Apache-2.0，检查点遵循上游 GLM-4-Voice 模型条款，不分发 Fisher/CANDOR 原始音频。
- [Duplex-Qwen3-4B](https://huggingface.co/aradhye/duplex-qwen3-4b) - 基于冻结 Qwen3-4B 与 LoRA 适配器的 80 毫秒帧级全双工对话核心，通过共享用户/助手角色提示处理打断、回应和等待停顿；模型输出时间对齐文本 token，需要搭配外部流式 ASR 与 TTS。代码和权重为 Apache-2.0，公开的合成训练数据集为 CC-BY-4.0。
- [Lychee-FD](https://github.com/HITsz-TMG/Lychee-FD) - 原生端到端中英语全双工语音语言模型，将语义、声学与对话控制流解耦，提供训练代码、多流 vLLM 推理服务、Docker 演示和 Apache-2.0 权重；需搭配来自 Step-Audio-2-mini 的独立 Token2Wav 声码器，训练语料访问条款未说明。

### 语音大模型 > 实时处理框架

- [Agent Voice Response (AVR)](https://github.com/agentvoiceresponse/avr-infra) - 面向 Asterisk AudioSocket 的电话系统优先实时语音 Agent 平台，支持可插拔 ASR、LLM、TTS 与 speech-to-speech 后端。
- [FastRTC](https://github.com/gradio-app/fastrtc) - 基于 WebRTC/WebSockets 的 Python 实时语音/视频应用框架，内建 turn taking。
- [Pipecat](https://github.com/pipecat-ai/pipecat) - 实时语音/多模态 Agent 框架（编排 STT/LLM/TTS）。
- [StreamCore AI](https://github.com/streamcoreai/streamcore-server) - 可自托管的 Go 语音智能体服务，支持 WebRTC、WHIP、SIP 电话桥接及可替换的 STT、LLM 和 TTS 后端。
- [LiveKit Agents](https://github.com/livekit/agents) - 实时语音 AI Agent 框架（WebRTC + 多供应商集成）。
- [Soniqo Speech Core](https://github.com/soniqo/speech-core) - 端侧 C++ 语音运行时，支持语音活动检测、流式转写、说话人分段和语音合成。
- [TEN Framework](https://github.com/TEN-framework/ten-framework) - 面向实时会话式语音 Agent 的框架，支持 RTC/WebSocket 传输、回合检测与语音处理流水线。
- [Vocode Core](https://github.com/vocodedev/vocode-core) - 语音 Agent 编排库（电话/会议等实时语音应用）。
- [VoxServe](https://github.com/vox-serve/vox-serve) - 面向 TTS 与 speech-to-speech 模型低延迟、高吞吐推理的流式原生服务引擎。
- [vLLM-Omni](https://github.com/vllm-project/vllm-omni) - 基于 vLLM 的全模态模型高效推理与服务框架，支持语音模型。
- [SGLang-Omni](https://github.com/sgl-project/sglang-omni) - 基于 SGLang 的高性能 TTS、ASR 与统一多模态模型服务框架。
- [Qwen Audio Agent](https://github.com/QwenAudio/qwen-audio-agent) - 语音智能体运行时，在后台调用工具或执行委派任务时保持实时双工对话。
- [vox](https://github.com/mrtozner/vox) - 提供命令行和库接口的离线 Rust 语音运行时，支持本地语言模型对话、说话人识别和打断处理。
- [OpenLive](https://github.com/katipally/openlive) - 为现有 AI 智能体提供桌面语音和视觉交互，支持端侧语音处理以及 Agent Client Protocol 接入。
- [jambonz](https://github.com/jambonz/jambonz-feature-server) - 可自托管的 SIP 电话平台，其核心服务可将通话接入流式语音和语音 AI 服务。
- [Dograh](https://github.com/dograh-hq/dograh) - 自托管语音智能体平台，定位为 Vapi/Retell 的开源替代：可视化工作流、语音到语音或 STT+LLM+TTS 管线、自带模型密钥、MCP 工具和电话接入，采用 BSD-2-Clause。
- [Bolna](https://github.com/bolna-ai/bolna) - MIT 许可的自托管语音 Agent 平台（v0.11.86）：用 JSON 定义 Agent，通过 WebSocket 编排 ASR + LLM + TTS，并支持 Twilio/Plivo 电话接入；托管 API 与无代码控制台为独立的闭源产品。它属于级联编排，不是语音到语音模型。
- [xiaozhi-esp32-server](https://github.com/xinnan-tech/xiaozhi-esp32-server) - MIT 许可的 xiaozhi-esp32 设备后端（v0.9.8）：支持 MQTT+UDP 与 WebSocket 传输、流式 ASR、流式 TTS、VAD 与声纹识别，FunASR 可本地运行。属于级联服务端，不是端到端语音模型。
- [AI Native Call Center](https://github.com/rasonyang/ai-native-callcenter) - Apache-2.0 自托管呼叫中心（v0.9.8）：单个 Go 二进制配合 FreeSWITCH 与 PostgreSQL，接听 SIP 来电并转给云端口语模型（OpenAI、Gemini Live、Grok、Qwen、Doubao）或 ASR+LLM+TTS 网关；语音模型本身在外部。
- [Jargo](https://github.com/gojargo/jargo) - Go 实时语音 Agent 框架，支持 WebRTC、WebSocket、LiveKit 与电话接入，提供流式 STT→LLM→TTS 管线、函数调用、VAD 与 Smart Turn 轮次判断及打断处理（BSD-2-Clause）。
- [rvoip](https://github.com/eisenzopf/rvoip) - Rust 通信与语音 AI 库，在统一呼叫模型中整合 SIP、RTP、WebRTC、QUIC/WebTransport 与 WebSocket 媒体，无需另装 SIP 代理或媒体服务器（MIT）。
- [SIP-to-AI](https://github.com/aicc2025/sip-to-ai) - 纯 Python SIP/RTP 桥接器，将 FreeSWITCH、OpenSIPS 或 Asterisk 的 G.711 电话音频流式转发至 OpenAI Realtime、Deepgram Voice Agent、Gemini Live 与 xAI Grok Voice 等实时语音模型（Apache-2.0）。
- [mod_audio_stream](https://github.com/amigniter/mod_audio_stream) - FreeSWITCH 模块，可将通话音频流式发送至外部 WebSocket 服务器；开源 Community Edition 与另行发布的商业版区分，后者增加打断等全双工功能（AGPL-3.0-only，附 FreeSWITCH 链接例外）。
- [speech-swift](https://github.com/soniqo/speech-swift) - 面向 Apple Silicon 端侧推理的 Swift 与 MLX Swift 语音工具包，覆盖 ASR、强制对齐、TTS、语音翻译、语音到语音、语音增强与分离、VAD 及说话人分离。
- [specspeech](https://github.com/yaya-sy/specspeech) - 面向语音 LLM 的推测解码运行时，用于加速 ASR 与 TTS 推理，包含 TensorRT drafter 导出工具和 OpenAI 兼容 ASR 接口。

### 语音大模型 > 回合管理与生态组件

- [SAVA](https://github.com/inworld-ai/sava) - 从同一路流式音频检测语音活动和回合结束，支持本地 CPU 推理（推理代码和权重均为 Apache-2.0）。
- [LiveKit Adaptive Interruption Handling](https://docs.livekit.io/agents/logic/turns/adaptive-interruption-handling) - 用于区分真实打断与 backchannel 的自适应 interruption handling 组件。
- [Smart Turn (Pipecat)](https://github.com/pipecat-ai/smart-turn) - 端到端语义 VAD，用于回合结束检测（低误打断）。
- [TEN VAD](https://github.com/TEN-framework/ten-vad) - 面向会话式语音 AI 的低延迟流式语音活动检测器（许可证基于 Apache-2.0，并对与 Agora 竞争等用途作出额外限制）。
- [TEN Turn Detection](https://github.com/TEN-framework/ten-turn-detection) - 官方双语语义回合检测组件，面向全双工语音对话中的 finished / unfinished / wait 三类状态。
- [Mimi (Kyutai codec)](https://huggingface.co/kyutai/mimi) - 流式神经音频编解码器，Moshi/PersonaPlex 使用（语音分词器）。
- [Full-Duplex-Bench](https://github.com/DanielLin94144/Full-Duplex-Bench) - 全双工对话回合管理/打断/重叠评测基准.
- [wavekat-turn](https://github.com/wavekat/wavekat-turn) - 面向语音交互的 Rust 回合结束检测库，通过统一接口接入音频和转写文本后端。
- [Easy Turn](https://github.com/ASLP-lab/Easy-Turn) - 结合声学与语言信息的回合检测器，区分回合完成、尚未说完、简短反馈和等待请求。
- [DuplexGen](https://github.com/duplexgen/duplexgen-code) - EMNLP 2026 的人机回合转换对话合成流水线，涵盖口语化改写、打断槽位预测与双声道 TTS 渲染。
- [Vogent Turn](https://github.com/vogent/vogent-turn) - 80M 多模态轮次检测器，结合 Whisper-Tiny 音频编码器与 SmolLM 文本模型判断用户是否说完；权重需申请，采用修改版 Apache-2.0，含针对通用语音智能体平台的附加条款。
- [ServiceNow EVA](https://github.com/ServiceNow/eva) - 面向完整语音对话的机器人对机器人评测框架，在 213 个企业场景中评分任务准确性（EVA-A）与对话体验（EVA-X），提供评审代码、扰动套件和公开数据集。
- [DuplexJev](https://github.com/adventists-ai/duplexjev) - 语音决策模型系列（4B/27B/32B），其中 27B 检查点为 Apache-2.0，4B 与 32B-Vision 为 CC BY-NC 4.0；单次前向读取原始音频并输出类型化的轮次切换、打断和副语言决策；它是全双工智能体的决策层，不生成语音。
- [Cue v1](https://github.com/PYPE-AI-MAIN/cue-v1) - 轮次决策模型，将 Gemma 4 E4B 文本上下文分类器与 Smart Turn v3.2 音频 logits 结合，判断回复、等待或保持，并区分真实打断与附和，提供 LiveKit 集成。
- [LiveKit Turn Detector](https://huggingface.co/livekit/turn-detector) - LiveKit 的开权重话轮结束（EOU）模型，根据转写文本判断用户是否说完：Qwen2.5-0.5B 主干、14 种语言、提供 ONNX 导出。LiveKit Model License 限定只能与 LiveKit Agents 框架一起使用，不能单独部署。
- [MaAI](https://github.com/maai-kyoto/maai) - 京都大学 MaAI：用 Voice Activity Projection 从双通道或单通道音频实时预测轮次交接、附和与点头，支持英/中/日，可在 CPU 上运行；PyPI 包名为 maai。
- [xiaozhi-esp32](https://github.com/78/xiaozhi-esp32) - MIT 许可的 ESP-IDF 固件（v2.6.0），把 ESP32、ESP32-S3、C3、C5、C6、P4 开发板变成语音助手：ESP-SR 离线唤醒、WebSocket 或 MQTT+UDP 传输 Opus 音频、设备端 MCP 控制，共 171 个板级发布变体。
- [Willow](https://github.com/HeyWillow/willow) - Apache-2.0 的 ESP-IDF 固件，面向 ESP32-S3 语音助手（默认板型 S3-BOX-3），把音频流式送到自托管推理服务器完成 STT、LLM 与 TTS；项目定位为本地版 Echo/Google Home 替代。
- [Wyoming Protocol](https://github.com/OHF-Voice/wyoming) - Open Home Foundation 的 Wyoming 协议：在点对点 TCP 连接上用 JSONL 加 PCM 音频通信，Home Assistant 用它连接 STT、TTS 与唤醒词服务；按设计不提供认证与加密，只适用于可信网络。
- [VoiceMode](https://github.com/mbailey/voicemode) - MIT 许可的 MCP 语音层，为 Claude Code 等 MCP 客户端提供语音对话，可选 Whisper.cpp 本地 STT 与 Kokoro 本地 TTS，因而可完全离线运行；PyPI 包名为 voice-mode。
- [VoiceMem](https://github.com/xzf-thu/VoiceMem) - 流式双脑记忆层，包含信息型与情感型记忆路径，提供 WebSocket I/O 示例以及适用于 Qwen2.5-Omni、Qwen3-Omni 和 Step-Audio2-Mini 的微调模型系列。

### 语音大模型 > 资源聚合

- [Awesome-SpeechLM](https://github.com/ddlBoJack/Awesome-Speech-Language-Model) - SpeechLM 与端到端语音对话系统资源聚合.
- [awesome-llm-speech-to-speech](https://github.com/tleyden/awesome-llm-speech-to-speech) - LLM 语音到语音模型与框架聚合.
- [Awesome-FullDuplexSDM](https://github.com/Ruiqi-Yan/Awesome-Full-Duplex-SDM) - 全双工语音对话模型聚合。

## 论文 Papers

按主题展开论文列表。搜索具体标题前，先展开对应主题。

### Papers > 基础模型

<details>

<summary>展开基础模型论文</summary>

- **OWSM v4: Improving Open Whisper-Style Speech Models via Data Scaling and Cleaning** (2025), Peng et al. [pdf](https://arxiv.org/abs/2506.00338) - 开源 Whisper 风格语音基础模型，通过数据扩展与清洗将公开语料扩展到 75 种语言、16.6 万小时，并在多语种基准上逼近或超过 Whisper/MMS。
- **FAMA: The First Large-Scale Open-Science Speech Foundation Model for English and Italian** (2025), Papi et al. [pdf](https://arxiv.org/abs/2505.22759) - 首个面向英语和意大利语的大规模 open-science 语音基础模型家族，基于 15 万+ 小时开放语音数据训练，并完整发布数据、代码与模型。
- **Metis: A Foundation Speech Generation Model with Masked Generative Pre-training** (2025), Wang et al. [pdf](https://arxiv.org/abs/2502.03128) - 基于 masked generative pre-training 的统一语音生成基础模型，可高效适配零样本 TTS、语音转换、目标说话人提取、语音增强与唇语到语音。
- **OWSM-CTC: An Open Encoder-Only Speech Foundation Model for Speech Recognition, Translation, and Language Identification** (2024), Peng et al. [pdf](https://arxiv.org/abs/2402.12654) - 开源 encoder-only 语音基础模型，基于 18 万小时公开音频统一支持多语种 ASR、语音翻译与语种识别，并具备更快推理速度。
- **MMS: Scaling Speech Technology to 1,000+ Languages** (2023), Pratap et al. [pdf](https://arxiv.org/pdf/2305.13516) [code](https://github.com/facebookresearch/fairseq) - 超大规模多语种语音模型与 recipes（ASR/TTS/LID）。
- **SeamlessM4T** (2023), Meta AI [pdf](https://arxiv.org/abs/2308.11596) [code](https://github.com/facebookresearch/seamless_communication) - 语音-文本多任务翻译/转写基础模型.
- **Whisper** (2022), Radford et al. [pdf](https://arxiv.org/abs/2212.04356) [code](https://github.com/openai/whisper) - 大规模弱监督多语种ASR/翻译基础模型.
- **XLS-R** (2021), Babu et al. [pdf](https://arxiv.org/abs/2111.09296) [code](https://github.com/facebookresearch/fairseq) - 大规模跨语种语音表征学习（wav2vec 2.0 系列）。
- **WavLM** (2021), Chen et al. [pdf](https://arxiv.org/abs/2110.13900) [code](https://github.com/microsoft/unispeech) - 鲁棒语音预训练，强调噪声/说话人鲁棒性.
- **HuBERT** (2021), Hsu et al. [pdf](https://arxiv.org/abs/2106.07447) [code](https://github.com/facebookresearch/fairseq) - 自监督语音预训练（离散伪标签）经典方法.
- **wav2vec 2.0** (2020), Baevski et al. [pdf](https://arxiv.org/abs/2006.11477) [code](https://github.com/facebookresearch/fairseq) - 自监督语音预训练基线，用于表征学习.
- **data2vec: A General Framework for Self-supervised Learning in Speech, Vision and Language** (2022), Baevski et al. [pdf](https://arxiv.org/abs/2202.03555) - 自监督框架，在语音、视觉与文本上用同一目标预测被掩码输入的隐层表征。
- **W2v-BERT: Combining Contrastive Learning and Masked Language Modeling for Speech Pre-Training** (2021), Chung et al. [pdf](https://arxiv.org/abs/2108.06209) - 将对比学习与掩码语言建模结合，预训练用于 ASR 的语音表征。
- **wav2vec: Unsupervised Pre-training for Speech Recognition** (2019), Schneider et al. [pdf](https://arxiv.org/abs/1904.05862) - 最早的 wav2vec 论文，通过对比预测未来音频采样学习语音表示并微调用于 ASR，奠定了后续 wav2vec 2.0 的自监督路线。
- **MS-HuBERT: Mitigating Pre-training and Inference Mismatch in Masked Language Modelling methods for learning Speech Representations** (2024), Yadav et al. [pdf](https://arxiv.org/abs/2406.05661) [code](https://huggingface.co/s3prl/MS-HuBERT) - 针对 HuBERT 类语音模型预训练与推理目标不一致的问题，并通过 S3PRL 发布检查点。
- **Slamming: Training a Speech Language Model on One GPU in a Day** (2025), Maimon et al. [pdf](https://arxiv.org/abs/2502.15814) - 在单张学术 GPU 上于 24 小时内训练语音语言模型的配方，涵盖初始化、架构、合成数据与偏好优化（ACL 2025 Findings）。
- **AudioSphere: Towards Self-Supervised Spatial Audio Representation Models** (2026), Yuksel et al. [pdf](https://arxiv.org/abs/2611.09275) - 面向空间音频表征学习的自监督多通道掩码自编码器，在空间定位与下游音频基准上评估（NeurIPS 2026）。
- **Fun-ASR Technical Report** (2025), An et al. [pdf](https://arxiv.org/abs/2509.12508) [code](https://github.com/QwenAudio/Fun-ASR) - 基于 LLM 的大规模 ASR 系统，结合数据扩展、大模型容量与 LLM 集成以降低幻觉并支持多语言识别。
- **QuarkAudio Technical Report** (2025), Liu et al. [pdf](https://arxiv.org/abs/2512.20151) [code](https://github.com/alibaba/unified-audio) - 仅解码器自回归框架，旨在统一语音、音乐和通用音频事件的处理与生成任务。
- **UniTok-Audio: A Unified Audio Generation Framework via Generative Modeling on Discrete Codec Tokens** (2025), Liu et al. [pdf](https://arxiv.org/abs/2510.26372) - 基于离散编解码器 token 的统一音频生成框架，旨在提升音频质量与跨任务泛化能力。
- **Unifying Speech Recognition, Synthesis and Conversion with Autoregressive Transformers** (2026), Cai et al. [pdf](https://arxiv.org/abs/2601.10770) [code](https://github.com/AutoArk/GPA) - 提出 GPA 统一自回归 Transformer，同时处理语音识别、语音合成与语音转换。
- **Massive Sound Embedding Benchmark (MSEB)** (2026), Heigold et al. [pdf](https://arxiv.org/abs/2602.07143) - 提出覆盖转写、分类、检索、推理、分割、聚类、重排和重建等任务的音频嵌入评测基准。
- **WavJEPA: Semantic learning unlocks robust audio foundation models for raw waveforms** (2025), Goksenin Yuksel et al. [pdf](https://arxiv.org/abs/2509.23238) [code](https://github.com/labhamlet/wavjepa) - 直接从原始波形学习鲁棒语音与音频表征的联合预测嵌入框架。
- **MOSS-Audio-Tokenizer: Scaling Audio Tokenizers for Future Audio Foundation Models** (2026), Yitian Gong et al. [pdf](https://arxiv.org/abs/2602.10934) [code](https://github.com/OpenMOSS/MOSS-Audio-Tokenizer) - 面向音频基础模型的离散音频分词器与模型系列，用于原生音频处理与生成。
- **Difference in Task Performance on Sparse Speech Representations** (2026), Peng et al. [pdf](https://arxiv.org/abs/2612.18817) - 在信息瓶颈框架下分析稀疏语音自监督表征如何影响下游任务性能，并解释不同任务之间的权衡（ACL 2026 主会口头报告）。

</details>

### Papers > TTS

<details>

<summary>展开 TTS论文</summary>

- **Caesura: Learning to Speak Before Learning to Read** (2026), Karl [pdf](https://arxiv.org/abs/2612.05410) [code](https://github.com/Manifestro/caesura) - 基于会话语音预训练的英语 TTS；项目说明代码和权重采用 Apache-2.0。
- **DELTA-TTS: Adapting Autoregressive Model into Diffusion Language Model for Text-to-Speech** (2026), Moon et al. [pdf](https://arxiv.org/abs/2607.04140) [project](https://slpr-lab.github.io/DELTA-TTS) - 将自回归 TTS 适配为按置信度顺序解码的扩散语言模型；依赖与数据仍须分别遵守各自条款。
- **TaDiCodec: Text-aware Diffusion Speech Tokenizer for Speech Language Modeling** (2025), Wang et al. [pdf](https://arxiv.org/abs/2508.16790) [code](https://github.com/HeCheng0625/Diffusion-Speech-Tokenizer) - 面向语音语言建模的文本感知扩散语音 tokenizer；此处不作项目整体许可承诺。
- **CapSpeech: Enabling Downstream Applications in Style-Captioned Text-to-Speech** (2025), Wang et al. [pdf](https://arxiv.org/abs/2506.02863) [code](https://github.com/WangHelin1997/CapSpeech) - 面向风格描述 TTS 的基准与数据套件；仓库声明发布物采用 CC BY-NC 4.0。
- **ParaStyleTTS** (2025), Lou et al. [pdf](https://arxiv.org/abs/2510.18308) [code](https://github.com/haoweilou/ParaStyleTTS) - 控制笑声、呼吸和说话方式等副语言信息的 TTS 风格方法。
- **A-DMA: Accelerating Diffusion TTS via Dual-Modality Alignment** (2025), Choi et al. [pdf](https://arxiv.org/abs/2505.19595) [code](https://github.com/ZhikangNiu/A-DMA) - 通过双模态对齐加速扩散 TTS；代码为 MIT，模型与数据条款仍需单独确认。
- **LEMAS** (2026), Zhao et al. [pdf](https://arxiv.org/abs/2601.04233) - 150K 小时多语种音频套件，含词级时间戳，并给出零样本 TTS 与语音编辑生成模型基线。
- **NV-Bench** (2026), Ni et al. [pdf](https://arxiv.org/abs/2603.15352) - 首个面向表达型 TTS 非言语发声合成的基准，提供配对真人参考音频与双维度可控性/逼真度指标。
- **MINT-Bench: A Comprehensive Multilingual Benchmark for Instruction-Following Text-to-Speech** (2026), Chen et al. [pdf](https://arxiv.org/abs/2604.17958) - 多语言 instruction-following TTS 基准，覆盖 10 种语言，并采用分层 taxonomy 与内容一致性、控制能力、感知质量的混合评测协议。
- **CodecMOS-Accent** (2026), Huang et al. [pdf](https://arxiv.org/abs/2603.14328) - 面向神经 codec 重建与带口音 TTS 的 MOS 基准，覆盖 24 个系统、32 位说话人与 10 种英语口音。
- **FlexiVoice** (2026), Chen et al. [pdf](https://arxiv.org/abs/2601.04656) - 支持自然语言指令与可选语音参考的零样本 TTS，实现风格、音色与内容的解耦控制。
- **MOSS-TTSD** (2026), Zhang et al. [pdf](https://arxiv.org/abs/2603.19739) - 面向长文本到口语对话生成的模型，支持富表现力多说话人对话 TTS 与零样本语音克隆。
- **TTSDS2** (2025), Minixhofer et al. [pdf](https://arxiv.org/abs/2506.19441) [code](https://github.com/ttsds/ttsds) - 多语种 TTS 评测与资源套件，含主观评分数据、持续刷新测试集与较强的人类判断相关性。
- **InstructTTSEval** (2025), Huang et al. [pdf](https://arxiv.org/abs/2506.16381) [code](https://github.com/KexinHUANG19/InstructTTSEval) - 面向复杂自然语言风格指令跟随的 TTS 评测基准，提供中英子集与自动评审流程。
- **IndexTTS2** (2025), Zhou et al. [pdf](https://arxiv.org/abs/2506.21619) [code](https://github.com/index-tts/index-tts) - 工业级可控零样本 TTS，支持精确时长控制、音色/情感解耦与文本软指令。
- **VoxpopuliTTS: a large-scale multilingual TTS corpus for zero-shot speech generation** (2025), Liu et al. [pdf](https://aclanthology.org/2025.coling-main.685.pdf) - 基于 VoxPopuli 精炼得到的 30K 小时多语种 TTS 语料，面向零样本语音生成及相关合成任务。
- **Fast F5-TTS / EPSS** (2025), Zheng et al. [pdf](https://arxiv.org/pdf/2505.19931) - 通过步数剪枝实现 Flow-Matching TTS 的无训练加速.
- **DiTTo-TTS** (2025), Keon Lee et al. [pdf](https://proceedings.iclr.cc/paper_files/paper/2025/file/80e77d9ed2f74dcaf1a42cb1a2593559-Paper-Conference.pdf) - 基于 DiT 的 TTS，可扩展到大数据无需音素/时长依赖.
- **CosyVoice 2** (2024), Du et al. [pdf](https://arxiv.org/abs/2412.10117) [code](https://github.com/QwenAudio/CosyVoice) - 可扩展流式/非流式 LLM-TTS（低延迟）。
- **VALL-E 2** (2024), Chen et al. [pdf](https://arxiv.org/abs/2406.05370) - Neural codec LM 零样本 TTS 达到“human parity”。
- **ARDiT-TTS** (2024), Liu et al. [pdf](https://arxiv.org/html/2406.05551v1) - 自回归扩散 Transformer 的低延迟 TTS.
- **Parler-TTS** (2024), Lyth et al. [pdf](https://arxiv.org/abs/2402.01912) [code](https://github.com/huggingface/parler-tts) - 自然语言提示控制的高保真 TTS.
- **Latent Space of Diffusion TTS** (2024), Varshavsky-Hassid et al. [pdf](https://arxiv.org/abs/2402.12423) - 探索扩散 TTS 语义潜空间用于免训练音频编辑.
- **VoiceCraft: Zero-Shot Speech Editing and Text-to-Speech in the Wild** (2024), Peng et al. [pdf](https://arxiv.org/abs/2403.16973) [code](https://github.com/jasonppy/VoiceCraft) - 基于 token infilling 的 neural codec language model，面向真实世界音频场景下的零样本语音编辑与零样本 TTS。
- **Voicebox** (2023), Meta [pdf](https://export.arxiv.org/pdf/2306.15687v1.pdf) - 基于 Flow-Matching 的文本引导多语言通用语音生成.
- **NaturalSpeech 2** (2023), Shen et al. [pdf](https://arxiv.org/abs/2304.09116) - 基于 latent diffusion 的零样本语音与歌声合成模型，强调说话人保真度、自然韵律与富表现力生成。
- **Audio Diffusion Survey** (2023), Chenshuang Zhang et al. [pdf](https://arxiv.org/abs/2303.13336) - 音频扩散模型综述（TTS/增强）。
- **StyleTTS 2** (2023), Li et al. [pdf](https://arxiv.org/abs/2306.07691) [code](https://github.com/yl4579/StyleTTS2) - 风格扩散+对抗训练的高质量TTS.
- **VALL-E** (2023), Wang et al. [pdf](https://arxiv.org/abs/2301.02111) - 语言模型式零样本TTS（离散codec token）。
- **VITS** (2021), Kim et al. [pdf](https://arxiv.org/abs/2106.06103) [code](https://github.com/jaywalnut310/vits) - 端到端TTS（VAE+flow+GAN）强基线.
- **FastSpeech 2** (2020), Ren et al. [pdf](https://arxiv.org/abs/2006.04558) - 非自回归TTS（速度快，可控因素更多）。
- **Tacotron 2** (2017), Shen et al. [pdf](https://arxiv.org/abs/1712.05884) - 经典神经TTS（文本到梅尔+神经声码器）。
- **LongCat-AudioDiT2: Unified Post-Training for Autoregressive and Non-Autoregressive Diffusion TTS** (2026), Xin et al. [pdf](https://arxiv.org/abs/2612.16022) [code](https://github.com/meituan-longcat/LongCat-AudioDiT2) - 面向扩散 TTS 的无监督后训练框架：将非自回归模型扩展为分块流匹配的自回归变体，再结合面向扩散的强化学习与分布匹配蒸馏。
- **WaveNet: A Generative Model for Raw Audio** (2016), van den Oord et al. [pdf](https://arxiv.org/abs/1609.03499) - 基于膨胀因果卷积的自回归原始波形生成模型，最初用于文本转语音。
- **Tacotron: Towards End-to-End Speech Synthesis** (2017), Wang et al. [pdf](https://arxiv.org/abs/1703.10135) - 从字符预测梅尔频谱并用 Griffin-Lim 重建音频的序列到序列 TTS。
- **FastSpeech: Fast, Robust and Controllable Text to Speech** (2019), Ren et al. [pdf](https://arxiv.org/abs/1905.09263) - 采用时长预测与长度调节的非自回归 Transformer TTS，合成更快且更可控。
- **MelGAN: Generative Adversarial Networks for Conditional Waveform Synthesis** (2019), Kumar et al. [pdf](https://arxiv.org/abs/1910.06711) [code](https://github.com/descriptinc/melgan-neurips) - 非自回归 GAN 声码器，使用多尺度判别器从梅尔频谱生成原始音频。
- **Parallel WaveGAN: A Fast Waveform Generation Model Based on Generative Adversarial Networks with Multi-Resolution Spectrogram Losses** (2019), Yamamoto et al. [pdf](https://arxiv.org/abs/1910.11480) [code](https://github.com/kan-bayashi/ParallelWaveGAN) - 结合多分辨率 STFT 损失的 GAN 并行波形生成方法，去除自回归采样。
- **HiFi-GAN: Generative Adversarial Networks for Efficient and High Fidelity Speech Synthesis** (2020), Kong et al. [pdf](https://arxiv.org/abs/2010.05646) [code](https://github.com/jik876/hifi-gan) - 使用多周期与多尺度判别器的 GAN 声码器，实现高效高保真语音合成。
- **WaveGlow: A Flow-based Generative Network for Speech Synthesis** (2018), Prenger et al. [pdf](https://arxiv.org/abs/1811.00002) [code](https://github.com/NVIDIA/waveglow) - 基于流的生成式声码器，用单一网络将梅尔频谱映射为原始音频。
- **Glow-TTS: A Generative Flow for Text-to-Speech via Monotonic Alignment Search** (2020), Kim et al. [pdf](https://arxiv.org/abs/2005.11129) [code](https://github.com/jaywalnut310/glow-tts) - 使用单调对齐搜索训练的流式 TTS，可并行快速合成且无需外部对齐。
- **NaturalSpeech: End-to-End Text to Speech Synthesis with Human-Level Quality** (2022), Tan et al. [pdf](https://arxiv.org/abs/2205.04421) - 结合变分自编码、双向先验/后验建模与可微时长模型的端到端 TTS。
- **DiffWave: A Versatile Diffusion Model for Audio Synthesis** (2020), Kong et al. [pdf](https://arxiv.org/abs/2009.09761) [code](https://github.com/lmnt-com/diffwave) - 用于条件与非条件波形生成的非自回归扩散模型。
- **WaveGrad: Estimating Gradients for Waveform Generation** (2020), Chen et al. [pdf](https://arxiv.org/abs/2009.00713) - 以梅尔频谱为条件、基于梯度估计的扩散波形生成器。
- **BigVGAN: A Universal Neural Vocoder with Large-Scale Training** (2022), Lee et al. [pdf](https://arxiv.org/abs/2206.04658) [code](https://github.com/NVIDIA/BigVGAN) - 采用周期激活与抗混叠表示的大规模训练 GAN 声码器，可零样本泛化。
- **Neural Source-Filter Waveform Models for Statistical Parametric Speech Synthesis** (2019), Wang et al. [pdf](https://arxiv.org/abs/1904.12088) [code](https://github.com/nii-yamagishilab/project-NN-Pytorch-scripts) - 把正弦激励源与滤波网络分离的源-滤波神经声码器，可对基频与谱包络做可解释的控制。
- **AuK Technical Report: An Open-Source Foundational Model for Speech Generation and Editing** (2026), Ma et al. [pdf](https://arxiv.org/abs/2609.08936) [code](https://github.com/Tencent-Hunyuan/AuK) - 以自然语言指令统一零样本语音生成与内容、副语言、声学编辑，在多模态大模型条件下训练整流流模型，使用约 195 万小时监督数据。
- **JSUT Corpus: Free Large-Scale Japanese Speech Corpus for End-to-End Speech Synthesis** (2017), Sonobe et al. [pdf](https://arxiv.org/abs/1711.00354) [code](https://sites.google.com/site/shinnosuketakamichi/publication/jsut) - 提出 JSUT：约 10 小时的日语单说话人语料，面向端到端语音合成。
- **JVS Corpus: Free Japanese Multi-Speaker Voice Corpus** (2019), Takamichi et al. [pdf](https://arxiv.org/abs/1908.06248) [code](https://sites.google.com/site/shinnosuketakamichi/research-topics/jvs_corpus) - 提出 JVS：含 100 名说话人的日语语料，提供普通、耳语与假声的平行风格，面向多说话人语音合成。
- **UnivNet: A Neural Vocoder with Multi-Resolution Spectrogram Discriminators for High-Fidelity Waveform Generation** (2021), Jang et al. [pdf](https://arxiv.org/abs/2106.07889) [code](https://github.com/maum-ai/univnet) - 提出多分辨率频谱判别器，缓解全频带梅尔声码器的过度平滑问题并提升实时波形保真度。
- **iSTFTNet: Fast and Lightweight Mel-Spectrogram Vocoder Incorporating Inverse Short-Time Fourier Transform** (2022), Kaneko et al. [pdf](https://arxiv.org/abs/2203.02395) [code](https://github.com/rishikksh20/iSTFTNet-pytorch) - 将精简的神经网络上采样与短时傅里叶逆变换结合，得到更快更小的梅尔声码器；发表于 ICASSP 2022。
- **ZONOS3-Mini Technical Report** (2026), Clark et al. [pdf](https://arxiv.org/abs/2611.16525) [code](https://github.com/Zyphra/ZONOS3-Mini) - 介绍超紧凑零样本声音克隆 TTS 模型：采用 886M 参数、每 token 激活 100M 参数的潜在 MoE 主干，以及以 15 Hz 帧率表示 44.1 kHz 音频的 ZAC-1 编解码器，实现端侧实时合成。
- **Raon-OpenTTS: Open Models and Data for Robust Text-to-Speech** (2026), Kim et al. [pdf](https://arxiv.org/abs/2605.20830) [code](https://github.com/krafton-ai/Raon-OpenTTS) - 发布 0.3B/1B TTS 模型，以及 61.5 万小时开放数据池和 51.01 万小时筛选训练集，构建权重与数据完全开放的鲁棒 TTS。
- **VoxCanvas-41M: A Large-Scale Bilingual Dataset for Instruction-Based Speech Editing and Its Learning Dynamics** (2026), Niu et al. [pdf](https://arxiv.org/abs/2611.08251) [code](https://github.com/ZhikangNiu/VoxCanvas) - 提出约 4100 万条中英双语指令式语音编辑对，并分析内容编辑与副语言编辑中的学习动态。
- **VoxMel TTS Technical Report** (2026), Guan et al. [pdf](https://arxiv.org/abs/2611.20254) [code](https://github.com/VoxDance-Lab/VoxMel) - 通过可逆 Haar 变换分解梅尔频谱，将粗粒度自回归流匹配层与非自回归残差层结合用于零样本 TTS。
- **Confucius4-TTS: Transcript-Free Cross-Lingual Zero-Shot TTS with a Learnable Speaker Encoder** (2026), Wang et al. [pdf](https://arxiv.org/abs/2608.11650) [code](https://github.com/netease-youdao/Confucius4-TTS) - 提出免转写的跨语言零样本 TTS 系统，通过可学习说话人编码器在 14 种语言中保持说话人音色。
- **TCSinger 2: Customizable Multilingual Zero-shot Singing Voice Synthesis** (2025), Zhang et al. [pdf](https://arxiv.org/abs/2505.14910) [code](https://github.com/AaronZ345/TCSinger2) - 多语言零样本歌声合成，支持文本或音频提示的多级风格控制，并减少对音素与音符边界标注的依赖；Findings of ACL 2025。
- **YingMusic-Singer: Controllable Singing Voice Synthesis with Flexible Lyric Manipulation and Annotation-free Melody Guidance** (2026), Hao et al. [pdf](https://arxiv.org/abs/2603.24589) [code](https://github.com/ASLP-lab/YingMusic-Singer-Plus) - 基于扩散的歌声合成，在保留旋律的同时支持灵活歌词编辑与无需标注的旋律引导；INTERSPEECH 2026。
- **SoulX-Singer: Towards High-Quality Zero-Shot Singing Voice Synthesis** (2026), Qian et al. [pdf](https://arxiv.org/abs/2602.07803) [code](https://github.com/Soul-AILab/SoulX-Singer) - 介绍 SoulX-Singer 开源歌声合成系统的技术报告，关注零样本泛化与可控生成。
- **One Voice, Unlimited Singing: Zero-Shot Speech-Based Singing Voice Cloning** (2026), Han et al. [pdf](https://arxiv.org/abs/2612.10275) - 仅凭短语音参考录音即可进行零样本歌声克隆，无需乐谱、音符时值或帧级 F0 轮廓；据 arXiv 注释被 AAAI 2027 接收。
- **Multilingual Multi-Speaker Unit Vocoders: A Systematic Analysis of Discrete Speech Representations** (2026), Kothari et al. [pdf](https://www.isca-archive.org/interspeech_2026/kothari26_interspeech.pdf) - Interspeech 2026 研究，系统分析 BigVGAN 单元声码器在四种印度语言上的表现，考察聚类规模、条件设置与多说话人混合带来的影响。
- **F5R-TTS: Improving Flow-Matching based Text-to-Speech with Group Relative Policy Optimization** (2025), Sun et al. [pdf](https://arxiv.org/abs/2504.02407) [code](https://github.com/FrontierLabs/F5R-TTS) - 将 Group Relative Policy Optimization 应用于 flow-matching TTS 训练。
- **Irodori-TTS v5 Technical Report** (2026), Arata [pdf](https://arxiv.org/abs/2612.20156) [code](https://github.com/Aratako/Irodori-TTS) - 开放日语扩散 Transformer TTS 模型技术报告，支持音色设计与风格控制。
- **Cross-Lingual F5-TTS 2: A Simplified Framework for Language-Agnostic Voice Cloning** (2026), Liu et al. [pdf](https://arxiv.org/abs/2609.15184) - 扩展 F5-TTS 的简化语言无关零样本声音克隆框架。
- **Scaling Rich Style-Prompted Text-to-Speech Datasets** (2025), Diwan et al. [pdf](https://arxiv.org/abs/2503.04713) [code](https://github.com/ajd12342/paraspeechcaps) - 提出包含 59 个固有与情境风格标签的大规模数据集 ParaSpeechCaps，用于风格提示 TTS；EMNLP 2025。
- **Accelerating Autoregressive Speech Synthesis Inference With Speech Speculative Decoding** (2025), Lin et al. [pdf](https://arxiv.org/abs/2505.15380) - 提出 Speech Speculative Decoding，使用轻量草稿模型加速自回归语音合成；INTERSPEECH 2025。
- **Principled Coarse-Grained Acceptance for Speculative Decoding in Speech** (2025), Yanuka et al. [pdf](https://arxiv.org/abs/2511.13732) - 提出 Principled Coarse-Graining，通过声学相似组验证推测 token 以提升语音 LLM 的接受率；ICASSP 2026。
- **Habibi: Laying the Open-Source Foundation of Unified-Dialectal Arabic Speech Synthesis** (2026), Yushen Chen et al. [pdf](https://arxiv.org/abs/2601.13802) [code](https://github.com/SWivid/Habibi-TTS) - 开放的统一方言阿拉伯语 TTS 基础工作，覆盖现代标准阿拉伯语与 11 种方言，并提供数据构建与多方言评测基准。
- **FreyaTTS: A Compact Tokenizer-Free Flow-Matching Transformer for Turkish-First Speech Synthesis** (2026), Ahmet Erdem Pamuk et al. [pdf](https://arxiv.org/abs/2607.09530) [code](https://github.com/freyavoiceai/FreyaTTS) - 面向土耳其语优先会话合成的紧凑型 183.2M 参数无分词器流匹配 Diffusion Transformer。
- **Kinetic-Optimal Scheduling with Moment Correction for Metric-Induced Discrete Flow Matching in Zero-Shot Text-to-Speech** (2026), Dong Yang et al. [pdf](https://arxiv.org/abs/2605.09386) [code](https://github.com/ydqmkkx/GibbsTTS) - 面向度量诱导离散流匹配的动力学最优调度与矩修正方法，并应用于零样本 TTS。
- **DiFlow-TTS: Compact and Low-Latency Zero-Shot Text-to-Speech with Discrete Flow Matching** (2025), Ngoc-Son Nguyen et al. [pdf](https://arxiv.org/abs/2509.09631) - 基于离散流匹配的紧凑低延迟零样本 TTS。
- **EmoPilot: Label-Free Emotion Cue Prediction for Zero-Shot Text-to-Speech** (2026), Chen et al. [pdf](https://arxiv.org/abs/2612.05671) [demo](https://emopilot-demo.pages.dev/) - 无需人工标注即可预测情感线索，用于引导富有表现力的零样本 TTS，避免长文本生成中逐句提供情感提示（SLT 2026）。
- **WaveGen: Truly End-to-End Waveform Generation via Internal Spectral Trajectory Learning** (2026), Lee and Choi [pdf](https://arxiv.org/abs/2611.12527) - 基于 Spectral Forcing 的端到端扩散文本到波形框架，联合学习内部频谱轨迹与目标波形，无需分离的声学 token 或声码器阶段（NeurIPS 2026）。
- **SEAM: Spectral Embedding Alignment and Merging for Low-Resource TTS** (2026), Othman et al. [pdf](https://arxiv.org/abs/2610.26252) - 零音频初始化方法，通过频谱嵌入对齐与合并为未见过文本 token 构建嵌入，无需配对音频微调即可支持低资源与跨语言 TTS 适配（EMNLP 2026 Findings）。
- **No-Shot Text-to-Speech: Limitations of Zero-Shot TTS and its Evaluation Methods in Representing Queer and Transgender Voices** (2026), Francis et al. [pdf](https://arxiv.org/abs/2611.20822) - 在性别多元与非性别多元声音数据上评估六种零样本 TTS 模型，揭示声音相似度与自动化评测方法的局限（Interspeech 2026）。

</details>

### Papers > ASR

<details>

<summary>展开 ASR论文</summary>

- **TranscribePsy-250M: Pareto-Optimal Multilingual Speech Recognition for On-Device Use** (2026), Liu et al. [pdf](https://arxiv.org/abs/2612.01891) [code](https://github.com/tether-ai-research/qvac-transcribepsy) - 面向端侧的紧凑多语种 ASR，提供 GGUF/Core ML 构建；论文说明发布模型采用 Apache-2.0。
- **Confucius4-R2T2: A Stable-Prefix Streaming ASR Model for Real Real-Time Transcription** (2026), Huang et al. [pdf](https://arxiv.org/abs/2611.06043) [code](https://github.com/netease-youdao/Confucius4-R2T2) - 基于 Qwen3-ASR 的流式识别，已提交的转写前缀不被后续更新改写（代码：Apache-2.0；权重另有专门条款）。
- **Beyond Word Error Rate: A Failure Taxonomy of Streaming Dictation ASR** (2026), Mansoor et al. [pdf](https://arxiv.org/abs/2611.16919) [code](https://github.com/heylemon-ai/streaming-dictation-asr) - 分开评估实时听写里的识别、格式、语言处理和音频丢失错误，覆盖耳语和双语测试输入。
- **FormalASR: End-to-End Spoken Chinese to Formal Text** (2026), Ning et al. [pdf](https://arxiv.org/abs/2605.19266v4) - 微调 0.6B 和 1.7B 的 Qwen3-ASR，把中文口语直接转写成书面语，推理时无需另接大语言模型。
- **When Does Fine-Tuning Hurt? Cross-Domain Generalization in Low-Resource Cantonese ASR** (2026), Cheung et al. [pdf](https://arxiv.org/abs/2611.41510v1) - 比较粤语朗读和自发对话的字错率；在所测 Qwen3-ASR 微调方案中，两者的变化方向相反。
- **X2Streaming-ASR: Wait When Uncertain, Emit When Ready for Streaming ASR** (2026), Lin et al. [pdf](https://arxiv.org/abs/2609.08672v4) [code](https://github.com/X-Square-Robot/X2Streaming-ASR) - 学习何时提交流式识别文本；文中延迟以对齐后的语音边界为起点，不是从麦克风到字幕显示的延迟。
- **Contextual Earnings-22: A Speech Recognition Benchmark with Custom Vocabulary in the Wild** (2026), Durmus et al. [pdf](https://arxiv.org/abs/2604.07354) - Interspeech 研究，使用英语财报电话会议和贴近实际的词表，对比关键词提示与热词加权。
- **DiaScriber: A Speech LLM for Joint Diarization and Transcription in Multi-Speaker Scenarios** (2026), Mu et al. [pdf](https://arxiv.org/abs/2608.22796) - 端到端语音大模型，联合预测转写内容、说话人身份与时间戳（谁在何时说了什么）。
- **The Second MLC-SLM Challenge: Multilingual Conversational Speech Diarization, Recognition, and Understanding** (2026), Mu et al. [pdf](https://arxiv.org/abs/2609.27514) - Interspeech 2026 挑战赛总结，发布真实多语言对话语音数据集、评测协议与基线系统。
- **Speech Language Models for Full-Meeting Speaker Diarization: Capabilities and Limitations** (2026), Li et al. [pdf](https://arxiv.org/abs/2609.23114) - IEEE SLT 2026 研究，以 ESPnet-SpeechLM 作为基于 token 的说话人分离骨干，并独立于 ASR 评测分离性能。
- **Indic DiarBench** (2026), Mehendale et al. [pdf](https://arxiv.org/abs/2607.23808) - Interspeech 2026 基准，约 108 小时，覆盖印度全部 22 种法定语言的说话人分离与 ASR 联合评测。
- **SoulX-Transcriber: A Robust End-to-End Framework for Multi-Speaker Speech Transcription** (2026), Dai et al. [pdf](https://arxiv.org/abs/2606.02400) - 端到端多说话人转写框架，针对相似音色、快速话轮切换和重叠语音。
- **DM-ASR: Diarization-aware Multi-speaker ASR with Large Language Models** (2026), Li et al. [pdf](https://arxiv.org/abs/2604.22467) - 基于语音大模型的多说话人 ASR，利用说话人分离结果作为显式结构引导。
- **AfriVoices-KE** (2026), Wanzare et al. [pdf](https://arxiv.org/abs/2604.08448) - 覆盖肯尼亚多语言的脚本式与自发语音数据集，面向包容性 ASR 与 TTS 研究。
- **LoASR-Bench** (2026), Chen et al. [pdf](https://arxiv.org/abs/2603.20042) - 低资源 ASR 基准，覆盖 25 种语言、9 个语系，用于评测现代 SpeechLM 的跨语系泛化能力。
- **Uni-ASR** (2026), Xia et al. [pdf](https://arxiv.org/abs/2603.11123) - 统一 LLM-ASR 框架：同时支持非流式与流式识别.
- **Ramsa** (2026), Al-Sabbagh [pdf](https://arxiv.org/abs/2603.08125) - 具社会语言学覆盖与次方言多样性的阿联酋阿拉伯语语音语料，并提供零样本 ASR/TTS 基线。
- **Nwāchā Munā** (2026), Sharma et al. [pdf](https://arxiv.org/abs/2603.07554) - 面向 Nepal Bhasha 的天城文语音语料与首个基准，验证近邻语言迁移在超低资源 ASR 中具竞争力。
- **Whisper-RIR-Mega** (2026), Goswami [pdf](https://arxiv.org/abs/2603.02252) - 用于评测 ASR 房间声学鲁棒性的成对干净/混响语音基准。
- **WAXAL** (2026), Diack et al. [pdf](https://arxiv.org/abs/2602.02734) - 面向 27 种非洲语言的大规模多语种语音语料，开放发布 ASR 与 TTS 子集。
- **Where Are We At with Automatic Speech Recognition for the Bambara Language?** (2026), Diallo et al. [pdf](https://arxiv.org/abs/2602.09785) - 提出首个 Bambara 语标准化 ASR 基准与公开排行榜，用于受控低资源评测。
- **WenetSpeech-Wu** (2026), Wang et al. [pdf](https://arxiv.org/abs/2601.11027) [code](https://github.com/ASLP-lab/WenetSpeech-Wu-Repo) - 8,000 小时吴语语音生态，包含语料、统一基准与公开模型。
- **Swivuriso: The South African Next Voices Multilingual Speech Dataset** (2025), Marivate et al. [pdf](https://arxiv.org/abs/2512.02201) - 面向 7 种南非语言的 3,000 小时多语种语音数据集，覆盖多领域低资源 ASR 场景。
- **AfriSpeech-MultiBench** (2025), Ashungafac et al. [pdf](https://arxiv.org/abs/2511.14255) - 面向非洲口音英语 ASR 的基准套件，覆盖 100+ 口音、10+ 国家、7 个应用领域与幻觉鲁棒性分析。
- **CoVoGER: A Multilingual Multitask Benchmark for Speech-to-text Generative Error Correction with Large Language Models** (2025), Yang et al. [pdf](https://aclanthology.org/2025.emnlp-main.320.pdf) [code](https://github.com/N-Orien/CoVoGER) - 面向 ASR 与语音翻译生成式纠错的多语种基准，覆盖 15 种语言与 28 个语言对。
- **Open ASR Leaderboard** (2025), Srivastav et al. [pdf](https://arxiv.org/abs/2510.06961) [code](https://github.com/huggingface/open_asr_leaderboard) - 可复现的 ASR 基准平台，对多语种与长语音识别系统进行统一 WER 与 RTFx 对比。
- **WenetSpeech-Chuan** (2025), Dai et al. [pdf](https://arxiv.org/abs/2509.18004) [code](https://github.com/ASLP-lab/WenetSpeech-Chuan) - 大规模四川话语料与方言评测基准，包含丰富标注与公开 recipe。
- **WenetSpeech-Yue** (2025), Li et al. [pdf](https://arxiv.org/abs/2509.03959) [code](https://github.com/ASLP-lab/WenetSpeech-Yue) - 大规模粤语语音语料，含多维标注与公开的 ASR/TTS 基准资源。
- **NADI 2025: The First Multidialectal Arabic Speech Processing Shared Task** (2025), Talafha et al. [pdf](https://aclanthology.org/2025.arabicnlp-sharedtasks.99/) - ArabicNLP 2025 官方阿拉伯语多方言语音处理 shared task，覆盖口语方言识别、多方言 ASR 与语音加注恢复。
- **Voxlect** (2025), Feng et al. [pdf](https://arxiv.org/abs/2508.01691) [code](https://github.com/tiantiaf0627/voxlect) - 面向全球方言与区域语言建模的评测基准，利用 30 个公开语料衡量语音基础模型能力。
- **ContextASR-Bench** (2025), Wang et al. [pdf](https://arxiv.org/abs/2507.05727) [code](https://github.com/MrSupW/ContextASR-Bench) - 面向上下文感知识别的大规模 ASR 基准，含富命名实体输入与多种评测设置。
- **Voice of a Continent: Mapping Africa's Speech Technology Frontier** (2025), Elmadany et al. [pdf](https://aclanthology.org/2025.emnlp-main.559/) [code](https://github.com/UBC-NLP/simba) - 提出 SimbaBench 与 Simba 模型族，覆盖非洲多语种 ASR、TTS 与口语语种识别评测。
- **Streaming Sortformer: Speaker Cache-Based Online Speaker Diarization with Arrival-Time Ordering** (2025), Medennikov et al. [pdf](https://arxiv.org/abs/2507.18446) - Interspeech 2025，Sortformer 的流式扩展，使用按到达顺序排列的说话人缓存实现在线说话人分离。
- **Sortformer: A Novel Approach for Permutation-Resolved Speaker Supervision in Speech-to-Text Systems** (2024), Park et al. [pdf](https://arxiv.org/abs/2409.06656) - ICML 2025，基于编码器的说话人分离模型，用 Sort Loss 解决说话人排列问题，用于带说话人标签的语音转文本。
- **Leveraging Self-Supervised Learning for Speaker Diarization** (2024), Han et al. [pdf](https://arxiv.org/abs/2409.09408) [code](https://github.com/BUTSpeechFIT/DiariZen) - 在 Pyannote 流水线中使用 WavLM 改进局部端到端神经说话人分离（DiariZen）。
- **Codec-ASR** (2024), Dhawan et al. [pdf](https://arxiv.org/html/2407.03495v1) - 使用离散 codec 表征训练 ASR 的系统性研究与 pipeline.
- **Streaming Decoder-Only ASR** (2024), Chen et al. [pdf](https://arxiv.org/abs/2406.18862) - 离散语音单元 + decoder-only 的流式识别.
- **Speech ReaLLM** (2024), Seide et al. [pdf](https://arxiv.org/abs/2406.09569) - 面向实时连续输入的 decoder-only 流式 ASR 范式.
- **Simul-Whisper** (2024), Haoyu Wang et al. [pdf](https://arxiv.org/abs/2406.10052) - 无需微调的 Whisper 流式 ASR.
- **WeNet / U2** (2021), Zhuoyuan Yao et al. [pdf](https://arxiv.org/abs/2102.01547) [code](https://github.com/wenet-e2e/wenet) - 统一流式/非流式两阶段端到端 ASR 框架.
- **Transformer Transducer** (2020), Zhang et al. [pdf](https://arxiv.org/abs/2002.02562) - 可流式 Transformer-RNNT.
- **Conformer** (2020), Gulati et al. [pdf](https://arxiv.org/abs/2005.08100) - 卷积增强的 Transformer ASR 架构.
- **Emformer** (2020), Shi et al. [pdf](https://arxiv.org/abs/2010.10759) - 低延迟流式 ASR 的高效记忆 Transformer.
- **ECAPA-TDNN: Emphasized Channel Attention, Propagation and Aggregation in TDNN Based Speaker Verification** (2020), Desplanques et al. [pdf](https://arxiv.org/abs/2005.07143) [code](https://github.com/speechbrain/speechbrain) - 说话人确认嵌入架构：在 x-vector TDNN 基础上引入 Res2Net 模块、挤压激励、多层特征聚合与注意力统计池化。
- **Roger? Probabilistic Certificates for Safety-Critical ATC Speech Recognition** (2026), Wooding et al. [pdf](https://arxiv.org/abs/2612.10157) [code](https://doi.org/10.5281/zenodo.24513539) - 为每条空管通话给出无分布假设的解码鲁棒性证书，界定 VHF 信道噪声改变语音识别转写结果的概率上界。
- **What Is in a WER? Reproducible Evaluation of Whisper for Sudanese Arabic** (2026), Hamed [pdf](https://arxiv.org/abs/2611.35185) [code](https://github.com/Saifuddin2Ahmed/sudanese-asr-eval) - 以完全可复现的协议重新评测 Whisper 在苏丹阿拉伯语上的表现，并量化阿拉伯语正字法归一化与解码设置对跨语料 WER 的影响。
- **VoxCeleb: A Large-Scale Speaker Identification Dataset** (2017), Nagrani et al. [pdf](https://arxiv.org/abs/1706.08612) - 提出 VoxCeleb 说话人识别数据集：从访谈视频采集，包含 1,251 名说话人，并提供 40 人验证协议。
- **VoxCeleb2: Deep Speaker Recognition** (2018), Chung et al. [pdf](https://arxiv.org/abs/1806.05622) - 将 VoxCeleb 扩展到 6,112 名说话人和超过一百万条语音，并在该更大语料上评测深度说话人识别流程。
- **Listen, Attend and Spell** (2015), Chan et al. [pdf](https://arxiv.org/abs/1508.01211) - 基于注意力的编码器-解码器，将语音直接映射为字符，无需 CTC 或外部语言模型。
- **Sequence Transduction with Recurrent Neural Networks** (2012), Graves [pdf](https://arxiv.org/abs/1211.3711) - 提出循环神经网络 transducer，联合学习声学、预测与联合网络，用于流式序列转换。
- **SpecAugment: A Simple Data Augmentation Method for Automatic Speech Recognition** (2019), Park et al. [pdf](https://arxiv.org/abs/1904.08779) - 对对数梅尔频谱施加时间/频率掩蔽与时间扭曲，作为 ASR 数据增强。
- **End-to-End Neural Speaker Diarization with Self-attention** (2019), Fujita et al. [pdf](https://arxiv.org/abs/1909.06247) [code](https://github.com/hitachi-speech/EEND) - 使用自注意力的端到端神经说话人分离，直接预测说话人活动，替代聚类流水线。
- **Speaker Recognition from Raw Waveform with SincNet** (2018), Ravanelli et al. [pdf](https://arxiv.org/abs/1808.00158) [code](https://github.com/mravanelli/SincNet) - 在首层使用参数化 sinc 带通滤波器，直接从原始波形进行说话人识别。
- **WenetSpeech: A 10000+ Hours Multi-Domain Mandarin Corpus for Speech Recognition** (2021), Zhang et al. [pdf](https://arxiv.org/abs/2110.03370) [code](https://github.com/wenet-e2e/WenetSpeech) - 发布 1 万小时以上多领域普通话语料，含 OCR/ASR 辅助标注、置信度过滤与识别基线。
- **Connectionist Temporal Classification: Labelling Unsegmented Sequence Data with Recurrent Neural Networks** (2006), Graves et al. [pdf](https://doi.org/10.1145/1143844.1143891) - 提出 CTC，通过对齐路径边缘化，使循环网络可直接标注未分割序列。
- **Deep Speech 2: End-to-End Speech Recognition in English and Mandarin** (2015), Amodei et al. [pdf](https://arxiv.org/abs/1512.02595) - 使用 CTC、批归一化与大规模数据训练的英汉端到端循环 ASR 系统。
- **Jasper: An End-to-End Convolutional Neural Acoustic Model** (2019), Li et al. [pdf](https://arxiv.org/abs/1904.03288) - 结合残差与稠密连接的深层卷积声学模型，用于端到端语音识别。
- **QuartzNet: Deep Automatic Speech Recognition with 1D Time-Channel Separable Convolutions** (2019), Kriman et al. [pdf](https://arxiv.org/abs/1910.10261) - 使用一维时间-通道可分离卷积的卷积 ASR 架构，在保持精度的同时减少参数量。
- **Target-Speaker Voice Activity Detection: A Novel Approach for Multi-Speaker Diarization in a Dinner Party Scenario** (2020), Medennikov et al. [pdf](https://arxiv.org/abs/2005.07272) - TS-VAD 用目标说话人模型估计每位注册说话人的活动区间，可处理聚类流程难以应对的严重重叠语音。
- **Mega-ASR: Towards In-the-wild^2 Speech Recognition via Scaling up Real-world Acoustic Simulation** (2026), Xie et al. [pdf](https://arxiv.org/abs/2605.19833) [code](https://github.com/xzf-thu/Mega-ASR) - 构建覆盖 54 种复合声学场景的 Voices-in-the-Wild-2M 模拟语料，并以渐进式声学到语义微调与 WER 门控策略优化训练 ASR，应对真实失真语音。
- **X-Vectors: Robust DNN Embeddings for Speaker Recognition** (2018), Snyder et al. [pdf](https://doi.org/10.1109/ICASSP.2018.8461375) - 提出使用 TDNN 与统计池化训练的 x-vector 说话人嵌入，并结合数据增强提升验证鲁棒性。
- **pyannote.audio: neural building blocks for speaker diarization** (2020), Bredin et al. [pdf](https://arxiv.org/abs/1911.01255) [code](https://github.com/pyannote/pyannote-audio) - 提出 pyannote.audio 的预训练模块组合：说话人变化检测、重叠语音检测和说话人嵌入，使神经 diarization 流水线可复用、可复现。
- **Bayesian HMM clustering of x-vector sequences (VBx) in speaker diarization: theory, implementation and analysis on standard tasks** (2022), Landini et al. [pdf](https://arxiv.org/abs/2012.14952) [code](https://github.com/BUTSpeechFIT/VBx) - 完整给出 VBx 的推导、实现与基准分析：对 x-vector 序列做贝叶斯 HMM 聚类，至今仍是 diarization 的常用后端。
- **3D-Speaker-Toolkit: An Open-Source Toolkit for Multimodal Speaker Verification and Diarization** (2025), Chen et al. [pdf](https://arxiv.org/abs/2403.19971) [code](https://github.com/modelscope/3D-Speaker) - 介绍 3D-Speaker 多模态说话人确认与 diarization 工具包，包括训练配方、CAM++ 与 ERes2Net 预训练模型以及可复现的评测设置。
- **PixIT: Joint Training of Speaker Diarization and Speech Separation from Real-world Multi-speaker Recordings** (2024), Kalda et al. [pdf](https://arxiv.org/abs/2403.02288) [code](https://github.com/joonaskalda/PixIT) - 把 diarization 的排列不变训练与 MixIT 分离联合起来，用真实会议录音替代合成混合数据，无需微调即可改善带说话人归属的 ASR。
- **THCHS-30: A Free Chinese Speech Corpus** (2015), Wang et al. [pdf](https://arxiv.org/abs/1512.01882) [code](https://www.openslr.org/18) - 发布 THCHS-30：清华大学 CSLT 的约 30 小时普通话朗读语料，含转写与识别基线。
- **Keyword Transformer: A Self-Attention Model for Keyword Spotting** (2021), Berg et al. [pdf](https://arxiv.org/abs/2104.00769) [code](https://github.com/ARM-software/keyword-transformer) - 将自注意力 Transformer 编码器用于关键词检测，并在 Speech Commands 基准上与卷积模型比较。
- **Design of the IBM Granite 5.0 TurboCTC ASR Model** (2026), Kingsbury et al. [pdf](https://arxiv.org/abs/2609.20104) [code](https://github.com/ibm-granite/granite-speech-models) - 介绍 470M 参数纯编码器 CTC 识别器，采用金字塔下采样、块对角注意力和中间层预测条件化以实现快速语音识别。
- **Streaming Keyword Spotting on Mobile Devices** (2020), Rybakov et al. [pdf](https://arxiv.org/abs/2005.06720) [code](https://github.com/google-research/google-research/tree/master/kws_streaming) - 研究手机端流式关键词唤醒的延迟与准确率权衡，并提出将非流式模型转换为流式推理图的 TensorFlow/Keras 库。
- **Tagarela - A Portuguese speech dataset from podcasts** (2026), de Oliveira et al. [pdf](https://arxiv.org/abs/2603.15326) [dataset](https://huggingface.co/datasets/freds0/TAGARELA) - 构建大规模葡萄牙语播客语料库，提供覆盖巴西与欧洲口音的 ASR 和干净语音 TTS 子集。
- **HOJO-ASR Technical Report** (2026), HojoAI Team [pdf](https://arxiv.org/abs/2612.19049) [code](https://github.com/HojoAI/Hojo-ASR) - 提出采用 Qwen3 解码器的 encoder-adapter-LLM 对话语音识别模型，面向噪声对话语音、中英混合和中文方言。
- **YODAS v3: Over 1 Million Hours of High-Bandwidth, Stereophonic, Multilingual Speech** (2026), Chen et al. [pdf](https://arxiv.org/abs/2609.29448) [dataset](https://huggingface.co/datasets/espnet/yodas3.1) - 将 YODAS 语料库扩展至超过 110 万小时、覆盖 100 多种语言的高带宽立体声语音，面向 ASR、TTS、翻译和音频表征学习。
- **VibeVoice-ASR-BitNet Technical Report** (2026), Xu et al. [pdf](https://arxiv.org/abs/2607.21075) [code](https://github.com/microsoft/VibeASR.cpp) - 介绍采用 BitNet 风格量化的 1.5B ASR 模型，结合 VAE 编码器与 Qwen2.5 解码器实现实时多语言 CPU 转写。
- **BFA: Multilingual Neural Forced Alignment with Boundary-Trained Phone Posteriors** (2025), Rehman et al. [pdf](https://arxiv.org/abs/2509.23147) [code](https://github.com/speech-industry/bournemouth-forced-aligner) - 神经强制对齐器，无需逐语言发音词典或声学模型即可跨语言（包括未见语言）定位音素与词边界。
- **Noise-Robust Forced Alignment for Spontaneous Speech** (2026), Wagner and Zusag [pdf](https://arxiv.org/abs/2610.22583) [code](https://github.com/nyrahealth/nyra-forced-aligner) - 使用上采样 WavLM 特征与语气词、笑声、不流畅现象等显式音素单元，重新审视 GMM-HMM 强制对齐在自发语音上的表现。
- **SHAMS: An Audio-Grounded Pronunciation Benchmark for Levantine Arabic** (2026), Sapirstein et al. [pdf](https://arxiv.org/abs/2610.01427) [project](https://shams-nlp.github.io/) - 包含 1,300 条黎凡特阿拉伯语语音、覆盖五种变体的音频驱动发音评测基准；据 arXiv 注释被 ArabicNLP 2026 接收。
- **OMPAL: Bridging Speech and Learning with an Open-Source Mandarin Pronunciation Assessment Corpus for Global Learners** (2025), Hsieh et al. [pdf](https://www.isca-archive.org/interspeech_2025/hsieh25b_interspeech.html) - 介绍面向母语者与法语母语学习者的 OMPAL 普通话发音评测语料库；Interspeech 2025 论文。
- **FuseAlign: Forced Alignment in the Wild** (2026), Vaidya et al. [pdf](https://arxiv.org/abs/2609.33650) - 多语言词级强制对齐器，采用 1 ms 输出网格与 presence head，并在 TIMIT、Buckeye、AMI 及多语言基准上评估（预印本，审稿中）。
- **Nemotron 3 Diarization: Advancing the Accuracy-Efficiency Frontier in Streaming Speaker Diarization** (2026), Medennikov et al. [pdf](https://arxiv.org/abs/2611.12246) - 流式 Sortformer 扩展，将说话人跟踪扩展到八人并支持可配置延迟，改善准确率与计算量的权衡（预印本，已投稿 ICASSP 2027）。
- **Hierarchical Permutation Consistency Learning for Self-Conditioned End-to-End Speaker Diarization** (2026), Jung et al. [pdf](https://arxiv.org/abs/2611.37193) - 揭示自条件端到端说话人分离中的层级置换不一致问题，提出 Group-Wise PIT 与连续推理变体以稳定说话人跟踪（Interspeech 2026）。
- **HiKE: Hierarchical Evaluation Framework for Korean-English Code-Switching Speech Recognition** (2026), Paik et al. [pdf](https://aclanthology.org/2026.findings-eacl.33.pdf) - EACL 2026 Findings 基准，提出面向自然韩英语码转换 ASR 的分层评测框架与指标。
- **CS-FLEURS: A Massively Multilingual and Code-Switched Speech Dataset** (2025), Yan et al. [pdf](https://arxiv.org/abs/2509.14161) - Interspeech 2025 数据集，包含四个测试集，覆盖 52 种语言中的 113 个唯一语码转换语言对。
- **Adapting Whisper for Parameter-efficient Code-Switching Speech Recognition via Soft Prompt Tuning** (2025), Yang et al. [pdf](https://arxiv.org/abs/2506.21576) - Interspeech 2025 研究，将软提示微调用于 Whisper 语码转换 ASR，在控制参数量的同时缓解灾难性遗忘。
- **UniCoM: A Universal Code-Switching Speech Generator** (2025), Lee et al. [pdf](https://aclanthology.org/2025.findings-emnlp.715.pdf) - EMNLP 2025 Findings 论文，提出通用语码混合生成流程，在不改变句子语义的前提下生成语码转换语音样本，用于缓解 ASR 数据稀缺。
- **On-device Streaming Discrete Speech Units** (2025), Choi et al. [pdf](https://arxiv.org/abs/2506.01845) - Interspeech 2025 工作，研究在设备端流式提取离散语音单元，避免对自监督语音表征进行整段处理。
- **DiscoPhon: Benchmarking the Unsupervised Discovery of Phoneme Inventories With Discrete Speech Units** (2026), Poli et al. [pdf](https://www.isca-archive.org/interspeech_2026/poli26_interspeech.pdf) - Interspeech 2026 基准，评估从离散语音单元中无监督发现音素清单的能力，覆盖六个开发语言与六个测试语言。
- **Dual Data Scaling for Robust Two-Stage User-Defined Keyword Spotting** (2025), Ai et al. [pdf](https://arxiv.org/abs/2510.10740) [code](https://github.com/aizhiqi-work/MM-KWS) - 面向稳健自定义关键词检测的两阶段双数据扩展框架（ICASSP 2026）。
- **MM-KWS: Multi-modal Prompts for Multilingual User-defined Keyword Spotting** (2024), Ai et al. [pdf](https://www.isca-archive.org/interspeech_2024/ai24_interspeech.html) [code](https://github.com/aizhiqi-work/MM-KWS) - 使用文本与语音多模态提示进行多语言自定义关键词检测（Interspeech 2024）。
- **WorldSpeech: A Multilingual Speech Corpus from Around the World** (2026), Asonitis et al. [pdf](https://arxiv.org/abs/2605.09167) - 提出覆盖 88 种语言、127 个语言区域变体、总量 65,072 小时的多语言 ASR 语料库。
- **GigaSpeech 3: Scaling Multi-Dialect Arabic Speech Recognition with Weakly Labeled Data** (2026), Liu et al. [pdf](https://arxiv.org/abs/2611.02476) - 构建 39,000 小时弱标注阿拉伯语语料库，并针对五个方言组评估方言阿拉伯语 ASR。
- **A Systematic Study of Dysarthric Speech Recognition across Etiologies and Severity Levels** (2026), Naske et al. [pdf](https://arxiv.org/abs/2612.13859) - 跨不同病因和严重程度系统评估构音障碍语音识别，揭示限制辅助技术及下游应用的性能差距（SLT 2026）。
- **VaniSetu: A Human-AI Collaborative Framework for Scalable Conversational Speech Corpus Creation in Low-Resource Settings** (2026), Kumar et al. [pdf](https://arxiv.org/abs/2612.13852) - 面向低资源语言可扩展对话语音语料构建的人机协作框架，并以印地语农业语音数据集 KrishiVani 为案例进行验证（Interspeech 2026）。
- **Exploring Text-to-Speech as a Data Source for Speaker Diarization** (2026), Kostandian et al. [pdf](https://arxiv.org/abs/2612.01804) - 研究将文本转语音生成的音频作为说话人分离训练的补充数据来源（SLT 2026）。

</details>

### Papers > 语音翻译

<details>

<summary>展开语音翻译论文</summary>

- **Learning When to Commit from Partial Speech for End-to-End Simultaneous Speech Translation** (2026), Hoang et al. [pdf](https://arxiv.org/abs/2610.02612) - 利用模型自身生成的前缀监督，将整句语音语言模型改造为同传语音翻译模型，无需转写或人工译文。
- **DuraS2ST: Chain-of-Thought and Reinforcement Learning for Duration-Aligned Speech-to-Speech Translation** (2026), Deng et al. [pdf](https://arxiv.org/abs/2609.33742) - EMNLP 2026，时长对齐的语音到语音翻译，借助思维链与强化学习进行时长规划，适用于视频配音等场景。
- **Kraken: LLM-based Speech-to-Speech Translation via Low-bitrate VQ and Dual-path Source Conditioning** (2026), Futami et al. [pdf](https://arxiv.org/abs/2609.13045) - 基于 LLM 的语音到语音翻译，使用低码率单层 VQ 语音 token 与双路径源条件。
- **CVSS-X: A Multilingual Speech-to-Speech Translation Corpus for 28 Languages** (2026), Gris et al. [pdf](https://arxiv.org/abs/2609.13413) - 超过 16,000 小时的合成语音到语音翻译语料，将 CVSS 扩展为英语到 28 种目标语言。
- **SimulS2ST-Omni: Data-Efficient Streaming Speech-to-Speech Translation via Explicit Trajectory Supervision** (2026), He et al. [pdf](https://arxiv.org/abs/2607.19810) - 数据高效的流式语音到语音翻译训练配方，仅用约 2k 小时配对数据支持句级与长音频流式翻译。
- **STEB: A Speech-to-Speech Translation Expressiveness Benchmark for Evaluating Beyond Translation Fidelity** (2026), Cheng et al. [pdf](https://arxiv.org/abs/2606.25529) - 32.6 小时中英基准，评测语音到语音翻译对情感、风格与非语言发声的保留。
- **High-Fidelity Simultaneous Speech-To-Speech Translation** (2025), Labiausse et al. [pdf](https://arxiv.org/abs/2502.03382) [code](https://github.com/kyutai-labs/hibiki) - Hibiki：仅解码器的多流语言模型，支持同传语音到文本与语音到语音翻译。
- **StreamSpeech: Simultaneous Speech-to-Speech Translation with Multi-task Learning** (2024), Zhang et al. [pdf](https://arxiv.org/abs/2406.03049) [code](https://github.com/ictnlp/StreamSpeech) - ACL 2024，基于多任务学习的直接同传语音到语音翻译模型。
- **Seamless: Multilingual Expressive and Streaming Speech Translation** (2023), Meta AI [pdf](https://arxiv.org/abs/2312.05187) [code](https://github.com/facebookresearch/seamless_communication) - SeamlessM4T v2 以及富表现力和流式翻译模型，面向多语言语音翻译。
- **CoVoST 2 and Massively Multilingual Speech-to-Text Translation** (2020), Wang et al. [pdf](https://arxiv.org/abs/2007.10310) [code](https://github.com/facebookresearch/covost) - 发布 CoVoST 2：基于 Common Voice 的大规模多语种语音翻译语料，覆盖 21 种语言到英语、英语到 15 种语言，并给出多语种语音翻译基线。
- **Quality-Aware Self-Correcting Speech Translation on an Edge Device** (2026), Farooq et al. [pdf](https://arxiv.org/abs/2610.07545) [code](https://github.com/surrey-nlp/speech-translation_edge_device) - 在 Jetson Nano 上完全离线的语音到语音翻译流程：用质量估计门控触发第二轮解码（QE 重排、MBR 或约束束搜索），无需重训练即可纠正低质量译文。
- **CVSS Corpus and Massively Multilingual Speech-to-Speech Translation** (2022), Jia et al. [pdf](https://arxiv.org/abs/2201.03713) [code](https://github.com/google-research-datasets/cvss) - 发布 CVSS 语音到语音翻译语料，提供统一音色与音色迁移两种目标语音，并给出 21 种语言到英语的多语种直接式与级联式 S2ST 基线。
- **Europarl-ST: A Multilingual Corpus for Speech Translation of Parliamentary Debates** (2020), Iranzo-Sánchez et al. [pdf](https://arxiv.org/abs/1911.03167) - 从欧洲议会辩论构建覆盖九种语言、72 个方向的语音翻译语料，并给出级联与端到端基线。
- **MuST-C: A Multilingual Speech Translation Corpus** (2019), Di Gangi et al. [pdf](https://aclanthology.org/N19-1202/) - 基于 TED 演讲构建的英语到八种语言语音翻译语料，提供句级对齐音频与转写。
- **StreamAtt: Direct Streaming Speech-to-Text Translation with Attention-based Audio History Selection** (2024), Papi et al. [pdf](https://arxiv.org/abs/2406.06097) - 把流式语音翻译定义为对无界音频的持续翻译，提出用注意力挑选保留音频历史的 StreamAtt 策略，并给出与同传指标可比的 StreamLAAL 时延指标。
- **Translatotron 2: High-quality direct speech-to-speech translation with voice preservation** (2022), Jia et al. [pdf](https://arxiv.org/abs/2107.08661) - 把语音编码器、语言解码器和声学合成器连成一体，直接完成语音到语音翻译，并能在不切分说话人的情况下保留每个源说话人的音色。
- **SimulEval: An Evaluation Toolkit for Simultaneous Translation** (2020), Ma et al. [pdf](https://arxiv.org/abs/2007.16193) [code](https://github.com/facebookresearch/SimulEval) - 用平均时延（AL）、连续平均时延（CA）和平均比例（AP）等指标统一同传评测，通过模拟流式 agent 同时覆盖文本与语音同传。
- **Simulstream: Open-Source Toolkit for Evaluation and Demonstration of Streaming Speech-to-Text Translation Systems** (2026), Gaido et al. [pdf](https://arxiv.org/abs/2512.17648) [code](https://github.com/hlt-mt/simulstream) - 面向流式语音翻译的开源框架，可在长音频上评测增量解码与重译解码，记录质量与时延，并提供可实时对比的网页演示。
- **Ouvia: A User-centered Framework for Measuring Usability of Speech Translation in Real-World Communication Scenarios** (2026), Attanasio et al. [pdf](https://aclanthology.org/2026.emnlp-main.2667.pdf) [code](https://github.com/g8a9/ouvia) - 面向真实场景语音翻译可用性的以用户为中心评测框架，基于四个语音翻译系统收集的 1,750 余次英译葡医疗与日常交互；发表于 EMNLP 2026 主会。
- **S2SCORE: A Textless Unified Evaluation Metric for Speech-to-Speech Translation Systems** (2026), Arya et al. [pdf](https://arxiv.org/abs/2611.29557) - 无文本的多任务评价指标，在人工校准框架中联合评估语音到语音翻译的语义充分性、说话人相似度与声学自然度（SLT 2026）。

</details>

### Papers > Voice Cloning

<details>

<summary>展开Voice Cloning论文</summary>

- **X-VC: Zero-shot Streaming Voice Conversion in Codec Space** (2026), Zheng et al. [pdf](https://arxiv.org/abs/2604.12456) - 基于 codec space 的零样本流式语音转换方法，采用一步式转换，在同语种与跨语言场景下都强调说话人相似度与低时延推理。
- **PFluxTTS** (2026), Vikentii Pankov et al. [pdf](https://arxiv.org/abs/2602.04160) - 面向稳健跨语言语音克隆的混合 Flow-Matching TTS，并支持推理时模型融合。
- **RVCBench: Benchmarking the Robustness of Voice Cloning Across Modern Audio Generation Models** (2026), Ruinan Jin et al. [pdf](https://arxiv.org/abs/2602.00443) [code](https://github.com/Nanboy-Ronan/RVCBench) - 面向现代语音克隆模型的鲁棒性评测基准，覆盖输入扰动、生成挑战、后处理、对抗扰动与跨语言场景。
- **Mimic Blocker: Secure Zero-Shot Voice Conversion Against Unauthorized Voice Cloning** (2025), Yu et al. [pdf](https://www.isca-archive.org/interspeech_2025/yu25c_interspeech.pdf) [code](https://github.com/yugwangyeol/Mimic-Blocker) - 面向未授权语音克隆防护的零样本语音转换框架，在阻断声音滥用的同时尽量保留可懂度与转换可用性。
- **EZ-VC: Easy Zero-shot Any-to-Any Voice Conversion** (2025), Joglekar et al. [pdf](https://aclanthology.org/2025.findings-emnlp.1077.pdf) [code](https://github.com/ez-vc/ez-vc) - 无文本零样本 any-to-any 语音转换方法，强调在未见语言与未见口音条件下仍保持较强说话人保真度。
- **Cross-Lingual F5-TTS** (2025), Liu et al. [pdf](https://arxiv.org/abs/2509.14579) - 无需音频提示转录文本的跨语言语音克隆与语音合成方法。
- **RT-VC: Real-Time Zero-Shot Voice Conversion with Speech Articulatory Coding** (2025), Yisi Liu et al. [pdf](https://aclanthology.org/2025.acl-demo.37.pdf) [code](https://github.com/Berkeley-Speech-Group/RT-VC) - 基于发音器官编码的实时零样本语音转换，强调低延迟合成。
- **ClonEval** (2025), Iwona Christop et al. [pdf](https://arxiv.org/abs/2504.20581) [code](https://github.com/amu-cai/cloneval) - voice cloning 系统评测基准.
- **OpenVoice** (2023), MyShell AI [pdf](https://arxiv.org/abs/2312.01479) [code](https://github.com/myshell-ai/OpenVoice) - 灵活风格控制的即时语音克隆.
- **AUTOVC: Zero-Shot Voice Style Transfer with Only Autoencoder Loss** (2019), Qian et al. [pdf](https://arxiv.org/abs/1905.05879) [code](https://github.com/auspicious3000/autovc) - 基于自编码器的任意到任意声音转换：通过瓶颈层与预训练说话人编码器分离内容与音色，无需平行数据。
- **StarGAN-VC: Non-parallel Many-to-Many Voice Conversion with Star Generative Adversarial Networks** (2018), Kameoka et al. [pdf](https://arxiv.org/abs/1806.02169) - 基于 StarGAN 的多对多声音转换：多个说话人对共享一个生成器，并以目标说话人属性为条件。
- **Voice Conversion With Just Nearest Neighbors** (2023), Baas et al. [pdf](https://arxiv.org/abs/2305.18975) [code](https://github.com/bshall/knn-vc) - 无需训练的声音转换：用目标说话人的最近邻帧替换源语音的 WavLM 特征，再用 HiFi-GAN 声码器重合成。
- **FreeVC: Towards High-Quality Text-Free One-Shot Voice Conversion** (2023), Li et al. [pdf](https://arxiv.org/abs/2210.15418) [code](https://github.com/OlaWod/FreeVC) - 无需文本标注的单样本声音转换，结合 WavLM 内容特征、VITS 解码器与数据增强策略。
- **kNN-SVC: Robust Zero-Shot Singing Voice Conversion with Additive Synthesis and Concatenation Smoothness Optimization** (2025), Shao et al. [pdf](https://arxiv.org/abs/2504.05686) [code](https://github.com/SmoothKen/knn-svc) - 结合加法合成与拼接平滑优化的零样本歌声转换（ICASSP 2025）。
- **VibE-SVC: Vibrato Extraction with High-frequency F0 Contour for Singing Voice Conversion** (2025), Choi et al. [pdf](https://arxiv.org/abs/2505.20794) - 从高频 F0 轮廓提取颤音以实现富有表现力的歌声转换（Interspeech 2025）。
- **FreeSVC: Towards Zero-shot Multilingual Singing Voice Conversion** (2025), Alef Iury Siqueira Ferreira et al. [pdf](https://arxiv.org/abs/2501.05586) [code](https://github.com/freds0/free-svc) - 采用 SPIN 内容表征、ECAPA2 说话人嵌入与可训练语言嵌入的零样本多语言歌声转换。
- **VIPBench: A Human-Aligned Benchmark for Voice Identity Perception in the Age of Voice Cloning** (2026), Tang and Groh [pdf](https://arxiv.org/abs/2611.05638) [dataset](https://huggingface.co/datasets/sendfuze/vipbench) - 提出面向声音克隆时代的 VIPBench 基准，以人类感知对齐的方式评估语音身份判断（NeurIPS 2026 评估与数据集方向）。

</details>

### Papers > 音频增强

<details>

<summary>展开音频增强论文</summary>

- **RIR-Mega-Speech** (2026), Goswami [pdf](https://arxiv.org/abs/2601.19949) - 带详细声学元数据与可复现实验流程的混响语音语料库，用于稳健 ASR 与去混响研究。
- **ICASSP 2026 URGENT Speech Enhancement Challenge** (2026), Li et al. [pdf](https://arxiv.org/abs/2601.13531) - 面向通用语音增强的挑战赛总览，覆盖多类失真、评测赛道、基线系统与结果分析。
- **Towards Real-Time Generative Speech Restoration with Flow-Matching** (2026), Microsoft Research [pdf](https://www.microsoft.com/en-us/research/publication/towards-real-time-generative-speech-restoration-with-flow-matching/) - ICASSP 2026，基于 Flow-Matching 的实时语音修复/增强/去混响论文。
- **FlowSE: Efficient and High-Quality Speech Enhancement via Flow Matching** (2025), Ziqian Wang et al. [pdf](https://arxiv.org/abs/2505.19476) - 基于 Flow Matching 的高质量高效率语音增强方法，强调较低采样成本下的增强质量。
- **ReverbMiipher** (2025), Nakata et al. [pdf](https://arxiv.org/abs/2505.05077) - 生成式语音修复方法，在降噪修复的同时保留并支持可控混响特征。
- **Miipher-2** (2025), Karita et al. [pdf](https://arxiv.org/abs/2505.04457) - 面向多语种百万小时级数据清洗与增强的通用语音修复模型。
- **A Hybrid Model for Weakly-Supervised Speech Dereverberation** (2025), Bahrman et al. [pdf](https://arxiv.org/abs/2502.06839) - 基于 RT60 等有限声学线索、无需成对干/湿目标的弱监督语音去混响方法。
- **HiFi-SR** (2025), Zhao et al. [pdf](https://arxiv.org/abs/2501.10045) - 统一对抗式 Transformer-Convolution 网络，实现最高 48 kHz 的高保真语音超分辨率。
- **DNSMOS Pro** (2024), Cumlin et al. [pdf](https://www.isca-archive.org/interspeech_2024/cumlin24_interspeech.pdf) - 改进版 DNSMOS 语音增强评估指标.
- **DNSMOS** (2020), Reddy et al. [pdf](https://arxiv.org/pdf/2010.15258) - 无参考语音质量评价指标（噪声抑制常用）。
- **Conv-TasNet: Surpassing Ideal Time-Frequency Magnitude Masking for Speech Separation** (2019), Luo et al. [pdf](https://arxiv.org/abs/1809.07454) [code](https://github.com/naplab/Conv-TasNet) - 全卷积时域语音分离网络：用可学习的编码器、分离器与解码器替代 STFT 幅度掩蔽，直接估计每个说话人的波形。
- **Attention is All You Need in Speech Separation** (2021), Subakan et al. [pdf](https://arxiv.org/abs/2010.13154) [code](https://github.com/speechbrain/speechbrain) - 提出 SepFormer：不依赖 RNN、用多尺度注意力建模短时与长时依赖的 Transformer 分离模型；官方实现在 SpeechBrain 工具包中。
- **Separate Anything You Describe** (2024), Liu et al. [pdf](https://arxiv.org/abs/2308.05037) [code](https://github.com/Audio-AGI/AudioSep) - AudioSep：面向开放域语言查询音频分离的基础模型，在大规模多模态数据上训练，并在开放域音频概念上评测。
- **DCCRN: Deep Complex Convolution Recurrent Network for Phase-Aware Speech Enhancement** (2020), Hu et al. [pdf](https://arxiv.org/abs/2008.00264) [code](https://github.com/wangtianrui/DCCRN) - 复值卷积循环网络，同时增强幅度与相位以进行语音降噪。
- **Music Source Separation in the Waveform Domain** (2019), Défossez et al. [pdf](https://arxiv.org/abs/1911.13254) [code](https://github.com/facebookresearch/demucs) - Demucs：波形域编码器-解码器结合 biLSTM 的音乐源分离模型，并与频谱基线比较。
- **PASE: Leveraging the Phonological Prior of WavLM for Low-Hallucination Generative Speech Enhancement** (2025), Rong et al. [pdf](https://arxiv.org/abs/2511.13300) [code](https://github.com/cisco-open/pase) - 将 WavLM 蒸馏为去噪专家，并用其音系先验驱动双流声码器，显著降低生成式增强中的语言与音色幻觉。
- **StuPASE: Towards Low-Hallucination Studio-Quality Generative Speech Enhancement** (2026), Rong et al. [pdf](https://arxiv.org/abs/2603.09234) [code](https://github.com/cisco-open/pase) - 把 PASE 的 GAN 模块换成流匹配并以干声目标微调，在保持低幻觉的同时把感知质量提升到录音棚级。
- **Dual-path RNN: efficient long sequence modeling for time-domain single-channel speech separation** (2020), Luo et al. [pdf](https://arxiv.org/abs/1910.06379) [code](https://github.com/yluo42/TAC) - 把长波形切成块并在块内按帧排列，使循环网络能建模超长序列；这一双路径设计成为后来多数时域分离系统的基础。
- **DeepFilterNet: A Low Complexity Speech Enhancement Framework for Full-Band Audio based on Deep Filtering** (2022), Schröter et al. [pdf](https://arxiv.org/abs/2110.05588) [code](https://github.com/Rikorose/DeepFilterNet) - 面向 48 kHz 全频带语音增强，在 ERB 特征域预测深度滤波器，并用紧凑循环网络在低算力下实时抑制噪声。
- **MetricGAN+: An Improved Version of MetricGAN for Speech Enhancement** (2021), Fu et al. [pdf](https://arxiv.org/abs/2104.03538) [code](https://github.com/JasonSWFu/MetricGAN) - 用可微的 PESQ 估计器训练增强生成器，并加入基于掩码的修正和训练稳定化，使指标驱动的语音增强能用于真实录音。
- **TF-GridNet: Integrating Full- and Sub-Band Modeling for Speech Separation** (2023), Wang et al. [pdf](https://arxiv.org/abs/2211.12433) [code](https://github.com/espnet/espnet) - 在时间-频率网格上交替进行全带与子带处理，结合自注意力与跨帧层，用于含噪、带混响混合语音的分离与目标说话人提取。
- **UniPASE: A Generative Model for Universal Speech Enhancement with High Fidelity and Low Hallucinations** (2026), Rong et al. [pdf](https://arxiv.org/abs/2604.14606) [code](https://github.com/xiaobin-rong/unipase) - 将低幻觉 PASE 扩展为跨采样率的通用语音增强模型：以 DeWavLM-Omni 提纯音素表征，经适配器、16 kHz 神经声码器和 48 kHz PostNet 重建高保真波形；IEEE TASLP 2026。
- **OmniCodec: Low Frame Rate Universal Audio Codec with Semantic-Acoustic Disentanglement** (2026), Hu et al. [pdf](https://arxiv.org/abs/2603.20638) [code](https://github.com/ASLP-lab/OmniCodec) - 解耦语义与声学信息，实现低帧率通用音频编码与重建。
- **Fast and Flexible Audio Bandwidth Extension via Vocos** (2026), Sharma [pdf](https://arxiv.org/abs/2603.07285) [code](https://github.com/ysharma3501/LavaSR) - 提出基于 Vocos 的带宽扩展模型，从低采样率音频重建高频语音内容。
- **DPDFNet: Boosting DeepFilterNet2 via Dual-Path RNN** (2025), Rika et al. [pdf](https://arxiv.org/abs/2512.16420) - 因果单通道语音增强模型，在 DeepFilterNet2 基础上加入双路径 RNN 模块、抗过度衰减损失与 always-on 微调（Speech Communication）。
- **LMPAN: A Lightweight Multi-Path Alignment Network for Joint Full-Duplex Acoustic Echo Cancellation and Noise Suppression** (2026), Liu et al. [pdf](https://arxiv.org/abs/2607.02062) - 面向端侧的轻量网络，通过注意力融合对齐参考信号、线性 AEC 与麦克风信号，联合完成回声消除和噪声抑制（Interspeech 2026）。
- **E2E-AEC: Implementing an end-to-end neural network learning approach for acoustic echo cancellation** (2026), Jiang et al. [pdf](https://arxiv.org/abs/2601.16774) - 无需独立线性 AEC 或时延估计阶段的端到端流式神经回声消除，采用渐进式学习并由预训练线性 AEC 模型初始化（ICASSP 2026）。
- **IIANet: An Intra- and Inter-Modality Attention Network for Audio-Visual Speech Separation** (2024), Li et al. [pdf](https://arxiv.org/abs/2308.08143) [code](https://github.com/JusperLee/IIANet) - ICML 2024 提出模态内与模态间注意力网络，用于音视频语音分离。
- **DeFormer: Latent-Based Music Source Separation Beyond Four Stems** (2026), Tal and Adi [pdf](https://arxiv.org/abs/2612.27220) [code](https://github.com/facebookresearch/DeFormer) - 基于潜空间表示并扩展至四轨以上目标的音乐源分离。
- **SubRoformer: Subband Time-Domain Representation for Music Source Separation** (2026), Wu et al. [pdf](https://arxiv.org/abs/2611.08130) [code](https://github.com/ArchiMickey/SubRoformer) - 面向音乐源分离的子带时域 Transformer 表示（投稿 IEEE/ACM TASLP）。
- **Your U-Net Dereverberation Model is Secretly an RIR Encoder** (2026), Khanagha and Gerkmann [pdf](https://arxiv.org/abs/2606.09557) - 揭示 NCSN++ U-Net 去混响模型隐含可用于盲 RIR 估计的房间脉冲响应信息（Interspeech 2026）。
- **A Hybrid Discriminative and Generative System for Universal Speech Enhancement** (2026), Liu et al. [pdf](https://arxiv.org/abs/2601.19113) - 结合判别式信号保真与生成式重建，面向多种失真条件实现通用语音增强；ICASSP 2026。
- **DAVE: A Decoupled Audio-Visual Enhancement Framework for Real-World Speech Separation** (2026), Wei Zhou et al. [pdf](https://arxiv.org/abs/2608.09288) [code](https://github.com/TaurenMountain/DAVE) - 将增强与视觉条件解耦的音视频语音增强框架，面向真实场景语音分离。
- **Real-Time Streamable Generative Speech Restoration with Flow Matching** (2025), Simon Welker et al. [pdf](https://arxiv.org/abs/2512.19442) [code](https://github.com/sp-uhh/streamfm) - 实时可流式运行的流匹配生成式语音恢复模型。
- **Real-Time Streaming Mel Vocoding with Generative Flow Matching** (2025), Simon Welker et al. [pdf](https://arxiv.org/abs/2509.15085) [code](https://github.com/sp-uhh/streamfm) - 面向梅尔频谱低延迟波形合成的流式生成式流匹配声码器。
- **Meta Audiobox Aesthetics: Unified Automatic Quality Assessment for Speech, Music, and Sound** (2025), Andros Tjandra et al. [pdf](https://arxiv.org/abs/2502.05139) [code](https://github.com/facebookresearch/audiobox-aesthetics) - 面向语音、音乐与通用声音美学评估的统一自动质量评估模型与基准。
- **The T05 System for The VoiceMOS Challenge 2024: Transfer Learning from Deep Image Classifier to Naturalness MOS Prediction of High-Quality Synthetic Speech** (2024), Kaito Baba et al. [pdf](https://arxiv.org/abs/2409.09305) [code](https://github.com/sarulab-speech/UTMOSv2) - VoiceMOS Challenge 2024 T05 系统，采用深度图像分类器迁移学习预测高质量合成语音的自然度 MOS。
- **MAPSS: Manifold-based Assessment of Perceptual Source Separation** (2025), Amir Ivry et al. [pdf](https://arxiv.org/abs/2509.09212) - 面向音频源分离客观评估的流形感知分离度与匹配度指标。
- **Speaker Separation via Audio Language Modeling** (2026), Lanzendörfer et al. [pdf](https://arxiv.org/abs/2612.01470) - LlaSep 将说话人分离建模为离散音频 token 上的自回归音频语言建模，无需专用频谱组件即可生成式分离混合语音（Interspeech 2026）。

</details>

### Papers > 语音大模型

<details>

<summary>展开语音大模型论文</summary>

- **SALM-Duplex** (2025), Hu et al. [pdf](https://arxiv.org/abs/2505.15670) - 覆盖连续输入、打断处理和 turn-taking 的全双工语音交互模型；由于未核验到独立官方代码仓库，此处只作为论文收录。
- **MOSS-Speech** (2025), Zhao et al. [pdf](https://arxiv.org/abs/2510.00499) [code](https://github.com/OpenMOSS/MOSS-Speech) - 不经纯文本中间层的端到端语音到语音模型；代码为 Apache-2.0，模型与数据条款分开记录。
- **TASTE2** (2026), Chen et al. [pdf](https://arxiv.org/abs/2609.08956) - 支持打断感知流式生成的增量式全双工语音交互。
- **NemotronLabs VoiceChat** (2026), Balam et al. [pdf](https://arxiv.org/abs/2609.21967) - 原生支持工具调用的全双工语音到语音对话；OpenMDW 与 NGC 条款不与论文许可混写。
- **BayLing-Duplex** (2026), Fang et al. [pdf](https://arxiv.org/abs/2606.14528) - 由单一自回归模型决定何时听、说或停止的全双工对话；依赖项目仍遵守自身条款。
- **LM-SPT** (2025), Jo et al. [pdf](https://arxiv.org/abs/2506.16738) - 面向 SpeechLM 的语义语音 tokenization；代码为 Apache-2.0，发布权重和 Emilia 数据为 CC BY-NC 4.0。
- **StableToken** (2025), Song et al. [pdf](https://arxiv.org/abs/2509.22220) - 抗噪语义语音 tokenizer，适用腾讯自定义条款，其中包含明确的欧盟使用限制。
- **Realtime-Venus** (2026), Ant Group [pdf](https://arxiv.org/abs/2609.13814) - 带异步委托和双循环调度的全双工运行时；代码与模型标为 Apache-2.0，第三方材料仍须分别遵守条款。
- **Voice-Light** (2026), Bertil Braun [pdf](https://arxiv.org/abs/2609.20995) - 级联式全双工语音 Agent，含因果 turn-taking、推测生成和工具调用；此处不作整体许可承诺。
- **SteerDuplex** (2026), Tyagi et al. [pdf](https://arxiv.org/abs/2609.12623) - 可控全双工对话与 SteerBench；不把论文之外的 checkpoint 或训练代码当作已发布。
- **StepAudio 3 Realtime** (2026), Lin et al. [pdf](https://arxiv.org/abs/2609.14005) - 实时语音推理与异步工具执行；此处不声明代码和模型许可。
- **SoulX-Duplug** (2026), Yan et al. [pdf](https://arxiv.org/abs/2603.14877) [code](https://github.com/Soul-AILab/SoulX-Duplug) - 联合流式 ASR 与 semantic VAD 的流式状态预测；代码、权重、评测数据分开记录。
- **HumDial-FDBench** (2026), Wang et al. [pdf](https://arxiv.org/abs/2604.21406) - 基于双通道人类录音的全双工基准，覆盖打断、重叠和 backchannel；不从论文推断底层录音授权。
- **MultiTalk** (2026), Wang et al. [pdf](https://arxiv.org/abs/2609.36903) - 面向长时中英多方全双工对话，发布 MultiTalkBench 与合成数据；基准、数据、代码和权重分开记录。
- **DuplexAct-Bench** (2026), Xing et al. [pdf](https://arxiv.org/abs/2609.39446) [project](https://alitaxky.icu/DuplexAct-Bench/) - 覆盖打断、让步、主动发起、主动静默和 backchannel 的双语基准；未核验许可证。
- **Duplex-MPE** (2026), Ma et al. [pdf](https://arxiv.org/abs/2609.31948) [dataset](https://huggingface.co/datasets/ChengqianMa/Duplex-MPE) - 三至四人对话中的选择性参与基准；链接数据集为 CC BY 4.0，不延伸到代码或模型。
- **Enabling Streaming User Transcription in Full-Duplex S2S** (2026), Hu et al. [pdf](https://arxiv.org/abs/2609.15759) - 为全双工语音到语音系统增加并行 ASR head；此处不声明代码已发布。
- **A frontend-backend architecture for tool calls in full-duplex speech models** (2026), Hu et al. [pdf](https://arxiv.org/abs/2609.19334) - 将工具调用委托给文本后端；仅作为论文参考。
- **HEAR Who Said What: Unlocking Speaker-Attributed Reasoning via Counterfactual Voice Grounding** (2026), Lee et al. [pdf](https://arxiv.org/abs/2608.29120) [code](https://github.com/dwsmart32/HEAR) - 面向说话人归因推理的基准与 A2R 模型；代码为 MIT，HEAR/CASH-60K 为 CC BY-NC 4.0，源语料保留各自条款。
- **HumDial-EIBench** (2026), Wang et al. [pdf](https://arxiv.org/abs/2604.11594) - 基于真人多轮对话的音频语言模型情感智能评测基准。
- **Full-Duplex-Bench-v3** (2026), Lin et al. [pdf](https://arxiv.org/abs/2604.04847) - 面向真实口吃与多步工具调用场景的全双工语音 Agent 基准。
- **AICC Bench: Do Full-Duplex Assistants Search When Needed and Deliver Correct Answers in Time?** (2026), Sungguk Cha [pdf](https://arxiv.org/abs/2612.30293) [code](https://huggingface.co/datasets/sungguk/aicc-bench/tree/main/scripts) - 根据已有检索结果判断全双工语音助手是否需要再次检索，并评估用户再次开口前能否听到正确答案。
- **DuplexCascade** (2026), Yang et al. [pdf](https://arxiv.org/html/2603.09180v1) - VAD-free cascaded 全双工 S2S 对话（micro-turn 优化）。
- **Privacy-Preserving End-to-End Full-Duplex Speech Dialogue Models** (2026), Kuzmin et al. [pdf](https://arxiv.org/html/2603.08179v1) - 全双工对话隐私泄露分析与流式匿名化.
- **Human or Machine? A Preliminary Turing Test for Speech-to-Speech Interaction** (2026), Li et al. [pdf](https://arxiv.org/abs/2602.24080) - 首个面向语音到语音系统的人类相似性图灵测试，并提供细粒度诊断维度。
- **The ICASSP 2026 HumDial Challenge** (2026), Zhao et al. [pdf](https://arxiv.org/abs/2601.05564) - 覆盖情感智能与全双工交互的类人语音对话基准。
- **Speech-XL: Towards Long-Form Speech Understanding in Large Speech Language Models** (2026), Sun et al. [pdf](https://arxiv.org/abs/2602.05373) - 面向长语音理解的 Speech LLM 方法，引入语音摘要 token 以高比例压缩长时输入。
- **PARSA-Bench** (2026), Ranjbar Kalahroodi et al. [pdf](https://arxiv.org/abs/2603.14456) - 面向波斯语音频语言模型的综合评测基准，覆盖 16 个任务，横跨语音理解、副语言分析与文化音频推理。
- **EchoMind** (2025), Zhou et al. [pdf](https://arxiv.org/abs/2510.22758) - 面向共情语音大模型的多层级评测基准，覆盖内容理解、声学线索、推理与响应生成。
- **SpeechLLM-as-Judges: Towards General and Interpretable Speech Quality Evaluation** (2025), Wang et al. [pdf](https://arxiv.org/abs/2510.14664) - 提出 SpeechEval 与 SQ-LLM，用于结构化、多语种、可解释的语音质量评估、比较、改进建议与深伪判别。
- **VoiceAgentBench** (2025), Jain et al. [pdf](https://arxiv.org/abs/2510.07978) [code](https://github.com/ola-krutrim/VoiceAgentBench) - 面向工具调用、多语种工作流、多轮对话与安全评测的 agentic 语音基准。
- **AudioMarathon: A Comprehensive Benchmark for Long-Context Audio Understanding and Efficiency in Audio LLMs** (2025), He et al. [pdf](https://arxiv.org/abs/2510.07293) - 面向音频 LLM 的长上下文评测基准，覆盖 90 到 300 秒输入、多领域推理与推理效率权衡。
- **VoxRole** (2025), Wu et al. [pdf](https://arxiv.org/abs/2509.03940) - 面向语音角色扮演 Agent 的综合评测基准，强调长程 persona 一致性与多轮语音对话表现。
- **CS3-Bench** (2025), Liu et al. [pdf](https://arxiv.org/abs/2510.07881) - 面向中英混说 speech-to-speech 系统的评测基准，覆盖知识问答与开放式交互场景。
- **MTalk-Bench** (2025), Du et al. [pdf](https://arxiv.org/abs/2508.18240) [code](https://github.com/FreedomIntelligence/MTalk-Bench) - 面向多轮 speech-to-speech 对话的评测基准，覆盖语义、副语言与环境声能力，并采用 arena 与 rubric 协议。
- **CCFQA: A Benchmark for Cross-Lingual and Cross-Modal Speech and Text Factuality Evaluation** (2025), Du et al. [pdf](https://arxiv.org/abs/2508.07295) - 面向多语种多模态模型事实性的评测基准，提供 8 种语言的平行语音/文本问题集。
- **SpeechR** (2025), Yang et al. [pdf](https://arxiv.org/abs/2508.02018) - 面向大音频语言模型的语音推理基准，覆盖事实检索、程序推理与规范判断。
- **WildSpeech-Bench** (2025), Zhang et al. [pdf](https://arxiv.org/abs/2506.21875) - 面向端到端 Speech LLM 的真实场景评测基准，以 query-aware 方法覆盖多类语音特有现象与真实聊天任务。
- **VoxEval** (2025), Wenqian Cui et al. [pdf](https://arxiv.org/abs/2501.04962) [code](https://github.com/dreamtheater123/VoxEval) - Spoken LM 评测基准（SpeechQA）。
- **SLAM-LLM** (2026), Ziyang Ma et al. [pdf](https://arxiv.org/abs/2601.09385) [code](https://github.com/X-LANCE/SLAM-LLM) - 语音/语言/音频/音乐多模态 LLM 训练框架。
- **SALMONN-omni** (2025), Bytedance [pdf](https://arxiv.org/html/2505.17060v1) - 单模型全双工 Speech LLM（无需 codec 注入）。
- **SpiRit-LM** (2025), Tu Anh Nguyen et al. [pdf](https://arxiv.org/abs/2402.05755) [code](https://github.com/facebookresearch/spiritlm) - 语音与文本 token 交错训练的 SpeechLM。
- **VoiceBench** (2024), Yiming Chen et al. [pdf](https://arxiv.org/abs/2410.17196) [code](https://github.com/MatthewCYM/VoiceBench) - LLM 语音助手评测基准。
- **Moshi** (2024), Kyutai [pdf](https://arxiv.org/abs/2410.00037) [code](https://github.com/kyutai-labs/moshi) - 实时全双工语音对话 Speech-Text 基础模型。
- **Language Model Can Listen While Speaking** (2024), Ziyang Ma et al. [pdf](https://arxiv.org/abs/2408.02622) - 让 SpeechLM 支持“边说边听”的全双工建模。
- **MSLM-S2ST** (2024), Peng et al. [pdf](https://arxiv.org/abs/2403.12408) - 多任务 decoder-only SpeechLM：无文本 S2ST 与说话人风格保持。
- **LTU** (2024), Gong et al. [pdf](https://arxiv.org/abs/2305.10790) [code](https://github.com/YuanGongND/ltu) - 具备感知与推理能力的音频/语音 LLM（ICLR 2024）。
- **SALMONN** (2024), Bytedance [pdf](https://arxiv.org/abs/2310.13289) [code](https://github.com/bytedance/SALMONN) - 通用听觉能力的多模态LLM。
- **AudioPaLM** (2023), Rubenstein et al. [pdf](https://arxiv.org/abs/2306.12925) - 融合 PaLM-2 与 AudioLM 的“能听能说”大模型.
- **SpeechGPT** (2023), Zhang et al. [pdf](https://arxiv.org/abs/2305.11000) [code](https://github.com/0nutation/SpeechGPT) - 跨模态对话能力的 SpeechLM.
- **AudioLM** (2022), Borsos et al. [pdf](https://arxiv.org/abs/2209.03143) - 音频 token + LM 生成式音频框架（无文本语音生成）。
- **SpeechT5** (2022), Ao et al. [pdf](https://arxiv.org/abs/2110.07205) [code](https://github.com/microsoft/SpeechT5) - 统一语音/文本多任务预训练.
- **SoundStream: An End-to-End Neural Audio Codec** (2021), Zeghidour et al. [pdf](https://arxiv.org/abs/2107.03312) - 端到端神经音频编解码器：全卷积编解码器加残差矢量量化，单个模型通过量化器 dropout 可在 3-18 kbps 工作，其离散 token 是后续语音语言模型分词器的基础。
- **D2: High-Capability Full-Duplex Spoken Language Models from Half-Duplex Backbones** (2026), Chang et al. [pdf](https://arxiv.org/abs/2610.17124) [code](https://d2-duplex-demo.github.io/) - Dialogue-to-Duplex 通过流式表示蒸馏与监督微调，把预训练半双工语音语言模型改造成全双工模型，并在 Qwen3-Omni 与 LLaMA-Omni 2 上研究分块大小的影响。
- **Beyond Voice Activity: Robust Turn-Taking Prediction for Full-Duplex Speech Interaction with Real User Conversations** (2026), Liu et al. [pdf](https://arxiv.org/abs/2612.10891) - RoCS-Turn 以 160 毫秒步长结合用户对话上下文与声学特征预测“继续听”或“接管”状态，训练数据来自真实用户对话的因果感知标注。
- **High Fidelity Neural Audio Compression** (2022), Défossez et al. [pdf](https://arxiv.org/abs/2210.13438) [code](https://github.com/facebookresearch/encodec) - EnCodec：结合残差矢量量化与熵编码的流式神经音频编解码器，用于高保真压缩。
- **High-Fidelity Audio Compression with Improved RVQGAN** (2023), Kumar et al. [pdf](https://arxiv.org/abs/2306.06546) [code](https://github.com/descriptinc/descript-audio-codec) - Descript Audio Codec 改进残差矢量量化，实现高保真低码率音频压缩。
- **DualCodec: A Low-Frame-Rate, Semantically-Enhanced Neural Audio Codec for Speech Generation** (2025), Li et al. [pdf](https://arxiv.org/abs/2505.13000) [code](https://github.com/jiaqili3/DualCodec) - 并行编码自监督表示与波形两路信息，使首层码本在低帧率下仍保持语义性，从而提升基于语言模型的语音生成效率。
- **ESDCodec: Ultra-Low Bitrate Speech Codec with Enhanced Semantic Disentanglement and Subband Decoding** (2026), Xu et al. [pdf](https://arxiv.org/abs/2611.14043) [code](https://github.com/vspeech/ESDCodec) - 以冻结随机码本配合子带条件解码器，实现 0.85 kbps 的语音编码，并同时提升基于语言模型的语音生成。
- **ZipCodec: Ultra-Low-Frame-Rate Streaming Speech Coding** (2026), Della Libera et al. [pdf](https://arxiv.org/abs/2609.11642) [code](https://github.com/lucadellalib/zipcodec) - 以 WavLM 蒸馏、Transformer 编码器与标量球面量化器实现 6.25 Hz、0.80 kbps 的流式编码（理论延迟 160 ms），并可在消费级 CPU 上实时推理。
- **AmphionLive: An Open-Source Full-Duplex Voice Interaction Agent** (2026), Li et al. [pdf](https://arxiv.org/abs/2612.13684) [code](https://github.com/AmphionTeam/AmphionLive) - 开源全双工语音智能体的技术报告：常开语音前端对接异步 LLM 后端，每 80 ms 决策轮次与打断，并发布 EmiliaDuplex 语料。
- **SpeechTokenizer: Unified Speech Tokenizer for Speech Large Language Models** (2024), Zhang et al. [pdf](https://arxiv.org/abs/2308.16692) [code](https://github.com/ZhangXInFD/SpeechTokenizer) - 统一语音分词器，用分层残差向量量化把语义内容与声学细节分开，输出可被语音语言模型直接使用的离散 token。
- **HiFi-Codec: Group-residual Vector quantization for High Fidelity Audio Codec** (2023), Yang et al. [pdf](https://arxiv.org/abs/2305.02765) [code](https://github.com/yangdongchao/AcademiCodec) - 用分组残差向量量化替代逐层残差量化，以更少码本实现高保真重建，使语言模型能用更短的 token 序列生成音频。
- **Step-Audio 2 Technical Report** (2025), Wu et al. [pdf](https://arxiv.org/abs/2507.16632) [code](https://github.com/stepfun-ai/Step-Audio2) - 端到端音频大模型，直接生成离散音频 token 进行语音对话，加入面向推理的强化学习与副语言建模，并可调用检索或网络工具减少幻觉。
- **Voxtral** (2025), Liu et al. [pdf](https://arxiv.org/abs/2507.13264) [code](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) - 开源的音频对话模型，把 Whisper 式音频编码器接到 Mistral 文本解码器上，在 32K 上下文内做多语种转写、语音翻译和长音频理解。
- **UniAudio 2.0: A Unified Audio Language Model with Text-Aligned Factorized Audio Tokenization** (2026), Yang et al. [pdf](https://arxiv.org/abs/2602.04683) [code](https://github.com/yangdongchao/UniAudio2) - 提出 ReasoningCodec 离散音频分词器，将音频分解为推理 token 与重建 token，用于覆盖语音、音效和音乐的统一音频语言模型。
- **Fish Audio Realtime1-Mini Technical Report** (2026), Cheng et al. [pdf](https://arxiv.org/abs/2612.21664) [code](https://github.com/fishaudio/fish-realtime) - Fish Audio Realtime1-Mini 技术报告：将因果流式音频编码器对齐到冻结的 35B-A3B 混合线性注意力 MoE Thinker，经音频-文本中期训练、SFT 和三阶段强化学习训练，其中包括带打断的模拟嘈杂电话通话。
- **Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation** (2026), Xu et al. [pdf](https://arxiv.org/abs/2612.02084) [code](https://github.com/InternLM/Sage-Interaction) - 提出 Sage-Interaction：基于 MiniCPM-o 4.5 的 9B 全模态模型，通过角色扮演多智能体数据生成和非对称音视频监督，将全双工音视频流式交互与异步智能体任务委托相结合。
- **μ-Bench: Benchmarking Multi-User Task Completion in Shared Interaction Voice Agents** (2026), Lin et al. [pdf](https://arxiv.org/abs/2611.34920) [code](https://github.com/lqh1106/mu-bench) - 提出 μ-Bench：闭环全双工多用户语音智能体基准，模拟参与者具有隔离的目标、知识和权限；20 个领域的 100 个场景构成 800 个用例，以 Joint Task Success、Pure JTS 和 ATC 诊断评分。
- **EmotionThinker: Prosody-Aware Reinforcement Learning for Explainable Speech Emotion Reasoning** (2026), Wang et al. [pdf](https://arxiv.org/abs/2601.15668) [code](https://github.com/dingdongwang/EmotionThinker) - 将语音情感识别重构为可解释推理，使用韵律增强的 SpeechLLM、EmotionCoT-35K 思维链数据集，以及带渐进可信推理奖励的 GRPO-PTR 强化学习；ICLR 2026 Oral。
- **Factorized Self-Supervised Speech Tokenization** (2026), Van Niekerk et al. [pdf](https://arxiv.org/abs/2611.18898) [code](https://github.com/ubisoft/ubisoft-laforge-facto) - 提出因子化语音分词器 Facto，将随时间变化的内容与韵律同说话人和录音环境等静态因素解耦，提高含噪条件下的 token 稳定性，并改善 TTS、语音转换与口语语言建模表现；NeurIPS 2026。
- **MoshiRAG: Asynchronous Knowledge Retrieval for Full-Duplex Speech Language Models** (2026), Chien et al. [pdf](https://arxiv.org/abs/2604.12928) [code](https://github.com/kyutai-labs/moshi-rag) - 为全双工 Moshi 模型加入异步知识检索，预测何时检索参考资料并在保持实时交互的同时增强回答依据。
- **Towards Fine-Grained Multi-Dimensional Speech Understanding: Data Pipeline, Benchmark, and Model** (2026), Li et al. [pdf](https://arxiv.org/abs/2605.12036) [code](https://github.com/ASLP-lab/FMSU-Bench) - 提出多维语音标注管线、FMSU-Bench 评测基准与基于 Qwen3-Omni 的 FM-Speech 模型。
- **Kezek: Splitting Mono Two-Person Conversations into Per-Speaker Tracks for Full-Duplex Dialogue Data** (2026), Karl and Karl [pdf](https://arxiv.org/abs/2611.16933) [code](https://github.com/Manifestro/kezek) - 将双人单声道录音拆分为逐说话人音轨，保留原始时序、重叠语音与简短反馈词，用于全双工对话数据。
- **DuplexKV: Understanding and Learning KV Cache Eviction in Full-Duplex Speech Models** (2026), Choi et al. [pdf](https://arxiv.org/abs/2612.29415) [code](https://github.com/jungwon-choi/DuplexKV) - 分析全双工语音模型的 KV 缓存增长，并研究内容与角色感知的淘汰策略以降低持续双向音频中的内存增长；据 arXiv 注释被 ICLR 2027 接收。
- **EMO-SUPERB: An In-depth Look at Speech Emotion Recognition** (2024), Wu et al. [pdf](https://arxiv.org/abs/2402.13018) - 可复现的语音情感识别基准，覆盖六个数据集与 15 个自监督语音模型，并提供标准化且避免数据泄漏的评测划分（IEEE SLT 2024）。
- **DualSpeechLM: Towards Unified Speech Understanding and Generation via Dual Speech Token Modeling with Large Language Models** (2025), Wang et al. [pdf](https://arxiv.org/abs/2508.08961) - 基于文本大语言模型与双语音 token 建模的统一语音理解与生成模型（AAAI 2026）。
- **ACR-Net: Mitigating Semantic Dominance via Contrastive Acoustic-Semantic Decoupling** (2026), Zhang et al. [pdf](https://arxiv.org/abs/2610.20114) - 通过对比式声学-语义解耦缓解多模态语音情感识别中的语义主导问题（Interspeech 2026）。
- **SETEAB: Multiscale approach with Squeeze-and-Excitation Temporal Enhanced Aware Block for Speech Emotion Recognition** (2026), Vo et al. [pdf](https://arxiv.org/abs/2609.06101) - 面向语音情感识别的轻量级多尺度挤压激励时间增强块架构（Interspeech 2026）。
- **SISER: Speaker-Invariant Speech Emotion Recognition with Entropy-Based Adversarial Training** (2026), Choi et al. [pdf](https://arxiv.org/abs/2609.02941) - 采用基于熵的对抗训练实现说话人不变的语音情感识别（Interspeech 2026）。
- **Learning from Annotation Uncertainty: Entropy-Aware Curriculum for Speech Emotion Recognition** (2026), Omidi and Hansen [pdf](https://arxiv.org/abs/2606.27536) - 通过熵感知课程学习建模标注者分歧以训练语音情感识别模型（Interspeech 2026）。
- **SpeechEQ: Benchmarking Emotional Intelligence Quotient in Socially Aware Voice Conversational Models** (2026), Wu et al. [pdf](https://arxiv.org/abs/2606.25990) - 评测社会感知语音对话模型情感智商的基准。
- **Qwen-Audio-Jev: A Unified Interface for Audio Decisions** (2026), Chen et al. [pdf](https://arxiv.org/abs/2610.21614) [code](https://github.com/QwenAudio/Qwen-Audio-Jev) - 统一音频决策接口，可在单次前向计算中对一段或两段录音回答结构化决策查询。
- **Closing the Modality Reasoning Gap for Speech Large Language Models** (2026), Wang et al. [pdf](https://arxiv.org/abs/2601.05543) - 分析语音大模型的语音-文本模态推理差距，将其与 Transformer 层间表示漂移及长链推理行为联系起来；ACL 2026 Main。
- **VoiceMem: Streaming Dual-Brain Memory for Real-Time Interaction** (2026), Xie et al. [pdf](https://arxiv.org/abs/2608.26005) [code](https://github.com/xzf-thu/VoiceMem) - 提出流式双脑记忆架构，包含信息型与情感型记忆组件，用于实时对话交互。
- **AU-Harness: An Open-Source Toolkit for Efficient and Unified Evaluation of AUdio-LLMs** (2025), Hoang Nguyen et al. [pdf](https://arxiv.org/abs/2509.08031) [code](https://github.com/ServiceNow/AU-Harness) - 面向音频大语言模型的开源评测工具包，支持跨任务与推理后端的统一高效评测。
- **AudioTrust: Benchmarking the Multifaceted Trustworthiness of Audio Large Language Models** (2025), Kai Li et al. [pdf](https://arxiv.org/abs/2505.16211) - 评测音频大语言模型多方面可信度的基准，覆盖安全性与可靠性等维度。
- **SoundMind: RL-Incentivized Logic Reasoning for Audio-Language Models** (2025), Xingjian Diao et al. [pdf](https://arxiv.org/abs/2506.12935) - 面向音频-语言模型的强化学习激励逻辑推理基准与训练框架。
- **Audio-NSP: Data-Centric Semi-Autoregressive Generation for Large Audio-Language Models** (2026), Cao et al. [pdf](https://arxiv.org/abs/2612.28142) - 以数据为中心的半自回归生成框架，仅通过数据构造即在预训练大型音频语言模型中激活并行序列预测，从而降低音频解码延迟（Interspeech 2026）。
- **Speech Tokenizers are Vulnerable: Transferable Semantic Attack and Robust Tokenizer** (2026), Zhang et al. [pdf](https://arxiv.org/abs/2611.14929) - 提出可迁移语义攻击 T-SemAttack，通过扰动语音 tokenizer 表征破坏下游 ASR 与音频语言模型，并提出鲁棒 tokenizer 防御（NeurIPS 2026）。
- **BiMTokenizer: Preserving Semantic-Acoustic Balance in Low-Bitrate Speech Tokenization via Bidirectional State-Space Modeling** (2026), Zhang et al. [pdf](https://arxiv.org/abs/2609.00562) [code](https://github.com/ZhangXinWhut/BiMTokenizer) - 单塔式约 1.1 kbps 低比特率语音编解码器，结合双向状态空间骨干与残差球面 Leech 量化，在声学保真度与语义保留之间取得平衡（EMNLP 2026 主会）。
- **Noise Adaptive Streaming Audio-Visual Speech Token Enhancement for Robust Full-Duplex Spoken Dialogue Models** (2026), Godiva et al. [pdf](https://arxiv.org/abs/2609.08390) [code](https://github.com/bellagodiva/av-ste) - 噪声自适应的流式语音 token 增强方法，利用视觉语音线索提升全双工对话模型在背景噪声和重叠语音下的鲁棒性（EMNLP 2026）。
- **StreamAlign: Streaming Text-Aligned Speech Tokenization** (2026), Kim et al. [pdf](https://arxiv.org/abs/2609.09719) [project](https://ishlove77.github.io/StreamAlign/) - 流式文本对齐语音 tokenization 方法，去除对离线 ASR 的依赖，可在线生成与语言模型 token 空间对齐的语音 token（EMNLP 2026 Findings）。
- **ChildVox: A Speech, Audio, and Large Audio-Language Model Benchmark in Understanding and Characterizing Sound across Childhood** (2026), Feng et al. [pdf](https://arxiv.org/abs/2605.29257) [code](https://github.com/tiantiaf0627/childvox-release) - 覆盖语音、音频与大型音频语言模型的基准，用于刻画儿童期从生理声音、非语言发声到口语的声学信号（EMNLP 2026 主会）。
- **Generative Spoken Dialogue Language Modeling** (2023), Nguyen et al. [pdf](https://aclanthology.org/2023.tacl-1.15.pdf) [code](https://github.com/facebookresearch/fairseq/tree/main/examples/textless_nlp/dgslm) - TACL 2023；无需文本转写的生成式口语对话语言模型，以离散语音单元建模双声道语音。
- **VioLA: Conditional Language Models for Speech Recognition, Synthesis, and Translation** (2024), Wang et al. [pdf](https://arxiv.org/abs/2305.16107) [doi](https://doi.org/10.1109/TASLP.2024.3434425) - TASLP 2024；条件自回归编解码语言模型，通过任务与语言条件将语音识别、合成和翻译统一为 token 序列任务。
- **A Full-duplex Speech Dialogue Scheme Based On Large Language Models** (2024), Wang et al. [pdf](https://arxiv.org/abs/2405.19487) [doi](https://doi.org/10.52202/079017-0427) - NeurIPS 2024；大语言模型在下词预测中生成控制 token，在说话同时决定监听、等待、回应或打断。
- **Beyond Turn-Based Interfaces: Synchronous LLMs as Full-Duplex Dialogue Agents** (2024), Veluri et al. [pdf](https://aclanthology.org/2024.emnlp-main.1192/) - EMNLP 2024；同步 LLM 全双工对话代理，在生成自身发言的同时处理输入语音。
- **TurnGuide: Enhancing Meaningful Full Duplex Spoken Interactions via Dynamic Turn-Level Text-Speech Interleaving** (2026), Cui et al. [pdf](https://arxiv.org/abs/2508.07375) [code](https://github.com/dreamtheater123/TurnGuide) - Interspeech 2026；通过动态回合级文本-语音交错提升全双工语音交互。
- **MTR-DuplexBench: Towards a Comprehensive Evaluation of Multi-Round Conversations for Full-Duplex Speech Language Models** (2026), Zhang et al. [pdf](https://aclanthology.org/2026.findings-acl.263/) [code](https://github.com/ZhangHe0918/MTR-DuplexBench) - Findings of ACL 2026；多轮全双工语音语言模型评测基准，覆盖对话质量、对话特征、指令遵循与安全性。
- **NTPP: Generative Speech Language Modeling for Dual-Channel Spoken Dialogue via Next-Token-Pair Prediction** (2025), Wang et al. [pdf](https://arxiv.org/abs/2506.00975) [code](https://github.com/Chaos96/NTPP) - ICML 2025；通过下一词对预测建模双声道语音对话，实现同时听与说。
- **FD-Bench: A Full-Duplex Benchmarking Pipeline Designed for Full Duplex Spoken Dialogue Systems** (2025), Peng et al. [pdf](https://arxiv.org/abs/2507.19040) [code](https://github.com/pengyizhou/FD-Bench) - Interspeech 2025；端到端全双工对话评测流水线，评估响应时序、打断处理与鲁棒性。
- **FLEXI: Benchmarking Full-duplex Human-LLM Speech Interaction** (2025), Ge et al. [pdf](https://arxiv.org/abs/2509.22243) [code](https://github.com/ChristineCHEN274/FLEXI) - 全双工人机语音交互基准，包含六类场景以及话轮转换、停顿、反馈、打断和查询完成度指标。
- **Prompt-Guided Turn-Taking Prediction** (2025), Inoue et al. [pdf](https://aclanthology.org/2025.sigdial-1.9/) - SIGDIAL 2025；基于提示条件的对话轮次切换预测，利用合成提示数据调整预测交互时序。

</details>

### Papers > 水印与防伪

<details>

<summary>展开水印与防伪论文</summary>

- **The Vulnerability of Neural Audio Watermarks under Speech Enhancement** (2026), Zhong et al. [pdf](https://arxiv.org/abs/2609.29040) - 表明加噪后再经语音增强模型处理，可去除 AudioSeal、WavMark、SilentCipher 等六种神经水印。
- **SPADE: A Multilingual Dataset for Speech Partial Deepfake Detection and Localization** (2026), Tseng et al. [pdf](https://arxiv.org/abs/2609.25197) - SLT 2026 多语言数据集，用于检测并定位部分篡改的语音。
- **GenTraceBench: A Benchmark for Tracing Audio Deepfakes Across Pre- and Post-training Stages** (2026), Wang et al. [pdf](https://arxiv.org/abs/2609.21738) - ISCSLP 2026 基准，检验 TTS 指纹在 SFT、DPO、GRPO 微调后是否仍可溯源。
- **CRAW: Codec Robust Audio Watermarking** (2026), Chernin et al. [pdf](https://arxiv.org/abs/2609.03107) [code](https://github.com/DavidC1212/craw) - 面向神经编解码器和降噪处理仍可保留的音频水印方法。
- **On the Robustness of Audio Deepfake Detection under Audio Watermarking** (2026), Yong et al. [pdf](https://arxiv.org/abs/2608.24159) - 把音频水印作为非对抗扰动，评估其对 deepfake 检测器的影响。
- **VoxWatermark: A Large-Scale Benchmark for Audio Watermark Detection under Perturbations** (2026), Sedaghati et al. [pdf](https://arxiv.org/abs/2606.15187) - Interspeech 2026 基准，在无盒、黑盒、白盒扰动下比较 10 种水印方法。
- **Proactive Detection of Voice Cloning with Localized Watermarking** (2024), San Roman et al. [pdf](https://arxiv.org/abs/2401.17264) [code](https://github.com/facebookresearch/audioseal) - ICML 2024 AudioSeal 论文，用局部水印检测语音克隆内容。
- **SilentCipher: Deep Audio Watermarking** (2024), Singh et al. [pdf](https://arxiv.org/abs/2406.03822) [code](https://github.com/sony/silentcipher) - 无需感知损失即可稳定训练的深度音频水印方法。
- **WavMark: Watermarking for Audio Generation** (2023), Chen et al. [pdf](https://arxiv.org/abs/2308.12770) [code](https://github.com/wavmark/wavmark) - 面向生成音频标记的神经水印框架。
- **Improved DeepFake Detection Using Whisper Features** (2023), Kawa et al. [pdf](https://arxiv.org/abs/2306.01428) [code](https://github.com/piotrkawa/deepfake-whisper-features) - Interspeech 2023 论文，使用 Whisper 编码器特征检测音频 deepfake。
- **Automatic speaker verification spoofing and deepfake detection using wav2vec 2.0 and data augmentation** (2022), Tak et al. [pdf](https://arxiv.org/abs/2202.12233) [code](https://github.com/TakHemlata/SSL_Anti-spoofing) - Odyssey 2022 论文，将 wav2vec 2.0 特征与 AASIST 结合用于防伪检测。
- **AASIST: Audio Anti-Spoofing using Integrated Spectro-Temporal Graph Attention Networks** (2021), Jung et al. [pdf](https://arxiv.org/abs/2110.01200) [code](https://github.com/clovaai/aasist) - ICASSP 2022 图注意力防伪检测模型。
- **Averaging Collusion Breaks Traceability in Personalized Neural Audio Watermarking** (2026), Liu et al. [pdf](https://arxiv.org/abs/2611.04400) [code](https://github.com/Silwan5z/neural-audio-watermark-collusion-attack) - 指出仅对两份个性化水印副本做逐样本平均即可在五个神经水印系统中破坏溯源，并提出置信度筛选作为部分防御手段。
- **Clustering-Free End-to-End Spoof Diarization with Encoder-Decoder Attractors** (2026), Jung et al. [pdf](https://arxiv.org/abs/2611.37187) [code](https://github.com/Bongsujung/E2E-SD) - E2E-SD 将伪造日志任务重构为可变基数的时间集合预测，用动态吸引子同时定位伪造片段并判定伪造方法，免去后处理聚类。
- **VeriSpoof: Beyond Real or Fake with One Audio LLM** (2026), Xiao and Dang [pdf](https://arxiv.org/abs/2611.04634) [code](https://github.com/swagshaw/VeriSpoof) - 使用单一音频 LLM 进行语音深度伪造取证，将检测从二分类真伪判断扩展到生成系统归因与证据生成。
- **FakeMark: Deepfake Speech Attribution With Watermarked Artifacts** (2025), Ge et al. [pdf](https://arxiv.org/abs/2510.12042) [code](https://github.com/nii-yamagishilab/fakemark) - 注入与深度伪造系统痕迹相关联的水印，通过训练协作模型在失真条件下溯源生成系统。
- **Legally validated evaluation framework for voice anonymization** (2025), Vauquier et al. [pdf](https://www.isca-archive.org/interspeech_2025/vauquier25_interspeech.pdf) - Interspeech 2025 框架，基于第 29 条数据保护工作组第 05/2014 号意见构建可链接性与单独识别指标，而非仅依赖等错误率来评测语音匿名化。
- **First Steps Towards Voice Anonymization for Code-Switching Speech** (2025), Meyer et al. [pdf](https://arxiv.org/abs/2507.01765) - Interspeech 2025 研究，考察语码转换语音的说话人匿名化，扩展了以英语朗读语音为主的评测范围。
- **EASY: Emotion-aware Speaker Anonymization via Factorized Distillation** (2025), Yao et al. [pdf](https://arxiv.org/abs/2505.15004) - Interspeech 2025 方法，通过因子化蒸馏在隐藏说话人身份的同时保留情感信息。
- **DiffAnon: Diffusion-based Prosody Control for Voice Anonymization** (2026), Ülgen et al. [pdf](https://www.isca-archive.org/interspeech_2026/ulgen26b_interspeech.pdf) - Interspeech 2026 基于扩散的匿名化方法，利用无分类器引导在推理时控制韵律保持，以调节隐私与效用权衡。
- **SafeEar: Content Privacy-Preserving Audio Deepfake Detection** (2024), Li et al. [pdf](https://arxiv.org/abs/2409.09272) [code](https://github.com/LetterLiGo/SafeEar) - ACM CCS 2024 方法，结合神经音频编解码器与内容隐私保护，在不解码或暴露语音内容的情况下检测音频深度伪造。
- **AV-Deepfake1M++: A Large-Scale Audio-Visual Deepfake Benchmark with Real-World Perturbations** (2025), Cai et al. [pdf](https://arxiv.org/abs/2507.20579) [code](https://github.com/ControlNet/AV-Deepfake1M) - ACM MM 2025 论文，AV-Deepfake1M 的扩展版本，提供约 200 万段视频片段及多样化音视频操纵与真实场景扰动策略。

</details>

### Papers > 综述

<details>

<summary>展开综述论文</summary>

- **A Survey of Full-Duplex Spoken Dialogue Systems: Architectural Hierarchy, Interaction Ontology, and Decision State Machine** (2026), Lu et al. [pdf](https://arxiv.org/abs/2606.19453) - 从架构层级、交互现象与决策状态机视角梳理全双工语音对话系统。
- **Automatic Speech Recognition in the Modern Era: Architectures, Training, and Evaluation** (2025), Nayeem et al. [pdf](https://arxiv.org/abs/2510.12827) - 现代 ASR 的综述，覆盖架构、训练流程、评测实践与开放挑战。
- **Towards General Auditory Intelligence: Large Multimodal Models for Machine Listening and Speaking** (2025), Wang et al. [pdf](https://arxiv.org/abs/2511.01299) - 大规模多模态听觉模型综述，覆盖 machine listening、speaking 与音视频理解。
- **Voice Cloning: Comprehensive Survey** (2025), Azzuni and Saddik [pdf](https://arxiv.org/abs/2505.00579) - 语音克隆综述，覆盖术语体系、speaker adaptation、few-shot/zero-shot/multilingual 设定、评测指标与数据集。
- **Recent Advances in Speech Language Models: A Survey** (2025), Cui et al. [pdf](https://aclanthology.org/2025.acl-long.682.pdf) - ACL 2025 SpeechLM 综述：架构、训练、评测与挑战。
- **On The Landscape of Spoken Language Models: A Comprehensive Survey** (2025), Arora et al. [pdf](https://openreview.net/forum?id=BvxaP3sVbA) - TMLR 2025 口语语言模型综述，统一纯语音语言模型、语音-文本混合模型与端到端口语对话的术语和评测视角。
- **Towards Controllable Speech Synthesis in the Era of Large Language Models: A Systematic Survey** (2025), Xie et al. [pdf](https://aclanthology.org/2025.emnlp-main.40.pdf) - EMNLP 2025 可控 TTS 综述，覆盖 LLM、扩散模型与自然语言控制。
- **A Survey on Speech Large Language Models for Understanding** (2025), Peng et al. [pdf](https://doi.org/10.1109/JSTSP.2025.3640535) - IEEE JSTSP 2025 语音理解 LLM 综述与体系化分类。
- **WavChat: A Survey of Spoken Dialogue Models** (2024), Ji et al. [pdf](https://arxiv.org/abs/2411.13577) [project](https://github.com/jishengpeng/WavChat) - 口语对话模型综述，梳理架构、训练、评测和开放问题。
- **From Turn-Taking to Synchronous Dialogue: A Survey of Full-Duplex Spoken Language Models** (2025), Chen and Yu [pdf](https://arxiv.org/abs/2509.14515) [project](https://github.com/elpsykongloo/FD-SLMs) - 全双工口语语言模型综述，围绕话轮转换与同步对话组织研究脉络。

</details>

## 贡献指南

新增或修改条目前，请看[贡献指南](CONTRIBUTING.md)。

## Footnotes

已归档的项目与数据集保留在[历史资料](docs/archived.md#简体中文)中。
