# Awesome Speech AI [![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [![License: CC0-1.0](https://img.shields.io/badge/license-CC0--1.0-lightgrey.svg)](LICENSE) [![quality](https://github.com/YuChen-06/awesome-speech-ai/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/YuChen-06/awesome-speech-ai/actions/workflows/quality.yml)

[简体中文](./README.zh.md) | **English**

> A maintained catalog of Speech AI tools, models, frameworks, datasets, and papers, covering local inference, research reproduction, and real-time voice systems.

The list includes public code, released weights, and research artifacts. Some entries carry non-commercial, research-only, or gated terms. The catalog itself is CC0-1.0; third-party code, weights, data, and access conditions are separate and recorded in the [license ledger](docs/license-audit.md).

| Need                                                 | Start here                                               |
| ---------------------------------------------------- | -------------------------------------------------------- |
| Choose a tool by task                                | [Task guide](docs/catalog-guide.md)                      |
| Run Mandarin or mixed Chinese-English speech offline | [Offline Chinese speech](docs/offline-chinese-speech.md) |
| Check code, weight, data, or access terms            | [License summary](docs/license-summary.md)               |
| Find removed or unmaintained projects                | [Archive](docs/archived.md)                              |

## Contents

- [Foundation Models & Frameworks](#foundation-models--frameworks)
- [Text-to-Speech (TTS)](#text-to-speech-tts)
- [Automatic Speech Recognition (ASR)](#automatic-speech-recognition-asr)
- [Voice Cloning](#voice-cloning)
- [Audio Enhancement](#audio-enhancement)
- [Speech Emotion Recognition](#speech-emotion-recognition)
- [Audio Engineering Tools](#audio-engineering-tools)
- [Datasets & Benchmarks](#datasets--benchmarks)
- [Speech LLM & Real-time Systems](#speech-llm--real-time-systems)
- [Papers](#papers)

---

## Foundation Models & Frameworks

### End-to-End Toolkits

- [ESPnet](https://github.com/espnet/espnet) - End-to-end speech processing toolkit (ASR/TTS/translation/enhancement).
- [FunASR](https://github.com/modelscope/FunASR) - End-to-end speech toolkit covering ASR, VAD, punctuation, diarization, and deployment workflows.
- [NVIDIA NeMo Speech](https://github.com/NVIDIA-NeMo/Speech) - NVIDIA speech framework for training and deploying ASR, TTS, speaker, and speech-LLM models; v3.1.0 (Dec 2026) adds serving and fine-tuning for Nemotron 3.5 Transcribe (40 languages) and cache-aware streaming ASR.
- [SpeechBrain](https://github.com/speechbrain/speechbrain) - PyTorch-based speech toolkit (ASR/speaker/enhancement/separation and more).
- [PaddleSpeech](https://github.com/PaddlePaddle/PaddleSpeech) - Speech toolkit covering ASR/TTS/speaker/KWS with recipes and deployment tools.
- [Izwi](https://github.com/izwi-ai/izwi) - Local speech toolkit for transcription, speaker diarization, and synthesis, with a self-hosted OpenAI-compatible API.
- [audio.cpp](https://github.com/0xShug0/audio.cpp) - C++ and ggml runtime for local speech recognition, synthesis, and voice activity detection (Apache-2.0 code; model terms vary).
- [SLAM-LLM](https://github.com/X-LANCE/SLAM-LLM) - Training and inference framework for speech, audio, and music LLMs with recipes for ASR, speech translation, and speech-to-speech models.
- [SlamKit](https://github.com/slp-rl/slamkit) - MIT toolkit for training speech language models that covers speech-only pretraining, preference alignment and speech-text interleaving, and includes the one-GPU-in-a-day Slamming recipe (last commit 2026-03-14).

### Self-supervised Pretraining

- [S3PRL](https://github.com/s3prl/s3prl) - Self-supervised speech pretraining & representation learning toolkit.
- [WavLM (in UniLM)](https://github.com/microsoft/unilm/tree/master/wavlm) - WavLM code and resources (part of the UniLM repository).
- [HuBERT (HF checkpoints)](https://huggingface.co/facebook/hubert-large-ls960-ft) - HuBERT-Large ASR checkpoint fine-tuned on LibriSpeech 960 h and distributed through Transformers; the base model is a masked-prediction speech encoder.
- [wav2vec 2.0 (HF checkpoints)](https://huggingface.co/facebook/wav2vec2-large-960h-lv60-self) - wav2vec2-large checkpoint self-trained on LibriSpeech 960 h and fine-tuned for English ASR, released for Transformers pipelines.
- [XLS-R (HF checkpoints)](https://huggingface.co/facebook/wav2vec2-xls-r-300m) - 300M cross-lingual wav2vec 2.0 encoder pre-trained on multilingual audio for fine-tuning on low-resource ASR, translation, and speaker tasks.
- [W2v-BERT 2.0](https://huggingface.co/facebook/w2v-bert-2.0) - Conformer-based multilingual speech encoder that combines contrastive and masked-prediction pre-training and serves as a feature extractor or fine-tuning base.
- [data2vec-audio](https://huggingface.co/facebook/data2vec-audio-large-960h) - data2vec audio model fine-tuned on LibriSpeech 960 h for English ASR, using self-supervised representations of masked latent targets.
- [Kushinada HuBERT](https://huggingface.co/imprt/kushinada-hubert-base) - Japanese HuBERT base speech-representation model distributed on Hugging Face with Apache-2.0 weights and gated access.
- [SpeechT5 checkpoints](https://huggingface.co/microsoft/speecht5_tts) - Official SpeechT5 TTS, ASR, and voice-conversion checkpoints on Hugging Face (MIT); the original training code repository is archived.
- [AudioSphere](https://github.com/labhamlet/AudioSphere) - Self-supervised multi-channel masked autoencoder for spatial audio representation learning, with official checkpoints on Hugging Face (NeurIPS 2026).
- [WavJEPA](https://github.com/labhamlet/wavjepa) - Joint predictive embedding framework for self-supervised speech and audio representation learning from raw waveforms; releases base and NAT checkpoints.
- [Audio-JEPA](https://github.com/LudovicTuncay/Audio-JEPA) - Joint-embedding predictive architecture for audio representation learning, with training code and a released checkpoint.
- [GSLM2](https://github.com/facebookresearch/gslm2) - Meta FAIR framework for multi-stream speech representation learning and generative spoken language modeling, including the SpidR 2.0 encoder, six aligned speech-unit streams, single-stream SLMs, and 90M-6.5B multi-stream GSLM2 models with evaluation and synthesis pipelines; code and released checkpoints are CC-BY-NC-4.0, and training corpora are not redistributed.

## Text-to-Speech (TTS)

### TTS > Foundation Models

- [Chatterbox](https://github.com/resemble-ai/chatterbox) - Open-source TTS family by Resemble AI with multilingual support, zero-shot cloning, and paralinguistic tag control.
- [Coqui TTS](https://github.com/idiap/coqui-ai-TTS) - Maintained Idiap fork of the Coqui TTS toolkit for training and inference; v0.28 adds Hugging Face Hub model downloads and v0.29 unifies model loading under `load_model_by_name` (MPL-2.0 code; model licenses vary).
- [Bark](https://github.com/suno-ai/bark) - Text-prompted audio/speech generation model.
- [StyleTTS 2](https://github.com/yl4579/StyleTTS2) - TTS implementation based on style diffusion + adversarial training.
- [Tortoise-TTS](https://github.com/neonbjb/tortoise-tts) - Multi-speaker TTS reference implementation (slower inference).
- [Amphion](https://github.com/open-mmlab/Amphion) - Audio/Music/Speech Generation toolkit with multiple TTS recipes and models.
- [CosyVoice](https://github.com/QwenAudio/CosyVoice) - LLM-based TTS full-stack; Fun-CosyVoice 3.0 covers 9 languages and 18+ Chinese dialects with 150 ms bi-streaming plus training and deployment code.
- [Parler-TTS](https://github.com/huggingface/parler-tts) - High-quality TTS with natural language prompting.
- [MeloTTS](https://github.com/myshell-ai/MeloTTS) - Multilingual TTS library.
- [Fish Speech](https://github.com/fishaudio/fish-speech) - Multilingual expressive TTS; v3.0.0-beta ships Drama 3, a 35B-A3B MoE model covering about 80 languages at 44.1 kHz. Current code and Drama 3 use custom community terms; S2-Pro weights use a separate research license.
- [KittenTTS](https://github.com/KittenML/KittenTTS) - CPU-friendly TTS library with KittenTTS 2 Mini, Nano, and Pico ONNX models (repository code: Apache-2.0; model terms vary, and the full KittenTTS 2 checkpoint uses the Stellon Labs Community License).
- [Orpheus-TTS](https://github.com/canopyai/orpheus-tts) - Llama-3b based TTS with emotion control and streaming inference.
- [MOSS-TTSD](https://github.com/OpenMOSS/MOSS-TTSD) - Long-form spoken dialogue generation model for expressive multi-speaker synthesis and zero-shot voice cloning.
- [CSM](https://github.com/SesameAILabs/csm) - Sesame's conversational speech generation model using text and audio context with a LLaMA backbone and Mimi audio decoder.
- [Dia](https://github.com/nari-labs/dia) - Nari Labs 1.6B TTS model for realistic multi-speaker dialogue with audio conditioning and nonverbal tags.
- [Kokoro](https://github.com/hexgrad/kokoro) - Lightweight 82M open-weight TTS model and inference library with Apache-licensed weights for efficient deployment.
- [Higgs Audio](https://github.com/boson-ai/higgs-audio) - Boson AI text-audio foundation model for expressive TTS, multi-speaker dialogue, and zero-shot voice cloning.
- [MegaTTS3](https://github.com/bytedance/MegaTTS3) - ByteDance lightweight diffusion-transformer TTS with accent intensity control and zero-shot voice cloning.
- [FireRedTTS-1S](https://github.com/FireRedTeam/FireRedTTS) - Streamable LLM-based TTS system on the repository default branch; the original FireRedTTS v1 code remains on a separate branch.
- [OuteTTS](https://github.com/edwko/OuteTTS) - Pure language-model TTS with voice cloning and llama.cpp / Transformers / vLLM backends.
- [Llasa](https://github.com/zhenye234/LLaSA_training) - LLaMA-based TTS on single-codebook X-Codec2 tokens, studying train- and inference-time compute scaling.
- [SoulX-Podcast](https://github.com/Soul-AILab/SoulX-Podcast) - Multi-speaker, multi-dialect podcast-style long-form dialogue speech generation.
- [Step-Audio-EditX](https://github.com/stepfun-ai/Step-Audio-EditX) - A 3B LLM-based audio editing model for emotion, speaking style, and paralinguistic editing plus zero-shot TTS.
- [Inflect v3](https://github.com/owenawsong/Inflect) - Compact English TTS family for local inference, with three model sizes and CPU and CUDA support for Mini.
- [Ninada](https://github.com/hemanth/ninada) - Local ONNX TTS for Classical Sanskrit, Indian English, and ten other Indian languages, with browser, Node.js, and Python runtimes.
- [Libra-TTS](https://github.com/ekambrar100/Libra-TTS) - Distilled Qwen3-TTS model with 16 languages, eight preset voices, and local inference via ONNX, MLX, or CUDA (Apache-2.0 weights).
- [Scylla's Band v4](https://github.com/lowkeytea/scyllasband) - Controllable local speech synthesis model with 14 preset voices, multilingual speech, and score-driven English singing.
- [tiny-voca](https://github.com/n4ze3m/tiny-voca) - Compact 4.5M-parameter American English TTS with two synthetic voices, CPU/browser inference, and a published training recipe.
- [MagpieTTS Multilingual 357M](https://huggingface.co/nvidia/magpie_tts_multilingual_357m) - NVIDIA speech synthesis model with 12 languages, five preset voices, and long-form generation (NVIDIA Open Model License weights).
- [FireRedTTS3](https://github.com/FireRedTeam/FireRedTTS3) - Unified speech generation and editing model with zero-shot cloning across 24 languages and 21 Chinese dialects plus instruction-guided voice design.
- [dots.tts](https://github.com/studio-dots-ai/dots.tts) - Fully continuous 2B-parameter autoregressive TTS over a 48 kHz AudioVAE, with pretrained, MeanFlow-distilled and streaming checkpoints.
- [ChatTTS](https://github.com/2noise/ChatTTS) - Dialogue-oriented Chinese and English TTS that models prosody, including laughter, pauses and interjections; code is AGPL-3.0 and released weights are non-commercial.
- [Style-Bert-VITS2](https://github.com/litagin02/Style-Bert-VITS2) - Japanese Bert-VITS2 variant adding BERT-conditioned style-strength control, with training code, ONNX conversion and CPU-capable inference.
- [Silero Models](https://github.com/snakers4/silero-models) - CPU-oriented multilingual TTS with PyTorch Hub and pip use, including Russian stress handling and CIS and Indic voice sets.
- [Irodori-TTS](https://github.com/Aratako/Irodori-TTS) - Japanese flow-matching TTS (rectified-flow DiT over DACVAE latents) whose v5-Small release supports text-described voice design, reference-audio cloning and up to 60 seconds per generation.
- [Maya-1](https://huggingface.co/maya-research/maya1) - 3.30B-parameter Llama-style TTS model that predicts SNAC 24 kHz audio codes from text plus a natural-language voice description, with reference inference code in the model repository.
- [MOSS-TTS-v1.5](https://huggingface.co/OpenMOSS-Team/MOSS-TTS-v1.5) - 8B multilingual long-form TTS with voice cloning across 31 languages; the 4B Local Transformer variant targets lower-memory deployment (Apache-2.0 code and weights).
- [AuK](https://github.com/Tencent-Hunyuan/AuK) - Unified 1.5B speech generation and editing model with zero-shot synthesis, instruction-based editing, speech enhancement and source separation; a 4-step distilled AuK-Flash variant is also released.
- [ZONOS3-Mini](https://github.com/Zyphra/ZONOS3-Mini) - Ultra-compact zero-shot voice-cloning TTS with an 886M-parameter latent MoE backbone (100M active per token), a 44.1 kHz ZAC-1 audio codec at a 15 Hz frame rate and support for 43 languages, designed for real-time inference on phones, laptops and browsers. Code is MIT; weights are Apache-2.0.
- [Ming-3.0-TTS](https://github.com/inclusionAI/Ming-3.0-tts) - Open-weight multilingual TTS with free-form paralinguistic control, released as a 0.5B dense model and a Ling V3-based MoE model.
- [Raon-OpenTTS](https://github.com/krafton-ai/Raon-OpenTTS) - English TTS model family (0.3B and 1B) trained on 510.1K hours of filtered speech, with training-pool and evaluation data releases; weights are CC-BY-NC-4.0 and data components carry mixed licenses.
- [GPA](https://github.com/AutoArk/GPA) - Open unified autoregressive model for speech recognition, text-to-speech, and voice conversion, with GPA-v1.5 checkpoints and ONNX Runtime CLI, FastAPI, and web UI serving.
- [Indic Parler-TTS](https://huggingface.co/ai4bharat/indic-parler-tts) - 0.9B-parameter Parler-TTS model on Hugging Face covering 18 language tags, including multiple Indic languages and English, conditioned on natural-language voice and style prompts; model card is Apache-2.0 and gated.

### TTS > Zero-Shot / Few-Shot

- [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) - Open 0.6B/1.7B TTS series for 10 languages with voice cloning, natural-language voice design, and streaming inference.
- [Zonos](https://github.com/Zyphra/Zonos) - Open multilingual TTS model with strong expressiveness.
- [Index-TTS](https://github.com/index-tts/index-tts) - Controllable zero-shot TTS; IndexTTS-2.5 adds Chinese, English, Japanese, Spanish and Arabic, emotion/speed/pronunciation controls, faster inference than IndexTTS-2, and vLLM deployment.
- [VoxCPM](https://github.com/OpenBMB/VoxCPM) - Tokenizer-free TTS family; VoxCPM2 (2B) generates 48 kHz speech in 30 languages with voice design and controllable cloning from short references.
- [GLM-TTS](https://github.com/zai-org/GLM-TTS) - Controllable/emotional zero-shot TTS with multi-reward RL, supports streaming.
- [Sopro](https://github.com/samuel-vitorino/sopro) - Lightweight real-time TTS with zero-shot voice cloning.
- [Audio8 TTS Realistic-Air](https://huggingface.co/Edge0/Audio8-TTS-Realistic-Air) - Zero-shot TTS model with 0.6B parameters and 23 languages (Apache-2.0 weights for this variant).
- [ZeroTTS](https://github.com/zeroweight-ai/ZeroTTS) - Vietnamese zero-shot TTS with streaming ONNX inference on CPU.
- [VoiceCraft](https://github.com/jasonppy/VoiceCraft) - Token-infilling codec language model for zero-shot speech editing and TTS; code is CC BY-NC-SA 4.0 and released weights use the non-commercial Coqui Public Model License.
- [IndicF5](https://github.com/AI4Bharat/IndicF5) - Zero-shot TTS for 11 Indian languages trained on 1,417 hours of Indic speech, conditioned on a reference clip and its transcript.
- [VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) - Vietnamese on-device TTS with instant voice cloning, 48 kHz output and 25 preset voices; v3 Turbo is the latest open release (Apache-2.0 weights) while v4 is API-only.
- [Confucius4-TTS](https://github.com/netease-youdao/Confucius4-TTS) - LLM-based multilingual zero-shot TTS with a learnable speaker encoder and transcript-free cross-lingual voice cloning across 14 languages.
- [VoxMel](https://github.com/VoxDance-Lab/VoxMel) - Tokenizer-free continuous autoregressive zero-shot TTS that factorizes mel-spectrograms with an invertible Haar transform; 0.3B and 0.6B weights released.
- [BlueMagpie-TTS](https://github.com/OpenFormosa/BlueMagpie-TTS) - Open Taiwanese Mandarin TTS system with zero-shot voice cloning, streaming synthesis and MLX inference; code and weights are Apache-2.0 except bundled speaker vectors restricted to non-commercial research.
- [VoiceTuT-TTS](https://github.com/MohammedAly22/VoiceTuT-TTS) - Egyptian Arabic and Arabic-English code-switched TTS model fine-tuned from OmniVoice, with 19 built-in voices and reference-audio voice cloning (Apache-2.0).
- [Habibi-TTS](https://github.com/SWivid/Habibi-TTS) - Zero-shot Arabic TTS covering MSA and 11 dialect varieties, with open training/evaluation recipes and released checkpoints.
- [Reverb-TTS](https://github.com/software-mansion-labs/Reverb-TTS) - 297M-parameter zero-shot voice-cloning TTS model (plus a 22M-parameter codec decoder) supporting English, German, French, Spanish, Italian, Polish, and Portuguese, with safetensors checkpoints at multiple precisions and ExecuTorch builds for MLX, Vulkan, and QNN; code is Apache-2.0, while weights are CC-BY-NC-4.0.

### TTS > Diffusion / Flow Matching Methods

- [F5-TTS](https://github.com/SWivid/F5-TTS) - Flow-matching TTS (code: MIT; official pretrained weights: CC BY-NC 4.0).
- [Matcha-TTS](https://github.com/shivammehta25/Matcha-TTS) - Fast non-autoregressive TTS with conditional flow matching (official ICASSP 2024 code).
- [Grad-TTS](https://github.com/WelkinYang/GradTTS) - PyTorch implementation of Grad-TTS (diffusion probabilistic model for TTS).
- [RapFlow-TTS](https://github.com/naver-ai/RapFlow-TTS) - Official Interspeech 2025 TTS implementation using improved consistency flow matching for rapid high-fidelity synthesis with fewer steps.
- [F5R-TTS](https://github.com/FrontierLabs/F5R-TTS) - Flow-matching TTS training and inference code applying Group Relative Policy Optimization (GRPO) to improve synthesis quality (MIT; no pretrained TTS checkpoint released).
- [FreyaTTS](https://github.com/freyavoiceai/FreyaTTS) - Compact 183M-parameter tokenizer-free flow-matching Transformer for Turkish speech synthesis, with an Apache-2.0 checkpoint.
- [GibbsTTS](https://github.com/ydqmkkx/GibbsTTS) - Zero-shot TTS based on metric-induced discrete flow matching; includes a 0.4B English/Chinese checkpoint, Japanese LoRA and inference code.

### TTS > Vocoders

- [HiFi-GAN](https://github.com/jik876/hifi-gan) - GAN-based neural vocoder for efficient high-fidelity speech synthesis.
- [BigVGAN](https://github.com/NVIDIA/BigVGAN) - NVIDIA universal neural vocoder trained at scale for robust out-of-distribution audio (ICLR 2023).
- [Vocos](https://github.com/gemelo-ai/vocos) - Fourier-based neural vocoder that predicts spectral coefficients for fast high-quality synthesis.
- [Parallel WaveGAN](https://github.com/kan-bayashi/ParallelWaveGAN) - PyTorch vocoder codebase used by ESPnet recipes that implements Parallel WaveGAN alongside MelGAN, multi-band MelGAN, HiFi-GAN and StyleMelGAN, with pretrained LJSpeech checkpoints linked from the README.
- [MelGAN](https://github.com/descriptinc/melgan-neurips) - Official Descript MelGAN repository whose torch.hub entry point loads two pretrained vocoders (`linda_johnson` and `multi_speaker`) for mel-spectrogram inversion.
- [WaveGlow](https://github.com/NVIDIA/waveglow) - NVIDIA's flow-based mel-spectrogram vocoder that generates audio in a single non-autoregressive network, with a 256-channel LJSpeech checkpoint (`waveglow_256channels.pt`) published from the README.
- [WaveRNN](https://github.com/fatchord/WaveRNN) - PyTorch WaveRNN implementation from the DeepMind paper with a Tacotron front end; two LJSpeech pretrained models (WaveRNN with mixture-of-logistics output at 800k steps and Tacotron at 180k) ship in the repository's `pretrained/` folder.
- [DiffWave](https://github.com/lmnt-com/diffwave) - LMNT's diffusion vocoder with a pip-installable package and a 31 MB 22.05 kHz LJSpeech checkpoint; the README reports a real-time factor of 0.87 for the released model.
- [WaveGrad](https://github.com/lmnt-com/wavegrad) - Official WaveGrad diffusion vocoder with a 24 kHz pretrained checkpoint, CLI, and pip package (Apache-2.0 code; checkpoint terms are not separately stated).
- [UnivNet](https://github.com/maum-ai/univnet) - Community PyTorch implementation of UnivNet, a GAN vocoder with multi-resolution spectrogram discriminators for high-fidelity waveform generation. Code is BSD-3-Clause with adapted files noted under MIT and Apache-2.0; Google Drive checkpoints have no stated licence.
- [iSTFTNet-pytorch](https://github.com/rishikksh20/iSTFTNet-pytorch) - Community PyTorch implementation of iSTFTNet (C8C8I), a lightweight mel-spectrogram vocoder combining learned upsampling with inverse short-time Fourier transform. Code is Apache-2.0 except stft.py under BSD-3-Clause; pretrained weight terms are not specified.

### TTS > Low-Latency / Real-time

- [Kyutai pocket-tts](https://github.com/kyutai-labs/pocket-tts) - CPU-friendly small TTS for on-device/low-resource real-time playback.
- [Kyutai delayed-streams-modeling](https://github.com/kyutai-labs/delayed-streams-modeling) - Delayed Stream Modeling (DSM): unified framework for streaming STT/TTS.
- [Kyutai unmute](https://github.com/kyutai-labs/unmute) - Voice interface layer adding listen/speak capabilities to text LLMs.
- [LLMVoX](https://github.com/mbzuai-oryx/LLMVoX) - Autoregressive streaming TTS for LLM outputs with multi-queue generation and end-to-end latency as low as 300ms.
- [MOSS-TTS-Realtime](https://github.com/OpenMOSS/MOSS-TTS#mosstts-realtime) - Multi-turn context-aware real-time streaming TTS for low-latency voice agents with incremental synthesis and 180 ms TTFB.
- [RealtimeTTS](https://github.com/KoljaB/RealtimeTTS) - Low-latency streaming TTS library wrapping multiple local and cloud engines.
- [TontaubeV1.1 Flash](https://huggingface.co/TontaubeAI/TontaubeV1.1-Flash) - Single-voice English streaming TTS with local CPU, GPU, and browser inference.
- [Antalia-2 Mini](https://huggingface.co/cloud0day3/antalia-mini) - Single-voice Turkish TTS model with 7.6 million parameters and local CPU or browser inference.
- [Phonon (xn-ptts)](https://github.com/gradium-ai/xn-ptts) - Rust runtime for streaming text-to-speech on CPU and in the browser; the 2026-12 releases add 4.5M, 6.8M and 13.3M English models under CC-BY-NC-4.0 with gated Hugging Face downloads, alongside Apache-2.0 31M English weights.
- [Flock Speech](https://github.com/flockspeech/flockspeech) - Local CPU text-to-speech with ONNX models and two US English voices for narration and dialogue.
- [Paradee 8M](https://github.com/sahilmahendrakar/paradee) - Small CPU-friendly Kokoro-82M distillation with an 8.5 MB INT8 ONNX checkpoint, eight preset voices, and four languages.
- [sanoTTS](https://github.com/Ampixa/sanoTTS) - Tiny neural speech synthesis family with offline inference on supported ESP32-S3 configurations and in the browser via WebAssembly.
- [Maya 2 Native](https://github.com/MayaResearch/maya2-native) - Streaming TTS for 11 Indian languages and English, with 20 built-in voices and a WebSocket interface.
- [canto-tts](https://github.com/typangaa/canto-tts) - Cantonese (Hong Kong) TTS SDK running on ONNX Runtime on CPU, using Jyutping phoneme input and a 0.1B MOSS-TTS-Nano backbone.
- [Breeze-TTS-2.cpp](https://github.com/HoppouAI/Breeze-TTS-2.cpp) - C++/ggml runtime for Breeze TTS 2 GGUF weights, with Vulkan or CPU inference, voice design/cloning and a streaming HTTP/WebSocket server.
- [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) - ONNX Runtime port of Kokoro-82M with ~300 MB fp32 and ~80 MB quantized models published as GitHub release assets, plus a pip package and near-real-time CPU synthesis.
- [LinnetTTS](https://github.com/VoxRT/LinnetTTS) - Lightweight on-device streaming TTS runtime with a 41M-parameter English model (linnet-en-35m), fp16 weights, two built-in synthetic voices, 24 kHz output and streaming from the first 80 ms step. A causal flow LM over a 25 Hz continuous-latent codec with a Vocos-style decoder ships with a Rust runtime and Python/Android/iOS bindings. Code, weights, tokenizer and built-in voices are Apache-2.0; the encoder for cloning custom voices from new recordings is not published.
- [piper-plus](https://github.com/ayutaz/piper-plus) - MIT fork of Piper adding six-language TTS, streaming synthesis and ONNX inference across Python, C++, Rust, Go, WebAssembly and npm on CPU.
- [LuxTTS](https://github.com/ysharma3501/LuxTTS) - Lightweight ZipVoice-based zero-shot TTS designed for fast voice cloning on CPU and GPU (code and weights: Apache-2.0).
- [Vui](https://github.com/fluxions-ai/vui) - Real-time voice assistant server built around Vui Nano, a 219M-active/305M-total context-aware TTS model with voice cloning, streaming audio, and a dependency-free C CPU build; combines transcription, local LLM, and TTS in one Python server.

### TTS > Server / Deployment

- [parler-tts-server](https://github.com/fedirz/parler-tts-server) - OpenAI-compatible TTS API server for Parler-TTS (Docker deployable).
- [parler-tts-fastapi](https://github.com/parisneo/parler-tts-fastapi) - FastAPI service for Parler-TTS with streaming response.
- [Qwen3-TTS OpenAI FastAPI](https://github.com/groxaxo/Qwen3-TTS-Openai-Fastapi) - OpenAI-compatible API server for Qwen3-TTS (FastAPI-based).
- [faster-qwen3-tts](https://github.com/andimarafioti/faster-qwen3-tts) - Real-time Qwen3-TTS inference acceleration using CUDA Graph capture.
- [Wyoming Piper](https://github.com/OHF-Voice/wyoming-piper) - Wyoming protocol server for Piper (Home Assistant integration).
- [TTS-WebUI](https://github.com/rsxdalv/TTS-WebUI) - Unified WebUI aggregating multiple TTS/VC/Audio models (extensible).
- [Piper (maintained)](https://github.com/OHF-Voice/piper1-gpl) - Fast local neural TTS engine with Japanese/OpenJTalk and Thai/TLTK phonemizers; v1.9 renames the Python package to `piper_tts` while keeping deprecated `piper` import aliases (GPL-3.0-or-later code; check each voice’s terms separately).
- [Tsubaki TTS Engine](https://github.com/MrHryhorii/SmartStack/tree/main/ONNX_Runner) - Local C#/.NET TTS server combining Piper synthesis with OpenVoice V2 voice cloning, real-time streaming, and an OpenAI-compatible API for Windows and Linux.
- [VibeVoice](https://github.com/microsoft/VibeVoice) - Speech research toolkit with streaming text input in Realtime-0.5B; the original long-form multi-speaker TTS code was removed.
- [Parler-tts-streaming (SSE)](https://github.com/inferless/Parler-tts-streaming) - SSE streaming audio output example for Parler-TTS.
- [Home Assistant Piper Add-on](https://github.com/home-assistant/app-piper) - Official Home Assistant add-on for Piper.
- [StyleTTS-WebUI](https://github.com/JarodMica/StyleTTS-WebUI) - WebUI wrapper for StyleTTS2.
- [StyleTTS2_GUI](https://github.com/effusiveperiscope/StyleTTS2_GUI) - Windows GUI packaging for StyleTTS2 (repository has no licence file).
- [SilentVoice](https://github.com/blaite164/SilentVoice-TTS) - Windows real-time TTS desktop app aggregating local CPU/GPU TTS models, OpenVoice v2, and cloud APIs with local/cloud LLM typo correction, game overlay, and OBS subtitles.
- [any-tts](https://github.com/Rheosoph/any-tts) - Rust inference library with a unified API for local synthesis via Kokoro, Qwen3-TTS, and other model backends (model terms vary).
- [Minimal TTS](https://github.com/alirezazd/minimal-tts) - Offline desktop read-aloud app with synchronized word highlighting and batch conversion via a command-line tool, using Kokoro-82M.
- [Inknarrate](https://github.com/NadirWeb-App/Inknarrate-OS) - Browser-local text-to-speech workspace with sentence-level editing, document imports, and WAV, MP3, or subtitle export.
- [Abogen](https://github.com/denizsafak/abogen) - Kokoro-based audiobook converter for EPUBs, PDFs, and text with synchronized subtitles and chaptered M4B export.
- [Chickadee](https://github.com/sahilmahendrakar/chickadee) - Local Chromium read-aloud extension with in-page sentence highlighting, built-in CPU Paradee, and optional WebGPU Kokoro.
- [RHVoice](https://github.com/RHVoice/RHVoice) - Multilingual speech synthesizer with NVDA, Speech Dispatcher, SAPI5, and Android TTS integration (voice terms vary).
- [VOICEVOX ENGINE](https://github.com/VOICEVOX/voicevox_engine) - Local Japanese text-to-speech HTTP engine for the VOICEVOX editor (LGPL-3.0 code option; voice terms vary).
- [mlx-audio](https://github.com/Neywa-Labs/mlx-audio) - Apple Silicon MLX library that runs TTS, STT and speech-to-speech models behind an OpenAI-compatible API server and web UI.
- [Kokoro-FastAPI](https://github.com/remsky/Kokoro-FastAPI) - Dockerized OpenAI-compatible `/v1/audio/speech` server for Kokoro-82M, with CPU, CUDA and ROCm images on GHCR and a hash-pinned model download.
- [Chatterbox TTS Server](https://github.com/devnen/Chatterbox-TTS-Server) - Self-hosted Web UI and OpenAI-compatible API around the Chatterbox family, including the 23-language Multilingual model and the 350M Turbo model with paralinguistic tags.
- [ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) - Converts EPUB, PDF and text files into chaptered M4B audiobooks through pluggable TTS engines, with GUI, CLI and Docker entry points and optional voice cloning.
- [Audiblez](https://github.com/santinic/audiblez) - Pip-installable EPUB-to-M4B audiobook generator built on Kokoro-82M, with a v4 GUI and optional CUDA acceleration.
- [Speech Note (dsnote)](https://github.com/mkiol/dsnote) - Linux and Sailfish OS desktop app for offline speech-to-text, text-to-speech and translation, shipping as the `net.mkiol.SpeechNote` Flatpak and supporting Coqui, Parler-TTS, F5-TTS and Qwen3-TTS engines.
- [Voice-Pro](https://github.com/abus-aikorea/voice-pro) - Gradio WebUI for multilingual dubbing and translation that combines Whisper transcription, Demucs separation and TTS/cloning engines such as Edge-TTS, Kokoro, F5-TTS, CosyVoice and VoxCPM2.
- [phoonnx](https://github.com/TigreGotico/phoonnx) - Python runtime for ONNX text-to-speech voices that loads voices from multiple ecosystems and includes tooling to build and train custom voice packages.
- [VoiceStudio](https://github.com/debpalash/VoiceStudio) - Local-first voice studio application for voice cloning, voice design, dubbing, dictation, transcription, and audiobook generation through downloadable model packs; repository code is AGPL-3.0 and third-party model terms remain separate.
- [Fish MCP](https://github.com/AceDataCloud/FishMCP) - MIT-licensed Python MCP server that lists Fish voices, submits speech synthesis, and retrieves task results through a metered Ace Data Cloud API.

### TTS > Text Frontend (G2P / Text Normalization)

- [eSpeak NG](https://github.com/espeak-ng/espeak-ng) - Compact formant synthesizer for 100+ languages, widely used as a phonemizer backend for neural TTS.
- [phonemizer](https://github.com/bootphon/phonemizer) - Python text-to-phones converter for many languages using eSpeak, Festival, and other backends.
- [WeTextProcessing](https://github.com/wenet-e2e/WeTextProcessing) - WFST-based text normalization and inverse text normalization for Chinese, English, and Japanese.
- [NeMo Text Processing](https://github.com/NVIDIA/NeMo-text-processing) - NVIDIA WFST-based text normalization and inverse text normalization for ASR and TTS.
- [Misaki](https://github.com/hexgrad/misaki) - Grapheme-to-phoneme engine designed for Kokoro TTS, with language-specific phonemization.
- [RenikudPlus](https://github.com/maxmelichov/RenikudPlus) - Hebrew text frontend with stress-marked IPA and optional vowel points.
- [yomi](https://github.com/hdae/yomi) - Browser-local Japanese grapheme-to-phoneme frontend in TypeScript that outputs pitch-accent positions and accent-phrase boundaries.
- [dizione](https://github.com/n4ze3m/dizione) - English phonemizer combining a pronunciation dictionary, text rules, and a compact model for out-of-vocabulary words.
- [pyopenjtalk-plus](https://github.com/tsukumijima/pyopenjtalk-plus) - Python Open JTalk frontend for Japanese phonemization and pitch-accent analysis, with an updated dictionary and prebuilt wheels.
- [Libtashkeel](https://github.com/mush42/libtashkeel) - Rust library and command-line tool for restoring Arabic diacritics, with Python bindings for text preprocessing.
- [SEA-G2P](https://github.com/pnnbao97/sea-g2p) - Rust-based text-to-phoneme converter for Vietnamese, Thai and Indonesian with English code-switching, exposed to Python and C, and used as the phonemizer inside VieNeu-TTS.
- [CharsiuG2P](https://github.com/lingjzhu/CharsiuG2P) - ByT5-based multilingual G2P covering 100 languages through the Hugging Face checkpoint `charsiu/g2p_multilingual_byT5_tiny_16_layers_100`; the README warns that its Uzbek dictionary is incorrect.
- [Epitran](https://github.com/dmort27/epitran) - Rule-based orthography-to-IPA transliteration library with mapping tables for many languages, including low-resource ones; Mandarin and Cantonese require CC-CEDICT/CC-Canto dictionaries that cannot be redistributed with the package.
- [num2words](https://github.com/savoirfairelinux/num2words) - Number-to-words library for TTS text normalization that converts cardinals, ordinals and decimals from the Python API or the `num2words` command; the latest release is 0.5.14 (December 2024).
- [pypinyin](https://github.com/mozillazg/python-pinyin) - Han-to-Pinyin converter that chooses readings by phrase to disambiguate polyphones and can also output zhuyin or Wade-Giles, commonly used to prepare Mandarin text for TTS front ends.
- [MisakiSwift](https://github.com/mlalma/MisakiSwift) - Swift package porting the Misaki English grapheme-to-phoneme converter, producing phonetic representations for Kokoro TTS models.

## Automatic Speech Recognition (ASR)

### ASR > Foundation Models

- [Whisper](https://github.com/openai/whisper) - General-purpose ASR foundation model with multilingual support and translation capabilities.
- [Canary-1B-v2](https://huggingface.co/nvidia/canary-1b-v2) - Official NVIDIA multilingual ASR + speech translation foundation model with word-level timestamps and language-ID support.
- [SenseVoice](https://github.com/QwenAudio/SenseVoice) - Speech foundation model for multilingual ASR, spoken language identification, emotion recognition, and audio event detection with low-latency inference.
- [Kaldi](https://github.com/kaldi-asr/kaldi) - Classic ASR toolkit with rich research/production ecosystem.
- [WeNet](https://github.com/wenet-e2e/wenet) - Production-oriented end-to-end ASR toolkit with streaming/offline recipes.
- [Vosk](https://github.com/alphacep/vosk-api) - Offline ASR API with multilingual models and streaming support (API code: Apache-2.0; model terms vary).
- [Voxtral Mini 3B](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) - Mistral's open audio-language model for multilingual transcription, translation, long-form audio understanding, and voice-driven function calling.
- [VibeVoice-ASR](https://huggingface.co/microsoft/VibeVoice-ASR) - Microsoft's long-form speech recognition model for structured who/when/what transcription with multilingual and custom-context support.
- [FireRedASR2S](https://github.com/FireRedTeam/FireRedASR2S) - All-in-one ASR system with released ASR, VAD, language-identification, and punctuation modules, downloadable weights, and broad Chinese dialect coverage.
- [FireRedASR](https://github.com/FireRedTeam/FireRedASR) - Industrial-grade Mandarin, Chinese dialect, and English ASR models (AED and LLM variants) with lyrics recognition.
- [Distil-Whisper](https://github.com/huggingface/distil-whisper) - Distilled Whisper variants that are about 6x faster and 50% smaller within 1% WER.
- [Oruk Fourier 2B](https://huggingface.co/oruk/oruk-fourier-2b) - Open-weight 2B English ASR model (Qwen3-ASR architecture, CC BY-NC 4.0) with 5.52% Open ASR v1.16.3 average WER and BF16, GGUF, ONNX, and MLX weights.
- [Granite Speech 4.1 2B Plus](https://huggingface.co/ibm-granite/granite-speech-4.1-2b-plus) - Speech recognition model with prompt-selectable speaker-attributed transcription or word-level timestamps (Apache-2.0 weights).
- [Canary-Qwen-2.5B](https://huggingface.co/nvidia/canary-qwen-2.5b) - NVIDIA speech-augmented language model that pairs a FastConformer encoder with a Qwen decoder for English transcription, released with NeMo inference code.
- [MMS-1B-all](https://huggingface.co/facebook/mms-1b-all) - Meta's 1B-parameter MMS Wav2Vec2 ASR checkpoint that swaps per-language adapters to cover 1,162 languages (CC-BY-NC 4.0 weights).
- [Granite Speech 5.0](https://huggingface.co/ibm-granite/granite-speech-5.0-2b) - IBM speech family with a 2B speech LLM for ASR, bidirectional speech translation and keyword biasing, and a 470M-parameter non-autoregressive TurboCTC model covering seven languages. Main weights are Apache-2.0; the separate 470M TurboCTC-NC variant is CC-BY-NC-SA-4.0.
- [MiMo-V2.5-ASR](https://github.com/XiaomiMiMo/MiMo-V2.5-ASR) - End-to-end ASR model targeting Mandarin, English, Chinese dialects, code-switching, song lyrics, and noisy or multi-speaker speech.
- [Hojo-ASR](https://github.com/HojoAI/Hojo-ASR) - Conversational ASR model with an encoder-adapter-LLM architecture and Qwen3 decoder, covering Mandarin, English, Cantonese, and Sichuan dialect.
- [Fun-ASR](https://github.com/QwenAudio/Fun-ASR) - Tongyi Lab end-to-end ASR family with Fun-ASR-Nano-2512 for Chinese, English, Japanese, and Chinese dialects/accents and an 800M-parameter Fun-ASR-MLT-Nano-2512 checkpoint covering 31 languages; integrates with FunASR serving.
- [MedASR](https://github.com/Google-Health/medasr) - Healthcare-domain automatic speech recognition model for medical dictation; repository code is Apache-2.0, while the gated `google/medasr` weights are governed by the Health AI Developer Foundations License.
- [GLM-ASR](https://github.com/zai-org/GLM-ASR) - Official GLM-ASR repository with the 1.5B GLM-ASR-Nano-2512 model for Chinese and English recognition, with additional Cantonese, dialect, and low-volume audio support; repository code is Apache-2.0 and Hugging Face weights are MIT-licensed.
- [CrisperWhisper 2.0](https://github.com/nyrahealth/CrisperWhisper) - Controllable verbatim and intended English/German ASR with word-level timestamps and a verbatimize task; releases small, medium, large, and turbo checkpoints. Inference code is MIT; model weights and outputs use the nyra health Non-Commercial Research License.
- [Omi Med STT v1](https://huggingface.co/omi-health/omi-med-stt-v1) - 0.6B-class English medical ASR model derived from Parakeet TDT 0.6B v2 for local clinical dictation and medication review, released as NeMo, MLX, and GGUF weights with an MIT runtime (0.2.1) for CUDA, CPU, and Mac; weights are CC-BY-4.0, while the training corpus and sealed evaluation set are not publicly released.
- [EkaCare Parrotlet-a-en-5b](https://huggingface.co/ekacare/parrotlet-a-en-5b) - Gated MIT-licensed English medical ASR model for Indian healthcare, combining a Whisper-large-v3 encoder with a MedGemma-4B decoder and supporting short 16 kHz audio chunks under 30 seconds; bundled modeling code is MIT, training data is not released, and the model pairs with Eka's MIT evaluation dataset.

### ASR > Real-time / Streaming

- [Earlybird](https://github.com/sahilmahendrakar/earlybird) - Compact English streaming recognizer trained on truncated audio to predict unfinished words with confidence estimates (MIT code and weights).
- [Kyutai Hibiki](https://github.com/kyutai-labs/hibiki) - Streaming speech-to-speech translation (S2ST) system.
- [Hibiki-Zero](https://github.com/kyutai-labs/hibiki-zero) - Simultaneous translation from French, Spanish, Portuguese, and German to English, with voice transfer and text output (MIT code; CC BY-NC-SA 4.0 checkpoint).
- [NAST-S2x](https://github.com/ictnlp/NAST-S2x) - Non-autoregressive end-to-end simultaneous speech-to-any translation (S2S & S2T).
- [SimulStreaming](https://github.com/ufal/SimulStreaming) - Whisper-based incremental transcription and translation, with an optional EuroLLM translation stage; successor to [WhisperStreaming](https://github.com/ufal/whisper_streaming).
- [sherpa](https://github.com/k2-fsa/sherpa) - Streaming ASR inference/service framework (PyTorch-based, deployment-ready).
- [Nemotron Speech ASR (weights)](https://huggingface.co/nvidia/nemotron-speech-streaming-en-0.6b) - Ultra-low-latency streaming ASR weights.
- [StreamSpeech](https://github.com/ictnlp/StreamSpeech) - All-in-One streaming model: ASR+ST+TTS for simultaneous interpretation.
- [RealtimeSTT](https://github.com/KoljaB/RealtimeSTT) - Low-latency speech-to-text library with VAD, wake-word activation, and instant transcription.
- [WhisperLive](https://github.com/collabora/WhisperLive) - Nearly-live Whisper transcription server and clients with faster-whisper / TensorRT backends.
- [Voxtral Mini 4B Realtime](https://huggingface.co/mistralai/Voxtral-Mini-4B-Realtime-2602) - Native streaming transcription model for 13 languages with configurable decoding delay (Apache-2.0 weights).
- [Hikari](https://github.com/sbintuitions/hikari) - Streaming English transcription and simultaneous speech-to-text translation from English to Japanese, German, or Russian, and from Japanese to English.
- [sys2txt](https://github.com/Joe-Heffer/sys2txt) - Linux CLI for local Whisper transcription of system audio through PulseAudio or PipeWire, in one shot or in chunks.
- [Nemotron 3.5 ASR Streaming 0.6B](https://huggingface.co/nvidia/nemotron-3.5-asr-streaming-0.6b) - Cache-aware RNN-T streaming recognition for 32 language locales out of the box and eight more with fine-tuning (OpenMDW-1.1 weights).
- [Kyutai STT](https://huggingface.co/kyutai/stt-1b-en_fr) - Streaming speech-to-text family with a 1B English-French model at 0.5 s delay and a 2.6B English model, built on Mimi audio tokens and semantic VAD.
- [Vexa](https://github.com/Vexa-ai/vexa) - Apache-2.0 meeting transcription API whose bots join Google Meet, Microsoft Teams and Zoom and stream transcripts over WebSocket, while ASR and LLM models are supplied by the operator (v0.12.28, 2026-10-09).
- [voxtral-mini-realtime-rs](https://github.com/TrevorS/voxtral-mini-realtime-rs) - Pure Rust implementation of Mistral's Voxtral Mini 4B Realtime model for streaming speech recognition and text-to-speech, with native and browser/WebAssembly builds using converted GGUF weights; code and provided weights are Apache-2.0.
- [Typhoon ASR Edge Streaming](https://huggingface.co/typhoon-ai/typhoon-asr-edge-streaming) - 33M-parameter Thai FastConformer streaming ASR with hybrid TDT/CTC heads, selectable 0.48 s, 0.96 s, and full-context attention modes, decode-time keyword boosting, and a CPU-oriented Rust streaming engine; weights are CC-BY-SA-4.0 subject to OpenTyphoon Terms and Conditions, and companion code is Apache-2.0.

### ASR > On-Device / Edge

- [whisper.cpp](https://github.com/ggml-org/whisper.cpp) - C/C++ on-device Whisper inference with CPU/Metal support and real-time microphone examples.
- [Argmax Open-Source SDK (WhisperKit)](https://github.com/argmaxinc/argmax-oss-swift) - On-device Apple Silicon SDK with WhisperKit transcription and streaming, SpeakerKit diarization, and TTSKit synthesis via CoreML.
- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) - On-device/offline/streaming ASR+TTS+VAD+enhancement all-in-one (ONNX runtime, no cloud needed).
- [sherpa-ncnn](https://github.com/k2-fsa/sherpa-ncnn) - On-device real-time ASR + VAD + TTS (ncnn-based, mobile-friendly, no cloud needed).
- [Moonshine](https://github.com/moonshine-ai/moonshine) - Edge ASR models and tooling (MIT by default for ASR code and weights, with exceptions for certain legacy non-English non-streaming weights).
- [speech.cpp](https://github.com/nyosegawa/speech.cpp) - MIT-licensed C++/ggml runtime for local TTS, ASR, VAD, diarization, and enhancement across CPU, Metal, and Vulkan, with an OpenAI-compatible server; supported model terms remain separate.
- [NeMo-Speech.cpp](https://github.com/NVIDIA/NeMo-Speech.cpp) - Native C++ inference runtime for running supported Nemotron and Parakeet speech models locally.
- [Handy](https://github.com/cjpais/Handy) - Offline desktop dictation app for Windows, macOS, and Linux that inserts transcribed speech into the active text field.
- [FluidAudio](https://github.com/FluidInference/FluidAudio) - Swift and Core ML toolkit for on-device transcription, voice activity detection, and speaker diarization on Apple devices.
- [Google AI Edge Gallery / LiteRT Speech](https://github.com/google-ai-edge/gallery) ([LiteRT](https://github.com/google-ai-edge/LiteRT), [speech samples](https://github.com/google-ai-edge/litert-samples)) - On-device speech demos and runtimes covering ASR/TTS bundles such as Parakeet, PocketTTS, Kokoro, and Phonon; Gallery/LiteRT code is Apache-2.0, while each model bundle keeps its own terms.
- [Myna](https://github.com/canonical/myna) - Ubuntu Desktop dictation technology preview with hotkey input and offline Whisper, Parakeet, or FunASR engines.
- [Transcriptor](https://github.com/shimadachi/transcriptor) - Local desktop recorder and transcriber with speaker diarization, word-level timestamps, and local language-model summaries (MIT code).
- [Hush (khawkins98)](https://github.com/khawkins98/Hush) - Local push-to-talk dictation and meeting transcription with simultaneous microphone and system audio on macOS (upstream Apache-2.0 notice is provisional).
- [OSTT](https://github.com/kristoferlund/ostt) - Terminal dictation for Linux and macOS with local Parakeet or Whisper and configurable transcript output.
- [CrispASR](https://github.com/CrispStrobe/CrispASR) - C++ ggml runtime forked from whisper.cpp that runs Whisper, Parakeet, Canary, Voxtral and Qwen3 ASR backends from one binary and compiles to WebAssembly; v0.8.59 released 2026-12-11 (MIT code).
- [Transformers.js](https://github.com/huggingface/transformers.js) - JavaScript library that runs Transformers models in the browser through ONNX Runtime WebAssembly/WebGPU, including an automatic-speech-recognition pipeline; v4.3.2 released 2026-10-28 (Apache-2.0).
- [PocketSphinx](https://github.com/cmusphinx/pocketsphinx) - Compact C speech recognizer with recognition, live and align modes for constrained devices; v5.1.1 released 2026-06-06 (BSD-2-Clause).
- [text-processing-rs](https://github.com/FluidInference/text-processing-rs) - Rust port of NVIDIA NeMo Text Processing for inverse text normalization and text normalization, with optional NeMo WFST grammars that reproduce NeMo output in en, de, es, fr, hi, ja and zh; v0.3.5 released 2026-12-12 (Apache-2.0).
- [Buzz](https://github.com/chidiwilliams/buzz) - Offline desktop Whisper transcription app that exports SRT and VTT subtitles and supports live microphone input (v1.4.5, MIT).
- [OpenWhispr](https://github.com/OpenWhispr/openwhispr) - Cross-platform voice-to-text app with local Parakeet or Whisper models, optional bring-your-own-key cloud models, and meeting transcription (MIT code).
- [FluidVoice](https://github.com/altic-dev/FluidVoice) - Native macOS dictation app with on-device Fluid Speech Pro/Mini models, local transcript cleanup, and a searchable meeting record (GPL-3.0 code; Pro weights CC-BY-4.0).
- [voxtype](https://github.com/peteonrails/voxtype) - MIT push-to-talk dictation for Wayland compositors that switches among nine local engines, including Cohere Transcribe, Parakeet, Whisper and Moonshine (v1.3.2, 2026-11-28).
- [Meetily](https://github.com/Zackriya-Solutions/meetily) - MIT local-first meeting assistant for Windows and macOS that transcribes recordings in real time and summarizes them with a local Ollama model; speaker identification is a paid PRO feature (v0.5.0, 2026-11-14).
- [whisper.rn](https://github.com/mybigday/whisper.rn) - MIT React Native binding for whisper.cpp with a RealtimeTranscriber, iOS Core ML and Android Hexagon NPU paths, and Silero or FireRedVAD voice activity detection (v0.7.4, 2026-08-27).
- [VoiceInk](https://github.com/Beingpax/VoiceInk) - Native macOS dictation app for local speech-to-text with engines such as whisper.cpp, FluidAudio/Parakeet and TranscribeCpp. Source code is GPL-3.0, while commercial prebuilt builds are offered through the project website and third-party local models keep their own terms.
- [tinyasr](https://github.com/dkaraush/tinyasr) - Rust runtime and family of INT4-quantized Zipformer streaming ASR models covering 75 languages and script variants, with streaming plus second-pass decoding and WebAssembly support. Code and model files are GPL-3.0-or-later; INT4 weights were published on Hugging Face in December 2026.
- [VibeASR.cpp](https://github.com/microsoft/VibeASR.cpp) - Official C++/ggml inference runtime for VibeVoice-ASR-BitNet, using I8_S VAE and I2_S LM quantization for multilingual CPU recognition.
- [transcribe.cpp](https://github.com/handy-computer/transcribe.cpp) - C/C++ speech-to-text inference library that runs multiple GGUF model families through ggml with Metal, Vulkan, CUDA, and CPU backends, plus streaming and batch modes.
- [Chaplin](https://github.com/amanvirparhar/chaplin) - Local real-time visual speech recognition tool that reads lips and types recognized text using an external Auto-AVSR LRS3 model (MIT code).
- [speech-android](https://github.com/soniqo/speech-android) - On-device Android speech SDK built on ONNX Runtime and speech-core, with streaming ASR, an optional TDT model, TTS, VAD, and noise cancellation across 25 European languages.
- [Cactus](https://github.com/cactus-compute/cactus) - Local inference framework for text, speech, and vision models with tool calling, transcription, and fine-tuning; includes the Whistle multilingual speech model with word timestamps and speech embeddings.
- [parakeet-rs](https://github.com/altunenes/parakeet-rs) - Rust toolkit for local NVIDIA Parakeet speech recognition and speaker diarization with ONNX Runtime or pure-Rust burn backends; models are downloaded separately from NVIDIA repositories, and toolkit code is MIT OR Apache-2.0.
- [VoxNexus-ASR-v1](https://github.com/VoxNexusAI/voxnexus-asr-bench) - Compact bilingual streaming ASR family with 24M English and 28M Mandarin Zipformer transducers supporting 0.96 s causal streaming and offline recognition, plus Open VN, a reproducible benchmark assembled from 47 public test sets; repository code is Apache-2.0, weights use the VoxNexus ASR Community License 1.0 with gated Hugging Face access, and Open VN does not redistribute source audio.

### ASR > Multilingual

- [Whisper-small Cantonese W500](https://huggingface.co/cantonese-asr-lab/whisper-small-cantonese-w500-adaptive) - Cantonese ASR checkpoint with separate scripted and spontaneous speech results (weights: Apache-2.0; download gated on Hugging Face).
- [Omnilingual ASR](https://github.com/facebookresearch/omnilingual-asr) - Open multilingual ASR framework for 1600+ languages with CTC/LLM-ASR models and inference tooling.
- [Parakeet-TDT-0.6B-v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) - Official multilingual speech-to-text model for 25 European languages with automatic language detection and timestamps.
- [Qwen3-ASR](https://github.com/QwenLM/Qwen3-ASR) - Open multilingual ASR models for 52 languages and dialects, with LID, alignment, and unified streaming/offline inference.
- [OWSM-CTC v4](https://huggingface.co/espnet/owsm_ctc_v4_1B) - Official open Whisper-style encoder-only multilingual ASR model with non-autoregressive CTC decoding and ST/LID support.
- [SeamlessM4T](https://github.com/facebookresearch/seamless_communication) - Multilingual multimodal translation model supporting speech-to-text and speech-to-speech.
- [sherpa-onnx omnilingual ASR](https://huggingface.co/csukuangfj2/sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-v2-2026-02-05) - 1600+ language ASR weights for sherpa-onnx (on-device/offline inference).

- [Dolphin](https://github.com/DataoceanAI/Dolphin) - Multilingual multitask ASR model focused on Eastern languages and Chinese dialects.
- [GigaAM Multilingual](https://huggingface.co/ai-sage/GigaAM-Multilingual) - Conformer-CTC ASR family with 220M and 600M models evaluated on Russian, Kazakh, Kyrgyz, and Uzbek (MIT weights).
- [GigaAM Multilingual v2](https://huggingface.co/ai-sage/GigaAM-Multilingual-v2) - 776M RNN-T speech recognition model for 21 languages, with full-context and streaming modes and raw or formatted transcripts (MIT weights).
- [ufakzeka-kulak](https://github.com/ufakai/ufakzeka-kulak) - Compact Turkish speech recognition model for offline CPU inference with NeMo, ONNX, GGUF, and MLX exports.
- [ReazonSpeech](https://github.com/reazon-research/ReazonSpeech) - Japanese speech recognition packages and pretrained models for sherpa-onnx, NeMo, and ESPnet.
- [PhoWhisper](https://github.com/VinAIResearch/PhoWhisper) - Whisper models fine-tuned for Vietnamese speech recognition using speech from diverse Vietnamese accents.
- [NavAI Whisper Small Uzbek](https://huggingface.co/navai-uz/whisper-small-uzbek) - Whisper Small checkpoint for Latin-script Uzbek transcription trained with human-transcribed speech (Apache-2.0 weights).
- [BuzzASR](https://github.com/lemn-lab/buzzasr-code) - Separate Whisper large-v3 fine-tunes for 102 FLEURS languages, with training and evaluation code.
- [Klang Pianissimo](https://klang.ai/pianissimo/) - Parakeet v3 fine-tunes for Swedish, Danish, and Norwegian (Bokmål and Nynorsk), with word-level timestamps (named weights: CC BY 4.0).
- [Cohere Transcribe 2 / 2 Nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0) ([Nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano)) - Cohere Labs ASR models for 14 languages, offered as 2B and 0.5B variants with word-level timestamps and automatic language detection (Apache-2.0 weights).
- [Breeze-ASR-26 (Taigi)](https://huggingface.co/MediaTek-Research/Breeze-ASR-26) - Taiwanese Hokkien ASR model fine-tuned from Whisper-large-v2 on about 10,000 hours of synthetic Taigi speech, outputting Mandarin Chinese character transcriptions (Apache-2.0 weights).
- [Breeze-ASR-25](https://huggingface.co/MediaTek-Research/Breeze-ASR-25) - Whisper-large-v2 fine-tune optimized for Taiwanese Mandarin and Mandarin-English code-switching, with enhanced timestamp alignment for captioning (Apache-2.0 weights; MIT code).
- [MMS-LID-256](https://huggingface.co/facebook/mms-lid-256) - MMS language-identification checkpoint with 256 output classes, fine-tuned from the 1B-parameter MMS Wav2Vec2 model (CC-BY-NC 4.0).
- [VoxLingua107 ECAPA LID](https://huggingface.co/speechbrain/lang-id-voxlingua107-ecapa) - SpeechBrain ECAPA-TDNN spoken-language classifier for 107 languages, reporting 6.7% error on the VoxLingua107 development set (Apache-2.0).
- [IndicConformer](https://github.com/AI4Bharat/IndicConformerASR) - AI4Bharat's 600M-parameter hybrid RNNT IndicConformer covering all 22 official Indian languages, with MIT code and released weights.
- [Cohere Transcribe Arabic](https://huggingface.co/CohereLabs/cohere-transcribe-arabic-07-2026) - Cohere Labs' Apache-2.0 Arabic/English ASR checkpoint fine-tuned from cohere-transcribe-03-2026, carrying an `arabic-dialect` metadata tag; download is gated.
- [Thonburian Whisper](https://github.com/biodatlab/thonburian-whisper) - Thai Whisper fine-tunes trained on Common Voice 13, Gowajee, Thai Elderly Speech and Thai Dialect corpora, released with MIT code and Apache-2.0 weights.
- [SunflowerASR 51 African Languages](https://huggingface.co/Sunbird/SunflowerASR-51-african-languages) - Sunbird's Apache-2.0 ASR checkpoint covering 51 African languages, distributed as safetensors with gated access.
- [gipformer](https://github.com/ggroup-ai-lab/gipformer) - 68M-parameter Zipformer-RNNT Vietnamese ASR family (gipformer and gipformer1.5) aimed at telephony and on-device use, with MIT weights on Hugging Face (2026-09-17).
- [Haas-ASR](https://github.com/third-intelligence/Haas-ASR) - Japanese FastConformer-TDT recognizer whose authors report 6.12% weighted strict CER across five Japanese test sets at RTFx 3,236, with Apache-2.0 inference code and weights (2026-10-30).
- [Audar-ASR-V1](https://github.com/AudarAI/Audar-ASR-V1) - Arabic-first generative ASR family with a 0.78B real-time/edge Flash model and 2.35B Turbo model, covering Modern Standard Arabic, major Arabic dialects, code-switched Arabic-English and English, with Transformers, GGUF/llama.cpp and vLLM inference paths (Apache-2.0 code; separate model licenses).
- [QwenCleo-ASR](https://github.com/MohammedAly22/QwenCleo-ASR) - Egyptian Arabic and Arabic-English code-switching ASR checkpoint built on Qwen3-ASR, with its Hugging Face release under Apache-2.0.
- [Ethio-ASR Multilingual 600M](https://huggingface.co/badrex/Ethio-ASR-multilingual-600M) - w2v-BERT 2.0 speech model for joint Amharic, Tigrinya, Afaan Oromo, Sidama and Wolaytta ASR and language identification (CC-BY-4.0).

### ASR > VAD & Voice Activity Detection

- [inaSpeechSegmenter](https://github.com/ina-foss/inaSpeechSegmenter) - CNN-based speech/music/noise segmentation toolkit suited for voice activity detection and archive-scale media processing.
- [Silero VAD](https://github.com/snakers4/silero-vad) - Lightweight high-quality VAD (PyTorch/ONNX) for streaming audio segmentation.
- [WebRTC VAD](https://github.com/wiseman/py-webrtcvad) - Classic high-performance VAD (WebRTC implementation) for edge/streaming segmentation.
- [Frame-VAD Multilingual MarbleNet v2.0](https://huggingface.co/nvidia/Frame_VAD_Multilingual_MarbleNet_v2.0) - NVIDIA speech activity model that returns speech probabilities in 20 ms frames, with PyTorch inference and ONNX export (NVIDIA Open Model License weights).
- [extract-speech](https://github.com/RustedBytes/extract-speech) - Rust library and optional CLI for detecting speech with multiple VAD models and extracting speech-only audio clips (code license declared as MIT AND Apache-2.0; model terms vary).
- [Brouhaha](https://huggingface.co/pyannote/brouhaha) - Joint estimator for voice activity, speech-to-noise ratio, and C50 room clarity (gated OpenRAIL weights).
- [FireRedVAD](https://github.com/FireRedTeam/FireRedVAD) - Standalone DFSMN-based voice-activity and audio-event detector released with weights, supporting streaming and non-streaming VAD plus speech/singing/music detection (Apache-2.0 code and weights).
- [@ricky0123/vad](https://github.com/ricky0123/vad) - Browser and Node VAD package that runs Silero VAD through ONNX Runtime Web/Node and emits speech segments via callbacks; vad-web v0.0.31 released 2026-09-12 (ISC code; Silero VAD weights MIT).
- [auditok](https://github.com/amsehili/auditok) - Lightweight audio-activity detection library that splits streams into events by energy thresholding, with an optional WebRTC VAD for speech (v0.5.2, MIT).

### ASR > Wake Word / Keyword Spotting

- [openWakeWord](https://github.com/dscripka/openWakeWord) - Wake-word and phrase detection framework with pretrained and custom-trainable models (code: Apache-2.0; included weights: CC BY-NC-SA 4.0).
- [microWakeWord](https://github.com/OHF-Voice/micro-wake-word) - Wake-word training toolkit for on-device detection on resource-constrained microcontrollers, with ESPHome integration.
- [Rustpotter](https://github.com/GiviMAD/rustpotter) - Rust wake-word detector that supports matching recorded reference examples or training a custom neural classifier (Apache-2.0 code).
- [ESP-SR](https://github.com/espressif/esp-sr) - Espressif's on-device speech framework bundling WakeNet wake-word models, MultiNet command recognition and VADNet; ESP-SR 2.6.2 was published to the ESP component registry on 2026-11-11 (ESPRESSIF MIT license, grant scoped to Espressif products).
- [WeKws](https://github.com/wenet-e2e/wekws) - WeNet's end-to-end keyword-spotting toolkit for streaming wake-word detection on IoT devices, with recipes for single, multiple, customizable and personalized wake words (Apache-2.0).
- [nanowakeword](https://github.com/arcosoph/nanowakeword) - Apache-2.0 framework that trains and deploys custom wake-word models from Raspberry Pi Zero-class devices to servers, with selectable DNN/CNN architectures and a training Colab (v3.0.1, 2026-08-28).
- [Keyword Transformer](https://github.com/ARM-software/keyword-transformer) - ARM's official Keyword Transformer implementation with KWT models, training and evaluation code for keyword spotting (Apache-2.0 code; pretrained weights are separate).
- [kws_streaming](https://github.com/google-research/google-research/tree/master/kws_streaming) - TensorFlow/Keras streaming-aware wrappers, layers and model scripts for training keyword-spotting networks and converting them to stateful streaming inference on mobile devices. Repository code is Apache-2.0; no standalone pretrained checkpoint is published.
- [MM-KWS](https://github.com/aizhiqi-work/MM-KWS) - Official Interspeech 2024 implementation of multi-modal text and speech prompts for multilingual user-defined keyword spotting (Apache-2.0 code; linked WenetSpeech-derived data has separate terms).
- [wakeword-forge](https://github.com/H-Ali13381/wakeword-forge) - Local wake-word training toolkit for custom ONNX detectors with audio recording, TTS augmentation, and a browser dashboard (Apache-2.0 code; no pretrained wake-word models).
- [onnx-wakeword](https://github.com/voicute/onnx-wakeword) - Offline wake-word and keyword-spotting inference runtime for ONNX/TFLite models across desktop, mobile, browser, and embedded targets (MIT code; downloadable demo model bundles are hosted separately).

### ASR > Speaker Diarization

- [pyannote-audio](https://github.com/pyannote/pyannote-audio) - Python toolkit for labeling who spoke when, with speech activity, speaker change, and overlap detection.
- [diart](https://github.com/juanmc2005/diart) - Labels speakers as audio streams in.
- [simple_diarizer](https://github.com/cvqluu/simple_diarizer) - Labels speaker intervals in audio files using pretrained speech detection and speaker embedding models (GPL-3.0).
- [diarize](https://github.com/notch-up/diarize) - CPU-only ONNX diarization: one speaker per interval, with no overlap modeling.
- [3D-Speaker / CAM++](https://github.com/modelscope/3D-Speaker) - Speaker diarization recipes and CAM++/ERes2Net verification models, with a separately released speech corpus.
- [DiariZen](https://github.com/BUTSpeechFIT/DiariZen) - Speaker diarization toolkit from BUT built on Pyannote 3.1, with WavLM-based local end-to-end neural diarization and pruning recipes.
- [whisper-diarization](https://github.com/MahmoudAshraf97/whisper-diarization) - Combines Whisper with diarization to show who said what.
- [Streaming Sortformer](https://huggingface.co/nvidia/diar_streaming_sortformer_4spk-v2) - NVIDIA NeMo streaming diarization model for up to 4 speakers using an arrival-order speaker cache (CC-BY-4.0).
- [pyannote community-1](https://huggingface.co/pyannote/speaker-diarization-community-1) - Local speaker diarization pipeline with CC BY 4.0 weights; download requires accepting the Hugging Face access conditions.
- [Nemotron 3 Diarization](https://huggingface.co/nvidia/Nemotron-3-Diarization) - Streaming and offline speaker diarization with up to eight speakers (OpenMDW-1.1 weights).
- [WhisperDRZ](https://github.com/fluxions-ai/whisperdrz) - Whisper large-v3 fine-tune for speaker-attributed transcription with word timestamps and non-speech event tags (MIT code and weights).
- [MOSS-Transcribe-Diarize](https://github.com/OpenMOSS/MOSS-Transcribe-Diarize) - Joint long-form multilingual transcription and speaker diarization with timestamps (Apache-2.0 code and weights).
- [Pandemonium](https://github.com/BUTSpeechFIT/Pandemonium) - Takes an English meeting recording and supplied speaker intervals; returns timestamped text per speaker (CC BY 4.0 weights).
- [VBx](https://github.com/BUTSpeechFIT/VBx) - Reference speaker diarization implementation that clusters speaker x-vectors with a variational Bayesian hidden Markov model (Apache-2.0 declared in the upstream README; no standalone licence file).
- [Sommelier](https://github.com/naver-ai/sommelier) - Podcast and meeting pipeline combining Sortformer diarization, Whisper-family ASR with ROVER voting, and Demucs-based background music removal.
- [aTrain](https://github.com/aTrainTranscription/aTrain) - Offline transcription GUI built on faster-whisper with a speaker-detection mode based on pyannote.audio; v1.5.0 released 2026-12-11 (AGPL-3.0).
- [Sortformer 4spk v1 (offline)](https://huggingface.co/nvidia/diar_sortformer_4spk-v1) - NVIDIA's 123M-parameter offline Sortformer diarizer that resolves speaker permutation by arrival order and supports up to four speakers (CC-BY-NC 4.0 weights).
- [pyannote/segmentation-3.0](https://huggingface.co/pyannote/segmentation-3.0) - MIT-licensed pyannote segmentation checkpoint whose task tags cover speaker segmentation, speaker-change and overlapped-speech detection, and resegmentation; download is gated.
- [senko](https://github.com/narcotic-sh/senko) - MIT-licensed diarization pipeline that bundles CAM++ speaker embeddings and pyannote segmentation 3.0, reporting 13.5% DER on VoxConverse (PyPI 0.2.2).
- [FASTDIAR](https://github.com/microsoft/fastdiar) - Microsoft's streaming diarizer with confidence-gated online clustering at a fixed 960 ms delay; release v0.1.0 ships 2.4M, 4.6M and 10.4M-parameter checkpoints (MIT).
- [speakrs](https://github.com/avencera/speakrs) - Rust speaker diarization library with CLI and Python bindings, RTTM output, ONNX speaker models, and CPU, CUDA, and CoreML backends.

### ASR > Speaker Verification / Recognition

- [WeSpeaker](https://github.com/wenet-e2e/wespeaker) - Research and production toolkit for speaker verification, recognition, and diarization.
- [Resemblyzer](https://github.com/resemble-ai/Resemblyzer) - Python package for deriving speaker embeddings to compare and analyze voices (no upstream commit since 2023).
- [TitaNet-Large (NeMo)](https://huggingface.co/nvidia/speakerverification_en_titanet_large) - NVIDIA NeMo TitaNet-Large English speaker-embedding checkpoint for speaker verification and diarization; the model card lists VoxCeleb, Fisher, Switchboard, LibriSpeech, and SRE as training data (CC BY 4.0 weights).
- [WeSpeaker ResNet34 (pyannote)](https://huggingface.co/pyannote/wespeaker-voxceleb-resnet34-LM) - Wrapper around WeSpeaker's wespeaker-voxceleb-resnet34-LM embedding model for pyannote.audio 3.1+, usable for cosine-distance speaker comparison (CC BY 4.0 weights).
- [ReDimNet2](https://github.com/PalabraAI/redimnet2) - Official ReDimNet2 speaker-verification implementation whose v1.0.0 GitHub release ships B0-B6 pretrained checkpoints; it extends ReDimNet with time-pooled dimension reshaping (MIT code).
- [ECAPA-TDNN VoxCeleb (SpeechBrain)](https://huggingface.co/speechbrain/spkrec-ecapa-voxceleb) - Pretrained ECAPA-TDNN speaker-embedding model trained on VoxCeleb 1+2, reporting 0.80% EER on the cleaned VoxCeleb1 test set (Apache-2.0).
- [x-vector VoxCeleb (SpeechBrain)](https://huggingface.co/speechbrain/spkrec-xvect-voxceleb) - SpeechBrain x-vector speaker-embedding checkpoint (TDNN with statistical pooling) trained on VoxCeleb 1+2, reporting 3.2% EER on VoxCeleb1 test (Apache-2.0).
- [pyannote/embedding](https://huggingface.co/pyannote/embedding) - Speaker-embedding checkpoint from pyannote (pytorch_model.bin) trained on VoxCeleb for speaker verification and identification; MIT-licensed but gated on Hugging Face.
- [BUT Speech SSL Speaker Verification](https://github.com/BUTSpeechFIT/wespeaker_ssl_public) - Public release of self-supervised transformer speaker verification models and WeSpeaker recipes (Apache-2.0 code; pretrained checkpoints are linked separately).
- [CAM++ Vietnamese Speaker Embeddings](https://github.com/hoannh2004/campplus-vi-spk) - Vietnamese CAM++ speaker verification and embedding models with PyTorch/ONNX inference, fine-tuning recipes, and released weights (code and weights: Apache-2.0).

### ASR > Server / Deployment Tools

- [WhisperX](https://github.com/m-bain/whisperX) - Whisper alignment enhancement with word-level timestamps and optional speaker diarization.
- [whisper-timestamped](https://github.com/linto-ai/whisper-timestamped) - Whisper word-level timestamps and confidence.
- [faster-whisper](https://github.com/SYSTRAN/faster-whisper) - Whisper accelerated inference with CTranslate2 for efficient deployment.
- [speaches](https://github.com/speaches-ai/speaches) - OpenAI API-compatible server for streaming transcription/translation (STT powered by faster-whisper).
- [whisper-websocket-server](https://github.com/rpdrewes/whisper-websocket-server) - Whisper WebSocket speech recognition service for end-to-end voice assistants.
- [whisper-cpp-server](https://github.com/litongjava/whisper-cpp-server) - Server based on whisper.cpp with C++ inference and browser interface.
- [insanely-fast-whisper](https://github.com/Vaibhavs10/insanely-fast-whisper) - CLI for very fast Whisper transcription with Transformers, batching, and Flash Attention.
- [WhisperLiveKit](https://github.com/QuentinFuxa/WhisperLiveKit) - Self-hosted WebSocket server for streaming transcription with optional speaker diarization and translation.
- [Wyoming Faster Whisper](https://github.com/OHF-Voice/wyoming-faster-whisper) - Wyoming-protocol server that exposes faster-whisper speech-to-text to Home Assistant and other Wyoming clients; v3.12.0 released 2026-12-08 (MIT).
- [punct_cap_seg_47_language](https://huggingface.co/1-800-BAD-CODE/punct_cap_seg_47_language) - ONNX model for punctuation restoration, truecasing and sentence-boundary detection across 47 languages, with a punctuators inference package (Apache-2.0).
- [Qwen3-ASR Rust](https://github.com/second-state/qwen3_asr_rs) - Rust runtime for Qwen3-ASR models with a CLI and OpenAI-compatible HTTP server, running 0.6B and 1.7B checkpoints locally from safetensors weights.

### ASR > Forced Alignment

- [Montreal Forced Aligner](https://github.com/MontrealCorpusTools/Montreal-Forced-Aligner) - Kaldi-based command-line forced aligner producing word- and phone-level timestamps.
- [ctc-forced-aligner](https://github.com/MahmoudAshraf97/ctc-forced-aligner) - Text-to-speech alignment using CTC forced alignment with multilingual wav2vec2 / MMS models.
- [easyaligner](https://github.com/kb-labb/easyaligner) - GPU-accelerated forced alignment of speech and transcripts with batched wav2vec2 inference and reversible text normalization (MIT code; checkpoint terms vary).
- [ctc-segmentation](https://github.com/lumaku/ctc-segmentation) - Python library for aligning utterances to long recordings using outputs from a CTC model.
- [Batchalign](https://github.com/TalkBank/batchalign) - TalkBank pipeline for transcribing recordings and adding word-level forced alignment to CHAT transcripts (BSD-3-Clause).
- [Subaligner](https://github.com/baxtree/subaligner) - Subtitle alignment toolkit that synchronizes existing subtitles or creates new ones using pretrained DNNs, forced alignment and Whisper transcription; v0.3.15 released 2026-06-01 (MIT).
- [Pronunciada](https://github.com/moglearn/pronunciada) - Offline pronunciation scoring at sound, word and sentence levels in 10 languages, with a 52 MB default acoustic model, Python API and CPU timing measurements (Apache-2.0 code; models and bundled data have separate terms).
- [OpenPronounce](https://github.com/OpenPronounce/OpenPronounce) - Phoneme-level pronunciation assessment that returns overall, accuracy, fluency and prosody scores plus mispronounced-word feedback on CPU, with optional espeak-ng and Piper components (AGPL-3.0-or-later; releases 0.1–0.4 remain MIT).
- [nyra forced aligner](https://github.com/nyrahealth/nyra-forced-aligner) - Multilingual forced aligner for 16 languages that timestamps words and vocal events such as fillers, laughter, breaths and coughs; supports longform audio, optional denoising and pip installation (MIT code; non-commercial model and output license).
- [Bournemouth Forced Aligner (BFA)](https://github.com/speech-industry/bournemouth-forced-aligner) - Multilingual neural forced aligner for 82 languages that outputs phoneme and word boundaries as Praat TextGrids or JSON, with neural G2P and built-in VAD for breaths, noise and pauses (GPL-3.0 code; AGPL-3.0 model cards).
- [FuseAlign multilingual](https://github.com/Zyphra/fusealign-multilingual) - Multilingual word-level forced aligner with PyTorch and ggml runtimes, a 1 ms output grid, a presence head, and v2 CJK fine-tuned checkpoints.

### ASR > Speech Translation

- [VideoLingo](https://github.com/Huanshere/VideoLingo) - Automated video subtitle segmentation, translation, alignment, and dubbing pipeline.
- [pyvideotrans](https://github.com/jianchang512/pyvideotrans) - Video translation tool that transcribes, translates, and re-dubs videos with embedded subtitles (GPL-3.0).
- [Babelfish-SimulST](https://github.com/timekettle/Babelfish-SimulST) - Bidirectional Chinese–English simultaneous speech translation with append-only text, using vLLM or patched llama.cpp (code and weights: Apache-2.0).
- [Hy-SimulMT](https://github.com/Tencent-Hunyuan/Hy-SimulMT) - Chinese–English simultaneous speech translation; the BF16 SGLang-Omni path outputs translated text and needs separate TTS for audio (released inference code and weights: Apache-2.0).
- [Canary-1B-Flash](https://huggingface.co/nvidia/canary-1b-flash) - NVIDIA NeMo FastConformer ASR and speech-translation model for English, German, Spanish and French, with FLEURS En-De translation results on its model card (CC BY 4.0 weights).
- [whisper_streaming](https://github.com/ufal/whisper_streaming) - Real-time Whisper pipeline using LocalAgreement policy for streaming transcription and speech translation from microphone or files, with a demo server and CLI.
- [Sokuji](https://github.com/kizuna-ai-lab/sokuji) - AGPL-3.0 two-way speech translation app for desktop and Chrome/Edge that can run ASR, translation and TTS fully on-device through WebAssembly and WebGPU (v0.56.0, 2026-12-12).
- [DuraS2ST](https://github.com/Mia11939/DuraS2ST) - End-to-end speech-to-speech translation framework with training code and Hugging Face checkpoints, released alongside the CC-BY-NC-4.0 DuraSet-440K corpus.
- [StreamUni](https://github.com/ictnlp/StreamUni) - Unified speech-language model for streaming speech translation built on Phi-4-Multimodal, with chunked inference, training code, released weights, and the StreamUni dataset; weights and dataset are Apache-2.0 while the repository declares no code license.

### ASR > Training / Recipes

- [k2](https://github.com/k2-fsa/k2) - Differentiable FSA/FST algorithms library (PyTorch-compatible), foundational for ASR recipes.
- [icefall](https://github.com/k2-fsa/icefall) - Speech recipes collection based on k2 + lhotse (streaming transducer/zipformer, etc.).
- [lhotse](https://github.com/lhotse-speech/lhotse) - Speech data preparation toolkit with manifests, CutSet abstractions, dataset recipes, and sampling utilities for ASR training.
- [NeMo Curator](https://github.com/NVIDIA-NeMo/Curator) - Scalable speech data curation pipelines for transcription, filtering, and preparing training manifests.
- [pyctcdecode](https://github.com/kensho-technologies/pyctcdecode) - Python CTC beam-search decoder with KenLM integration and hotword boosting.
- [kaldifst](https://github.com/k2-fsa/kaldifst) - Python bindings for OpenFST and Kaldi FST extensions, used to build decoding graphs and read Kaldi ark/scp files.
- [auto_avsr](https://github.com/mpc001/auto_avsr) - Apache-2.0 audio-visual speech recognition codebase accompanying the Auto-AVSR research line, including training recipes and linked checkpoints for LRS3, LRS2 and VoxCeleb2.
- [tiny-audio](https://github.com/alexkroman/tiny-audio) - Minimal speech-to-text LLM codebase with a pretrained audio encoder, small MLP projector, and open-source LLM decoder, plus a course for training, evaluating, and shipping the model on one GPU.

## Voice Cloning

### Voice Cloning > Zero-Shot

- [MeanVC](https://github.com/ASLP-lab/MeanVC) - Lightweight, streaming zero-shot voice conversion system for real-time timbre transfer with efficient single-step inference.
- [NeuTTS](https://github.com/neuphonic/neutts) - On-device TTS collection with instant voice cloning, multilingual variants, and real-time local inference workflows.
- [OpenVoice](https://github.com/myshell-ai/OpenVoice) - Zero-shot cross-lingual voice cloning with controllable style.
- [Real-Time-Voice-Cloning](https://github.com/CorentinJ/Real-Time-Voice-Cloning) - Voice cloning stack that clones a voice from a few seconds of reference audio and synthesizes arbitrary speech; upstream now points users to newer research.
- [ZipVoice](https://github.com/k2-fsa/ZipVoice) - Fast zero-shot voice cloning and TTS with strong speaker similarity, compact model size, and cross-lingual generation demos.
- [ZeroVOX](https://github.com/gooofy/zerovox) - Zero-shot real-time TTS system, fully offline.
- [X-VC](https://github.com/Jerrister/X-VC) - Zero-shot streaming voice conversion in codec space, released with training code, checkpoints and an online real-time demo.
- [MeanVC2](https://github.com/ASLP-lab/MeanVC2) - Streaming zero-shot voice converter using conditional flow matching, reporting 110 ms end-to-end latency at 40 ms chunks with an 18M-parameter model.
- [StreamVoiceAnon](https://github.com/Plachtaa/StreamVoiceAnon) - Real-time streaming voice conversion for speaker anonymization, conditioned on a reference utterance, with released training code and checkpoints.
- [kNN-VC](https://github.com/bshall/knn-vc) - Training-free any-to-any voice conversion that matches WavLM features to target-speaker frames and resynthesizes with HiFi-GAN; three checkpoints are published in GitHub releases (MIT code).
- [FreeVC](https://github.com/OlaWod/FreeVC) - Text-free one-shot voice conversion using WavLM content features and a VITS-style decoder, with training code and separately hosted pretrained checkpoints (MIT code).
- [EZ-VC](https://github.com/EZ-VC/EZ-VC) - Textless zero-shot any-to-any voice conversion with distilled diffusion inference; pretrained weights are CC-BY-NC-4.0.

### Voice Cloning > Few-Shot Fine-tuning

- [GPT-SoVITS](https://github.com/RVC-Boss/GPT-SoVITS) - Few-shot TTS/VC WebUI for fast voice cloning and cross-lingual cloning.
- [MetaVoice-1B](https://github.com/metavoiceio/metavoice-src) - Voice cloning model with few-shot finetuning support, minute-scale adaptation, zero-shot cloning, and cross-lingual cloning workflows.
- [MOSS-TTS-Nano](https://github.com/OpenMOSS/MOSS-TTS-Nano) - Multilingual tiny speech generation model with voice cloning, finetuning support, low-latency CPU-friendly inference, and automatic chunked long-text cloning.
- [VoxCPM2](https://huggingface.co/openbmb/VoxCPM2) - Tokenizer-free multilingual TTS with controllable voice cloning, SFT/LoRA finetuning, and speaker adaptation from 5-10 minutes of audio.
- [Applio](https://github.com/IAHispano/Applio) - Voice conversion toolkit with training/inference workflows, interactive interface and plugin ecosystem.

### Voice Cloning > Cross-Lingual

- [OmniVoice](https://github.com/k2-fsa/OmniVoice) - Massively multilingual zero-shot TTS model supporting 600+ languages with voice cloning and omnilingual speech generation.
- [Spark-TTS](https://github.com/SparkAudio/Spark-TTS) - Zero-shot cross-lingual voice cloning and code-switching speech generation with official voice-cloning demos.
- [XTTS v2](https://coqui-tts.readthedocs.io/en/latest/models/xtts.html) - Cross-language voice cloning and streaming inference in 17 languages (noncommercial weights under the Coqui Public Model License).
- [YourTTS](https://github.com/Edresson/YourTTS) - Multilingual zero-shot multi-speaker TTS and zero-shot voice conversion with strong low-resource cross-lingual transfer.

See also [OpenVoice](#voice-cloning--zero-shot) and [GPT-SoVITS](#voice-cloning--few-shot-fine-tuning) above.

### Voice Cloning > Singing Voice Conversion

- [RVC WebUI](https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI) - Retrieval-based Voice Conversion: Training + Real-time voice changing/singing voice conversion WebUI.
- [DDSP-SVC](https://github.com/yxlllc/DDSP-SVC) - Real-time end-to-end singing voice conversion system based on DDSP with lower hardware cost.
- [NeuCoSVC](https://github.com/thuhcsi/NeuCoSVC) - Official any-to-any singing voice conversion system with neural concatenative modeling and WavLM-based feature matching.
- [SoulX-Singer-SVC](https://github.com/Soul-AILab/SoulX-Singer) - Zero-shot singing voice conversion model for multilingual timbre/style transfer with transcription-free audio-to-audio inference.
- [HQ-SVC](https://github.com/ShawnPi233/HQ-SVC) - Zero-shot singing voice conversion for low-resource training on one consumer GPU with under 80 hours of data (AAAI 2026), with inference code and weights.
- [RIFT-SVC](https://github.com/Pur1zumu/RIFT-SVC) - Rectified-flow singing voice conversion implementation with released pretrained checkpoints (code and weights: CC BY-NC-SA 4.0, non-commercial).
- [kNN-SVC](https://github.com/SmoothKen/knn-svc) - Zero-shot singing voice conversion using additive synthesis and concatenation smoothness optimization; official ICASSP 2025 implementation (MIT code; release checkpoints not separately licensed).
- [LeapSVC](https://github.com/ayutaz/LeapSVC) - Singing voice conversion built on LeapSinger harmonic excitation and rectified-flow modeling, with training/inference pipelines and third-party notices (MIT code; third-party vocoder assets have separate terms).
- [FreeSVC](https://github.com/freds0/free-svc) - Zero-shot multilingual singing voice conversion with an enhanced VITS backbone, SPIN content representation and ECAPA2 speaker embeddings.
- [Diff-SVC](https://github.com/prophesier/diff-svc) - Early diffusion-based singing voice conversion implementation with preprocessing, training and inference scripts; no longer actively maintained.

## Audio Enhancement

### Audio Enhancement > Denoising

- [RNNoise](https://github.com/xiph/rnnoise) - Classic real-time noise suppression library (C, on-device friendly).
- [DeepFilterNet](https://github.com/Rikorose/DeepFilterNet) - Noise suppression model using deep filtering.
- [DCCRN](https://github.com/wangtianrui/DCCRN) - Phase-aware speech enhancement (Deep Complex CRN) reference implementation.
- [MP-SENet](https://github.com/yxlu-0102/MP-SENet) - Monaural speech enhancement model with parallel denoising of magnitude and phase spectra for high-quality enhancement.
- [FullSubNet+](https://github.com/RookieJunChen/FullSubNet-plus) - Channel-attention FullSubNet speech enhancement model with training, inference, and evaluation utilities for noisy-speech restoration.
- [CleanUNet](https://github.com/NVIDIA/CleanUNet) - Waveform-based speech denoising (ICASSP 2022).
- [Enhanced-RNNoise](https://github.com/tannu64/Enhanced-RNNoise-Real-time-Audio-Noise-Suppression) - Enhanced RNNoise with feedback suppression + dereverb + denoising.
- [FastEnhancer](https://github.com/aask1357/fastenhancer) - Speed-optimized streaming neural speech enhancement.
- [GTCRN](https://github.com/Xiaobin-Rong/gtcrn) - Ultra-light speech enhancement model for real-time denoising with strong low-compute performance.
- [noisereduce](https://github.com/timsainb/noisereduce) - Python spectral-gating denoiser with stationary and non-stationary modes for speech and other audio.
- [DPDFNet](https://github.com/ceva-ip/DPDFNet) - Streaming speech denoiser with pretrained 8, 16, and 48 kHz models and ONNX/TFLite inference exports.
- [Inworld Voice Isolator](https://github.com/inworld-ai/voice-isolator) - Full-band 48 kHz speech denoiser with separate pretrained checkpoints for offline recordings and live streaming.
- [pb_bss](https://github.com/fgnt/pb_bss) - EM-based blind source separation toolkit for multi-channel recordings that also integrates Deep Clustering with a probabilistic spatial mixture model (Interspeech 2017) and installs from PyPI as pb-bss (MIT).
- [UL-UNAS](https://github.com/Xiaobin-Rong/UL-UNAS) - Official IEEE TASLP implementation of architecture-search-derived ultra-lightweight U-Net speech enhancement, with a released checkpoint (2026-02-01) and ONNX streaming inference code (2026-02-13).
- [SEMamba](https://github.com/RoyChao19477/SEMamba) - Mamba-based speech enhancement from IEEE SLT 2024 that ships the ckpts/vd.pth checkpoint trained on VCTK-DEMAND plus DNS-2020, together with training and evaluation recipes (MIT).
- [AlKove](https://github.com/alkove-ai/alkove) - On-device voice isolation, wake-word detection, VAD and voiceprint toolkit with Rust core bindings for Python, JavaScript, Android and iOS.

### Audio Enhancement > Music Source Separation

- [Ultimate Vocal Remover (UVR)](https://github.com/Anjok07/ultimatevocalremovergui) - Vocal/accompaniment separation GUI (integrates Demucs/MDX/VR model ecosystem).
- [Demucs](https://github.com/adefossez/demucs) - Hybrid time/frequency music source separation model with released pretrained models and training code (MIT).
- [Open-Unmix](https://github.com/sigsep/open-unmix-pytorch) - MUSDB18 classic baseline source separation implementation.
- [Asteroid](https://github.com/asteroid-team/asteroid) - PyTorch toolkit for audio source separation with recipes and pretrained models.
- [Spleeter](https://github.com/deezer/spleeter) - Classic source separation tool (2/4/5 stems; older dependencies, optional).
- [python-audio-separator](https://github.com/nomadkaraoke/python-audio-separator) - Multi-model stem separation CLI/library (UVR model ecosystem aggregation for easy engineering integration).
- [Music Source Separation Training (MSST)](https://github.com/ZFTurbo/Music-Source-Separation-Training) - Universal training code for music source separation with switchable MDX23C, Demucs4HT, BS-RoFormer, Mel-Band RoFormer and related architectures, plus a maintained list of pretrained checkpoints.
- [AudioSep](https://github.com/Audio-AGI/AudioSep) - Language-queried audio source separation model that isolates arbitrary sound events from mixtures using natural-language descriptions and a joint audio-text embedding. Repository code and the project-owned Hugging Face Space distributing the checkpoint are MIT-licensed.
- [DeFormer](https://github.com/facebookresearch/DeFormer) - Latent-based music source separation extending beyond four stems with released checkpoints for 12 instrument-family targets (code and weights: CC BY-NC 4.0).
- [SubRoformer](https://github.com/ArchiMickey/SubRoformer) - Subband time-domain Transformer for music source separation with a real-time application and released GGUF checkpoints (code and weights: MIT).

### Audio Enhancement > Speech Enhancement / Super-resolution

- [VoiceFixer](https://github.com/haoheliu/voicefixer) - Universal speech restoration/enhancement for historical audio/old recordings.
- [Resemble Enhance](https://github.com/resemble-ai/resemble-enhance) - AI-powered speech enhancement toolkit for denoising, distortion restoration, and bandwidth extension.
- [NovaSR](https://github.com/ysharma3501/NovaSR) - Audio super-resolution model (16kHz->48kHz, ultra-lightweight).
- [AP-BWE](https://github.com/yxlu-0102/AP-BWE) - Amplitude and Phase-aware Bandwidth Extension for audio super-resolution.
- [BAE-Net](https://github.com/yuguochencuc/BAE-Net) - Bandwidth Extension network for audio quality enhancement.
- [AudioSR](https://github.com/haoheliu/versatile_audio_super_resolution) - Diffusion-based audio super-resolution that upsamples arbitrary input sample rates to 48 kHz for speech, music and environmental audio; MIT code with basic and speech checkpoints on Hugging Face.
- [WeSep](https://github.com/wenet-e2e/wesep) - Target speaker extraction toolkit covering speaker, spatial, visual and textual cues; the wesep_2024 branch ships a pretrained BSRNN + ECAPA extractor with LibriMix and VoxCeleb recipes and a TSE command-line tool.
- [Falcon (Audio-Visual Target Speaker Extraction)](https://github.com/JusperLee/Falcon) - Causal, streaming audio-visual target speaker extraction model released with Falcon and Falcon-Big checkpoints, a live demo and a studio application (NeurIPS 2026).
- [Declipping toolbox (Rajmic et al.)](https://github.com/rajmic/declipping2020_codes) - MATLAB toolbox published with the 2021 audio-declipping survey (arXiv:2007.07663) that bundles implementations and example audio for many declipping algorithms, plus a crossfading variant and the analysis social-sparsity declipper (GPL-3.0).
- [TIGER](https://github.com/JusperLee/TIGER) - Time-frequency interleaved speech separation network with sub-1M-parameter variants, released with MIT code, Apache-2.0 checkpoints, and the Apache-2.0 EchoSet reverberant two-speaker corpus (2026-04-20).
- [LavaSR](https://github.com/ysharma3501/LavaSR) - Lightweight Vocos-based speech enhancement and bandwidth-extension model for low-quality audio, accepting inputs from 8 kHz to 48 kHz.
- [VoxLock](https://github.com/arbazsiddiqui/voxlock) - Voice isolation model that extracts the caller's voice from noisy or overlapping speech, with streaming and offline inference and ONNX exports.
- [HarmoChrono](https://github.com/vovanphuc/HarmoChrono) - Browser and Python audio toolkit for speech cleanup, vocal/music separation, and single-speaker extraction, with a Chrome extension, WebGPU/WebAssembly demos, and LiveKit integration.
- [PASE](https://github.com/cisco-open/pase) - Official research code for PASE and StuPASE generative speech enhancement, combining WavLM phonological features with a dual-stream vocoder for low-hallucination enhancement.
- [IIANet](https://github.com/JusperLee/IIANet) - Official ICML 2024 implementation of an intra- and inter-modality attention network for audio-visual speech separation (Apache-2.0 code).
- [DAVE](https://github.com/TaurenMountain/DAVE) - Decoupled audio-visual speech enhancement framework for real-world speech separation, with model code, checkpoints and DAVE-Corpus.
- [Stream.FM](https://github.com/sp-uhh/streamfm) - Real-time streamable generative speech restoration and mel vocoding using flow matching; code accompanies Stream.FM and MelFlow.
- [VoiceRestore](https://github.com/skirdey/voicerestore) - Flow-matching speech restoration model for denoising and restoration of degraded recordings, with a 301M-parameter Transformer checkpoint.
- [SpeechLens](https://github.com/faraday/SpeechLens) - On-device macOS speech enhancement tool with an MLX frontend and CLI; source is Apache-2.0 while the default converted RE-USE weights are non-commercial.

### Audio Enhancement > Metrics & Benchmarks

- [speechmetrics](https://github.com/aliutkus/speechmetrics) - Wrapper library for speech quality metrics (PESQ/STOI/SI-SDR/etc.).
- [pystoi](https://github.com/mpariente/pystoi) - Python implementation of STOI (Short-Time Objective Intelligibility).
- [PESQ](https://github.com/ludlows/PESQ) - Python wrapper for PESQ (Perceptual Evaluation of Speech Quality).
- [ViSQOL](https://github.com/google/visqol) - Google's full-reference perceptual speech/audio quality metric with MOS-LQO scoring, speech mode, CLI, and C++/Python APIs.
- [fast_bss_eval](https://github.com/fakufaku/fast_bss_eval) - NumPy and PyTorch implementation of BSS Eval metrics for evaluating separated sources against references.
- [NISQA](https://github.com/gabrielmittag/NISQA) - Non-intrusive speech quality assessment framework with multidimensional quality prediction and reusable training/finetuning pipelines.
- [SHEET](https://github.com/unilight/sheet) - Toolkit for training and evaluating speech MOS predictors, with reproducible recipes and pretrained models.
- [torchaudio SQUIM](https://docs.pytorch.org/audio/stable/generated/torchaudio.pipelines.SQUIM_OBJECTIVE.html) - Official torchaudio speech quality and intelligibility estimators covering objective and subjective prediction bundles.
- [SIG-Challenge](https://github.com/microsoft/SIG-Challenge) - Official benchmark and challenge for real-time speech signal improvement with released assets and subjective evaluation protocols.
- [UrgentMOS](https://github.com/vvwangvv/URGENT-MOS) - VoiceMOS Challenge baseline for single-recording MOS and pairwise comparative MOS of enhanced speech.
- [P.808 Toolkit](https://github.com/microsoft/P.808) - Toolkit for crowdsourced speech-quality listening tests using ITU-T P.808, with ACR, DCR, and CCR workflows.
- [VERSA](https://github.com/wavlab-speech/versa) - Configurable evaluation toolkit for speech and audio with reference-free, reference-based, and corpus-level scoring.
- [Meta Audiobox Aesthetics](https://github.com/facebookresearch/audiobox-aesthetics) - Unified automatic audio quality assessment framework with speech, music and sound aesthetics models and evaluation code.
- [UTMOSv2](https://github.com/sarulab-speech/UTMOSv2) - Naturalness MOS prediction system from VoiceMOS Challenge 2024 T05, providing pretrained models and inference code.

### Audio Enhancement > AEC (Echo Cancellation)

- [speexdsp](https://github.com/xiph/speexdsp) - Speex DSP library with AEC/NS/AGC.
- [aec-rs](https://github.com/thewh1teagle/aec) - Rust AEC library based on speexdsp.
- [webrtcaec3.js](https://github.com/ennuicastr/webrtcaec3.js) - WebRTC AEC3 port to WebAssembly/JavaScript.
- [aec3-rs](https://github.com/RubyBit/aec3-rs) - WebRTC AEC3 port to Rust.
- [NKF-AEC](https://github.com/fjiang9/NKF-AEC) - Official low-complexity acoustic echo cancellation implementation with neural Kalman filtering and pretrained inference code.
- [LocalVQE](https://github.com/localai-org/LocalVQE) - Streaming 16 kHz acoustic echo cancellation, noise suppression and dereverberation models derived from DeepVQE, with a C++/GGML runtime, a PyTorch reference and Apache-2.0 weights on Hugging Face.
- [deepvqe-ggml](https://github.com/richiejp/deepvqe-ggml) - PyTorch and GGML implementations of DeepVQE acoustic echo cancellation with soft delay estimation for real-time processing (code and GGUF weights: Apache-2.0).
- [decibri-aec](https://github.com/decibri/decibri-aec) - Real-time Rust acoustic echo cancellation library using deterministic signal processing (Apache-2.0; ships no pretrained model weights).
- [Auto-DSP Echo Cancellation](https://github.com/mahdieslaminet/echo_cancellation) - Official research code for Auto-DSP, a meta-learned neural optimizer for adaptive-filter acoustic echo cancellation (MIT code; no pretrained weights or data bundled).

### Audio Enhancement > Dereverb

- [ClearerVoice-Studio](https://github.com/modelscope/ClearerVoice-Studio) - Speech processing toolkit covering enhancement/separation/super-resolution.
- [StoRM](https://github.com/sp-uhh/storm) - Diffusion-based speech enhancement and dereverberation.
- [SGMSE](https://github.com/sp-uhh/sgmse) - Score-based generative models for speech enhancement and dereverberation.
- [Uformer](https://github.com/felixfuyihui/Uformer) - UNet + Conformer for speech enhancement and dereverberation.
- [RVAE-EM](https://github.com/Audio-WestlakeU/RVAE-EM) - Generative single-channel speech dereverberation based on an RVAE speech prior with CTF/EM inference.
- [Neural-Speech-Dereverberation](https://github.com/DiegoLeon96/Neural-Speech-Dereverberation) - Speech dereverberation model collection.
- [NARA-WPE](https://github.com/fgnt/nara_wpe) - Weighted prediction error implementations for online and offline speech dereverberation.
- [NBSS / SpatialNet](https://github.com/Audio-WestlakeU/NBSS) - Official NBC/NBC2 and SpatialNet implementations for multichannel joint speech separation, denoising and dereverberation, including SMS-WSJ-Plus RIR simulation and training scripts.
- [VINP](https://github.com/Audio-WestlakeU/VINP) - Official PyTorch implementation of variational Bayesian speech dereverberation and blind room impulse response identification, with TCNSAS and oSpatialNet checkpoints included.

## Speech Emotion Recognition

- [emotion2vec](https://github.com/ddlBoJack/emotion2vec) - Self-supervised pre-trained universal speech emotion representation model (ACL 2024) for cross-dataset/multilingual SER.
- [IEMOCAP](https://sail.usc.edu/iemocap/) - Interactive Emotional Dyadic Motion Capture database (USC SAIL): 12-hour multimodal benchmark for categorical emotion recognition.
- [RAVDESS](https://zenodo.org/records/1188976) - Audiovisual dataset of emotional speech and song from 24 actors, with eight categories for speech including neutral (CC BY-NC-SA 4.0).
- [CREMA-D](https://github.com/CheyneyComputerScience/CREMA-D) - Crowd-sourced Emotional Multimodal Actors Dataset: 7,442 clips from 91 actors with 6 emotions and crowd-validated labels.
- [MERaLiON-SER-v1](https://huggingface.co/MERaLiON/MERaLiON-SER-v1) - 309M-parameter multilingual SER model that predicts seven categorical emotions plus valence, arousal, and dominance.
- [EmoBox](https://github.com/emo-box/EmoBox) - Multilingual multi-corpus SER toolkit and benchmark from INTERSPEECH 2024, with data preparation scripts, fixed partitions and intra-/cross-corpus leaderboards covering 32 emotion corpora in 14 languages.
- [audEERING Dimensional Emotion Model (Wav2Vec2)](https://huggingface.co/audeering/wav2vec2-large-robust-12-ft-emotion-msp-dim) - Wav2Vec2-Large-Robust fine-tuned on MSP-Podcast v1.7 to regress arousal, dominance and valence in a 0-1 range and to expose pooled transformer states; the model card states research use only.
- [SpeechBrain Emotion Diarization (WavLM Large)](https://huggingface.co/speechbrain/emotion-diarization-wavlm-large) - WavLM-Large checkpoint that predicts an emotion label for each speaker segment (emotion diarization), scored with Emotion Diarization Error Rate and trained on five emotional speech corpora.
- [MELD](https://github.com/declare-lab/MELD) - Multi-party conversational emotion-recognition corpus released with the ACL 2019 MELD paper; audio, transcripts and visual features are distributed on Hugging Face while the repo hosts baselines and the leaderboard.
- [ESD (Emotional Speech Dataset)](https://github.com/HLTSingapore/Emotional-Speech-Data) - Emotional Speech Dataset with 350 parallel utterances from 10 Mandarin and 10 English speakers across five emotions, released for emotional voice conversion and TTS; access requires a signed research licence.
- [nkululeko](https://github.com/felixbur/nkululeko) - Experiment framework for speaker-characteristics tasks such as emotion recognition, wrapping feature extraction, model training and report generation (including confusion matrices for corpora like emoDB) behind a high-level interface, with a JOSS paper and hosted docs (MIT).
- [EmoDB (audEERING)](https://audeering.github.io/datasets/datasets/emodb.html) - audEERING's packaged Berlin Emotional Speech Database v2.0.0: German emotional speech from 10 actors across seven emotions, released with CC0-1.0 metadata (the original database release is distinct).
- [EMO-SUPERB](https://github.com/ag027592/EMO-SUPERB) - Reproducible speech emotion recognition benchmark with standardized, leakage-free splits over six datasets and an evaluation of 15 self-supervised speech models.
- [KuralHub](https://github.com/aaivu/KuralHub) - Catalog and reproducible evaluation framework for multilingual speech emotion datasets and SER models (code: MIT; datasets retain their own terms).
- [FAS](https://github.com/24DavidHuang/FAS) - Fusion Acoustic-Semantic framework for speech emotion recognition with the CASE conflict-emotion benchmark and training code (code: Apache-2.0; checkpoint and CASE data terms not separately stated).
- [EmoSphere-SER](https://github.com/Choddeok/EmoSphere-SER) - Official Interspeech 2025 implementation of spherical emotion representations with supervised contrastive learning and auxiliary emotion classification (MIT).
- [Whisper Large-v3 SER (firdhokk)](https://huggingface.co/firdhokk/speech-emotion-recognition-with-openai-whisper-large-v3) - Fine-tuned Whisper large-v3 model for speech emotion recognition with Transformers inference examples (model: Apache-2.0).
- [Aniemore Cross-Lingual SER](https://huggingface.co/Aniemore/wav2vec2-emotion-v1-crosslingual) - Cross-lingual wav2vec2 speech emotion recognition model for multilingual audio inference (model: Apache-2.0).
- [EmoNet-Voice](https://github.com/t1a5anu-anon/emonet-voice) - Synthetic multilingual emotional-speech resource with a 5,000-hour pretraining corpus spanning 40 fine-grained emotions, 11 voices, and four languages, plus an expert-validated benchmark, Empathic-Insight-Voice models, and MIT training/inference code; benchmark and Large/Small weights are CC-BY-4.0, while the plus model license and linked foundation source terms need separate review.

## Audio Engineering Tools

### Audio Engineering > Audio Codec Models

- [EnCodec](https://github.com/facebookresearch/encodec) - High-fidelity neural audio codec (Meta) supporting mono 24 kHz and stereo 48 kHz compression via RVQ.
- [Descript Audio Codec (DAC)](https://github.com/descriptinc/descript-audio-codec) - High-fidelity neural audio codec with 90x compression factor for 44.1/24/16 kHz mono and stereo audio.
- [SpeechTokenizer](https://github.com/ZhangXInFD/SpeechTokenizer) - Unified speech tokenizer (ICLR 2024) bridging semantic and acoustic representations via residual vector quantization.
- [SAC](https://github.com/Soul-AILab/SAC) - Semantic-acoustic dual-stream neural speech codec with released training and inference resources for discrete speech representations across bitrates.
- [SiTok](https://sitok-demo.github.io/) - Diffusion autoencoder for speech tokenization, with a paper and audio demos.
- [SNAC](https://github.com/hubertsiuzdak/snac) - Multi-scale neural audio codec producing hierarchical low-bitrate tokens for speech and music.
- [WavTokenizer](https://github.com/jishengpeng/WavTokenizer) - Single-codebook acoustic codec at 40/75 tokens per second for audio language modeling (ICLR 2025).
- [X-Codec-2.0](https://github.com/zhenye234/X-Codec-2.0) - Semantic-acoustic single-codebook speech codec used by Llasa TTS.
- [Stable Codec](https://github.com/Stability-AI/stable-codec) - Transformer-based low-bitrate speech codecs from Stability AI.
- [AudioDec](https://github.com/facebookresearch/AudioDec) - Streamable 48 kHz neural speech codec at 12.8 kbps with low-latency GPU/CPU decoding and a two-stage training recipe; released under CC BY-NC 4.0 with pretrained v0.2 models.
- [BigCodec](https://github.com/Aria-K-Alethia/BigCodec) - Low-bitrate neural speech codec that emits a single token per frame, with training and inference code (MIT) and a released checkpoint under CC BY-SA 4.0.
- [FocalCodec](https://github.com/lucadellalib/focalcodec) - Single-codebook 16/24 kHz speech codec built on focal modulation, shipped with causal streaming checkpoints, ONNX export and a SpeechBrain training recipe (NeurIPS 2025).
- [MuCodec](https://github.com/tencent-ailab/MuCodec) - Stereo 48 kHz music codec whose released 0.35 kbps checkpoint was trained on the Million Song Dataset; MIT code with weights licensed CC BY-NC 4.0.
- [SemantiCodec](https://huggingface.co/haoheliu/SemantiCodec) - Ultra-low-bitrate semantic audio codec with MIT checkpoints at 25, 50 and 100 tokens per second covering 0.31-1.40 kbps; the pip-installable SemantiCodec-inference package downloads them automatically for CPU, CUDA and MPS.
- [DualCodec](https://github.com/jiaqili3/DualCodec) - Low-frame-rate neural speech codec (12.5 Hz or 25 Hz) that injects SSL features for semantic enhancement, published with an Interspeech 2025 paper, a PyPI package and 12hz_v1/25hz_v1 checkpoints on Hugging Face (MIT code).
- [HILCodec](https://github.com/aask1357/hilcodec) - Lightweight streaming convolution-based neural audio codec from arXiv:2405.04752 with full training/inference code and ONNX export notebooks; released checkpoints and training logs are distributed through Google Drive links in the README (MIT code).
- [SoCodec](https://github.com/hhguo/SoCodec) - Semantic-ordered multi-stream speech codec that compresses audio to discrete codes at 0.47 kbps with a 120 ms frame shift, released as a drop-in replacement for EnCodec-style multi-stream codecs in speech language models.
- [S3Tokenizer](https://github.com/xingchensong/S3Tokenizer) - Standalone pure-PyTorch reimplementation of CosyVoice's supervised semantic speech tokenizer (S3Tokenizer), providing 25 Hz and 50 Hz variants converted from the CosyVoice-300M ONNX deposits and reporting a ~790x inference speedup over the original offline extraction script (Apache-2.0).
- [OmniCodec](https://github.com/ASLP-lab/OmniCodec) - Low-frame-rate universal audio codec with semantic–acoustic disentanglement, including training code, inference scripts, and released checkpoints.
- [Unified Audio (QuarkAudio / UniSE)](https://github.com/alibaba/unified-audio) - Research repository for the prompt-free, decoder-only autoregressive QuarkAudio and UniSE family covering speech enhancement, separation, target speaker extraction, editing, voice conversion, and neural audio codec components.
- [MOSS-Audio-Tokenizer](https://github.com/OpenMOSS/MOSS-Audio-Tokenizer) - Open discrete audio tokenizer for audio foundation models, with model weights in multiple sizes and ONNX variants.
- [NeuCodec](https://github.com/neuphonic/neucodec) - 0.8 kbps finite scalar quantization (FSQ) speech codec producing 50 tokens/s at 16 bits per token and upsampling 16 kHz input to 24 kHz output, with a distilled model and pre-encoded Emilia-YODAS dataset; code and weights are Apache-2.0 and the pre-encoded dataset is CC-BY-4.0.
- [NVIDIA NeMo NanoCodec](https://huggingface.co/nvidia/nemo-nano-codec-22khz-1.78kbps-12.5fps) - 62M-parameter 22.05 kHz neural speech codec family using finite scalar quantization and speech-LM adversarial training across 0.6-1.89 kbps and 12.5 or 21.5 fps; NeMo inference code is Apache-2.0, weights use the NVIDIA Open Model License Agreement, and training data is not redistributed.
- [LiquidCodec](https://huggingface.co/LiquidAI/Liquid-Codec) - Compact causal streaming speech codec based on grouped finite scalar quantization with parallel codebook prediction, designed for low-latency edge encoding/decoding and used as the audio tokenizer for LFM3-Audio-2B and LFM3-Omni-2B; custom modeling code and weights are under the LFM Open License v1.0 with a commercial-use revenue threshold, and training data is undisclosed.

### Audio Engineering > I/O & Format Processing

- [python-soundfile](https://github.com/bastibe/python-soundfile) - Python audio I/O via libsndfile (WAV/FLAC/OGG/etc.).
- [torchaudio](https://github.com/pytorch/audio) - PyTorch audio library (I/O, features, datasets, models).
- [FFmpeg](https://ffmpeg.org/) - Canonical cross-platform media toolkit for recording, converting, streaming, muxing, demuxing, and container/format-level audio-video I/O workflows.
- [ffmpeg-python](https://github.com/kkroening/ffmpeg-python) - Python bindings for FFmpeg with complex filter graph support.
- [libsndfile](https://github.com/libsndfile/libsndfile) - Cross-platform C audio I/O library (WAV/AIFF/FLAC/OGG etc.).
- [Symphonia](https://github.com/pdeljanov/Symphonia) - Pure Rust audio demuxing/decoding library.
- [TorchCodec](https://github.com/meta-pytorch/torchcodec) - PyTorch audio and video I/O library that decodes audio into tensors and encodes audio from tensors.
- [praatIO](https://github.com/timmahrt/praatIO) - Python toolkit for reading and editing Praat TextGrid annotations and their associated audio (MIT code).
- [miniaudio](https://github.com/mackron/miniaudio) - Embeddable C library for cross-platform audio playback and capture, with built-in WAV, FLAC, and MP3 decoding.

### Audio Engineering > Resampling & Signal Processing

- [resampy](https://github.com/bmcfee/resampy) - High-quality audio resampling (sinc interpolation).
- [libsamplerate](https://github.com/libsndfile/libsamplerate) - High-quality sample rate conversion (SRC).
- [zita-resampler](https://kokkinizita.linuxaudio.org/linuxaudio/zita-resampler/resampler.html) - High-quality C++ audio resampling library designed for real-time processing, with fixed-ratio and variable-ratio SRC APIs.
- [libsoxr](https://sourceforge.net/projects/soxr/) - High-quality SoX resampler library for PCM audio with configurable constant-ratio and variable-rate sample-rate conversion.
- [python-soxr](https://github.com/dofuuz/python-soxr) - Python wrapper for libsoxr (high-quality/streaming resampling).
- [Pedalboard](https://github.com/spotify/pedalboard) - Python audio effects library with filters, compression, noise gates, and support for VST3 and Audio Unit plugins.
- [pyroomacoustics](https://github.com/LCAV/pyroomacoustics) - Python toolkit for room-acoustic simulation, microphone-array beamforming, and sound-source localization.
- [Rubato](https://github.com/HEnquist/rubato) - Rust audio resampling library with adjustable-ratio asynchronous sinc and synchronous FFT resamplers.
- [Cathar](https://github.com/vbasky/cathar) - Rust CLI and library for audio restoration, including denoising, hum removal, and loudness normalization.
- [Rubber Band Library](https://github.com/breakfastquay/rubberband) - C++ library and command-line tool for independently changing audio tempo and pitch.
- [DisVoice](https://github.com/jcvasquezc/DisVoice) - MIT Python toolkit for extracting glottal, phonation, articulation, prosody, phonological and representation-learning speech features for clinical and paralinguistic analysis.
- [SwiftF0](https://github.com/lars76/swift-f0) - Lightweight 14,386-parameter neural pitch detector for monophonic audio with ONNX Runtime, Python and C interfaces.

### Audio Engineering > Singing Voice Synthesis (SVS/Vocal Synth)

- [DiffSinger](https://github.com/openvpi/DiffSinger) - High-fidelity controllable SVS system with shallow diffusion mechanism.
- [NNSVS](https://github.com/nnsvs/nnsvs) - Research-oriented singing voice synthesis toolkit with complete recipes for building custom voicebanks.
- [OpenUtau](https://github.com/openutau/OpenUtau) - Open-source UTAU editor/singing synthesis platform (cross-platform GUI) with DiffSinger integration support.
- [Sinsy](https://github.com/r9y9/sinsy) - Classic HMM/DNN-based singing voice synthesis system (Sinsy family).
- [TuneLab](https://github.com/LiuYunPlayer/TuneLab) - Singing synthesis/tuning editor (engineering software tool for music production).
- [utaformatix3](https://github.com/sdercolin/utaformatix3) - Multi-voice-synthesis software project format converter.
- [vLabeler](https://github.com/sdercolin/vlabeler) - GUI for labeling singing recordings and editing UTAU voicebank timing, with configurable labelers.
- [Cantor](https://github.com/apothecary103/Cantor) - Local Rust singing workstation with a browser piano-roll editor, built-in UTAU resampling, and MIDI, USTX, and MusicXML import.
- [YingMusic-Singer-Plus](https://github.com/ASLP-lab/YingMusic-Singer-Plus) - Controllable singing voice synthesis with flexible lyric editing and annotation-free melody guidance, with inference and training code, weights and a demo (CC BY 4.0; bundled Stable Audio VAE and LyricEditBench have separate terms).
- [UtaiSynthesizer](https://github.com/yasoukyoku/UtaiSynthesizer) - Windows singing-voice synthesis DAW with a piano-roll editor, Score2ConVec-to-SVC rendering, per-clip node workflow, native vocal separation, and on-device voice-model training.

### Audio Engineering > Visualization & Data Analysis

- [librosa](https://github.com/librosa/librosa) - Audio/music analysis library (feature extraction, visualization, utilities).
- [openSMILE](https://github.com/audeering/opensmile) - Extracts acoustic features from recordings or live audio. The audEERING Research License Agreement limits commercial use.
- [Praat](https://github.com/praat/praat.github.io) - Phonetics-by-computer tool for speech analysis, annotation, and visualization.
- [Parselmouth](https://github.com/YannickJadoul/Parselmouth) - Praat in Python: Pythonic interface to Praat's speech analysis algorithms.
- [Sonic Visualiser](https://github.com/sonic-visualiser/sonic-visualiser) - Audio (incl. speech) visualization, analysis, and annotation desktop app.
- [AudioLens](https://github.com/SimZhou/vscode-audiolens) - VS Code audio inspection extension with per-channel waveforms, spectrograms, raw PCM parameters, and Remote SSH support for speech dataset debugging.
- [pyloudnorm](https://github.com/csteinmetz1/pyloudnorm) - Python implementation of ITU-R BS.1770-4 integrated loudness measurement and loudness normalization for audio quality control.
- [ELAN](https://archive.mpi.nl/tla/elan) - Desktop annotation tool with multiple time-aligned tiers for transcribing and analyzing audio or video recordings.
- [Audino](https://github.com/midas-research/audino) - Browser-based audio annotation tool whose v2.0 rewrite adds transcription and label projects for VAD, diarization, speaker identification and emotion tasks (LICENSE: CC BY-NC 4.0; README badge says MIT).
- [whombat](https://github.com/mbsantiago/whombat) - Web-based audio annotation and dataset management tool for reviewing, labeling and exploring bioacoustic and audio collections.

### Audio Engineering > Data Augmentation

- [audiomentations](https://github.com/iver56/audiomentations) - Python audio data augmentation library.
- [torch-audiomentations](https://github.com/iver56/torch-audiomentations) - PyTorch audio data augmentation library.
- [AugLy](https://github.com/facebookresearch/AugLy) - Meta's multimodal augmentation library with a dedicated audio module, composable transforms, and transform metadata for robustness workflows.
- [TorchRIR](https://github.com/taishi-n/torchrir) - PyTorch room impulse response simulator for fixed scenes, moving sources, or moving microphones.
- [wav2aug](https://github.com/gfdb/wav2aug) - Task-agnostic speech data augmentation library with composable policies and training integrations (Apache-2.0 code; external augmentation corpora retain their own terms).
- [Semantic Audio Filtering](https://github.com/my-north-ai/semantic_audio_filtering) - LLM-guided semantic audio filtering and augmentation pipeline for ASR training data, with fine-tuned Whisper models released on Hugging Face (code and weights: Apache-2.0).
- [audiotools](https://github.com/descriptinc/audiotools) - Python audio processing toolkit with an AudioSignal abstraction, transforms, augmentations, batching and dataset utilities.

### Audio Engineering > Noise Suppression Plugins

- [DeepFilterNet LADSPA Plugin](https://github.com/Rikorose/DeepFilterNet/tree/main/ladspa) - Real-time LADSPA noise suppression plugin with PipeWire virtual-microphone integration.
- [noise-suppression-for-voice](https://github.com/werman/noise-suppression-for-voice) - RNNoise-based real-time noise suppression plugin (VST2/VST3/LV2/LADSPA/AU/AUv3).
- [IPlugRNNoise](https://github.com/olilarkin/IPlugRNNoise) - RNNoise noise suppression plugin using iPlug2 framework.
- [ReNameNoise](https://github.com/mumble-voip/ReNameNoise) - RNNoise fork with non-conflicting symbols and CMake support.
- [DeepFilterAU](https://github.com/junyudev/DeepFilterAU) - macOS Audio Unit v2 plugin exposing DeepFilterNet3 speech enhancement to host audio applications (plugin code: Apache-2.0; upstream weights: Apache-2.0 OR MIT).
- [HushMic](https://github.com/Fovty/HushMic) - Linux real-time microphone noise-suppression frontend using a PipeWire filter chain and the DPDFNet LADSPA plugin, with a virtual microphone, watchdog recovery, and browser-based file cleaning.
- [PodcastPlugins](https://github.com/trummerschlunk/PodcastPlugins) - Open-source CLAP, VST, VST3, LV2 and AU speech-enhancement plugin bundle with per-track and master podcast processing.

### Audio Engineering > Real-time Audio Processing

- [RTNeural](https://github.com/jatinchowdhury18/RTNeural) - Lightweight C++ neural inference engine for real-time audio processing and plugins.
- [Neutone SDK](https://github.com/Neutone/neutone_sdk) - Open-source framework for deploying PyTorch neural audio models into real-time and offline DAW host plugins.
- [webrtc-audio-processing](https://github.com/alfatraining/webrtc-audio-processing) - WebRTC AudioProcessing (AEC/NS/AGC 3A) standalone library.
- [Lyra](https://github.com/google/lyra) - Google's ultra-low-bitrate speech codec for real-time voice communication and on-device usage.
- [Opus codec](https://github.com/xiph/opus) - Low-latency audio codec for VoIP/WebRTC real-time transmission.
- [tpt-dsp](https://github.com/tpt-solutions/tpt-dsp) - Rust DSP library for real-time audio graphs, with effects, dynamics, and WebAssembly support.
- [Codec 2](https://github.com/drowe67/codec2) - LGPL-2.1 open-source speech codec for communications-quality voice between 700 and 3200 bit/s, still actively developed and deployed in the FreeDV HF radio system.
- [CamillaDSP](https://github.com/HEnquist/camilladsp) - Rust real-time DSP engine that processes audio in fixed-size chunks through a YAML-configured IIR/FIR filter pipeline, usable for microphone-path EQ and room correction; dual-licensed GPL-3.0 / MPL-2.0.
- [fast-dpdfnet](https://github.com/suyash-singh101/fast-dpdfnet) - CPU-optimized drop-in DPDFNet speech denoising runtime with offline ONNX graph optimizations, chunked streaming and INT8 weights.

### Audio Engineering > Watermarking & Anti-Spoofing

- [AudioSeal](https://github.com/facebookresearch/audioseal) - Meta's localized watermarking for AI-generated speech, detecting watermarked segments at sample level (MIT).
- [WavMark](https://github.com/wavmark/wavmark) - Neural audio watermarking tool robust to noise, MP3 compression, filtering, and speed changes (MIT).
- [SilentCipher](https://github.com/sony/silentcipher) - Sony's deep audio watermarking for 16 kHz and 44.1 kHz audio, installable from PyPI (MIT).
- [Perth](https://github.com/resemble-ai/Perth) - Resemble AI's Python library and CLI for embedding and detecting imperceptible audio watermarks (MIT).
- [AASIST](https://github.com/clovaai/aasist) - Official spectro-temporal graph attention network for audio anti-spoofing, a common ASVspoof baseline (MIT).
- [SSL_Anti-spoofing](https://github.com/TakHemlata/SSL_Anti-spoofing) - Wav2vec 2.0 front end with AASIST back end and data augmentation for spoofing and deepfake detection (MIT).
- [deepfake-whisper-features](https://github.com/piotrkawa/deepfake-whisper-features) - Audio deepfake detection using Whisper encoder features, from the Interspeech 2023 paper (MIT).
- [AntiDeepfake](https://github.com/nii-yamagishilab/AntiDeepfake) - Yamagishi Lab project for SSL-based speech deepfake detection, including training/evaluation code under BSD-3-Clause and published checkpoints under CC BY-NC-SA 4.0 archived on Zenodo.
- [audiowmark](https://github.com/swesterfeld/audiowmark) - C++ audio watermarking library and CLI that embeds a 128-bit message and decodes it blindly, remaining readable after MP3/OGG re-encoding.
- [AudioMarkBench](https://github.com/mileskuo42/AudioMarkBench) - Benchmark harness for audio-watermark robustness under black-box adversarial attacks, bundling attack implementations and the audio sets used for evaluation.
- [SA-toolkit](https://github.com/deep-privacy/SA-toolkit) - PyTorch toolkit that assembles speaker-anonymization pipelines from building blocks (speaker embedding, ASR, TTS) and ships an anonymize CLI, TorchScript-ready models, a Colab notebook and a Gradio demo (Apache-2.0).
- [Speaker Anonymization Pipeline (DigitalPhonetics)](https://github.com/DigitalPhonetics/speaker-anonymization) - GPL-3.0 anonymization pipeline that hides speaker identity by chaining Whisper-large-v3 ASR with the IMS-Toucan TTS stack, with pretrained components fetched from IMS-Toucan v2.5 release assets and a multilingual configuration variant.
- [VoicePrivacy Challenge 2026](https://github.com/Voice-Privacy-Challenge/Voice-Privacy-Challenge-2026) - GPL-3.0 baseline recipe for the VoicePrivacy Challenge 2026, providing per-track anonymization systems, download scripts for models and trial data, and the official anonymization evaluation code last updated 2026-09-01.
- [PartialSpoof](https://github.com/nii-yamagishilab/PartialSpoof) - Partially spoofed speech database (CC BY 4.0 on Zenodo) paired with a BSD-3-Clause countermeasure baseline that adds SegmentEER and RangeEER metrics for segment-level spoofing localisation.
- [VeriSpoof](https://github.com/swagshaw/VeriSpoof) - Unified audio LLM for speech deepfake forensics that goes beyond binary real/fake detection to identify generation systems and provide evidence.
- [FakeMark](https://github.com/nii-yamagishilab/fakemark) - Watermark-based deepfake speech attribution framework that embeds system-specific acoustic artifacts and uses an MMS-300M collaborator to identify the source generator (BSD-3-Clause code; CC BY 4.0 weights).
- [SafeEar](https://github.com/LetterLiGo/SafeEar) - ACM CCS 2024 official implementation of content privacy-preserving audio deepfake detection, using neural audio codecs to detect synthetic speech without exposing content; custom CC-BY-4.0 terms exclude third-party materials.
- [DeepFense](https://github.com/Yaselley/deepfense-framework) - Apache-2.0 modular framework for training and evaluating audio deepfake detection systems with configurable front ends, back ends, and pretrained models and datasets published on Hugging Face.
- [SpAnE](https://github.com/carlosfranzreb/spane) - MIT evaluation framework for speaker-anonymization systems with spoken-content and speaker-privacy metrics, integrated with VoicePrivacy Challenge workflows.
- [Deepfake-Eval-2024](https://huggingface.co/datasets/nuriachandra/Deepfake-Eval-2024) - Manually labeled in-the-wild multimodal deepfake benchmark with 44 hours of video, 56.5 hours of audio, and 1,975 images from 88 websites in 52 languages to evaluate real-world detection across lipsync, faceswap, and diffusion manipulations; dataset is CC-BY-SA-4.0 with manual gating restricted to evaluation only (training prohibited), and no evaluation code or weights are released.

## Datasets & Benchmarks

### Datasets & Benchmarks > Speech Datasets

- [Emilia Dataset](https://huggingface.co/datasets/amphion/Emilia-Dataset) - Large-scale multilingual speech generation dataset (6 languages, 101k+ hours) with Emilia-Pipe preprocessing; access is gated, and the dataset card CC BY 4.0 metadata conflicts with documentation describing CC BY-NC 4.0.
- [LibriSpeech](https://www.openslr.org/12) - English ASR corpus (paired speech-text) commonly used for training and evaluation.
- [Common Voice](https://github.com/common-voice/common-voice) - Community-driven multilingual speech dataset.
- [FLEURS](https://huggingface.co/datasets/google/fleurs) - Multilingual speech dataset (many languages) for ASR evaluation.
- [IndicVoices](https://huggingface.co/datasets/ai4bharat/IndicVoices) - Read, extemporaneous, and conversational speech across 22 Indian languages (CC BY 4.0; access agreement required).
- [Multilingual LibriSpeech (MLS)](https://www.openslr.org/94) - Large-scale multilingual speech dataset for ASR.
- [VCTK Corpus](https://datashare.ed.ac.uk/handle/10283/3443) - English multi-speaker speech corpus with 110 speakers, diverse accents, and roughly 400 utterances per speaker, widely used in TTS and voice cloning.
- [VoxpopuliTTS](https://voxpopulitts.github.io/) - 30K-hour multilingual TTS-oriented corpus refined from VoxPopuli for zero-shot speech generation and related synthesis tasks.
- [AISHELL-1](https://www.openslr.org/33) - Mandarin speech corpus for ASR.
- [ASCEND](https://huggingface.co/datasets/CAiRE/ASCEND) - Chinese–English conversational speech collected in Hong Kong, with 10.62 hours total including code-switching (data: CC BY-SA 4.0).
- [CS-Dialogue](https://huggingface.co/datasets/BAAI/CS-Dialogue) - 104 hours of spontaneous Mandarin–English conversations with full-length audio and transcripts (data: CC BY-NC-SA 4.0).
- [Kazakh Speech Corpus (KSC)](https://www.openslr.org/102) - Crowdsourced Kazakh read-speech corpus with about 332 hours of transcribed audio for ASR (CC BY 4.0).
- [GigaSpeech](https://github.com/SpeechColab/GigaSpeech) - Large-scale English speech corpus for ASR/SLU research.
- [AMI Meeting Corpus](https://groups.inf.ed.ac.uk/ami/corpus/) - 100-hour multimodal meeting corpus with close-talk and far-field audio plus rich meeting annotations.
- [Switchboard-1 Release 2](https://catalog.ldc.upenn.edu/LDC97S62) - Classic English conversational telephone-speech corpus of roughly 260 hours and about 2,400 calls, widely used for ASR and speaker research.
- [VoxKnesset](https://huggingface.co/datasets/ivrit-ai/VoxKnesset) - Longitudinal Hebrew parliamentary speech dataset with age and demographic metadata for speaker and speech modeling.
- [Samrómur Milljón](https://huggingface.co/datasets/language-and-voice-lab/samromur_milljon) - Icelandic read-speech corpus with roughly one million automatically verified utterances (CC BY 4.0).
- [GigaSpeech2](https://github.com/SpeechColab/GigaSpeech2) - Official large-scale multi-domain ASR corpus for low-resource languages with automated crawling and transcript refinement.
- [LEMAS](https://lemas-project.github.io/LEMAS-Project/) - 150K-hour multilingual audio suite with word-level timestamps for TTS, speech editing, and related generative speech tasks.
- [Swivuriso](https://huggingface.co/datasets/dsfsi-anv/za-african-next-voices) - Large-scale multilingual South African speech dataset targeting 3,000 hours across 7 languages for low-resource ASR research.
- [WAXAL](https://huggingface.co/datasets/google/WaxalNLP) - Open multilingual African speech corpus covering 27 languages with ASR and TTS subsets for low-resource speech research.
- [WenetSpeech-Chuan](https://github.com/ASLP-lab/WenetSpeech-Chuan) - Large-scale Sichuanese speech corpus with rich annotation and released ASR/TTS evaluation resources.
- [WenetSpeech-Formal](https://huggingface.co/datasets/TaurenMountain/WenetSpeech-Formal) - Chinese speech dataset with verbatim and LLM-assisted written-style transcripts for spoken-to-written normalization (CC BY 4.0 dataset).
- [WenetSpeech-Wu](https://github.com/ASLP-lab/WenetSpeech-Wu-Repo) - Large-scale Wu dialect speech corpus with multi-dimensional annotations, translations, emotion labels, and speaker metadata.
- [WenetSpeech-Yue](https://github.com/ASLP-lab/WenetSpeech-Yue) - Large-scale Cantonese speech corpus with rich annotations and released ASR/TTS benchmark resources.
- [SynParaSpeech](https://github.com/ShawnPi233/SynParaSpeech) - Paralinguistic speech dataset and synthesis pipeline with timestamped non-verbal event annotations for speech generation and understanding.
- [NaijaS2ST](https://huggingface.co/datasets/McGill-NLP/NaijaS2ST) - Multi-accent parallel speech translation benchmark pairing Hausa, Igbo, Yorùbá, and Nigerian Pidgin with English.
- [TamilEOT](https://huggingface.co/datasets/santhosh-005/tamil-eot) - Annotated turn boundaries from Tamil phone conversations for training semantic endpoint detectors (CC BY 4.0).
- [Google Speech Commands v2](https://huggingface.co/datasets/google/speech_commands) - Crowdsourced one-second English word clips and background noise for keyword spotting; select the v0.02 release (CC BY 4.0).
- [Multilingual Spoken Words Corpus](https://mlcommons.org/datasets/multilingual-spoken-words/) - Aligned spoken words in 50 languages for keyword spotting and spoken-term search (CC BY 4.0).
- [Zeroth-Korean](https://www.openslr.org/40) - Transcribed Korean speech with separate train and test sets, a lexicon, and a language model (CC BY 4.0).
- [VIVOS](https://zenodo.org/records/7068130) - Vietnamese read-speech corpus with separate training and test sets for ASR (CC BY-NC-SA 4.0; academic use).
- [LibriTTS-R](https://www.openslr.org/141) - Restored 24 kHz audio for the 585-hour multi-speaker English LibriTTS corpus, preserving its original utterances and texts (CC BY 4.0).
- [Casablanca](https://huggingface.co/datasets/UBC-NLP/Casablanca) - Transcribed ASR corpus spanning eight Arabic dialects with dialect and code-switching annotations (CC BY-NC-ND 4.0).
- [GTSinger](https://huggingface.co/datasets/GTSinger/GTSinger) - Multilingual singing corpus with music scores, paired speech, and phoneme-level labels for six singing techniques (CC BY-NC-SA 4.0).
- [EmiliaDuplex](https://huggingface.co/datasets/AmphionLive/EmiliaDuplex) - 55.8k-hour two-channel dialogue corpus for full-duplex speech models across ten languages.
- [DuplexChat](https://github.com/sarulab-speech/DuplexChat) - Bilingual Japanese-English two-speaker full-duplex dialogue corpus distributed as reconstruction metadata; source audio is not redistributed.
- [VoxConverse](https://github.com/joonson/voxconverse) - Audio-visual speaker-diarization dataset of over 50 hours of YouTube multispeaker clips with RTTM annotations (CC BY 4.0).
- [CN-Celeb](https://cnceleb.org/) - Multi-genre Chinese celebrity speaker-recognition corpus: 3,000 speakers, 600k+ utterances and 1,200+ hours across 11 genres, split into non-overlapping CN-Celeb1 (997 speakers) and CN-Celeb2 (1,996 speakers). Free for research institutes and individuals; commercial use is not permitted and copyright stays with the original media owners.
- [AliMeeting](https://www.openslr.org/119/) - 118.75-hour Mandarin meeting corpus released for the ICASSP 2022 M2MeT challenge: 8-channel far-field microphone array plus per-participant headsets, 212 train / 8 eval / 20 test sessions of 15-30 minutes with 2-4 speakers, and high-quality transcripts (CC BY-SA 4.0).
- [CHiME-6](https://www.openslr.org/150/) - English multi-channel far-field meeting data used in the CHiME-6 Challenge, derived from CHiME-5 with array synchronization errors fixed; train/dev/eval audio plus JSON transcriptions and session floorplans (CC BY-SA 4.0).
- [AISHELL-3](https://www.openslr.org/93/) - About 85 hours of Mandarin read speech from 218 native speakers (88,035 utterances) recorded for multi-speaker TTS, with gender and age-group metadata plus transcripts (Apache-2.0).
- [AISHELL-4](https://www.openslr.org/111/) - Real-recorded Mandarin conference corpus captured with 8-channel circular microphone arrays: 211 sessions, 4-8 speakers and 120 hours total, aimed at speech enhancement, separation, recognition and speaker diarization (CC BY-SA 4.0).
- [MUSAN](https://www.openslr.org/17/) - Music, speech and noise corpus widely used for augmentation and noise-robustness training of ASR, speaker and enhancement systems; distributed as a single 11 GB archive (CC BY 4.0).
- [LibriTTS](https://www.openslr.org/60/) - About 585 hours of 24 kHz English multi-speaker read speech derived from LibriSpeech audiobook material, split at sentence breaks with both original and normalized text for TTS research (CC BY 4.0).
- [Hi-Fi Multi-Speaker English TTS Dataset (Hi-Fi TTS)](https://www.openslr.org/109/) - Multi-speaker English TTS corpus built from LibriVox audiobooks and Project Gutenberg texts: about 291.6 hours from 10 speakers (at least 17 hours each) sampled at 44.1 kHz (CC BY 4.0).
- [CoVoST 2](https://huggingface.co/datasets/facebook/covost2) - Large-scale speech-to-text translation corpus built on Common Voice, covering 21 languages into English and English into 15 languages, about 2,880 hours from 78k speakers. License records disagree: the GitHub repository states CC0-1.0 while the Hugging Face dataset card metadata lists CC BY-NC 4.0, so confirm before commercial use.
- [WenetSpeech](https://github.com/wenet-e2e/WenetSpeech) - Multi-domain Mandarin corpus of 22,400 hours with 10,000+ hours of labelled speech from YouTube and podcasts, OCR/ASR-generated transcripts, and confidence labels; download requires a password request (CC BY 4.0).
- [NOTSOFAR-1](https://huggingface.co/datasets/microsoft/NOTSOFAR) - CHiME-8 NOTSOFAR-1 distant-meeting corpus of 315 meetings of about six minutes recorded in 30 conference rooms, distributed with multi-channel and single-channel dev sets under CC BY 4.0 alongside an MIT baseline system.
- [WenetSpeech4TTS](https://huggingface.co/datasets/Wenetspeech4TTS/WenetSpeech4TTS) - TTS-oriented 12,800-hour Mandarin corpus re-segmented, re-transcribed and quality-filtered from WenetSpeech, released as quality-tiered subsets with VALL-E and NaturalSpeech 2 baselines; the card's CC BY 4.0 metadata coexists with non-commercial terms of access.
- [MAGICDATA Mandarin Chinese Read Speech Corpus](https://www.openslr.org/68/) - 755 hours of scripted Mandarin read speech from 1,080 native speakers with transcription accuracy above 98%, packaged as train/dev/test plus speaker metadata under CC BY-NC-ND 4.0.
- [KeSpeech](https://github.com/KeSpeech/KeSpeech) - Mandarin plus eight Mandarin subdialects from 27,237 speakers (about 1,542 hours), distributed under a custom licence that is non-commercial, forbids redistribution and disallows adaptations.
- [Multilingual TEDx](https://www.openslr.org/100/) - TEDx talks in eight source languages aligned at sentence level to transcripts and target-language translations, with multi-way parallel dev/test sets for ASR and speech translation (CC BY-NC-ND 4.0).
- [VoxLingua107](https://cs.taltech.ee/staff/tanel.alumae/data/voxlingua107/) - 6,628 hours of automatically mined YouTube speech covering 107 languages for spoken language identification, with a separate 1,609-utterance dev set over 33 languages verified by volunteers.
- [VoxBlink2](https://voxblink2.github.io/) - About 10M annotated utterances from 110K+ in-the-wild speakers (project page reports roughly 16K hours) with an open-set speaker-identification benchmark; only YouTube links, timestamps and labels are redistributed.
- [CVSS (Massively Multilingual Speech-to-Speech Translation Corpus)](https://github.com/google-research-datasets/cvss) - Speech-to-speech translation corpus covering 21 languages to English, built from Common Voice and CoVoST 2 (repository archived; corpus remains available), with canonical-voice (CVSS-C) and voice-transferred (CVSS-T) targets of about 1,900 hours each, released under CC BY 4.0.
- [Europarl-ST](https://www.mllp.upv.es/europarl-st/) - European Parliament debates from 2008-2012 aligned across nine languages in 72 speech-translation directions, with a v1.1 release that adds Romanian, Polish, Dutch and a train-noisy set.
- [The People's Speech](https://huggingface.co/datasets/MLCommons/peoples_speech) - 30,000-hour English conversational speech corpus with existing transcripts, licensed for academic and commercial use under CC BY-SA with a CC BY subset.
- [SPGISpeech](https://huggingface.co/datasets/kensho/spgispeech) - 5,000 hours of professionally transcribed English earnings calls with fully formatted (cased and punctuated) transcripts, gated behind Kensho terms and free for non-commercial use.
- [ICSI Meeting Corpus](https://groups.inf.ed.ac.uk/ami/icsi/) - About 70 hours of multi-channel close-talking meeting recordings with orthographic transcripts plus dialog-act and speech-quality annotations, publicly released under CC BY 4.0.
- [AISHELL-2](https://www.aishelltech.com/aishell_2) - 1,000 hours of clean Mandarin read speech recorded on iOS, plus Android and microphone dev/test channels, released free for academic use with an industrial ASR recipe.
- [EasyCall](https://huggingface.co/datasets/changelinglab/easycall-dysarthria) - Italian command-speech corpus of 16,683 recordings from 21 healthy and 26 dysarthric speakers, with severity labels from a neurologist assessment, distributed under CC BY-NC 2.0 (2026-01-26).
- [LJ Speech Dataset](https://keithito.com/LJ-Speech-Dataset/) - Public-domain English single-speaker TTS corpus with 13,100 clips and about 24 hours of read speech plus transcripts (public domain in the United States).
- [THCHS-30](https://www.openslr.org/18) - Mandarin read-speech corpus from Tsinghua CSLT with about 30 hours of audio and transcripts; OpenSLR lists Apache-2.0 and the release is framed for research.
- [ST-CMDS](https://www.openslr.org/38) - Mandarin corpus with 855 speakers and 102,600 utterances released for non-commercial use under CC BY-NC-ND 4.0.
- [JSUT](https://sites.google.com/site/shinnosuketakamichi/publication/jsut) - Single-speaker Japanese TTS corpus of about 10 hours; audio is limited to research and personal use with separate commercial contact, while text components carry their own terms.
- [JVS Corpus](https://sites.google.com/site/shinnosuketakamichi/research-topics/jvs_corpus) - Japanese multi-speaker corpus of about 30 hours from 100 professional speakers, covering normal, whisper, and falsetto styles; audio and text have separate terms.
- [Primewords Chinese Corpus Set 1](https://www.openslr.org/47) - 100 hours of Mandarin read speech with transcripts, released by Shanghai Primewords under CC BY-NC-ND 4.0.
- [YODAS v3](https://huggingface.co/datasets/espnet/yodas3.1) - Web-crawled multilingual speech corpus with over 1.1 million hours of high-bandwidth stereophonic audio, metadata, and transcripts across more than 100 languages.
- [VoxCanvas-41M](https://huggingface.co/datasets/zkniu/VoxCanvas) - Bilingual Chinese–English corpus of about 41 million instruction-based speech-editing pairs covering content edits and paralinguistic vocal edits.
- [TAGARELA](https://huggingface.co/datasets/freds0/TAGARELA) - Portuguese podcast speech dataset with 8,972 hours of Brazilian and European Portuguese audio, including an ASR subset and a clean TTS subset.
- [AffectSpeech](https://github.com/jeremychee4/AffectSpeech) - English emotional speech dataset with 253,799 utterances and 1.52 million fine-grained textual descriptions for speech emotion captioning and emotional TTS.
- [OMPAL Corpus](https://github.com/phantomhsieh/OMPAL-corpus) - Mandarin pronunciation-assessment corpus of 1,850 utterances from 49 speakers (82 native and 1,768 French-L1 learner recordings), with expert word-level accuracy, fluency and prosody annotations (CC BY 4.0).
- [Granary-v2](https://huggingface.co/datasets/nvidia/Granary-v2) - Manifest-only speech dataset with labels for 419,974 hours across 48 languages and 16 source corpora, providing normalized transcripts, ITN, captions, code-switched text, speech-QA, and translation targets.
- [CVSS-X](https://huggingface.co/datasets/lgris/CVSS-X) - Multilingual synthetic speech-to-speech translation dataset spanning 28 languages and more than 16,000 hours, released for non-commercial research under CC-BY-NC-4.0.
- [EmoTa](https://huggingface.co/datasets/aaivu-labs/EmoTa) - Tamil emotional speech corpus with 936 utterances from 22 speakers and 9 emotion and 19 semantic labels, available through gated access under an academic/commercial license.
- [KasaSpeech](https://huggingface.co/datasets/Kennethdot/Ghana_English-Twi_Code-switching_Speech) - English-Twi code-switching speech corpus with 54,855 manually transcribed recordings (95.58 hours) for ASR, TTS and multilingual speech research (Apache-2.0).
- [Korean-Japanese Code-Switching Speech](https://huggingface.co/datasets/thetaone-ai/Korean-Japanese-Code-Switching-Speech) - Small Korean-Japanese code-switching ASR evaluation set with 450 utterances and sentence-level transcriptions (Apache-2.0).
- [Zambia Multilingual ASR Dataset](https://huggingface.co/datasets/buumba641/Zambia-MultiLingual-ASR-Dataset) - Community-curated speech corpus for Bemba, Nyanja and Tonga from the ZamVoice project, combining benchmark recordings with growing real-world speech (CC-BY-4.0).
- [AV-Deepfake1M](https://github.com/ControlNet/AV-Deepfake1M) - Large-scale audio-visual deepfake video benchmark (ACM MM 2024) with more than 1M videos and temporal localization annotations; dataset access requires a signed EULA and is non-commercial.
- [Open Yap 1K](https://huggingface.co/datasets/TheAgenticDataCompany/open-yap-1k) - 1,000-hour dual-channel English full-duplex conversation corpus recorded at 48 kHz; the public Hugging Face sample provides 8.92 hours and 16 conversations under CC-BY-4.0, while the full corpus is available on request under the Open Yap 1K Data Use Agreement.
- [WorldSpeech](https://huggingface.co/datasets/disco-eth/WorldSpeech) - 65,072-hour multilingual ASR corpus with human transcripts across 88 languages and 127 language-region variants at 24 kHz, sourced from parliaments, broadcasters, public-domain audiobooks, and international institutions; CC-BY-NC-4.0.
- [GigaSpeech 3](https://huggingface.co/datasets/speechcolab/gigaspeech3) - 39,000-hour weakly transcribed Arabic ASR corpus with about 10 million segments across Algerian, Egyptian, Iraqi, Saudi, and Syrian dialects; released under research-only terms.
- [Basis Global Emotions](https://huggingface.co/datasets/basis-ai/basis-global-emotions) - 525-hour multilingual expressive speech dataset with 137,696 recordings, 54,575 series, 10,420 speakers, and 108 locales; paired with emotion or delivery-direction instructions and available through manually gated access under the Basis Data License 1.0.
- [ParaSpeechCaps](https://huggingface.co/datasets/ajd12342/paraspeechcaps) - Large-scale style-caption annotation resource for speech with 59 speaker-level and situational tags across 282 human-labeled and 2,427 automatically annotated training hours; annotations only, no source audio, under CC-BY-NC-SA-4.0.
- [AppTek Call-Center Dialogues](https://huggingface.co/datasets/apptek-com/apptek_callcenter_dialogues) - 128.6-hour long-form English call-center corpus spanning 14 accent groups and 16 service domains, with split-channel audio annotated for ASR and speaker diarization; licensed CC-BY-SA-4.0.
- [DongLaoAudio Vi-En 2000h](https://huggingface.co/datasets/DongLao/DongLaoAudio-Vi-En-2000h) - Approximately 2,009-hour synthetic Vietnamese-English code-switching speech dataset covering 4,690 voices and 24 kHz FLAC audio; released under CC-BY-4.0.
- [Kazakh Speech Dataset](https://huggingface.co/datasets/Flamme-VRM/kazakh-speech-dataset) - Crowdsourced Kazakh ASR corpus of roughly 726 hours in 16 kHz FLAC, derived from the KSC2 corpus; dataset card declares CC-BY-4.0.
- [Latin-Audio](https://huggingface.co/datasets/Ken-Z/Latin-Audio) - Vox Classica Classical Latin speech-text dataset containing roughly 73 hours of audio and transcriptions in Parquet format, sourced from DCC, Nuntii Latini, and LibriVox Latin audio collections; licensed CC-BY-4.0.
- [Svarah](https://huggingface.co/datasets/ai4bharat/Svarah) - 9.6-hour transcribed Indian-accented English benchmark with 117 speakers across 65 districts in 19 states, covering read and spontaneous conversational speech; dataset is CC BY 4.0 with gated access, and the AI4Bharat/Svarah repository provides evaluation scripts.
- [MultiMed](https://huggingface.co/datasets/leduckhai/MultiMed) - Multilingual medical speech-recognition dataset covering Vietnamese, English, German, French, and Mandarin Chinese across accents and clinical recording conditions, with baselines and released checkpoints (MIT data and weights; repository code has no declared license).
- [VietMed](https://huggingface.co/datasets/leduckhai/VietMed) - Vietnamese medical ASR dataset and benchmark with labeled speech, unlabeled medical and general-domain speech, ICD-10 and speaker metadata, and updated audio-transcript alignments; the dataset card declares MIT, while code and checkpoint terms are not declared.
- [Eka Medical ASR Evaluation Dataset](https://huggingface.co/datasets/ekacare/eka-medical-asr-evaluation-dataset) - Public 3,939-clip medical ASR evaluation set with 3,619 English and 320 Hindi recordings covering isolated medication and condition names, dictated medical sentences, and unscripted conversations, with medical entity annotations and public leaderboard comparisons; data is MIT.
- [NE-MultiSpeech](https://huggingface.co/datasets/MWirelabs/northeastbench-speech) - Community-sourced speech corpus, eight-language ASR benchmark, and Whisper-medium-derived model for Northeast Indian languages including Khasi, Garo, Mizo, Nagamese, Kokborok, Assamese, Chakma, and Wancho; benchmark, gated corpus, and model weights are CC-BY-4.0.
- [VoxTubeS](https://huggingface.co/datasets/nii-yamagishilab/VoxTubeS) - Manually gated privacy benchmark of seven speaker-anonymized English speech variants derived from 1.29 million VoxTube utterances, with resources for studying unlinkability, conversation-level linkage, speaker verification, linguistic consistency, and fairness; dataset is CC-BY-NC-SA-4.0, and anonymization code and model weights are not released.
- [MGhana-ST](https://huggingface.co/datasets/adwumatech-ai/mghana-st) - CC-BY-4.0 low-resource Ghanaian speech-to-English translation dataset pairing audio in Ga, Twi (Akuapem and Asante), Ewe, and Fante with native-speaker translations made directly from audio, plus verbal and non-verbal event annotations.

### Datasets & Benchmarks > Separation/Enhancement Datasets

- [DNS Challenge](https://github.com/microsoft/DNS-Challenge) - Deep Noise Suppression challenge dataset for speech enhancement benchmarking.
- [AEC Challenge](https://github.com/microsoft/AEC-Challenge) - Official acoustic echo cancellation challenge datasets with real and synthetic recordings from thousands of devices, speakers, and environments.
- [Clarity Enhancement Challenge (CEC)](https://claritychallenge.org/docs/cec3/cec3_intro) - Official hearing-aid speech enhancement challenge series with downloadable datasets, real/simulated scenes, and intelligibility/quality-oriented evaluation tracks.
- [WHAM! / WHAMR!](http://wham.whisper.ai/) - Canonical noisy and reverberant speech separation datasets extending WSJ0-2mix with real ambient noise and room effects.
- [VoiceBank + DEMAND (VBD)](https://datashare.ed.ac.uk/handle/10283/2791) - Classic paired clean/noisy dataset widely used for speech enhancement.
- [LibriCSS](https://github.com/chenzhuo1011/libri_css) - Continuous speech separation benchmark and evaluation pipeline for long-form overlapping far-field LibriSpeech-based recordings.
- [RIR-Mega-Speech](https://huggingface.co/datasets/mandipgoswami/rir-mega-speech) - Reverberant speech corpus with per-file acoustic metadata for robust ASR and dereverberation evaluation.
- [URGENT 2026 Track 1](https://huggingface.co/datasets/lichenda/urgent26_track1_universal_se) - Pre-simulated universal speech enhancement training and validation set for the ICASSP 2026 URGENT challenge.
- [LibriMix](https://github.com/JorisCos/LibriMix) - Open-source speech separation dataset built from LibriSpeech and WHAM noise for noisy two-speaker and three-speaker mixtures.
- [MUSDB18](https://sigsep.github.io/datasets/musdb.html) - Music source separation benchmark dataset (vocals/accompaniment, etc.).
- [Treble10-Speech](https://huggingface.co/datasets/treble-technologies/Treble10-Speech) - Far-field speech recordings rendered with simulated room acoustics, available in mono and six-channel versions (CC BY 4.0 audio).

### Datasets & Benchmarks > Evaluation Metrics

- [MultiTalkBench](https://huggingface.co/datasets/MultiTalk/MultiTalkBench) - Benchmark for long English and Chinese spoken conversations, including addressee selection and turn-taking in multi-party settings (CC BY-SA 4.0 data).
- [LibriSpeech-Real-QA](https://huggingface.co/datasets/light1726/librispeech-realtime-qa) - LibriSpeech-derived benchmark for detecting target words and responding before the audio stream ends (audio and annotations: CC BY 4.0).
- [HearInContext](https://huggingface.co/datasets/OPPOer/HearInContext) - Mandarin and English ASR benchmark that pairs the same synthetic speech with contexts implying different homophones (new contributions: Apache-2.0; source materials retain their terms).
- [DAI-ASR-I18N](https://huggingface.co/datasets/davidai-labs/DAI-ASR-I18N) - Transcription and speaker diarization benchmark for two-speaker conversations in 21 languages; dual-channel audio requires access approval under a custom data-use agreement.
- [SUPERB](https://superbbenchmark.github.io/) - Benchmark suite for evaluating self-supervised speech representations across tasks.
- [HEAR Benchmark](https://hearbenchmark.com/) - Benchmark suite for evaluating audio representations across downstream tasks.
- [SpeechEval](https://huggingface.co/datasets/Hui519/SpeechEval) - Large-scale multilingual benchmark for interpretable speech quality evaluation, pairwise comparison, improvement suggestion, and deepfake detection.
- [MCL-MLAAD](https://github.com/xuanxixi/Multilingual-Source-Tracing) - Multilingual speech deepfake source-tracing benchmark covering mono- and cross-lingual protocols across six languages.
- [IndicSynth](https://github.com/vdivyas/IndicSynth) - Large-scale synthetic speech dataset for multilingual deepfake detection and anti-spoofing research across 12 low-resource Indian languages.
- [XMAD-Bench](https://github.com/ristea/xmad-bench) - Cross-domain multilingual audio deepfake benchmark with distinct speakers, generators, and real-source splits for in-the-wild robustness testing.
- [ASVspoof](https://www.asvspoof.org/) - Canonical anti-spoofing benchmark and evaluation protocol for speech deepfake detection and spoofing-aware speaker verification, with official baselines and scoring packages.
- [TidyVoice 2026 Challenge](https://tidyvoice2026.github.io/) - Interspeech 2026 cross-lingual speaker verification benchmark built on the multilingual TidyVoiceX dataset, with public protocols, baselines, and leaderboard.
- [UltraEval-Audio](https://github.com/OpenBMB/UltraEval-Audio) - Unified evaluation framework for speech understanding and generation models across 34+ benchmarks.
- [CV3-Eval](https://github.com/QwenAudio/CV3-Eval) - Open benchmark and evaluation toolkit for zero-shot speech synthesis in the wild, covering multilingual, cross-lingual, and emotion cloning settings.
- [Open ASR Leaderboard](https://github.com/huggingface/open_asr_leaderboard) - Reproducible ASR benchmark and leaderboard covering English short-form, long-form, and multilingual tracks with standardized WER and RTFx evaluation.
- [Open TTS Leaderboard](https://github.com/huggingface/open-tts-leaderboard) - Reproducible TTS evaluation scripts for intelligibility, generation speed, and streaming latency across benchmark datasets.
- [FA-Bench](https://github.com/olewave/fa-bench) - Benchmark for word and phoneme timestamp accuracy in clean and noisy speech; requires separately obtained TIMIT and Buckeye corpora.
- [JiWER](https://github.com/jitsi/jiwer) - Lightweight Python toolkit for ASR error metrics including WER, MER, WIL, WIP, and CER with fast minimum-edit-distance computation.
- [MeetEval](https://github.com/fgnt/meeteval) - Meeting transcription evaluation toolkit covering cpWER, ORC WER, MIMO WER, time-constrained variants, and DER wrappers.
- [pyannote.metrics](https://github.com/pyannote/pyannote-metrics) - Toolkit for reproducible evaluation, diagnostics, and error analysis of speaker diarization systems across detection, segmentation, and diarization tasks.
- [DIHARD Challenge](https://dihardchallenge.github.io/dihard3/) - Canonical hard-domain speaker diarization benchmark series with multi-domain audio, standardized scoring, and shared-task leaderboards.
- [VocalBench](https://github.com/SJTU-OmniAgent/VocalBench) - Benchmark for vocal conversational abilities covering semantics, acoustics, chat quality, robustness, and latency.
- [MMSU](https://huggingface.co/datasets/ddwang2000/MMSU) - Multitask spoken language understanding and reasoning benchmark with 47 tasks across 17 speech datasets, covering instruction following, knowledge, reasoning, safety, and emotion recognition.
- [VoiceBench](https://github.com/MatthewCYM/VoiceBench) - Comprehensive benchmark for evaluating LLM-based voice assistants.
- [VoiceAssistant-Eval](https://github.com/mathllm/VoiceAssistant-Eval) - Benchmark and evaluation code for voice assistants across listening, speaking, and viewing.
- [VoiceAgentBench](https://huggingface.co/datasets/krutrim-ai-labs/VoiceAgentBench) - Agentic voice assistant benchmark for multilingual spoken tool use, multi-turn workflows, and safety-critical requests.
- [VoxEval](https://huggingface.co/datasets/qqjz/VoxEval) - Speech-only knowledge benchmark for end-to-end spoken language models, with spoken QA, spoken math reasoning, public data, and released evaluation code.
- [WildSpeech-Bench](https://huggingface.co/datasets/tencent/WildSpeech-Bench) - In-the-wild benchmark for end-to-end speech LLMs with real conversational audio, speech-specific phenomena, and query-aware evaluation.
- [LongSpeech](https://huggingface.co/datasets/ATH-MaaS/Marco_Longspeech) - Multi-task long-form speech benchmark with 100k+ roughly 10-minute audios spanning ASR, translation, summarization, QA, speaker counting, and language understanding.
- [MTalk-Bench](https://huggingface.co/datasets/FreedomIntelligence/MTalk-Bench) - Multi-turn speech-to-speech benchmark spanning semantic, paralinguistic, and ambient-sound abilities with arena and rubric evaluation.
- [EchoMind](https://huggingface.co/datasets/hlt-cuhksz/EchoMind) - Multi-level benchmark for empathetic speech LMs linking content understanding, vocal-cue perception, reasoning, and response generation.
- [PARSA-Bench](https://huggingface.co/datasets/MohammadJRanjbar/PARSA-Bench) - Persian audio-language benchmark spanning 16 tasks across speech understanding, paralinguistics, and culturally grounded audio reasoning.
- [SpeechParaling-Bench](https://speechparaling-bench.github.io/) - Bilingual benchmark for paralinguistic-aware speech generation covering 100+ features, dynamic control, and situational adaptation.
- [HumDial Challenge](https://aslp-lab.github.io/HumDial-Challenge/) - Human-like spoken dialogue benchmark covering emotional intelligence and full-duplex interaction on authentic conversations.
- [Full-Duplex-Bench-v3](https://daniellin94144.github.io/FDB-v3-demo/) - Benchmark for full-duplex voice agents under real-world disfluency and multi-step tool use with real human audio.
- [WearVox](https://github.com/facebookresearch/WearVox) - Egocentric multichannel voice assistant benchmark for wearable scenarios such as AI glasses.
- [CS3-Bench](https://huggingface.co/datasets/VocalNet/CS3-Bench) - Benchmark for Mandarin-English code-switching speech-to-speech systems spanning knowledge QA and open-ended conversation.
- [ContextASR-Bench](https://huggingface.co/datasets/MrSupW/ContextASR-Bench) - Large-scale contextual ASR benchmark targeting named-entity recognition and domain-aware transcription with structured context signals.
- [Voxlect](https://github.com/tiantiaf0627/voxlect) - Global dialect and regional-language benchmark for speech foundation models built on 30 public corpora across major speech varieties.
- [SimbaBench](https://huggingface.co/datasets/UBC-NLP/SimbaBench_dataset) - Large-scale African speech benchmark covering 61 languages across ASR, TTS, and spoken language identification tasks.
- [NADI 2025](https://nadi.dlnlp.ai/2025/index.html) - Official multidialectal Arabic speech processing shared task covering dialect identification, ASR, and spoken-dialect diacritization restoration.
- [Bambara ASR Benchmark](https://huggingface.co/datasets/MALIBA-AI/bambara-asr-benchmark) - Standardized Bambara ASR benchmark with a public leaderboard for controlled evaluation on formal constitutional speech.
- [NV-Bench](https://huggingface.co/datasets/CharlesNi/NV-Bench) - Benchmark for expressive TTS with paired human reference audio, 14 nonverbal vocalization categories, and controllability/fidelity evaluation.
- [InstructTTSEval](https://huggingface.co/datasets/CaasiHUANG/InstructTTSEval) - Benchmark for instruction-following TTS with 6k English/Chinese test cases covering acoustic parameters, descriptive styles, and role-play prompts.
- [TTS General Benchmark](https://huggingface.co/datasets/sarvamai/tts-general-benchmark) - Multilingual TTS benchmark across 11 Indian languages with high-quality and telephony evaluation subsets.
- [TTS Robustness Benchmark](https://huggingface.co/datasets/sarvamai/tts-robustness-benchmark) - Stress-test benchmark for multilingual TTS robustness covering numerics, abbreviations, code-mixing, named entities, URLs, and other hard cases.
- [TTSDS2](https://github.com/ttsds/ttsds) - Continually updated multilingual TTS benchmark and evaluation pipeline with subjective ratings, leakage-resistant test sets, and human-quality scoring.
- [VoiceMOS Challenge](https://sites.google.com/view/voicemos-challenge/) - Official benchmark series for automatic MOS prediction on synthesized speech, with shared-task tracks and evaluation protocols for speech quality assessment.
- [WenetSpeech-Wu-Bench](https://huggingface.co/datasets/ASLP-lab/WenetSpeech-Wu-Bench) - Benchmark for Wu dialect ASR, AST, speaker traits, emotion recognition, TTS, and instruction-following TTS.
- [GigaSpeechBench](https://huggingface.co/datasets/speechcolab/GigaSpeechBench) - Human-annotated multilingual ASR and speech translation benchmark with 54 test subsets, covering dialects, accents, specialist domains, and speech from older adults and children (CC BY 4.0 dataset).
- [Puno Quechua ASR benchmark](https://github.com/QuechuaBase/asr-puno-quechua) - Reproducible ASR splits and evaluation for Puno Quechua read and spontaneous speech; Common Voice audio is obtained separately.
- [Whisper-RIR-Mega](https://huggingface.co/datasets/mandipgoswami/whisper-rirmega-bench) - Paired clean-reverberant benchmark for measuring Whisper-style ASR robustness across room acoustics.
- [UTMOS22](https://github.com/sarulab-speech/UTMOS22) - SSL-based MOS prediction system widely used as an automatic naturalness metric for TTS.
- [SpeechMOS](https://github.com/tarepan/SpeechMOS) - Easy-to-use torch.hub wrappers for speech MOS predictors such as UTMOS.
- [OpenSTBench](https://github.com/sjtuayj/OpenSTBench) - Evaluation toolkit for offline and streaming speech translation across translation quality, speech quality, and latency.
- [OmniSTEval](https://github.com/pe-trik/OmniSTEval) - Evaluates simultaneous speech translation on short and long recordings, resegmenting long outputs to score translation quality and latency.
- [voicetest](https://github.com/voicetestdev/voicetest) - CLI for scenario-based voice-agent regression tests with agent imports, simulated conversations, and optional audio checks.
- [Duplex-MPE](https://huggingface.co/datasets/ChengqianMa/Duplex-MPE) - Evaluates when full-duplex voice assistants answer, stay silent, or stop talking in paired synthetic English multi-party conversations.
- [BenchmarkSTT](https://github.com/ebu/benchmarkstt) - EBU command-line toolkit for comparing speech transcripts using configurable normalization, word error rate, and visual diffs.
- [VoxMem](https://github.com/swagshaw/voxmem) - Benchmark for cross-session spoken conversation memory, covering what was said, who spoke, vocal cues, and environmental sounds.
- [LiveKit eot-bench](https://github.com/livekit/eot-bench) - Benchmark using real pauses in human–agent conversations across 14 languages to compare endpointing latency and premature cutoffs.
- [PASQA](https://huggingface.co/ly-corporation/PASQA) - Speech quality prediction model focused on pitch-accent correctness in synthesized Japanese speech.
- [EdAcc](https://groups.inf.ed.ac.uk/edacc/) - Paired English conversations with a wide range of international accents and accompanying ASR evaluation scripts.
- [dscore](https://github.com/nryant/dscore) - Reference diarization scoring suite that computes diarization error rate (DER) and Jaccard error rate (JER) from RTTM reference and hypothesis files, including optimal speaker mapping (BSD-2-Clause).
- [sacreBLEU](https://github.com/mjpost/sacrebleu) - Reproducible BLEU implementation with standard tokenizers and built-in test-set handling, widely used as the scoring layer for speech translation, captioning and other text-generation evaluations (Apache-2.0).
- [MIVAS Bench](https://github.com/bluejay-ai-dev/mivas-bench) - MIT-licensed benchmark that runs speech-to-speech models inside multi-agent industry workflows for healthcare, legal services and customer support, scoring tool use, handoff paths and final database state with deterministic verifiers.
- [AudioBench](https://github.com/AudioLLMs/AudioBench) - Benchmark harness for audio LLMs covering speech, audio-scene and voice understanding over 50+ datasets with a public leaderboard; its source code is CC BY-NC (non-commercial) and each dataset keeps its own terms.
- [NVIDIA NeMo Voice Agent](https://github.com/NVIDIA-NeMo/labs-Voice-Agent) - Apache-2.0 NVIDIA NeMo framework that runs a WebSocket voice agent on Nemotron and other open models (streaming ASR, end-of-utterance detection, TTS, diarization) and ships a voice-agent evaluation harness with 328 scenarios across four benchmark suites (eva_airline, tau2_airline, tau2_retail, tau2_telecom).
- [AIR-Bench](https://github.com/OFA-Sys/AIR-Bench) - Audio instruction benchmark for large audio-language models with 19 foundation tasks (~19k single-choice items) and 2k open-ended chat instances scored by a GPT-4-based judge; code released under Apache-2.0.
- [Dynamic-SUPERB](https://github.com/dynamic-superb/dynamic-superb) - Collaboratively expanding instruction-based benchmark for universal spoken language models, organised in phases (Phase-2 covers 180 tasks) and open to community-contributed tasks.
- [Higgs-Multilingual-Eval](https://huggingface.co/datasets/bosonai/Higgs-Multilingual-Eval) - Open TTS benchmark for zero-shot voice cloning across 110 languages and more than 8,000 speakers: 100 evaluation items per language with a 16 kHz reference clip, transcript and distinct target text sourced from 13 public corpora. Evaluation code is Apache-2.0 and the dataset is CC-BY-SA-4.0.
- [μ-Bench](https://huggingface.co/datasets/linqihao/mu-bench) - Closed-loop full-duplex multi-user voice-agent benchmark with simulated participants holding isolated goals, knowledge and permissions: 100 scenarios across 20 domains and 800 baseline cases, scored with session-level Joint Task Success, Pure JTS and ATC diagnostics. Released with simulator/runner, case data, reference audio, system adapters and judges; code and authored benchmark content are Apache-2.0.
- [FMSU-Bench](https://github.com/ASLP-lab/FMSU-Bench) - Fine-grained multi-dimensional speech-understanding data pipeline, benchmark and FM-Speech model built on Qwen3-Omni, released with code, weights and dataset (Apache-2.0).
- [SoulX-Singer-Eval](https://github.com/Soul-AILab/SoulX-Singer-Eval) - Evaluation suite for zero-shot singing voice synthesis covering aesthetic quality, signal quality, pronunciation, speaker similarity and melodic precision, with MOS predictors and MCD metrics (Apache-2.0 code; CC BY-NC 4.0 dataset).
- [tts-bench](https://github.com/5uck1ess/tts-bench) - Local TTS benchmark measuring time to first audio, real-time factor, memory, WER, similarity and listener preference across 109 models on CPU, CUDA and Apple Silicon (MIT code; each TTS model has separate terms).
- [HiKE](https://github.com/ThetaOne-AI/HiKE) - Korean-English code-switching ASR benchmark with 1,121 test utterances and hierarchical phrase- and sentence-level evaluation metrics (Apache-2.0).
- [MSEB Simple Voice Questions (MSEB SVQ)](https://huggingface.co/datasets/google/mseb_svq) - Evaluation set of short audio questions across 26 locales, 17 languages, and multiple acoustic conditions for the Massive Sound Embedding Benchmark, covering audio QA, retrieval, classification, and clustering tasks.
- [AU-Harness](https://github.com/ServiceNow/AU-Harness) - Open-source toolkit for efficient, unified evaluation of audio LLMs across tasks and inference backends.
- [Nanori](https://huggingface.co/datasets/fishaudio/nanori) - Japanese TTS evaluation benchmark of 777 sentences targeting proper-noun pronunciation across place names, drug names, and company names, with Apache-2.0 evaluation code and CC-BY-4.0 data.
- [Yomiwake](https://huggingface.co/datasets/fishaudio/yomiwake) - Contextual Japanese TTS reading benchmark with 500 scored sentences across Japanese, Spanish, and English, containing 577 number and abbreviation spans; evaluation code is Apache-2.0 and data is CC-BY-4.0.
- [VoxSafeBench](https://github.com/AmphionTeam/VoxSafeBench) - Two-tier benchmark evaluating social alignment of speech language models across safety, fairness, and privacy, covering content-centric and audio-conditioned risks; repository code and gated dataset are Apache-2.0.
- [Codec-SUPERB](https://github.com/voidful/Codec-SUPERB) - Benchmark and Python toolkit for evaluating neural sound codecs across speech, audio, and music tasks with standardized datasets and leaderboards; the README declares MIT code, but no root LICENSE file is present at the checked commit, and bundled codecs and datasets keep separate terms.
- [SpeechJudge](https://github.com/AmphionTeam/SpeechJudge) - Speech naturalness evaluation suite with 99K human preference pairs, a benchmark, and Qwen2.5-Omni-based generative reward models for comparing zero-shot TTS outputs; weights and data are CC BY-NC 4.0 (data gated), with no declared code license.
- [MTR-DuplexBench](https://github.com/ZhangHe0918/MTR-DuplexBench) - Multi-round full-duplex spoken dialogue benchmark covering dialogue quality, conversational features, instruction following, and safety; code is Apache-2.0, non-CANDOR benchmark data is CC BY 4.0, and CANDOR-derived clips require manual approval under the CANDOR Corpus License.
- [RedVox](https://github.com/hlt-mt/redvox) - Multilingual speech safety and fairness red-teaming benchmark with 3,414 real human speech test samples in English, German, Spanish, French, and Italian across speech, silence, and noise conditions; evaluation code is Apache-2.0, the manually gated dataset has no explicit license field and prohibits training, voice cloning, and identification, and no model weights are released.

## Speech LLM & Real-time Systems

### Speech LLM > End-to-End Speech Models

- [Mini-Omni2](https://github.com/gpt-omni/mini-omni2) - Omni-interactive model with end-to-end voice conversations, real-time speech output, and interruption-aware duplex interaction.
- [Fun-Audio-Chat](https://github.com/QwenAudio/Fun-Audio-Chat) - Large audio language model for natural low-latency voice interaction, speech function calling, audio understanding, and spoken QA.
- [Qwen2.5-Omni](https://github.com/QwenLM/Qwen2.5-Omni) - End-to-end multimodal model with real-time streaming speech generation.
- [Baichuan-Audio](https://github.com/baichuan-inc/Baichuan-Audio) - End-to-end speech interaction framework (audio understanding + generation).
- [LLaMA-Omni](https://github.com/ictnlp/LLaMA-Omni) - Low-latency end-to-end speech interaction model built on Llama-3.1.
- [Ming-UniAudio](https://github.com/inclusionAI/Ming-UniAudio) - Unified speech LLM for speech understanding, generation, and free-form editing with a continuous speech tokenizer.
- [Step-Audio-R1](https://github.com/stepfun-ai/Step-Audio-R1) - Real-time speech interaction model (open-source code & weights).
- [Step-Audio2](https://github.com/stepfun-ai/Step-Audio2) - End-to-end multimodal audio model for speech conversation, audio understanding, emotional reasoning, and tool use.
- [VocalNet](https://github.com/SJTU-OmniAgent/VocalNet) - Speech LLM with multi-token prediction for faster real-time generation.
- [LLaSO](https://github.com/EIT-NLP/LLaSO) - Reproducible research stack (data + benchmarks + reference models) for SpeechLM.
- [Freeze-Omni](https://github.com/VITA-MLLM/Freeze-Omni) - Low-latency speech-to-speech dialogue with frozen LLM.
- [MooER](https://github.com/MooreThreads/MooER) - LLM-based ASR/AST with small-data pseudo-label training.
- [ESPnet-SpeechLM](https://github.com/espnet/espnet/tree/master/egs2/TEMPLATE/speechlm1) - ESPnet official SpeechLM toolkit.
- [TADA](https://github.com/humeai/tada) - Hume AI TTS with Text-Acoustic Dual Alignment (real-time factor 0.09).
- [speech-to-speech](https://github.com/huggingface/speech-to-speech) - Hugging Face end-to-end speech dialogue pipeline (STT+LLM+TTS).
- [Voice Agent With NVIDIA Open Models](https://github.com/pipecat-ai/nemotron-january-2026) - Sample voice agent using Nemotron Speech ASR + Nemotron 3 Nano LLM + Magpie TTS (reference implementation).
- [Ultravox](https://github.com/fixie-ai/ultravox) - Open multimodal LLM for real-time voice that maps speech directly into an LLM representation without a separate ASR stage.
- [GLM-4-Voice](https://github.com/zai-org/GLM-4-Voice) - Zhipu AI end-to-end Chinese/English voice model for real-time conversation with controllable emotion, intonation, rate, and dialect.
- [Qwen3-Omni](https://github.com/QwenLM/Qwen3-Omni) - Qwen's end-to-end multilingual omni-modal model for text, audio, image, and video input with real-time text and speech output.
- [MiniCPM-o 4.5](https://huggingface.co/openbmb/MiniCPM-o-4_5) - OpenBMB's efficient omnimodal model for real-time streaming audio/video interaction with text and speech output.
- [Kimi-Audio](https://github.com/MoonshotAI/Kimi-Audio) - Open audio foundation model for audio understanding, generation, and spoken conversation.
- [Qwen2-Audio](https://github.com/QwenLM/Qwen2-Audio) - Analyzes audio and answers spoken requests in text. The 7B and 7B-Instruct weights use Apache-2.0.
- [Audio Flamingo](https://github.com/NVIDIA/audio-flamingo) - NVIDIA audio understanding LLM series for speech, sound, and music; checkpoints are non-commercial.
- [Mini-Omni](https://github.com/gpt-omni/mini-omni) - Real-time end-to-end speech LLM that can hear and talk while thinking with streaming audio output.
- [LLaMA-Omni2](https://github.com/ictnlp/LLaMA-Omni2) - Modular LLM-based real-time spoken chatbot with autoregressive streaming speech synthesis; models are research-only.
- [VITA-Audio](https://github.com/VITA-MLLM/VITA-Audio) - Fast interleaved cross-modal token generation for low-latency speech LLMs (NeurIPS 2025).
- [LFM3-Audio-2B](https://huggingface.co/LiquidAI/LFM3-Audio-2B) - Audio-language model for multilingual transcription, synthesis, and translation; live ASR and conversational voice are English-only (LFM Open License v1.0).
- [Westlake-Omni](https://github.com/xinchen-ai/Westlake-Omni) - Chinese emotional speech-interaction model with unified discrete speech and text tokens that emits text and speech together.
- [Phi-4-multimodal-instruct](https://huggingface.co/microsoft/Phi-4-multimodal-instruct) - Microsoft multimodal model that accepts speech and images and returns text, covering multilingual ASR, speech translation, and speech summarization.
- [MERaLiON-3-10B](https://huggingface.co/MERaLiON/MERaLiON-3-10B) - A*STAR speech-text LLM for ASR, speech translation, and paralinguistic question answering in English, Chinese, and five Southeast Asian languages, under a public click-through licence.
- [Covo-Audio-Chat](https://github.com/Tencent/Covo-Audio) - Tencent's 7B end-to-end audio language model that takes continuous audio and generates speech inside one architecture; the model card also describes a full-duplex Chat-FD variant, but only the Chat checkpoint is released. Code and weights are academic-use only.
- [MiMo-Audio](https://github.com/XiaomiMiMo/MiMo-Audio) - Xiaomi's audio language model family with a from-scratch RVQ tokenizer; Base and Instruct checkpoints cover audio understanding and speech generation, including zero-shot voice conversion and speech continuation. Audio in; text and speech out.
- [MOSS-Audio](https://github.com/OpenMOSS/MOSS-Audio) - OpenMOSS audio-understanding LLM in 4B and 8B Instruct/Thinking variants; audio in, text out. It targets speech, environmental-sound and music understanding, captioning, timestamped ASR and time-aware QA, and does not synthesize speech.
- [Apriel Voice 27B Preview](https://huggingface.co/ServiceNow-AI/Apriel-Voice-27B-preview) - ServiceNow's 27B speech-interface model on a Gemma 4 backbone: audio in, text and tool calls out, covering multilingual ASR, speech translation and spoken function calling. It is not a native full-duplex speech generator and needs an external TTS.
- [LFM3-Omni-2B](https://huggingface.co/LiquidAI/LFM3-Omni-2B) - Liquid AI's 2B on-device omni model that accepts text, image, video and audio and answers in text or 24 kHz speech, replacing separate ASR, VLM, LLM and TTS stages. Weights use the LFM Open License v1.0.
- [Baichuan-Omni-1.5](https://github.com/baichuan-inc/Baichuan-Omni-1.5) - Baichuan's 7B omni-modal model on a Qwen2.5-7B backbone with an 8-layer RVQ audio tokenizer at 12.5 Hz: text, image, video and audio in, text and speech out. Code and weights are Apache-2.0.
- [VITA-1.5](https://github.com/VITA-MLLM/VITA) - Tencent's VITA-1.5 omni model for real-time vision and speech interaction: audio and image/video in, text and speech out, with speech produced by an end-to-end TTS module that takes LLM embeddings. Code and weights use custom VITA1.5 terms limited to academic, research and education use.
- [Voxtral Small 24B](https://huggingface.co/mistralai/Voxtral-Small-24B-2507) - Mistral's 24B audio-text model built on Mistral Small 3: 32k context for audio up to 30 minutes, multilingual transcription/translation, audio QA and voice-triggered function calling. Audio in, text out only; weights are Apache-2.0.
- [Gemma 3n E4B](https://huggingface.co/google/gemma-3n-E4B-it) - Google's Gemma 3n E4B omni model accepts audio, image, video and text and returns text only, covering multilingual ASR and speech translation. Weights are gated and released under the Gemma Terms of Use.
- [LongCat-Flash-Omni](https://github.com/meituan-longcat/LongCat-Flash-Omni) - Omni-modal model with 560B parameters and 27B active, streaming speech generation, and low-latency audio-visual interaction (MIT code and weights).
- [FlashLabs Chroma 1.0](https://github.com/FlashLabs-AI-Corp/FlashLabs-Chroma) - FlashLabs' 4B English spoken-dialogue model built from a Qwen2.5-Omni-3B reasoner, a Llama3-style backbone and a 24 kHz Mimi codec, emitting text and reference-cloned speech (Apache-2.0 code and weights).
- [UniAudio 2.0](https://github.com/yangdongchao/UniAudio2) - Unified audio language model for speech, sound and music that combines reasoning tokens with reconstruction tokens from text-aligned factorized audio tokenization. Checkpoints are released under MIT; the code repository declares no license.
- [Qwen-Audio-Jev](https://github.com/QwenAudio/Qwen-Audio-Jev) - Unified audio-decision interface for choice, matching, scoring, and streaming queries over one or two recordings in a single forward pass, with a CPU-runnable Tiny checkpoint.
- [Liquid Audio](https://github.com/Liquid4All/liquid-audio) - Official codebase for Liquid AI's end-to-end speech-to-speech and audio-text models, including LFM2.5-Audio-1.5B and its Japanese variant, with interleaved and sequential generation and fine-tuning support; repository and weights use the LFM Open License v1.0.
- [FlexiSLM](https://github.com/AmphionTeam/FlexiSLM) - Spoken language model with dynamic, controllable frame rates for speech input and output, released with training and inference code plus 0.5B and 7B Stage-2 checkpoints; code is MIT and Stage-2 weights are Apache-2.0.
- [d1-Omni-2B](https://huggingface.co/LiquidAI/d1-Omni-2B) - Audio-text decision model built on LFM3-Omni-2B that returns calibrated answers in a single forward pass for classification, extraction, and routing over text, images, and audio; it is not a generative chat model and uses the LFM Open License v1.0.

### Speech LLM > Full-Duplex Dialogue Systems

- [Moshi](https://github.com/kyutai-labs/moshi) - Speech-text foundation model and full-duplex spoken dialogue framework for real-time voice dialogue, built on the Mimi streaming neural audio codec.
- [ELLSA](https://github.com/bytedance/SALMONN/tree/ELLSA) - Streaming full-duplex multimodal interaction model unifying speech, text, vision, and action in an end-to-end framework.
- [PersonaPlex](https://github.com/NVIDIA/personaplex) - Full-duplex speech-to-speech dialogue with role/voice control.
- [J-Moshi](https://github.com/nu-dialogue/j-moshi) - Japanese full-duplex spoken dialogue system.
- [FLM-Audio](https://github.com/cofe-ai/flm-audio) - Native full-duplex audio-language model (listen/speak/internal monologue).
- [FireRedChat](https://github.com/FireRedTeam/FireRedChat) - Fully self-hosted full-duplex voice interaction stack (ASR/TTS/turn-taking).
- [Sophon-Realtime](https://github.com/adventists-ai/sophon-realtime) - Self-hostable full-duplex speech-to-speech family; v2 is a 29B model that speaks while a parallel thinking stream reasons, with 4-bit, MLX, and GGUF builds (Apache-2.0 code and weights).
- [Haru-122B-A10B-Preview / Haru-4B](https://github.com/higurashi-ai/Haru) - Multilingual full-duplex spoken-dialogue models with PyTorch, MLX, vLLM-Omni, and llama.cpp implementations; native 7.5 Hz full-duplex audio/text. The repository and listed releases use Apache-2.0; conversions and dependencies retain separate terms.
- [RightNow Duplex v0](https://huggingface.co/RightNowAI/duplex-v0) - Apache-2.0 duplex layer for interruption-aware speech reasoning and turn-taking; it runs on Step-Audio R1.1 unchanged, which is a separate dependency.
- [AmphionLive](https://github.com/AmphionTeam/AmphionLive) - Open full-duplex voice-agent stack with 0.6B to 9B speech models, the EmiliaDuplex dataset, and local harnesses for coding agents.
- [hertz-dev](https://github.com/Standard-Intelligence/hertz-dev) - Open base model for full-duplex conversational audio with streaming microphone and WebRTC inference clients.
- [Gander (Omni-Interaction-Agent)](https://github.com/Omni-Interaction-Gander/Omni-Interaction-Agent) - Open native-duplex audio-visual interaction agent built on a MiniCPM-o 4.5 backbone: a streaming Talker emits speech while a Thinker runs an asynchronous agent loop, with learned turn-taking, interruption, backchannels and function calling.
- [X-Talk](https://github.com/xcc-zach/xtalk) - Pure-Python full-duplex cascaded dialogue framework with interruptible streaming, parallel paralinguistic encoding, WebSocket transport and one-script model swapping; it is an ASR+LLM+TTS system, not an end-to-end speech model.
- [Raon-Speech / Raon-SpeechChat](https://github.com/krafton-ai/Raon-Speech) - KRAFTON's 9B English/Korean speech LM: Raon-Speech covers STT, TTS, spoken chat and text QA, while the Raon-SpeechChat checkpoint adds full-duplex conversation with pause, backchannel and interruption handling. Repo code is Apache-2.0; the 9B weights are CC BY-NC 4.0.
- [Fish Audio Realtime1-Mini](https://github.com/fishaudio/fish-realtime) - Open-weight full-duplex voice-agent stack combining a causal streaming audio encoder with the 35B-A3B hybrid linear-attention MoE Realtime1-Mini-Thinker (speech-in/text-out), a 320 ms ATD streaming turn detector and an OpenAI Realtime-compatible local server that pairs them with S2-Pro TTS for speech output. Thinker and ATD use the Fish Audio Community License 1.1 (free research/non-commercial; commercial use limited by a USD 500,000 annual-revenue threshold; hosted service requires a separate license).
- [Sage-Interaction](https://github.com/InternLM/Sage-Interaction) - 9B omni interaction model built on MiniCPM-o 4.5 that combines full-duplex audio-video streaming with asynchronous agentic task delegation using role-playing multi-agent data and asymmetric audio-video supervision. Code and weights are Apache-2.0.
- [Realtime-Venus](https://github.com/inclusionAI/Realtime-Venus) - Full-duplex interaction system with separately trained 9B Realtime-Venus-Omni (audio-visual) and Realtime-Venus-Audio (spoken) models plus a dual-loop runtime and Harness for asynchronous background task delegation, native streaming speech generation and interruption-aware conversation. Code and weights are Apache-2.0, with third-party components retaining separate notices.
- [caramel-1](https://github.com/naklecha/caramel) - 413M-parameter full-duplex speech-to-speech model with two input streams for the model voice and the other speaker, trained only on spoken conversations without text or transcripts. It learns turn timing, interruptions and backchannels directly from audio without a VAD or external turn-taking rule. Code and weights are Apache-2.0.
- [MoshiRAG](https://github.com/kyutai-labs/moshi-rag) - Full-duplex speech LLM built on Moshi that asynchronously retrieves external knowledge within the response delay to improve factual grounding.
- [TurnGuide](https://github.com/dreamtheater123/TurnGuide) - GLM-4-Voice-based full-duplex speech dialogue model using dynamic turn-level text-speech interleaving, with inference code, demo, and two released 2:1/3:1 loss checkpoints; code is Apache-2.0, checkpoints defer to upstream GLM-4-Voice model terms, and Fisher/CANDOR audio is not redistributed.
- [Duplex-Qwen3-4B](https://huggingface.co/aradhye/duplex-qwen3-4b) - 80 ms-frame full-duplex conversational core adapted from a frozen Qwen3-4B with LoRA adapters and a shared user/assistant role prompt for interruptions, backchannels, and wait-through-pause timing; it emits time-aligned text tokens and requires external streaming ASR and TTS. Code and weights are Apache-2.0, and released synthetic training datasets are CC-BY-4.0.
- [Lychee-FD](https://github.com/HITsz-TMG/Lychee-FD) - Native end-to-end Chinese/English full-duplex spoken language model that decouples semantic, acoustic, and dialogue-control streams, with training code, a multi-stream vLLM serving pipeline, Docker demo, and Apache-2.0 weights; it requires a separate Token2Wav vocoder from Step-Audio-2-mini, and training corpus access is not specified.

### Speech LLM > Real-time Processing Frameworks

- [Agent Voice Response (AVR)](https://github.com/agentvoiceresponse/avr-infra) - Telephony-first real-time voice agent platform for Asterisk AudioSocket with pluggable ASR, LLM, TTS, and speech-to-speech backends.
- [FastRTC](https://github.com/gradio-app/fastrtc) - Python framework for real-time voice/video apps over WebRTC/WebSockets with built-in turn taking.
- [Pipecat](https://github.com/pipecat-ai/pipecat) - Open-source framework for building real-time voice/multimodal agents.
- [StreamCore AI](https://github.com/streamcoreai/streamcore-server) - Self-hostable Go voice-agent server with WebRTC and WHIP, SIP bridging, and pluggable STT, LLM, and TTS backends.
- [LiveKit Agents](https://github.com/livekit/agents) - Framework for building realtime voice AI agents (WebRTC + multi-provider integrations).
- [Soniqo Speech Core](https://github.com/soniqo/speech-core) - On-device C++ speech runtime for voice activity detection, streaming transcription, speaker diarization, and TTS.
- [TEN Framework](https://github.com/TEN-framework/ten-framework) - Framework for real-time conversational voice agents with RTC/WebSocket transport, turn detection, and speech pipelines.
- [Vocode Core](https://github.com/vocodedev/vocode-core) - Build voice-based LLM agents (telephony/meeting integrations).
- [VoxServe](https://github.com/vox-serve/vox-serve) - Streaming-native serving engine for low-latency, high-throughput inference of TTS and speech-to-speech models.
- [vLLM-Omni](https://github.com/vllm-project/vllm-omni) - Framework built on vLLM for efficient inference and serving of omni-modality models, including speech.
- [SGLang-Omni](https://github.com/sgl-project/sglang-omni) - SGLang-based high-performance serving for TTS, ASR, and unified multimodal models.
- [Qwen Audio Agent](https://github.com/QwenAudio/qwen-audio-agent) - Voice-agent runtime that keeps a duplex conversation active while tools and delegated tasks run in the background.
- [vox](https://github.com/mrtozner/vox) - Offline Rust CLI and library for voice dialogue with a local language model, speaker identification, and interruption handling.
- [OpenLive](https://github.com/katipally/openlive) - Desktop voice and vision layer for existing AI agents, with on-device speech processing and an Agent Client Protocol integration.
- [jambonz](https://github.com/jambonz/jambonz-feature-server) - Self-hosted SIP telephony platform whose core feature server connects phone calls to streaming speech and voice AI services.
- [Dograh](https://github.com/dograh-hq/dograh) - Self-hosted voice-agent platform positioned as an open alternative to Vapi and Retell: visual workflow builder, speech-to-speech or STT+LLM+TTS pipelines, bring-your-own model keys, MCP tooling and telephony support under BSD-2-Clause.
- [Bolna](https://github.com/bolna-ai/bolna) - MIT-licensed self-hosted platform (v0.11.86) that defines voice agents in JSON and runs ASR + LLM + TTS over WebSockets with Twilio/Plivo telephony; the hosted API and no-code dashboard are separate closed-source products. It is an orchestration cascade, not a speech-to-speech model.
- [xiaozhi-esp32-server](https://github.com/xinnan-tech/xiaozhi-esp32-server) - MIT backend (v0.9.8) for xiaozhi-esp32 devices: MQTT+UDP and WebSocket transports, streaming ASR, streaming TTS, VAD and speaker recognition, with FunASR able to run locally. A cascade server, not an end-to-end speech model.
- [AI Native Call Center](https://github.com/rasonyang/ai-native-callcenter) - Apache-2.0 self-hosted call centre (v0.9.8): one Go binary with FreeSWITCH and PostgreSQL answers SIP calls and routes them to provider speech-to-speech models (OpenAI, Gemini Live, Grok, Qwen, Doubao) or a cascaded ASR+LLM+TTS gateway. The speech models themselves are external.
- [Jargo](https://github.com/gojargo/jargo) - Go framework for real-time voice agents with WebRTC, WebSocket, LiveKit and telephony transports, a streaming STT-to-LLM-to-TTS pipeline, function calling, VAD and Smart Turn turn-taking with barge-in (BSD-2-Clause).
- [rvoip](https://github.com/eisenzopf/rvoip) - Rust library for communications and voice-AI applications that combines SIP, RTP, WebRTC, QUIC/WebTransport and WebSocket media in one call model, without a separately installed SIP proxy or media server (MIT).
- [SIP-to-AI](https://github.com/aicc2025/sip-to-ai) - Pure-Python SIP/RTP bridge that streams G.711 telephony audio from FreeSWITCH, OpenSIPS or Asterisk to realtime speech-to-speech models including OpenAI Realtime, Deepgram Voice Agent, Gemini Live and xAI Grok Voice (Apache-2.0).
- [mod_audio_stream](https://github.com/amigniter/mod_audio_stream) - FreeSWITCH module that streams call audio to external WebSocket servers, with an open-source Community Edition and a separate commercial release adding full-duplex features such as barge-in (AGPL-3.0-only with FreeSWITCH linking exception).
- [speech-swift](https://github.com/soniqo/speech-swift) - Swift and MLX Swift on-device audio toolkit for Apple Silicon, covering ASR, forced alignment, TTS, speech translation, speech-to-speech, enhancement and separation, VAD, and diarization.
- [specspeech](https://github.com/yaya-sy/specspeech) - Speculative-decoding runtime for faster ASR and TTS inference with speech LLMs, including TensorRT drafter export and an OpenAI-compatible ASR endpoint.

### Speech LLM > Turn-taking & Ecosystem Components

- [SAVA](https://github.com/inworld-ai/sava) - Streaming model that detects voice activity and end of turn from the same audio input, with local CPU inference (Apache-2.0 inference code and weights).
- [LiveKit Adaptive Interruption Handling](https://docs.livekit.io/agents/logic/turns/adaptive-interruption-handling) - Adaptive interruption handling for distinguishing real barge-ins from backchannels in voice agents.
- [Smart Turn (Pipecat)](https://github.com/pipecat-ai/smart-turn) - End-to-end semantic VAD for turn-end detection (low false interruption).
- [TEN VAD](https://github.com/TEN-framework/ten-vad) - Low-latency streaming voice activity detector for conversational AI (Apache-2.0-based license with additional restrictions, including on competing with Agora).
- [TEN Turn Detection](https://github.com/TEN-framework/ten-turn-detection) - Official bilingual semantic turn detector for finished, unfinished, and wait states in full-duplex voice dialogue.
- [Mimi (Kyutai codec)](https://huggingface.co/kyutai/mimi) - Streaming neural audio codec used by Moshi/PersonaPlex (speech tokenizer).
- [Full-Duplex-Bench](https://github.com/DanielLin94144/Full-Duplex-Bench) - Turn-taking/interruption/overlap evaluation benchmark for full-duplex dialogue.
- [wavekat-turn](https://github.com/wavekat/wavekat-turn) - Rust end-of-turn detection library with a unified interface for audio and transcript backends.
- [Easy Turn](https://github.com/ASLP-lab/Easy-Turn) - Acoustic and linguistic turn detector that distinguishes completed and unfinished turns, backchannels, and requests to wait.
- [DuplexGen](https://github.com/duplexgen/duplexgen-code) - EMNLP 2026 pipeline that synthesizes human-AI turn-taking dialogues, from spoken-style rewriting to interruption-slot prediction and two-channel TTS.
- [Vogent Turn](https://github.com/vogent/vogent-turn) - Multimodal 80M turn detector that combines a Whisper-Tiny audio encoder with a SmolLM text model to score whether a caller has finished; weights are gated under a modified Apache-2.0 licence with a clause aimed at horizontal voice-agent platforms.
- [ServiceNow EVA](https://github.com/ServiceNow/eva) - Bot-to-bot evaluation framework for complete spoken conversations, scoring task accuracy (EVA-A) and conversational experience (EVA-X) across 213 enterprise scenarios, with judge code, a perturbation suite and a public dataset.
- [DuplexJev](https://github.com/adventists-ai/duplexjev) - Speech-decision model family (4B/27B/32B) whose 27B checkpoint is Apache-2.0 while the 4B and 32B-Vision checkpoints are CC BY-NC 4.0; it reads raw audio in one pass and returns typed turn-taking, barge-in and paralinguistic decisions; it is the decision layer for full-duplex agents, not a speech generator.
- [Cue v1](https://github.com/PYPE-AI-MAIN/cue-v1) - Turn-taking decision model that combines a Gemma 4 E4B text-context classifier with Smart Turn v3.2 audio logits to choose reply, wait or hold and to distinguish real barge-ins from backchannels, with a LiveKit integration.
- [LiveKit Turn Detector](https://huggingface.co/livekit/turn-detector) - LiveKit's open-weights end-of-utterance model that scores whether a transcript is a finished turn: Qwen2.5-0.5B backbone, 14 languages, ONNX export. The LiveKit Model License permits use only together with the LiveKit Agents framework, not standalone.
- [MaAI](https://github.com/maai-kyoto/maai) - Kyoto University's MIT-licensed MaAI predicts turn-taking, backchannels and head nods in real time from two-channel or single-channel audio using Voice Activity Projection, running on CPU for English, Chinese and Japanese; it is published on PyPI as maai.
- [xiaozhi-esp32](https://github.com/78/xiaozhi-esp32) - MIT ESP-IDF firmware (v2.6.0) that turns ESP32, ESP32-S3, C3, C5, C6 and P4 boards into voice assistants, with ESP-SR offline wake word, Opus streaming over WebSocket or MQTT+UDP, device-side MCP control and 171 board release variants.
- [Willow](https://github.com/HeyWillow/willow) - Apache-2.0 ESP-IDF firmware for ESP32-S3 voice assistants (S3-BOX-3 is the default board target) that streams audio to a self-hosted inference server for STT, LLM and TTS; the project positions itself as a local Echo/Google Home alternative.
- [Wyoming Protocol](https://github.com/OHF-Voice/wyoming) - Open Home Foundation's Wyoming protocol: JSONL plus PCM audio over a peer-to-peer TCP link, used by Home Assistant to reach STT, TTS and wake-word services. It has no authentication or encryption by design and is meant for trusted networks.
- [VoiceMode](https://github.com/mbailey/voicemode) - MIT MCP voice layer for Claude Code and other MCP clients, with optional fully local Whisper.cpp speech-to-text and Kokoro text-to-speech so it can run offline; distributed on PyPI as voice-mode.
- [VoiceMem](https://github.com/xzf-thu/VoiceMem) - Streaming dual-brain memory layer with informational and emotional memory paths, WebSocket I/O examples, and fine-tuned model families for Qwen2.5-Omni, Qwen3-Omni, and Step-Audio2-Mini.

### Speech LLM > Resource Aggregations

- [Awesome-SpeechLM](https://github.com/ddlBoJack/Awesome-Speech-Language-Model) - SpeechLM and end-to-end voice dialogue system resource aggregation.
- [awesome-llm-speech-to-speech](https://github.com/tleyden/awesome-llm-speech-to-speech) - LLM speech-to-speech models and frameworks aggregation.
- [Awesome-FullDuplexSDM](https://github.com/Ruiqi-Yan/Awesome-Full-Duplex-SDM) - Full-duplex speech dialogue models aggregation.

## Papers

Expand a topic to see its papers. Open the relevant list before searching for a title.

### Papers > Foundation Models

<details>

<summary>Show Foundation Models papers</summary>

- **OWSM v4: Improving Open Whisper-Style Speech Models via Data Scaling and Cleaning** (2025), Peng et al. [pdf](https://arxiv.org/abs/2506.00338) - Open Whisper-style speech foundation models scaled to 166k hours across 75 languages via data scaling/cleaning, matching or surpassing Whisper/MMS on multilingual benchmarks.
- **FAMA: The First Large-Scale Open-Science Speech Foundation Model for English and Italian** (2025), Papi et al. [pdf](https://arxiv.org/abs/2505.22759) - First large-scale open-science speech foundation model family for English and Italian, trained on 150k+ hours of open-source speech with released data, code, and models.
- **Metis: A Foundation Speech Generation Model with Masked Generative Pre-training** (2025), Wang et al. [pdf](https://arxiv.org/abs/2502.03128) - Foundation speech generation model that adapts efficiently to zero-shot TTS, voice conversion, target speaker extraction, enhancement, and lip-to-speech.
- **OWSM-CTC: An Open Encoder-Only Speech Foundation Model for Speech Recognition, Translation, and Language Identification** (2024), Peng et al. [pdf](https://arxiv.org/abs/2402.12654) - Open encoder-only speech foundation model trained on 180k hours of public audio for multilingual ASR, speech translation, and language identification with faster inference.
- **MMS: Scaling Speech Technology to 1,000+ Languages** (2023), Pratap et al. [pdf](https://arxiv.org/pdf/2305.13516) [code](https://github.com/facebookresearch/fairseq) - Massively multilingual speech models and recipes (ASR/TTS/LID at scale).
- **SeamlessM4T** (2023), Meta AI [pdf](https://arxiv.org/abs/2308.11596) [code](https://github.com/facebookresearch/seamless_communication) - Speech-text multitask translation/transcription foundation model.
- **Whisper** (2022), Radford et al. [pdf](https://arxiv.org/abs/2212.04356) [code](https://github.com/openai/whisper) - Large-scale weakly supervised multilingual ASR/translation foundation model.
- **XLS-R** (2021), Babu et al. [pdf](https://arxiv.org/abs/2111.09296) [code](https://github.com/facebookresearch/fairseq) - Large-scale cross-lingual speech representation learning (wav2vec 2.0 family).
- **WavLM** (2021), Chen et al. [pdf](https://arxiv.org/abs/2110.13900) [code](https://github.com/microsoft/unispeech) - Robust speech pretraining with noise/speaker robustness.
- **HuBERT** (2021), Hsu et al. [pdf](https://arxiv.org/abs/2106.07447) [code](https://github.com/facebookresearch/fairseq) - Self-supervised speech pretraining with discrete pseudo-labels.
- **wav2vec 2.0** (2020), Baevski et al. [pdf](https://arxiv.org/abs/2006.11477) [code](https://github.com/facebookresearch/fairseq) - Self-supervised speech pretraining baseline for representation learning.
- **data2vec: A General Framework for Self-supervised Learning in Speech, Vision and Language** (2022), Baevski et al. [pdf](https://arxiv.org/abs/2202.03555) - Self-supervised framework that predicts latent representations of masked inputs with the same objective across speech, vision, and text.
- **W2v-BERT: Combining Contrastive Learning and Masked Language Modeling for Speech Pre-Training** (2021), Chung et al. [pdf](https://arxiv.org/abs/2108.06209) - Combines contrastive learning with masked language modeling to pre-train speech representations for ASR.
- **wav2vec: Unsupervised Pre-training for Speech Recognition** (2019), Schneider et al. [pdf](https://arxiv.org/abs/1904.05862) - First wav2vec paper, which learns speech representations by contrastive prediction of future audio samples and then fine-tunes them for ASR, establishing the self-supervised line that later became wav2vec 2.0.
- **MS-HuBERT: Mitigating Pre-training and Inference Mismatch in Masked Language Modelling methods for learning Speech Representations** (2024), Yadav et al. [pdf](https://arxiv.org/abs/2406.05661) [code](https://huggingface.co/s3prl/MS-HuBERT) - Addresses the mismatch between masked pre-training and inference in HuBERT-style speech models and releases a checkpoint through S3PRL.
- **Slamming: Training a Speech Language Model on One GPU in a Day** (2025), Maimon et al. [pdf](https://arxiv.org/abs/2502.15814) - Recipe for training a speech language model on a single academic GPU in 24 hours, covering initialization, architecture, synthetic data, and preference optimization (ACL 2025 Findings).
- **AudioSphere: Towards Self-Supervised Spatial Audio Representation Models** (2026), Yuksel et al. [pdf](https://arxiv.org/abs/2611.09275) - Self-supervised multi-channel masked autoencoder for spatial audio representation learning, evaluated on spatial localization and downstream audio benchmarks (NeurIPS 2026).
- **Fun-ASR Technical Report** (2025), An et al. [pdf](https://arxiv.org/abs/2509.12508) [code](https://github.com/QwenAudio/Fun-ASR) - LLM-based ASR system combining data scaling, large model capacity, and LLM integration to reduce hallucination and support multilingual recognition.
- **QuarkAudio Technical Report** (2025), Liu et al. [pdf](https://arxiv.org/abs/2512.20151) [code](https://github.com/alibaba/unified-audio) - Decoder-only autoregressive framework aiming to unify audio processing and generation tasks across speech, music, and general audio events.
- **UniTok-Audio: A Unified Audio Generation Framework via Generative Modeling on Discrete Codec Tokens** (2025), Liu et al. [pdf](https://arxiv.org/abs/2510.26372) - Unified audio generation framework built on discrete codec tokens, targeting improved audio quality and cross-task generalization.
- **Unifying Speech Recognition, Synthesis and Conversion with Autoregressive Transformers** (2026), Cai et al. [pdf](https://arxiv.org/abs/2601.10770) [code](https://github.com/AutoArk/GPA) - Presents GPA, a unified autoregressive transformer for speech recognition, synthesis, and voice conversion.
- **Massive Sound Embedding Benchmark (MSEB)** (2026), Heigold et al. [pdf](https://arxiv.org/abs/2602.07143) - Introduces a benchmark spanning transcription, classification, retrieval, reasoning, segmentation, clustering, reranking, and reconstruction to evaluate audio embeddings.
- **WavJEPA: Semantic learning unlocks robust audio foundation models for raw waveforms** (2025), Goksenin Yuksel et al. [pdf](https://arxiv.org/abs/2509.23238) [code](https://github.com/labhamlet/wavjepa) - Joint predictive embedding framework for learning robust speech and audio representations directly from raw waveforms.
- **MOSS-Audio-Tokenizer: Scaling Audio Tokenizers for Future Audio Foundation Models** (2026), Yitian Gong et al. [pdf](https://arxiv.org/abs/2602.10934) [code](https://github.com/OpenMOSS/MOSS-Audio-Tokenizer) - Discrete audio tokenizer and model family for native audio processing and generation in audio foundation models.
- **Difference in Task Performance on Sparse Speech Representations** (2026), Peng et al. [pdf](https://arxiv.org/abs/2612.18817) - Analyzes how sparsity shapes task performance in self-supervised speech representations, using an Information Bottleneck framework to interpret trade-offs across downstream tasks (ACL 2026 Main, oral).

</details>

### Papers > TTS

<details>

<summary>Show TTS papers</summary>

- **Caesura: Learning to Speak Before Learning to Read** (2026), Karl [pdf](https://arxiv.org/abs/2612.05410) [code](https://github.com/Manifestro/caesura) - Conversational-speech-pretrained English TTS; the project reports Apache-2.0 for code and weights.
- **DELTA-TTS: Adapting Autoregressive Model into Diffusion Language Model for Text-to-Speech** (2026), Moon et al. [pdf](https://arxiv.org/abs/2607.04140) [project](https://slpr-lab.github.io/DELTA-TTS) - Adapts an autoregressive TTS model to confidence-ordered diffusion decoding; linked dependencies and data retain separate terms.
- **TaDiCodec: Text-aware Diffusion Speech Tokenizer for Speech Language Modeling** (2025), Wang et al. [pdf](https://arxiv.org/abs/2508.16790) [code](https://github.com/HeCheng0625/Diffusion-Speech-Tokenizer) - Text-aware diffusion speech tokenizer; no project-wide license claim is made here.
- **CapSpeech: Enabling Downstream Applications in Style-Captioned Text-to-Speech** (2025), Wang et al. [pdf](https://arxiv.org/abs/2506.02863) [code](https://github.com/WangHelin1997/CapSpeech) - Style-captioned TTS benchmark/data suite; the repository states CC BY-NC 4.0 for released artifacts.
- **ParaStyleTTS** (2025), Lou et al. [pdf](https://arxiv.org/abs/2510.18308) [code](https://github.com/haoweilou/ParaStyleTTS) - TTS style control for paralinguistic information such as laughter, breath, and speaking manner.
- **A-DMA: Accelerating Diffusion TTS via Dual-Modality Alignment** (2025), Choi et al. [pdf](https://arxiv.org/abs/2505.19595) [code](https://github.com/ZhikangNiu/A-DMA) - Diffusion-TTS acceleration through dual-modality alignment; code is MIT, while model and data terms remain separate.
- **LEMAS** (2026), Zhao et al. [pdf](https://arxiv.org/abs/2601.04233) - 150K-hour multilingual audio suite with word-level timestamps and benchmark generative speech models for zero-shot TTS and speech editing.
- **NV-Bench** (2026), Ni et al. [pdf](https://arxiv.org/abs/2603.15352) - First benchmark for evaluating nonverbal vocalization synthesis in expressive TTS with paired reference audio and dual controllability/fidelity metrics.
- **MINT-Bench: A Comprehensive Multilingual Benchmark for Instruction-Following Text-to-Speech** (2026), Chen et al. [pdf](https://arxiv.org/abs/2604.17958) - Multilingual instruction-following TTS benchmark spanning 10 languages with hierarchical taxonomy and hybrid evaluation of content, control, and perceptual quality.
- **CodecMOS-Accent** (2026), Huang et al. [pdf](https://arxiv.org/abs/2603.14328) - MOS benchmark spanning 24 systems, 32 speakers, and ten English accents for codec resynthesis and accented TTS evaluation.
- **FlexiVoice** (2026), Chen et al. [pdf](https://arxiv.org/abs/2601.04656) - Zero-shot TTS with natural language instructions and optional speech references for disentangled style, timbre, and content control.
- **MOSS-TTSD** (2026), Zhang et al. [pdf](https://arxiv.org/abs/2603.19739) - Long-form text-to-spoken-dialogue generation model for expressive multi-speaker dialogue TTS and zero-shot voice cloning.
- **TTSDS2** (2025), Minixhofer et al. [pdf](https://arxiv.org/abs/2506.19441) [code](https://github.com/ttsds/ttsds) - Multilingual TTS benchmark and resource suite with subjective ratings, continually refreshed test sets, and strong correlation to human judgments.
- **InstructTTSEval** (2025), Huang et al. [pdf](https://arxiv.org/abs/2506.16381) [code](https://github.com/KexinHUANG19/InstructTTSEval) - Benchmark for complex natural-language instruction following in TTS with English/Chinese subsets and automatic judging.
- **IndexTTS2** (2025), Zhou et al. [pdf](https://arxiv.org/abs/2506.21619) [code](https://github.com/index-tts/index-tts) - Industrial-level controllable zero-shot TTS with exact duration control, timbre/emotion disentanglement, and soft text instruction support.
- **VoxpopuliTTS: a large-scale multilingual TTS corpus for zero-shot speech generation** (2025), Liu et al. [pdf](https://aclanthology.org/2025.coling-main.685.pdf) - 30K-hour multilingual TTS corpus refined from VoxPopuli for zero-shot speech generation and related synthesis tasks.
- **Fast F5-TTS / EPSS** (2025), Zheng et al. [pdf](https://arxiv.org/pdf/2505.19931) - Training-free acceleration for Flow-Matching TTS via step pruning.
- **DiTTo-TTS** (2025), Keon Lee et al. [pdf](https://proceedings.iclr.cc/paper_files/paper/2025/file/80e77d9ed2f74dcaf1a42cb1a2593559-Paper-Conference.pdf) - DiT-based TTS scalable to large data without phoneme/duration dependencies.
- **CosyVoice 2** (2024), Du et al. [pdf](https://arxiv.org/abs/2412.10117) [code](https://github.com/QwenAudio/CosyVoice) - Scalable streaming/non-streaming LLM-based TTS with low latency.
- **VALL-E 2** (2024), Chen et al. [pdf](https://arxiv.org/abs/2406.05370) - Neural codec language model for zero-shot TTS reaching human parity.
- **ARDiT-TTS** (2024), Liu et al. [pdf](https://arxiv.org/html/2406.05551v1) - Autoregressive diffusion Transformer for low-latency TTS.
- **Parler-TTS** (2024), Lyth et al. [pdf](https://arxiv.org/abs/2402.01912) [code](https://github.com/huggingface/parler-tts) - High-fidelity TTS with natural language prompting.
- **Latent Space of Diffusion TTS** (2024), Varshavsky-Hassid et al. [pdf](https://arxiv.org/abs/2402.12423) - Exploring diffusion TTS latent space for training-free audio editing.
- **VoiceCraft: Zero-Shot Speech Editing and Text-to-Speech in the Wild** (2024), Peng et al. [pdf](https://arxiv.org/abs/2403.16973) [code](https://github.com/jasonppy/VoiceCraft) - Token-infilling neural codec language model for zero-shot speech editing and zero-shot TTS on realistic in-the-wild audio such as audiobooks, podcasts, and internet videos.
- **Voicebox** (2023), Meta [pdf](https://export.arxiv.org/pdf/2306.15687v1.pdf) - Text-guided multilingual universal speech generation via Flow-Matching and infilling.
- **NaturalSpeech 2** (2023), Shen et al. [pdf](https://arxiv.org/abs/2304.09116) - Latent diffusion-based zero-shot speech and singing synthesis model emphasizing strong speaker fidelity, natural prosody, and expressive generation.
- **Audio Diffusion Survey** (2023), Chenshuang Zhang et al. [pdf](https://arxiv.org/abs/2303.13336) - Comprehensive survey on audio diffusion models (TTS/enhancement).
- **StyleTTS 2** (2023), Li et al. [pdf](https://arxiv.org/abs/2306.07691) [code](https://github.com/yl4579/StyleTTS2) - High-quality TTS via style diffusion + adversarial training.
- **VALL-E** (2023), Wang et al. [pdf](https://arxiv.org/abs/2301.02111) - Language model-style zero-shot TTS with discrete codec tokens.
- **VITS** (2021), Kim et al. [pdf](https://arxiv.org/abs/2106.06103) [code](https://github.com/jaywalnut310/vits) - End-to-end TTS (VAE+flow+GAN) strong baseline.
- **FastSpeech 2** (2020), Ren et al. [pdf](https://arxiv.org/abs/2006.04558) - Non-autoregressive TTS with faster inference and more controllable factors.
- **Tacotron 2** (2017), Shen et al. [pdf](https://arxiv.org/abs/1712.05884) - Classic neural TTS (text-to-mel + neural vocoder).
- **LongCat-AudioDiT2: Unified Post-Training for Autoregressive and Non-Autoregressive Diffusion TTS** (2026), Xin et al. [pdf](https://arxiv.org/abs/2612.16022) [code](https://github.com/meituan-longcat/LongCat-AudioDiT2) - Unsupervised post-training framework for diffusion TTS that extends a non-autoregressive model to an autoregressive block-wise flow-matching variant, then applies diffusion-tailored RL and distribution-matching distillation.
- **WaveNet: A Generative Model for Raw Audio** (2016), van den Oord et al. [pdf](https://arxiv.org/abs/1609.03499) - Autoregressive raw-waveform generative model built from dilated causal convolutions, originally applied to text-to-speech.
- **Tacotron: Towards End-to-End Speech Synthesis** (2017), Wang et al. [pdf](https://arxiv.org/abs/1703.10135) - Sequence-to-sequence TTS that predicts mel spectrograms from characters and reconstructs audio with Griffin-Lim.
- **FastSpeech: Fast, Robust and Controllable Text to Speech** (2019), Ren et al. [pdf](https://arxiv.org/abs/1905.09263) - Non-autoregressive Transformer TTS with duration prediction and length regulation for faster, more controllable synthesis.
- **MelGAN: Generative Adversarial Networks for Conditional Waveform Synthesis** (2019), Kumar et al. [pdf](https://arxiv.org/abs/1910.06711) [code](https://github.com/descriptinc/melgan-neurips) - Non-autoregressive GAN vocoder that generates raw audio from mel spectrograms with a multi-scale discriminator.
- **Parallel WaveGAN: A Fast Waveform Generation Model Based on Generative Adversarial Networks with Multi-Resolution Spectrogram Losses** (2019), Yamamoto et al. [pdf](https://arxiv.org/abs/1910.11480) [code](https://github.com/kan-bayashi/ParallelWaveGAN) - GAN-based parallel waveform generation with multi-resolution STFT losses that removes autoregressive sampling.
- **HiFi-GAN: Generative Adversarial Networks for Efficient and High Fidelity Speech Synthesis** (2020), Kong et al. [pdf](https://arxiv.org/abs/2010.05646) [code](https://github.com/jik876/hifi-gan) - GAN vocoder with multi-period and multi-scale discriminators for efficient high-fidelity speech synthesis.
- **WaveGlow: A Flow-based Generative Network for Speech Synthesis** (2018), Prenger et al. [pdf](https://arxiv.org/abs/1811.00002) [code](https://github.com/NVIDIA/waveglow) - Flow-based generative vocoder that maps mel spectrograms to raw audio with a single network.
- **Glow-TTS: A Generative Flow for Text-to-Speech via Monotonic Alignment Search** (2020), Kim et al. [pdf](https://arxiv.org/abs/2005.11129) [code](https://github.com/jaywalnut310/glow-tts) - Flow-based TTS trained with monotonic alignment search, enabling fast parallel synthesis without external alignments.
- **NaturalSpeech: End-to-End Text to Speech Synthesis with Human-Level Quality** (2022), Tan et al. [pdf](https://arxiv.org/abs/2205.04421) - End-to-end TTS with variational autoencoding, bidirectional prior/posterior modeling, and a differentiable duration model.
- **DiffWave: A Versatile Diffusion Model for Audio Synthesis** (2020), Kong et al. [pdf](https://arxiv.org/abs/2009.09761) [code](https://github.com/lmnt-com/diffwave) - Non-autoregressive diffusion model for conditional and unconditional waveform generation.
- **WaveGrad: Estimating Gradients for Waveform Generation** (2020), Chen et al. [pdf](https://arxiv.org/abs/2009.00713) - Diffusion-based waveform generator conditioned on mel spectrograms using gradient estimation.
- **BigVGAN: A Universal Neural Vocoder with Large-Scale Training** (2022), Lee et al. [pdf](https://arxiv.org/abs/2206.04658) [code](https://github.com/NVIDIA/BigVGAN) - Large-scale-trained GAN vocoder with periodic activation and anti-aliased representations for zero-shot generalization.
- **Neural Source-Filter Waveform Models for Statistical Parametric Speech Synthesis** (2019), Wang et al. [pdf](https://arxiv.org/abs/1904.12088) [code](https://github.com/nii-yamagishilab/project-NN-Pytorch-scripts) - Source-filter neural vocoder that separates a sine-excitation source from a filter network, giving interpretable control over pitch and spectral envelope.
- **AuK Technical Report: An Open-Source Foundational Model for Speech Generation and Editing** (2026), Ma et al. [pdf](https://arxiv.org/abs/2609.08936) [code](https://github.com/Tencent-Hunyuan/AuK) - Unifies zero-shot speech generation with content, paralinguistic and acoustic editing under natural-language instructions, training an MLLM-conditioned rectified-flow model on ~1.95M hours of supervision.
- **JSUT Corpus: Free Large-Scale Japanese Speech Corpus for End-to-End Speech Synthesis** (2017), Sonobe et al. [pdf](https://arxiv.org/abs/1711.00354) [code](https://sites.google.com/site/shinnosuketakamichi/publication/jsut) - Introduces JSUT, a roughly 10-hour single-speaker Japanese corpus for end-to-end speech synthesis.
- **JVS Corpus: Free Japanese Multi-Speaker Voice Corpus** (2019), Takamichi et al. [pdf](https://arxiv.org/abs/1908.06248) [code](https://sites.google.com/site/shinnosuketakamichi/research-topics/jvs_corpus) - Introduces JVS, a 100-speaker Japanese corpus with parallel normal, whisper, and falsetto styles for multi-speaker speech synthesis.
- **UnivNet: A Neural Vocoder with Multi-Resolution Spectrogram Discriminators for High-Fidelity Waveform Generation** (2021), Jang et al. [pdf](https://arxiv.org/abs/2106.07889) [code](https://github.com/maum-ai/univnet) - Proposes multi-resolution spectrogram discriminators to reduce over-smoothing in full-band mel-spectrogram vocoders and improve real-time waveform fidelity.
- **iSTFTNet: Fast and Lightweight Mel-Spectrogram Vocoder Incorporating Inverse Short-Time Fourier Transform** (2022), Kaneko et al. [pdf](https://arxiv.org/abs/2203.02395) [code](https://github.com/rishikksh20/iSTFTNet-pytorch) - Combines a reduced neural upsampling stack with inverse short-time Fourier transform for a faster, smaller mel-spectrogram vocoder; published at ICASSP 2022.
- **ZONOS3-Mini Technical Report** (2026), Clark et al. [pdf](https://arxiv.org/abs/2611.16525) [code](https://github.com/Zyphra/ZONOS3-Mini) - Describes an ultra-compact zero-shot voice-cloning TTS model with an 886M-parameter latent MoE backbone activating 100M parameters per token and the ZAC-1 codec, representing 44.1 kHz audio at a 15 Hz frame rate for real-time on-device synthesis.
- **Raon-OpenTTS: Open Models and Data for Robust Text-to-Speech** (2026), Kim et al. [pdf](https://arxiv.org/abs/2605.20830) [code](https://github.com/krafton-ai/Raon-OpenTTS) - Releases 0.3B/1B TTS models with a 615K-hour open data pool and 510.1K-hour filtered training set for fully open robust TTS.
- **VoxCanvas-41M: A Large-Scale Bilingual Dataset for Instruction-Based Speech Editing and Its Learning Dynamics** (2026), Niu et al. [pdf](https://arxiv.org/abs/2611.08251) [code](https://github.com/ZhikangNiu/VoxCanvas) - Introduces about 41 million Chinese–English instruction-based speech-editing pairs and analyzes learning dynamics across content and paralinguistic edits.
- **VoxMel TTS Technical Report** (2026), Guan et al. [pdf](https://arxiv.org/abs/2611.20254) [code](https://github.com/VoxDance-Lab/VoxMel) - Factorizes mel-spectrograms with an invertible Haar transform and combines a coarse autoregressive flow-matching tier with non-autoregressive residual tiers for zero-shot TTS.
- **Confucius4-TTS: Transcript-Free Cross-Lingual Zero-Shot TTS with a Learnable Speaker Encoder** (2026), Wang et al. [pdf](https://arxiv.org/abs/2608.11650) [code](https://github.com/netease-youdao/Confucius4-TTS) - Presents a transcript-free cross-lingual zero-shot TTS system with a learnable speaker encoder covering 14 languages while preserving speaker identity.
- **TCSinger 2: Customizable Multilingual Zero-shot Singing Voice Synthesis** (2025), Zhang et al. [pdf](https://arxiv.org/abs/2505.14910) [code](https://github.com/AaronZ345/TCSinger2) - Multilingual zero-shot singing voice synthesis with multi-level style control from text or audio prompts and reduced reliance on phoneme and note-boundary annotations; Findings of ACL 2025.
- **YingMusic-Singer: Controllable Singing Voice Synthesis with Flexible Lyric Manipulation and Annotation-free Melody Guidance** (2026), Hao et al. [pdf](https://arxiv.org/abs/2603.24589) [code](https://github.com/ASLP-lab/YingMusic-Singer-Plus) - Diffusion-based singing voice synthesis that preserves melody while allowing flexible lyric edits and annotation-free melody guidance; INTERSPEECH 2026.
- **SoulX-Singer: Towards High-Quality Zero-Shot Singing Voice Synthesis** (2026), Qian et al. [pdf](https://arxiv.org/abs/2602.07803) [code](https://github.com/Soul-AILab/SoulX-Singer) - Technical report on the SoulX-Singer open-source singing voice synthesis system, focused on zero-shot generalization and controllable generation.
- **One Voice, Unlimited Singing: Zero-Shot Speech-Based Singing Voice Cloning** (2026), Han et al. [pdf](https://arxiv.org/abs/2612.10275) - Zero-shot singing voice cloning from a short speech reference recording without symbolic scores, note timings or frame-level F0 contours; accepted to AAAI 2027 (arXiv comment).
- **Multilingual Multi-Speaker Unit Vocoders: A Systematic Analysis of Discrete Speech Representations** (2026), Kothari et al. [pdf](https://www.isca-archive.org/interspeech_2026/kothari26_interspeech.pdf) - Interspeech 2026 analysis of a BigVGAN unit vocoder across four Indian languages, including cluster size, conditioning and speaker-mixing effects.
- **F5R-TTS: Improving Flow-Matching based Text-to-Speech with Group Relative Policy Optimization** (2025), Sun et al. [pdf](https://arxiv.org/abs/2504.02407) [code](https://github.com/FrontierLabs/F5R-TTS) - Applies Group Relative Policy Optimization to flow-matching TTS training.
- **Irodori-TTS v5 Technical Report** (2026), Arata [pdf](https://arxiv.org/abs/2612.20156) [code](https://github.com/Aratako/Irodori-TTS) - Technical report for the open Japanese diffusion-transformer TTS model with voice design and style control.
- **Cross-Lingual F5-TTS 2: A Simplified Framework for Language-Agnostic Voice Cloning** (2026), Liu et al. [pdf](https://arxiv.org/abs/2609.15184) - Simplified language-agnostic zero-shot voice-cloning framework extending F5-TTS.
- **Scaling Rich Style-Prompted Text-to-Speech Datasets** (2025), Diwan et al. [pdf](https://arxiv.org/abs/2503.04713) [code](https://github.com/ajd12342/paraspeechcaps) - Introduces ParaSpeechCaps, a large-scale dataset with 59 intrinsic and situational style tags for style-prompted TTS; EMNLP 2025.
- **Accelerating Autoregressive Speech Synthesis Inference With Speech Speculative Decoding** (2025), Lin et al. [pdf](https://arxiv.org/abs/2505.15380) - Proposes Speech Speculative Decoding with a lightweight draft model to accelerate autoregressive speech synthesis; INTERSPEECH 2025.
- **Principled Coarse-Grained Acceptance for Speculative Decoding in Speech** (2025), Yanuka et al. [pdf](https://arxiv.org/abs/2511.13732) - Introduces Principled Coarse-Graining, verifying speculative tokens via acoustic similarity groups to improve acceptance rates for speech LLMs; ICASSP 2026.
- **Habibi: Laying the Open-Source Foundation of Unified-Dialectal Arabic Speech Synthesis** (2026), Yushen Chen et al. [pdf](https://arxiv.org/abs/2601.13802) [code](https://github.com/SWivid/Habibi-TTS) - Open unified-dialectal Arabic TTS foundation covering MSA and 11 dialects with data curation and a multi-dialect benchmark.
- **FreyaTTS: A Compact Tokenizer-Free Flow-Matching Transformer for Turkish-First Speech Synthesis** (2026), Ahmet Erdem Pamuk et al. [pdf](https://arxiv.org/abs/2607.09530) [code](https://github.com/freyavoiceai/FreyaTTS) - Compact 183.2M-parameter tokenizer-free flow-matching Diffusion Transformer for Turkish-first conversational TTS.
- **Kinetic-Optimal Scheduling with Moment Correction for Metric-Induced Discrete Flow Matching in Zero-Shot Text-to-Speech** (2026), Dong Yang et al. [pdf](https://arxiv.org/abs/2605.09386) [code](https://github.com/ydqmkkx/GibbsTTS) - Kinetic-optimal scheduling and moment correction for metric-induced discrete flow matching, applied to zero-shot TTS.
- **DiFlow-TTS: Compact and Low-Latency Zero-Shot Text-to-Speech with Discrete Flow Matching** (2025), Ngoc-Son Nguyen et al. [pdf](https://arxiv.org/abs/2509.09631) - Compact low-latency zero-shot TTS built on discrete flow matching.
- **EmoPilot: Label-Free Emotion Cue Prediction for Zero-Shot Text-to-Speech** (2026), Chen et al. [pdf](https://arxiv.org/abs/2612.05671) [demo](https://emopilot-demo.pages.dev/) - Predicts emotion cues without manual labels to guide expressive zero-shot TTS, avoiding the need for per-sentence emotion prompts in long-form generation (SLT 2026).
- **WaveGen: Truly End-to-End Waveform Generation via Internal Spectral Trajectory Learning** (2026), Lee and Choi [pdf](https://arxiv.org/abs/2611.12527) - End-to-end diffusion text-to-waveform framework that jointly learns internal spectral trajectories and target waveforms through Spectral Forcing, removing separate acoustic-token or vocoder stages (NeurIPS 2026).
- **SEAM: Spectral Embedding Alignment and Merging for Low-Resource TTS** (2026), Othman et al. [pdf](https://arxiv.org/abs/2610.26252) - Zero-audio initialization method that builds embeddings for unseen text tokens via spectral embedding alignment and merging, enabling low-resource and cross-lingual TTS adaptation without paired audio fine-tuning (EMNLP 2026 Findings).
- **No-Shot Text-to-Speech: Limitations of Zero-Shot TTS and its Evaluation Methods in Representing Queer and Transgender Voices** (2026), Francis et al. [pdf](https://arxiv.org/abs/2611.20822) - Evaluates six zero-shot TTS models on gender-expansive and non-gender-expansive voices, showing limitations in voice similarity and automated evaluation methods (Interspeech 2026).

</details>

### Papers > ASR

<details>

<summary>Show ASR papers</summary>

- **TranscribePsy-250M: Pareto-Optimal Multilingual Speech Recognition for On-Device Use** (2026), Liu et al. [pdf](https://arxiv.org/abs/2612.01891) [code](https://github.com/tether-ai-research/qvac-transcribepsy) - Compact multilingual on-device ASR with GGUF/Core ML builds; the paper states the released models use Apache-2.0.
- **Confucius4-R2T2: A Stable-Prefix Streaming ASR Model for Real Real-Time Transcription** (2026), Huang et al. [pdf](https://arxiv.org/abs/2611.06043) [code](https://github.com/netease-youdao/Confucius4-R2T2) - Qwen3-ASR-based streaming recognizer that leaves committed transcript prefixes unchanged (code: Apache-2.0; weights: separate custom terms).
- **Beyond Word Error Rate: A Failure Taxonomy of Streaming Dictation ASR** (2026), Mansoor et al. [pdf](https://arxiv.org/abs/2611.16919) [code](https://github.com/heylemon-ai/streaming-dictation-asr) - Separates recognition, formatting, language handling, and dropped audio in streaming dictation, including whispered and bilingual test inputs.
- **FormalASR: End-to-End Spoken Chinese to Formal Text** (2026), Ning et al. [pdf](https://arxiv.org/abs/2605.19266v4) - Fine-tunes 0.6B and 1.7B Qwen3-ASR models to turn spoken Chinese into formal written text without a separate inference-time LLM.
- **When Does Fine-Tuning Hurt? Cross-Domain Generalization in Low-Resource Cantonese ASR** (2026), Cheung et al. [pdf](https://arxiv.org/abs/2611.41510v1) - Compares scripted and spontaneous Cantonese CER, showing opposite effects under the tested Qwen3-ASR fine-tuning recipe.
- **X2Streaming-ASR: Wait When Uncertain, Emit When Ready for Streaming ASR** (2026), Lin et al. [pdf](https://arxiv.org/abs/2609.08672v4) [code](https://github.com/X-Square-Robot/X2Streaming-ASR) - Learns when to commit streaming ASR text; reported commit lag is measured from aligned speech endpoints, not microphone-to-display latency.
- **Contextual Earnings-22: A Speech Recognition Benchmark with Custom Vocabulary in the Wild** (2026), Durmus et al. [pdf](https://arxiv.org/abs/2604.07354) - Interspeech study comparing keyword prompting and boosting on English earnings calls with realistic vocabulary lists.
- **DiaScriber: A Speech LLM for Joint Diarization and Transcription in Multi-Speaker Scenarios** (2026), Mu et al. [pdf](https://arxiv.org/abs/2608.22796) - End-to-end speech LLM that jointly predicts transcripts, speaker identities, and timestamps (who spoke what and when).
- **The Second MLC-SLM Challenge: Multilingual Conversational Speech Diarization, Recognition, and Understanding** (2026), Mu et al. [pdf](https://arxiv.org/abs/2609.27514) - Interspeech 2026 challenge summary with a real-world multilingual conversational dataset, evaluation protocols, and baselines.
- **Speech Language Models for Full-Meeting Speaker Diarization: Capabilities and Limitations** (2026), Li et al. [pdf](https://arxiv.org/abs/2609.23114) - IEEE SLT 2026 study using ESPnet-SpeechLM as a token-based backbone for speaker diarization evaluated independently of ASR.
- **Indic DiarBench** (2026), Mehendale et al. [pdf](https://arxiv.org/abs/2607.23808) - Interspeech 2026 benchmark of about 108 hours for joint diarization and ASR across all 22 scheduled languages of India.
- **SoulX-Transcriber: A Robust End-to-End Framework for Multi-Speaker Speech Transcription** (2026), Dai et al. [pdf](https://arxiv.org/abs/2606.02400) - End-to-end multi-speaker transcription framework targeting similar voices, rapid turn-taking, and overlapping speech.
- **DM-ASR: Diarization-aware Multi-speaker ASR with Large Language Models** (2026), Li et al. [pdf](https://arxiv.org/abs/2604.22467) - Speech-LLM multi-speaker ASR that uses speaker diarization as explicit structural guidance.
- **AfriVoices-KE** (2026), Wanzare et al. [pdf](https://arxiv.org/abs/2604.08448) - Multilingual Kenyan speech dataset with scripted and spontaneous audio designed for inclusive ASR and TTS research.
- **LoASR-Bench** (2026), Chen et al. [pdf](https://arxiv.org/abs/2603.20042) - Low-resource ASR benchmark spanning 25 languages across 9 language families for evaluating modern SpeechLMs.
- **Uni-ASR** (2026), Xia et al. [pdf](https://arxiv.org/abs/2603.11123) - Unified LLM-ASR framework supporting both non-streaming and streaming recognition.
- **Ramsa** (2026), Al-Sabbagh [pdf](https://arxiv.org/abs/2603.08125) - Emirati Arabic speech corpus with sociolinguistic coverage, subdialect diversity, and zero-shot ASR/TTS baselines.
- **Nwāchā Munā** (2026), Sharma et al. [pdf](https://arxiv.org/abs/2603.07554) - Devanagari Nepal Bhasha speech corpus and first benchmark showing proximal transfer can be competitive in ultra-low-resource ASR.
- **Whisper-RIR-Mega** (2026), Goswami [pdf](https://arxiv.org/abs/2603.02252) - Paired clean-reverberant benchmark for evaluating ASR robustness to room acoustics.
- **WAXAL** (2026), Diack et al. [pdf](https://arxiv.org/abs/2602.02734) - Large-scale multilingual African speech corpus with openly released ASR and TTS subsets for 27 languages.
- **Where Are We At with Automatic Speech Recognition for the Bambara Language?** (2026), Diallo et al. [pdf](https://arxiv.org/abs/2602.09785) - Introduces the first standardized Bambara ASR benchmark and public leaderboard for controlled low-resource evaluation.
- **WenetSpeech-Wu** (2026), Wang et al. [pdf](https://arxiv.org/abs/2601.11027) [code](https://github.com/ASLP-lab/WenetSpeech-Wu-Repo) - Wu dialect speech ecosystem with 8,000-hour corpus, unified benchmark, and released models.
- **Swivuriso: The South African Next Voices Multilingual Speech Dataset** (2025), Marivate et al. [pdf](https://arxiv.org/abs/2512.02201) - 3,000-hour multilingual South African speech dataset spanning 7 languages and multiple domains for low-resource ASR.
- **AfriSpeech-MultiBench** (2025), Ashungafac et al. [pdf](https://arxiv.org/abs/2511.14255) - Benchmark suite for African-accented English ASR spanning 100+ accents, 10+ countries, seven application domains, and hallucination robustness analysis.
- **CoVoGER: A Multilingual Multitask Benchmark for Speech-to-text Generative Error Correction with Large Language Models** (2025), Yang et al. [pdf](https://aclanthology.org/2025.emnlp-main.320.pdf) [code](https://github.com/N-Orien/CoVoGER) - Multilingual benchmark for generative error correction across ASR and speech translation with 15 languages and 28 language pairs.
- **Open ASR Leaderboard** (2025), Srivastav et al. [pdf](https://arxiv.org/abs/2510.06961) [code](https://github.com/huggingface/open_asr_leaderboard) - Reproducible benchmark platform comparing multilingual and long-form ASR systems with standardized WER and RTFx metrics.
- **WenetSpeech-Chuan** (2025), Dai et al. [pdf](https://arxiv.org/abs/2509.18004) [code](https://github.com/ASLP-lab/WenetSpeech-Chuan) - Large-scale Sichuanese corpus with rich annotation, dialect benchmarks, and released recipes for dialectal speech processing.
- **WenetSpeech-Yue** (2025), Li et al. [pdf](https://arxiv.org/abs/2509.03959) [code](https://github.com/ASLP-lab/WenetSpeech-Yue) - Large-scale Cantonese speech corpus with multi-dimensional annotation and released ASR/TTS benchmark resources.
- **NADI 2025: The First Multidialectal Arabic Speech Processing Shared Task** (2025), Talafha et al. [pdf](https://aclanthology.org/2025.arabicnlp-sharedtasks.99/) - Official ArabicNLP 2025 shared task covering spoken dialect identification, multidialectal ASR, and diacritization restoration from speech.
- **Voxlect** (2025), Feng et al. [pdf](https://arxiv.org/abs/2508.01691) [code](https://github.com/tiantiaf0627/voxlect) - Global benchmark for dialect and regional-language modeling with speech foundation models across 30 public corpora.
- **ContextASR-Bench** (2025), Wang et al. [pdf](https://arxiv.org/abs/2507.05727) [code](https://github.com/MrSupW/ContextASR-Bench) - Massive contextual ASR benchmark with named-entity-rich inputs and multiple evaluation modes for context-aware recognition.
- **Voice of a Continent: Mapping Africa's Speech Technology Frontier** (2025), Elmadany et al. [pdf](https://aclanthology.org/2025.emnlp-main.559/) [code](https://github.com/UBC-NLP/simba) - Introduces SimbaBench, a large-scale African speech benchmark and model suite spanning ASR, TTS, and spoken language identification.
- **Streaming Sortformer: Speaker Cache-Based Online Speaker Diarization with Arrival-Time Ordering** (2025), Medennikov et al. [pdf](https://arxiv.org/abs/2507.18446) - Interspeech 2025 streaming extension of Sortformer with an arrival-order speaker cache for online diarization.
- **Sortformer: A Novel Approach for Permutation-Resolved Speaker Supervision in Speech-to-Text Systems** (2024), Park et al. [pdf](https://arxiv.org/abs/2409.06656) - ICML 2025 encoder-based diarization model whose Sort Loss resolves speaker permutation for speaker-attributed speech-to-text.
- **Leveraging Self-Supervised Learning for Speaker Diarization** (2024), Han et al. [pdf](https://arxiv.org/abs/2409.09408) [code](https://github.com/BUTSpeechFIT/DiariZen) - WavLM-based local end-to-end neural diarization within the Pyannote pipeline (DiariZen).
- **Codec-ASR** (2024), Dhawan et al. [pdf](https://arxiv.org/html/2407.03495v1) - Systematic study of training ASR with discrete codec representations.
- **Streaming Decoder-Only ASR** (2024), Chen et al. [pdf](https://arxiv.org/abs/2406.18862) - Streaming ASR using discrete speech units with decoder-only modeling.
- **Speech ReaLLM** (2024), Seide et al. [pdf](https://arxiv.org/abs/2406.09569) - Decoder-only streaming ASR paradigm for real-time continuous input.
- **Simul-Whisper** (2024), Haoyu Wang et al. [pdf](https://arxiv.org/abs/2406.10052) - Streaming Whisper ASR without fine-tuning via cross-attention alignment.
- **WeNet / U2** (2021), Zhuoyuan Yao et al. [pdf](https://arxiv.org/abs/2102.01547) [code](https://github.com/wenet-e2e/wenet) - Unified two-stage streaming/non-streaming end-to-end ASR framework.
- **Transformer Transducer** (2020), Zhang et al. [pdf](https://arxiv.org/abs/2002.02562) - Streamable Transformer-RNNT for ASR.
- **Conformer** (2020), Gulati et al. [pdf](https://arxiv.org/abs/2005.08100) - Convolution-augmented Transformer architecture for ASR.
- **Emformer** (2020), Shi et al. [pdf](https://arxiv.org/abs/2010.10759) - Efficient memory Transformer for low-latency streaming ASR.
- **ECAPA-TDNN: Emphasized Channel Attention, Propagation and Aggregation in TDNN Based Speaker Verification** (2020), Desplanques et al. [pdf](https://arxiv.org/abs/2005.07143) [code](https://github.com/speechbrain/speechbrain) - Speaker-verification embedding architecture that upgrades the x-vector TDNN with Res2Net blocks, squeeze-excitation, multi-layer feature aggregation and attentive statistics pooling.
- **Roger? Probabilistic Certificates for Safety-Critical ATC Speech Recognition** (2026), Wooding et al. [pdf](https://arxiv.org/abs/2612.10157) [code](https://doi.org/10.5281/zenodo.24513539) - Gives each air-traffic-control transmission a distribution-free certificate of decode robustness, bounding the probability that VHF channel noise changes the transcript of a speech-to-text model.
- **What Is in a WER? Reproducible Evaluation of Whisper for Sudanese Arabic** (2026), Hamed [pdf](https://arxiv.org/abs/2611.35185) [code](https://github.com/Saifuddin2Ahmed/sudanese-asr-eval) - Re-evaluates Whisper on Sudanese Arabic with a fully specified protocol and quantifies how Arabic orthographic normalization and decoding settings move reported WER across corpora.
- **VoxCeleb: A Large-Scale Speaker Identification Dataset** (2017), Nagrani et al. [pdf](https://arxiv.org/abs/1706.08612) - Introduces VoxCeleb, a speaker-identification dataset collected from interview videos, with 1,251 speakers and a 40-speaker verification protocol.
- **VoxCeleb2: Deep Speaker Recognition** (2018), Chung et al. [pdf](https://arxiv.org/abs/1806.05622) - Extends VoxCeleb to 6,112 speakers and over one million utterances, and evaluates a deep speaker-recognition pipeline trained on the larger corpus.
- **Listen, Attend and Spell** (2015), Chan et al. [pdf](https://arxiv.org/abs/1508.01211) - Attention-based encoder-decoder that maps speech directly to characters without CTC or an external language model.
- **Sequence Transduction with Recurrent Neural Networks** (2012), Graves [pdf](https://arxiv.org/abs/1211.3711) - Introduces the recurrent neural network transducer, jointly learning acoustic, prediction, and joint networks for streaming sequence transduction.
- **SpecAugment: A Simple Data Augmentation Method for Automatic Speech Recognition** (2019), Park et al. [pdf](https://arxiv.org/abs/1904.08779) - Applies time/frequency masking and time warping to log-mel spectrograms as data augmentation for ASR.
- **End-to-End Neural Speaker Diarization with Self-attention** (2019), Fujita et al. [pdf](https://arxiv.org/abs/1909.06247) [code](https://github.com/hitachi-speech/EEND) - End-to-end neural diarization with self-attention that directly predicts speaker activities, replacing clustering pipelines.
- **Speaker Recognition from Raw Waveform with SincNet** (2018), Ravanelli et al. [pdf](https://arxiv.org/abs/1808.00158) [code](https://github.com/mravanelli/SincNet) - Speaker recognition directly from raw waveforms using parameterized sinc band-pass filters in the first layer.
- **WenetSpeech: A 10000+ Hours Multi-Domain Mandarin Corpus for Speech Recognition** (2021), Zhang et al. [pdf](https://arxiv.org/abs/2110.03370) [code](https://github.com/wenet-e2e/WenetSpeech) - Releases a 10,000+ hour multi-domain Mandarin corpus with OCR/ASR-assisted labels, confidence filtering, and recognition baselines.
- **Connectionist Temporal Classification: Labelling Unsegmented Sequence Data with Recurrent Neural Networks** (2006), Graves et al. [pdf](https://doi.org/10.1145/1143844.1143891) - Introduces CTC, which trains recurrent networks to label unsegmented sequences by marginalizing over alignments.
- **Deep Speech 2: End-to-End Speech Recognition in English and Mandarin** (2015), Amodei et al. [pdf](https://arxiv.org/abs/1512.02595) - End-to-end recurrent ASR system trained on English and Mandarin with CTC, batch normalization, and large-scale data.
- **Jasper: An End-to-End Convolutional Neural Acoustic Model** (2019), Li et al. [pdf](https://arxiv.org/abs/1904.03288) - Deep convolutional acoustic model with residual and dense connections for end-to-end speech recognition.
- **QuartzNet: Deep Automatic Speech Recognition with 1D Time-Channel Separable Convolutions** (2019), Kriman et al. [pdf](https://arxiv.org/abs/1910.10261) - Convolutional ASR architecture using 1D time-channel separable convolutions to cut parameters while keeping accuracy.
- **Target-Speaker Voice Activity Detection: A Novel Approach for Multi-Speaker Diarization in a Dinner Party Scenario** (2020), Medennikov et al. [pdf](https://arxiv.org/abs/2005.07272) - TS-VAD estimates each enrolled speaker's activity with a target-speaker model, handling heavy overlap that clustering pipelines miss.
- **Mega-ASR: Towards In-the-wild^2 Speech Recognition via Scaling up Real-world Acoustic Simulation** (2026), Xie et al. [pdf](https://arxiv.org/abs/2605.19833) [code](https://github.com/xzf-thu/Mega-ASR) - Builds Voices-in-the-Wild-2M, a 54-scenario compound acoustic simulation corpus, and trains an ASR model with progressive acoustic-to-semantic fine-tuning plus WER-gated policy optimisation for distorted real-world audio.
- **X-Vectors: Robust DNN Embeddings for Speaker Recognition** (2018), Snyder et al. [pdf](https://doi.org/10.1109/ICASSP.2018.8461375) - Introduces x-vector speaker embeddings trained with a TDNN and statistics pooling, with data augmentation for robust verification.
- **pyannote.audio: neural building blocks for speaker diarization** (2020), Bredin et al. [pdf](https://arxiv.org/abs/1911.01255) [code](https://github.com/pyannote/pyannote-audio) - Introduces the pyannote.audio stack of pretrained speaker-change detection, overlapped-speech detection and speaker-embedding blocks that made neural diarization pipelines composable and reproducible.
- **Bayesian HMM clustering of x-vector sequences (VBx) in speaker diarization: theory, implementation and analysis on standard tasks** (2022), Landini et al. [pdf](https://arxiv.org/abs/2012.14952) [code](https://github.com/BUTSpeechFIT/VBx) - Gives the full derivation, implementation and benchmark analysis of VBx, the Bayesian HMM clustering of x-vector sequences that remains a standard diarization back end.
- **3D-Speaker-Toolkit: An Open-Source Toolkit for Multimodal Speaker Verification and Diarization** (2025), Chen et al. [pdf](https://arxiv.org/abs/2403.19971) [code](https://github.com/modelscope/3D-Speaker) - Describes the 3D-Speaker toolkit for multimodal speaker verification and diarization, covering its recipes, pretrained CAM++ and ERes2Net models, and reproducible evaluation setup.
- **PixIT: Joint Training of Speaker Diarization and Speech Separation from Real-world Multi-speaker Recordings** (2024), Kalda et al. [pdf](https://arxiv.org/abs/2403.02288) [code](https://github.com/joonaskalda/PixIT) - Combines permutation-invariant training for diarization with MixIT separation, so real meeting recordings replace synthetic mixtures and speaker-attributed ASR improves without fine-tuning.
- **THCHS-30: A Free Chinese Speech Corpus** (2015), Wang et al. [pdf](https://arxiv.org/abs/1512.01882) [code](https://www.openslr.org/18) - Releases THCHS-30, a roughly 30-hour Mandarin read-speech corpus from Tsinghua CSLT with transcripts and recognition baselines.
- **Keyword Transformer: A Self-Attention Model for Keyword Spotting** (2021), Berg et al. [pdf](https://arxiv.org/abs/2104.00769) [code](https://github.com/ARM-software/keyword-transformer) - Applies a self-attention Transformer encoder to keyword spotting and compares it with convolutional models on the Speech Commands benchmark.
- **Design of the IBM Granite 5.0 TurboCTC ASR Model** (2026), Kingsbury et al. [pdf](https://arxiv.org/abs/2609.20104) [code](https://github.com/ibm-granite/granite-speech-models) - Describes a 470M-parameter encoder-only CTC recognizer with pyramidal subsampling, block-diagonal attention and middle-layer prediction conditioning for fast speech recognition.
- **Streaming Keyword Spotting on Mobile Devices** (2020), Rybakov et al. [pdf](https://arxiv.org/abs/2005.06720) [code](https://github.com/google-research/google-research/tree/master/kws_streaming) - Studies latency and accuracy tradeoffs for streaming keyword spotting on phones and presents a TensorFlow/Keras library that converts non-streaming models into streaming inference graphs.
- **Tagarela - A Portuguese speech dataset from podcasts** (2026), de Oliveira et al. [pdf](https://arxiv.org/abs/2603.15326) [dataset](https://huggingface.co/datasets/freds0/TAGARELA) - Builds a large Portuguese podcast corpus with ASR and clean-speech TTS subsets spanning Brazilian and European accents.
- **HOJO-ASR Technical Report** (2026), HojoAI Team [pdf](https://arxiv.org/abs/2612.19049) [code](https://github.com/HojoAI/Hojo-ASR) - Introduces an encoder-adapter-LLM conversational ASR model with a Qwen3 decoder, targeting noisy conversational speech, code-switching, and Chinese dialects.
- **YODAS v3: Over 1 Million Hours of High-Bandwidth, Stereophonic, Multilingual Speech** (2026), Chen et al. [pdf](https://arxiv.org/abs/2609.29448) [dataset](https://huggingface.co/datasets/espnet/yodas3.1) - Scales the YODAS corpus to over 1.1 million hours of high-bandwidth stereophonic speech in more than 100 languages for ASR, TTS, translation, and audio representation learning.
- **VibeVoice-ASR-BitNet Technical Report** (2026), Xu et al. [pdf](https://arxiv.org/abs/2607.21075) [code](https://github.com/microsoft/VibeASR.cpp) - Describes a BitNet-style quantized 1.5B ASR model with a VAE encoder and Qwen2.5 decoder for real-time multilingual CPU transcription.
- **BFA: Multilingual Neural Forced Alignment with Boundary-Trained Phone Posteriors** (2025), Rehman et al. [pdf](https://arxiv.org/abs/2509.23147) [code](https://github.com/speech-industry/bournemouth-forced-aligner) - Neural forced aligner that places phone and word boundaries across languages, including unseen ones, without per-language pronunciation dictionaries or acoustic models.
- **Noise-Robust Forced Alignment for Spontaneous Speech** (2026), Wagner and Zusag [pdf](https://arxiv.org/abs/2610.22583) [code](https://github.com/nyrahealth/nyra-forced-aligner) - Revisits GMM-HMM forced alignment with upsampled WavLM features and explicit phone units for fillers, laughter and disfluencies in spontaneous speech.
- **SHAMS: An Audio-Grounded Pronunciation Benchmark for Levantine Arabic** (2026), Sapirstein et al. [pdf](https://arxiv.org/abs/2610.01427) [project](https://shams-nlp.github.io/) - Benchmark of 1,300 Levantine Arabic utterances balanced across five varieties for audio-grounded pronunciation assessment; accepted to ArabicNLP 2026 (arXiv comment).
- **OMPAL: Bridging Speech and Learning with an Open-Source Mandarin Pronunciation Assessment Corpus for Global Learners** (2025), Hsieh et al. [pdf](https://www.isca-archive.org/interspeech_2025/hsieh25b_interspeech.html) - ISCA Archive paper introducing the OMPAL Mandarin pronunciation-assessment corpus for native speakers and French-L1 learners.
- **FuseAlign: Forced Alignment in the Wild** (2026), Vaidya et al. [pdf](https://arxiv.org/abs/2609.33650) - Multilingual word-level forced aligner with a 1 ms output grid and a presence head, evaluated on TIMIT, Buckeye, AMI, and multilingual benchmarks (preprint under review).
- **Nemotron 3 Diarization: Advancing the Accuracy-Efficiency Frontier in Streaming Speaker Diarization** (2026), Medennikov et al. [pdf](https://arxiv.org/abs/2611.12246) - Streaming Sortformer extension that scales speaker tracking to eight speakers with configurable latency and improved accuracy-compute trade-offs (preprint submitted to ICASSP 2027).
- **Hierarchical Permutation Consistency Learning for Self-Conditioned End-to-End Speaker Diarization** (2026), Jung et al. [pdf](https://arxiv.org/abs/2611.37193) - Identifies hierarchical permutation inconsistency in self-conditioned end-to-end diarization and proposes Group-Wise PIT and continuous inference variants to stabilize speaker tracking (Interspeech 2026).
- **HiKE: Hierarchical Evaluation Framework for Korean-English Code-Switching Speech Recognition** (2026), Paik et al. [pdf](https://aclanthology.org/2026.findings-eacl.33.pdf) - EACL 2026 Findings benchmark introducing a hierarchical evaluation framework and metrics for natural Korean-English code-switching ASR.
- **CS-FLEURS: A Massively Multilingual and Code-Switched Speech Dataset** (2025), Yan et al. [pdf](https://arxiv.org/abs/2509.14161) - Interspeech 2025 dataset with four test sets covering 113 unique code-switched language pairs across 52 languages.
- **Adapting Whisper for Parameter-efficient Code-Switching Speech Recognition via Soft Prompt Tuning** (2025), Yang et al. [pdf](https://arxiv.org/abs/2506.21576) - Interspeech 2025 study applying soft prompt tuning to Whisper for parameter-efficient code-switching ASR while limiting catastrophic forgetting.
- **UniCoM: A Universal Code-Switching Speech Generator** (2025), Lee et al. [pdf](https://aclanthology.org/2025.findings-emnlp.715.pdf) - Findings of EMNLP 2025 paper introducing a universal code-mixing pipeline that generates code-switched speech samples without changing sentence semantics to address ASR data scarcity.
- **On-device Streaming Discrete Speech Units** (2025), Choi et al. [pdf](https://arxiv.org/abs/2506.01845) - Interspeech 2025 work on streaming extraction of discrete speech units on device, avoiding full-length processing of self-supervised speech representations.
- **DiscoPhon: Benchmarking the Unsupervised Discovery of Phoneme Inventories With Discrete Speech Units** (2026), Poli et al. [pdf](https://www.isca-archive.org/interspeech_2026/poli26_interspeech.pdf) - Interspeech 2026 benchmark for unsupervised phoneme-inventory discovery from discrete speech units across six development and six test languages.
- **Dual Data Scaling for Robust Two-Stage User-Defined Keyword Spotting** (2025), Ai et al. [pdf](https://arxiv.org/abs/2510.10740) [code](https://github.com/aizhiqi-work/MM-KWS) - Two-stage dual data-scaling framework for robust user-defined keyword spotting (ICASSP 2026).
- **MM-KWS: Multi-modal Prompts for Multilingual User-defined Keyword Spotting** (2024), Ai et al. [pdf](https://www.isca-archive.org/interspeech_2024/ai24_interspeech.html) [code](https://github.com/aizhiqi-work/MM-KWS) - Multi-modal text and speech prompts for multilingual user-defined keyword spotting (Interspeech 2024).
- **WorldSpeech: A Multilingual Speech Corpus from Around the World** (2026), Asonitis et al. [pdf](https://arxiv.org/abs/2605.09167) - Introduces a 65,072-hour multilingual speech corpus spanning 88 languages and 127 language-region variants for ASR.
- **GigaSpeech 3: Scaling Multi-Dialect Arabic Speech Recognition with Weakly Labeled Data** (2026), Liu et al. [pdf](https://arxiv.org/abs/2611.02476) - Builds a 39,000-hour weakly labeled Arabic corpus and benchmarks five dialect groups for dialectal Arabic ASR.
- **A Systematic Study of Dysarthric Speech Recognition across Etiologies and Severity Levels** (2026), Naske et al. [pdf](https://arxiv.org/abs/2612.13859) - Systematic evaluation of dysarthric speech recognition across etiologies and severity levels, highlighting performance gaps that limit assistive and downstream applications (SLT 2026).
- **VaniSetu: A Human-AI Collaborative Framework for Scalable Conversational Speech Corpus Creation in Low-Resource Settings** (2026), Kumar et al. [pdf](https://arxiv.org/abs/2612.13852) - Human-AI collaborative framework for scalable conversational speech corpus creation in low-resource languages, demonstrated by the KrishiVani Hindi agricultural speech dataset (Interspeech 2026).
- **Exploring Text-to-Speech as a Data Source for Speaker Diarization** (2026), Kostandian et al. [pdf](https://arxiv.org/abs/2612.01804) - Investigates text-to-speech audio as a complementary data source for training speaker diarization systems (SLT 2026).

</details>

### Papers > Speech Translation

<details>

<summary>Show Speech Translation papers</summary>

- **Learning When to Commit from Partial Speech for End-to-End Simultaneous Speech Translation** (2026), Hoang et al. [pdf](https://arxiv.org/abs/2610.02612) - Adapts a full-utterance speech LM to simultaneous speech translation with self-derived prefix supervision, without transcripts or human translations.
- **DuraS2ST: Chain-of-Thought and Reinforcement Learning for Duration-Aligned Speech-to-Speech Translation** (2026), Deng et al. [pdf](https://arxiv.org/abs/2609.33742) - EMNLP 2026 duration-aligned S2ST that plans timing with chain-of-thought and reinforcement learning for uses such as video dubbing.
- **Kraken: LLM-based Speech-to-Speech Translation via Low-bitrate VQ and Dual-path Source Conditioning** (2026), Futami et al. [pdf](https://arxiv.org/abs/2609.13045) - LLM-based S2ST using low-bitrate single-layer VQ speech tokens and dual-path source conditioning.
- **CVSS-X: A Multilingual Speech-to-Speech Translation Corpus for 28 Languages** (2026), Gris et al. [pdf](https://arxiv.org/abs/2609.13413) - Synthetic S2ST corpus of over 16,000 hours extending CVSS from English into 28 target languages.
- **SimulS2ST-Omni: Data-Efficient Streaming Speech-to-Speech Translation via Explicit Trajectory Supervision** (2026), He et al. [pdf](https://arxiv.org/abs/2607.19810) - Data-efficient recipe for sentence-level and long-form streaming S2ST with a speech LM using about 2k hours of paired data.
- **STEB: A Speech-to-Speech Translation Expressiveness Benchmark for Evaluating Beyond Translation Fidelity** (2026), Cheng et al. [pdf](https://arxiv.org/abs/2606.25529) - 32.6-hour Chinese-English benchmark for emotion, style, and nonverbal vocalization preservation in S2ST.
- **High-Fidelity Simultaneous Speech-To-Speech Translation** (2025), Labiausse et al. [pdf](https://arxiv.org/abs/2502.03382) [code](https://github.com/kyutai-labs/hibiki) - Hibiki, a decoder-only multistream LM for simultaneous speech-to-text and speech-to-speech translation.
- **StreamSpeech: Simultaneous Speech-to-Speech Translation with Multi-task Learning** (2024), Zhang et al. [pdf](https://arxiv.org/abs/2406.03049) [code](https://github.com/ictnlp/StreamSpeech) - ACL 2024 direct simultaneous S2ST model trained with multi-task learning.
- **Seamless: Multilingual Expressive and Streaming Speech Translation** (2023), Meta AI [pdf](https://arxiv.org/abs/2312.05187) [code](https://github.com/facebookresearch/seamless_communication) - SeamlessM4T v2 plus expressive and streaming translation models for multilingual speech translation.
- **CoVoST 2 and Massively Multilingual Speech-to-Text Translation** (2020), Wang et al. [pdf](https://arxiv.org/abs/2007.10310) [code](https://github.com/facebookresearch/covost) - Releases CoVoST 2, a large-scale multilingual speech translation corpus on Common Voice covering 21 languages into English and English into 15 languages, and reports multilingual ST baselines.
- **Quality-Aware Self-Correcting Speech Translation on an Edge Device** (2026), Farooq et al. [pdf](https://arxiv.org/abs/2610.07545) [code](https://github.com/surrey-nlp/speech-translation_edge_device) - Fully offline speech-to-speech translation pipeline on a Jetson Nano where a quality-estimation gate triggers second-pass decoding (QE reranking, MBR or constrained beam search) to correct weak translations without retraining.
- **CVSS Corpus and Massively Multilingual Speech-to-Speech Translation** (2022), Jia et al. [pdf](https://arxiv.org/abs/2201.03713) [code](https://github.com/google-research-datasets/cvss) - Releases the CVSS speech-to-speech translation corpus with canonical and voice-transferred target speech, and reports multilingual direct and cascade S2ST baselines for 21 languages into English.
- **Europarl-ST: A Multilingual Corpus for Speech Translation of Parliamentary Debates** (2020), Iranzo-Sánchez et al. [pdf](https://arxiv.org/abs/1911.03167) - Derives a nine-language, 72-direction speech translation corpus from European Parliament debates and reports cascade and end-to-end baselines.
- **MuST-C: A Multilingual Speech Translation Corpus** (2019), Di Gangi et al. [pdf](https://aclanthology.org/N19-1202/) - Multilingual English-to-eight-language speech translation corpus built from TED talks with sentence-aligned audio and transcripts.
- **StreamAtt: Direct Streaming Speech-to-Text Translation with Attention-based Audio History Selection** (2024), Papi et al. [pdf](https://arxiv.org/abs/2406.06097) - Defines the streaming speech translation task over unbounded audio, contributes the StreamAtt policy that selects which audio history to keep, and proposes StreamLAAL, a latency metric aligned with simultaneous-ST metrics.
- **Translatotron 2: High-quality direct speech-to-speech translation with voice preservation** (2022), Jia et al. [pdf](https://arxiv.org/abs/2107.08661) - Direct speech-to-speech translation model that couples a speech encoder with a linguistic decoder and acoustic synthesizer, and preserves each source speaker's voice across speaker turns without segmentation.
- **SimulEval: An Evaluation Toolkit for Simultaneous Translation** (2020), Ma et al. [pdf](https://arxiv.org/abs/2007.16193) [code](https://github.com/facebookresearch/SimulEval) - Evaluation toolkit that standardizes simultaneous text and speech translation scoring with latency metrics such as average lagging, consecutive average lagging, and average proportion, using simulated streaming agents.
- **Simulstream: Open-Source Toolkit for Evaluation and Demonstration of Streaming Speech-to-Text Translation Systems** (2026), Gaido et al. [pdf](https://arxiv.org/abs/2512.17648) [code](https://github.com/hlt-mt/simulstream) - Open-source framework for streaming speech translation that scores long-form audio with incremental or re-translation decoding, logs quality and latency, and ships a live browser demo.
- **Ouvia: A User-centered Framework for Measuring Usability of Speech Translation in Real-World Communication Scenarios** (2026), Attanasio et al. [pdf](https://aclanthology.org/2026.emnlp-main.2667.pdf) [code](https://github.com/g8a9/ouvia) - User-centered evaluation framework for real-world speech translation usability, built on more than 1,750 English-to-Portuguese healthcare and everyday interactions across four speech translation systems; published at EMNLP 2026 (Main).
- **S2SCORE: A Textless Unified Evaluation Metric for Speech-to-Speech Translation Systems** (2026), Arya et al. [pdf](https://arxiv.org/abs/2611.29557) - Text-free multi-task evaluation metric that jointly assesses semantic adequacy, speaker similarity, and acoustic naturalness in a human-calibrated framework (SLT 2026).

</details>

### Papers > Voice Cloning

<details>

<summary>Show Voice Cloning papers</summary>

- **X-VC: Zero-shot Streaming Voice Conversion in Codec Space** (2026), Zheng et al. [pdf](https://arxiv.org/abs/2604.12456) - Zero-shot streaming voice conversion in codec space with one-step conversion, strong same-language/cross-lingual speaker similarity, and low-latency inference.
- **PFluxTTS** (2026), Vikentii Pankov et al. [pdf](https://arxiv.org/abs/2602.04160) - Hybrid flow-matching TTS focused on robust cross-lingual voice cloning and inference-time model fusion.
- **RVCBench: Benchmarking the Robustness of Voice Cloning Across Modern Audio Generation Models** (2026), Ruinan Jin et al. [pdf](https://arxiv.org/abs/2602.00443) [code](https://github.com/Nanboy-Ronan/RVCBench) - Robustness benchmark for modern voice cloning across input variation, generation challenges, post-processing, adversarial perturbations, and cross-lingual settings.
- **Mimic Blocker: Secure Zero-Shot Voice Conversion Against Unauthorized Voice Cloning** (2025), Yu et al. [pdf](https://www.isca-archive.org/interspeech_2025/yu25c_interspeech.pdf) [code](https://github.com/yugwangyeol/Mimic-Blocker) - Defensive zero-shot voice conversion framework for blocking unauthorized voice cloning while preserving intelligibility and conversion utility.
- **EZ-VC: Easy Zero-shot Any-to-Any Voice Conversion** (2025), Joglekar et al. [pdf](https://aclanthology.org/2025.findings-emnlp.1077.pdf) [code](https://github.com/ez-vc/ez-vc) - Textless zero-shot any-to-any voice conversion that emphasizes strong speaker preservation across unseen languages and accents.
- **Cross-Lingual F5-TTS** (2025), Liu et al. [pdf](https://arxiv.org/abs/2509.14579) - Cross-lingual voice cloning and speech synthesis without requiring audio-prompt transcripts.
- **RT-VC: Real-Time Zero-Shot Voice Conversion with Speech Articulatory Coding** (2025), Yisi Liu et al. [pdf](https://aclanthology.org/2025.acl-demo.37.pdf) [code](https://github.com/Berkeley-Speech-Group/RT-VC) - Real-time zero-shot voice conversion with articulatory coding and low-latency synthesis.
- **ClonEval** (2025), Iwona Christop et al. [pdf](https://arxiv.org/abs/2504.20581) [code](https://github.com/amu-cai/cloneval) - Benchmark for evaluating voice cloning systems.
- **OpenVoice** (2023), MyShell AI [pdf](https://arxiv.org/abs/2312.01479) [code](https://github.com/myshell-ai/OpenVoice) - Flexible instant voice cloning with style control.
- **AUTOVC: Zero-Shot Voice Style Transfer with Only Autoencoder Loss** (2019), Qian et al. [pdf](https://arxiv.org/abs/1905.05879) [code](https://github.com/auspicious3000/autovc) - Autoencoder-based any-to-any voice conversion that separates content from speaker style through a bottleneck and a pretrained speaker encoder, without parallel data.
- **StarGAN-VC: Non-parallel Many-to-Many Voice Conversion with Star Generative Adversarial Networks** (2018), Kameoka et al. [pdf](https://arxiv.org/abs/1806.02169) - StarGAN-based many-to-many voice conversion that shares one generator across speaker pairs and conditions it on target speaker attributes.
- **Voice Conversion With Just Nearest Neighbors** (2023), Baas et al. [pdf](https://arxiv.org/abs/2305.18975) [code](https://github.com/bshall/knn-vc) - Training-free voice conversion that replaces WavLM features of the source with nearest-neighbour frames from the target speaker and resynthesizes with a HiFi-GAN vocoder.
- **FreeVC: Towards High-Quality Text-Free One-Shot Voice Conversion** (2023), Li et al. [pdf](https://arxiv.org/abs/2210.15418) [code](https://github.com/OlaWod/FreeVC) - One-shot voice conversion without text annotations, combining WavLM content features with a VITS-based decoder and a data augmentation strategy.
- **kNN-SVC: Robust Zero-Shot Singing Voice Conversion with Additive Synthesis and Concatenation Smoothness Optimization** (2025), Shao et al. [pdf](https://arxiv.org/abs/2504.05686) [code](https://github.com/SmoothKen/knn-svc) - Zero-shot singing voice conversion with additive synthesis and concatenation smoothness optimization (ICASSP 2025).
- **VibE-SVC: Vibrato Extraction with High-frequency F0 Contour for Singing Voice Conversion** (2025), Choi et al. [pdf](https://arxiv.org/abs/2505.20794) - Vibrato extraction from high-frequency F0 contours for expressive singing voice conversion (Interspeech 2025).
- **FreeSVC: Towards Zero-shot Multilingual Singing Voice Conversion** (2025), Alef Iury Siqueira Ferreira et al. [pdf](https://arxiv.org/abs/2501.05586) [code](https://github.com/freds0/free-svc) - Zero-shot multilingual singing voice conversion with SPIN content representations, ECAPA2 speaker embeddings and trainable language embeddings.
- **VIPBench: A Human-Aligned Benchmark for Voice Identity Perception in the Age of Voice Cloning** (2026), Tang and Groh [pdf](https://arxiv.org/abs/2611.05638) [dataset](https://huggingface.co/datasets/sendfuze/vipbench) - Introduces VIPBench, a human-aligned benchmark for evaluating voice identity perception as voice cloning makes speaker similarity judgments increasingly important (NeurIPS 2026 Evaluations & Datasets).

</details>

### Papers > Audio Enhancement

<details>

<summary>Show Audio Enhancement papers</summary>

- **RIR-Mega-Speech** (2026), Goswami [pdf](https://arxiv.org/abs/2601.19949) - Reverberant speech corpus with acoustic metadata and reproducible evaluation for ASR and dereverberation research.
- **ICASSP 2026 URGENT Speech Enhancement Challenge** (2026), Li et al. [pdf](https://arxiv.org/abs/2601.13531) - Universal speech enhancement challenge covering diverse distortions, evaluation tracks, baselines, and results.
- **Towards Real-Time Generative Speech Restoration with Flow-Matching** (2026), Microsoft Research [pdf](https://www.microsoft.com/en-us/research/publication/towards-real-time-generative-speech-restoration-with-flow-matching/) - ICASSP 2026 paper on flow-matching based real-time speech restoration/enhancement/dereverb.
- **FlowSE: Efficient and High-Quality Speech Enhancement via Flow Matching** (2025), Ziqian Wang et al. [pdf](https://arxiv.org/abs/2505.19476) - Flow-matching speech enhancement method targeting strong quality with low sampling cost.
- **ReverbMiipher** (2025), Nakata et al. [pdf](https://arxiv.org/abs/2505.05077) - Generative speech restoration that preserves and enables controllable reverberation characteristics.
- **Miipher-2** (2025), Karita et al. [pdf](https://arxiv.org/abs/2505.04457) - Universal speech restoration model for multilingual million-hour scale data cleaning and enhancement.
- **A Hybrid Model for Weakly-Supervised Speech Dereverberation** (2025), Bahrman et al. [pdf](https://arxiv.org/abs/2502.06839) - Weakly supervised dereverberation using limited acoustic cues such as RT60 instead of paired dry/wet targets.
- **HiFi-SR** (2025), Zhao et al. [pdf](https://arxiv.org/abs/2501.10045) - Unified adversarial transformer-convolutional network for high-fidelity speech super-resolution up to 48 kHz.
- **DNSMOS Pro** (2024), Cumlin et al. [pdf](https://www.isca-archive.org/interspeech_2024/cumlin24_interspeech.pdf) - Improved DNSMOS model for speech enhancement assessment.
- **DNSMOS** (2020), Reddy et al. [pdf](https://arxiv.org/pdf/2010.15258) - No-reference speech quality assessment metric for noise suppression.
- **Conv-TasNet: Surpassing Ideal Time-Frequency Magnitude Masking for Speech Separation** (2019), Luo et al. [pdf](https://arxiv.org/abs/1809.07454) [code](https://github.com/naplab/Conv-TasNet) - Fully convolutional time-domain audio separation network that replaces STFT magnitude masking with a learned encoder, separator and decoder and directly estimates per-speaker waveforms.
- **Attention is All You Need in Speech Separation** (2021), Subakan et al. [pdf](https://arxiv.org/abs/2010.13154) [code](https://github.com/speechbrain/speechbrain) - Introduces SepFormer, an RNN-free Transformer separation model that learns short- and long-term dependencies with multi-scale attention; official implementation ships in the SpeechBrain toolkit.
- **Separate Anything You Describe** (2024), Liu et al. [pdf](https://arxiv.org/abs/2308.05037) [code](https://github.com/Audio-AGI/AudioSep) - AudioSep, a foundation model for open-domain language-queried audio source separation trained on large-scale multimodal data and evaluated on open-domain audio concepts.
- **DCCRN: Deep Complex Convolution Recurrent Network for Phase-Aware Speech Enhancement** (2020), Hu et al. [pdf](https://arxiv.org/abs/2008.00264) [code](https://github.com/wangtianrui/DCCRN) - Complex-valued convolutional recurrent network that enhances both magnitude and phase for speech denoising.
- **Music Source Separation in the Waveform Domain** (2019), Défossez et al. [pdf](https://arxiv.org/abs/1911.13254) [code](https://github.com/facebookresearch/demucs) - Demucs, a waveform-domain encoder-decoder with biLSTM for music source separation, evaluated against spectrogram baselines.
- **PASE: Leveraging the Phonological Prior of WavLM for Low-Hallucination Generative Speech Enhancement** (2025), Rong et al. [pdf](https://arxiv.org/abs/2511.13300) [code](https://github.com/cisco-open/pase) - Distils WavLM into a denoising expert and drives a dual-stream vocoder from its phonological prior, cutting the linguistic and acoustic hallucinations of generative enhancement.
- **StuPASE: Towards Low-Hallucination Studio-Quality Generative Speech Enhancement** (2026), Rong et al. [pdf](https://arxiv.org/abs/2603.09234) [code](https://github.com/cisco-open/pase) - Replaces PASE's GAN module with flow matching and fine-tunes on dry targets, raising perceptual quality to studio level while keeping hallucination low.
- **Dual-path RNN: efficient long sequence modeling for time-domain single-channel speech separation** (2020), Luo et al. [pdf](https://arxiv.org/abs/1910.06379) [code](https://github.com/yluo42/TAC) - Splits a long waveform into chunks and intra-chunk frames so recurrent layers can model very long sequences, the dual-path design behind most later time-domain separation systems.
- **DeepFilterNet: A Low Complexity Speech Enhancement Framework for Full-Band Audio based on Deep Filtering** (2022), Schröter et al. [pdf](https://arxiv.org/abs/2110.05588) [code](https://github.com/Rikorose/DeepFilterNet) - Full-band 48 kHz enhancement framework that predicts deep filters in the ERB feature domain with a compact recurrent network, targeting real-time noise suppression at low compute cost.
- **MetricGAN+: An Improved Version of MetricGAN for Speech Enhancement** (2021), Fu et al. [pdf](https://arxiv.org/abs/2104.03538) [code](https://github.com/JasonSWFu/MetricGAN) - Trains the enhancement generator against a differentiable PESQ estimator and adds mask-based refinement plus training stabilization, making metric-driven enhancement practical for real recordings.
- **TF-GridNet: Integrating Full- and Sub-Band Modeling for Speech Separation** (2023), Wang et al. [pdf](https://arxiv.org/abs/2211.12433) [code](https://github.com/espnet/espnet) - Alternates full-band and sub-band processing inside a time-frequency grid of self-attention and cross-frame layers, handling noisy and reverberant mixtures for separation and target extraction.
- **UniPASE: A Generative Model for Universal Speech Enhancement with High Fidelity and Low Hallucinations** (2026), Rong et al. [pdf](https://arxiv.org/abs/2604.14606) [code](https://github.com/xiaobin-rong/unipase) - Extends low-hallucination PASE to universal speech enhancement across sampling rates using DeWavLM-Omni phonetic representations, an acoustic adapter, a 16 kHz neural vocoder and a 48 kHz PostNet; IEEE TASLP 2026.
- **OmniCodec: Low Frame Rate Universal Audio Codec with Semantic-Acoustic Disentanglement** (2026), Hu et al. [pdf](https://arxiv.org/abs/2603.20638) [code](https://github.com/ASLP-lab/OmniCodec) - Disentangles semantic and acoustic information for low-frame-rate universal audio coding and reconstruction.
- **Fast and Flexible Audio Bandwidth Extension via Vocos** (2026), Sharma [pdf](https://arxiv.org/abs/2603.07285) [code](https://github.com/ysharma3501/LavaSR) - Presents a Vocos-based bandwidth-extension model that reconstructs high-frequency speech content from low-sample-rate audio.
- **DPDFNet: Boosting DeepFilterNet2 via Dual-Path RNN** (2025), Rika et al. [pdf](https://arxiv.org/abs/2512.16420) - Causal single-channel speech enhancement that extends DeepFilterNet2 with dual-path RNN blocks, an anti-over-attenuation loss, and always-on fine-tuning (Speech Communication).
- **LMPAN: A Lightweight Multi-Path Alignment Network for Joint Full-Duplex Acoustic Echo Cancellation and Noise Suppression** (2026), Liu et al. [pdf](https://arxiv.org/abs/2607.02062) - Lightweight on-device network for joint acoustic echo cancellation and noise suppression, aligning reference, linear-AEC, and microphone signals through attention fusion (Interspeech 2026).
- **E2E-AEC: Implementing an end-to-end neural network learning approach for acoustic echo cancellation** (2026), Jiang et al. [pdf](https://arxiv.org/abs/2601.16774) - End-to-end streaming neural acoustic echo cancellation without a separate linear AEC or time-delay estimation stage, using progressive learning and initialization from a pretrained linear-AEC model (ICASSP 2026).
- **IIANet: An Intra- and Inter-Modality Attention Network for Audio-Visual Speech Separation** (2024), Li et al. [pdf](https://arxiv.org/abs/2308.08143) [code](https://github.com/JusperLee/IIANet) - ICML 2024 intra- and inter-modality attention network for audio-visual speech separation.
- **DeFormer: Latent-Based Music Source Separation Beyond Four Stems** (2026), Tal and Adi [pdf](https://arxiv.org/abs/2612.27220) [code](https://github.com/facebookresearch/DeFormer) - Latent-based music source separation extending beyond four-stem targets.
- **SubRoformer: Subband Time-Domain Representation for Music Source Separation** (2026), Wu et al. [pdf](https://arxiv.org/abs/2611.08130) [code](https://github.com/ArchiMickey/SubRoformer) - Subband time-domain Transformer representation for music source separation (submitted to IEEE/ACM TASLP).
- **Your U-Net Dereverberation Model is Secretly an RIR Encoder** (2026), Khanagha and Gerkmann [pdf](https://arxiv.org/abs/2606.09557) - Shows NCSN++ U-Net dereverberation models encode room impulse response information usable for blind RIR estimation (Interspeech 2026).
- **A Hybrid Discriminative and Generative System for Universal Speech Enhancement** (2026), Liu et al. [pdf](https://arxiv.org/abs/2601.19113) - Combines discriminative signal fidelity with generative reconstruction for universal speech enhancement across diverse distortions; ICASSP 2026.
- **DAVE: A Decoupled Audio-Visual Enhancement Framework for Real-World Speech Separation** (2026), Wei Zhou et al. [pdf](https://arxiv.org/abs/2608.09288) [code](https://github.com/TaurenMountain/DAVE) - Decoupled audio-visual enhancement framework that separates enhancement and visual conditioning for real-world speech separation.
- **Real-Time Streamable Generative Speech Restoration with Flow Matching** (2025), Simon Welker et al. [pdf](https://arxiv.org/abs/2512.19442) [code](https://github.com/sp-uhh/streamfm) - Real-time streamable flow-matching generative speech restoration model.
- **Real-Time Streaming Mel Vocoding with Generative Flow Matching** (2025), Simon Welker et al. [pdf](https://arxiv.org/abs/2509.15085) [code](https://github.com/sp-uhh/streamfm) - Streaming generative flow-matching mel vocoder for low-latency waveform synthesis from mel spectrograms.
- **Meta Audiobox Aesthetics: Unified Automatic Quality Assessment for Speech, Music, and Sound** (2025), Andros Tjandra et al. [pdf](https://arxiv.org/abs/2502.05139) [code](https://github.com/facebookresearch/audiobox-aesthetics) - Unified automatic quality assessment models and benchmark for speech, music and general sound aesthetics.
- **The T05 System for The VoiceMOS Challenge 2024: Transfer Learning from Deep Image Classifier to Naturalness MOS Prediction of High-Quality Synthetic Speech** (2024), Kaito Baba et al. [pdf](https://arxiv.org/abs/2409.09305) [code](https://github.com/sarulab-speech/UTMOSv2) - VoiceMOS Challenge 2024 T05 system for naturalness MOS prediction of high-quality synthetic speech using transfer learning from deep image classifiers.
- **MAPSS: Manifold-based Assessment of Perceptual Source Separation** (2025), Amir Ivry et al. [pdf](https://arxiv.org/abs/2509.09212) - Manifold-based perceptual separation and match metrics for objective evaluation of audio source separation.
- **Speaker Separation via Audio Language Modeling** (2026), Lanzendörfer et al. [pdf](https://arxiv.org/abs/2612.01470) - LlaSep formulates speaker separation as autoregressive audio language modeling over discrete audio tokens, separating mixed speech generatively without task-specific spectral components (Interspeech 2026).

</details>

### Papers > Speech LLM

<details>

<summary>Show Speech LLM papers</summary>

- **SALM-Duplex** (2025), Hu et al. [pdf](https://arxiv.org/abs/2505.15670) - Full-duplex speech interaction with continuous input, interruption handling, and turn-taking; listed as a paper reference because no separately verified official code release was found.
- **MOSS-Speech** (2025), Zhao et al. [pdf](https://arxiv.org/abs/2510.00499) [code](https://github.com/OpenMOSS/MOSS-Speech) - End-to-end speech-to-speech without a text-only intermediate representation; code is Apache-2.0, while model and data terms remain separate.
- **TASTE2** (2026), Chen et al. [pdf](https://arxiv.org/abs/2609.08956) - Incremental full-duplex speech interaction with interruption-aware streaming generation.
- **NemotronLabs VoiceChat** (2026), Balam et al. [pdf](https://arxiv.org/abs/2609.21967) - Full-duplex speech-to-speech dialogue with native tool calling; OpenMDW and NGC terms are not conflated with the paper.
- **BayLing-Duplex** (2026), Fang et al. [pdf](https://arxiv.org/abs/2606.14528) - Autoregressive full-duplex dialogue in which one model decides when to listen, speak, or stop; dependencies retain their own terms.
- **LM-SPT** (2025), Jo et al. [pdf](https://arxiv.org/abs/2506.16738) - Semantic speech tokenization for SpeechLMs; code is Apache-2.0, while released weights and Emilia data are CC BY-NC 4.0.
- **StableToken** (2025), Song et al. [pdf](https://arxiv.org/abs/2509.22220) - Noise-robust semantic speech tokenizer under Tencent custom terms, including a stated EU-use restriction.
- **Realtime-Venus** (2026), Ant Group [pdf](https://arxiv.org/abs/2609.13814) - Asynchronous full-duplex runtime with delegated work and dual-loop scheduling; code and model are reported Apache-2.0, while third-party materials remain separate.
- **Voice-Light** (2026), Bertil Braun [pdf](https://arxiv.org/abs/2609.20995) - Cascaded full-duplex speech agent with causal turn-taking, speculative generation, and tool calling; no overall license claim is made here.
- **SteerDuplex** (2026), Tyagi et al. [pdf](https://arxiv.org/abs/2609.12623) - Controllable full-duplex dialogue and SteerBench; checkpoint and training-code availability are not assumed beyond the paper.
- **StepAudio 3 Realtime** (2026), Lin et al. [pdf](https://arxiv.org/abs/2609.14005) - Real-time speech reasoning with asynchronous tool execution; code and model terms are not asserted here.
- **SoulX-Duplug** (2026), Yan et al. [pdf](https://arxiv.org/abs/2603.14877) [code](https://github.com/Soul-AILab/SoulX-Duplug) - Streaming state prediction combining streaming ASR and semantic VAD; code, weights, and evaluation data are separate scopes.
- **HumDial-FDBench** (2026), Wang et al. [pdf](https://arxiv.org/abs/2604.21406) - Full-duplex benchmark from dual-channel human recordings covering interruption, overlap, and backchanneling; underlying recording permissions are not inferred.
- **MultiTalk** (2026), Wang et al. [pdf](https://arxiv.org/abs/2609.36903) - Long-horizon bilingual multi-party full-duplex modeling with MultiTalkBench and synthetic data; benchmark, data, code, and weights are separate scopes.
- **DuplexAct-Bench** (2026), Xing et al. [pdf](https://arxiv.org/abs/2609.39446) [project](https://alitaxky.icu/DuplexAct-Bench/) - Bilingual benchmark for interruption, yielding, proactive initiation, active silence, and backchanneling; license was not verified.
- **Duplex-MPE** (2026), Ma et al. [pdf](https://arxiv.org/abs/2609.31948) [dataset](https://huggingface.co/datasets/ChengqianMa/Duplex-MPE) - Selective participation benchmark for three- or four-speaker conversation; the linked dataset is CC BY 4.0, without implying code/model terms.
- **Enabling Streaming User Transcription in Full-Duplex S2S** (2026), Hu et al. [pdf](https://arxiv.org/abs/2609.15759) - Adds a parallel ASR head for user transcription in full-duplex speech-to-speech; no code release is asserted.
- **A frontend-backend architecture for tool calls in full-duplex speech models** (2026), Hu et al. [pdf](https://arxiv.org/abs/2609.19334) - Separates tool-call handling into a text backend; listed as a paper reference only.
- **HEAR Who Said What: Unlocking Speaker-Attributed Reasoning via Counterfactual Voice Grounding** (2026), Lee et al. [pdf](https://arxiv.org/abs/2608.29120) [code](https://github.com/dwsmart32/HEAR) - Speaker-attributed reasoning benchmark and A2R model; code is MIT, while HEAR/CASH-60K are CC BY-NC 4.0 and source corpora retain their terms.
- **HumDial-EIBench** (2026), Wang et al. [pdf](https://arxiv.org/abs/2604.11594) - Human-recorded multi-turn emotional intelligence benchmark for audio language models.
- **Full-Duplex-Bench-v3** (2026), Lin et al. [pdf](https://arxiv.org/abs/2604.04847) - Benchmark for tool use, latency, and turn-taking in full-duplex voice agents under real-world disfluency.
- **AICC Bench: Do Full-Duplex Assistants Search When Needed and Deliver Correct Answers in Time?** (2026), Sungguk Cha [pdf](https://arxiv.org/abs/2612.30293) [code](https://huggingface.co/datasets/sungguk/aicc-bench/tree/main/scripts) - Tests whether a full-duplex assistant needs another search given earlier results and whether the caller hears a correct answer before speaking again.
- **DuplexCascade** (2026), Yang et al. [pdf](https://arxiv.org/html/2603.09180v1) - VAD-free cascaded full-duplex S2S dialogue with micro-turn optimization.
- **Privacy-Preserving End-to-End Full-Duplex Speech Dialogue Models** (2026), Kuzmin et al. [pdf](https://arxiv.org/html/2603.08179v1) - Privacy leakage analysis and streaming anonymization for full-duplex dialogue.
- **Human or Machine? A Preliminary Turing Test for Speech-to-Speech Interaction** (2026), Li et al. [pdf](https://arxiv.org/abs/2602.24080) - First Turing-style human-likeness evaluation for speech-to-speech systems with fine-grained diagnostic dimensions.
- **The ICASSP 2026 HumDial Challenge** (2026), Zhao et al. [pdf](https://arxiv.org/abs/2601.05564) - Human-like spoken dialogue benchmark spanning emotional intelligence and full-duplex interaction.
- **Speech-XL: Towards Long-Form Speech Understanding in Large Speech Language Models** (2026), Sun et al. [pdf](https://arxiv.org/abs/2602.05373) - Long-form speech understanding method using speech summarization tokens for high-ratio compression in large speech language models.
- **PARSA-Bench** (2026), Ranjbar Kalahroodi et al. [pdf](https://arxiv.org/abs/2603.14456) - Comprehensive Persian audio-language benchmark spanning 16 tasks across speech understanding, paralinguistics, and culturally grounded audio reasoning.
- **EchoMind** (2025), Zhou et al. [pdf](https://arxiv.org/abs/2510.22758) - Interrelated multi-level benchmark for empathetic speech language models covering content understanding, vocal cues, reasoning, and response generation.
- **SpeechLLM-as-Judges: Towards General and Interpretable Speech Quality Evaluation** (2025), Wang et al. [pdf](https://arxiv.org/abs/2510.14664) - Introduces SpeechEval and SQ-LLM for structured multilingual speech quality evaluation, comparison, improvement suggestion, and deepfake-aware judging.
- **VoiceAgentBench** (2025), Jain et al. [pdf](https://arxiv.org/abs/2510.07978) [code](https://github.com/ola-krutrim/VoiceAgentBench) - Agentic speech benchmark for tool use, multilingual workflows, multi-turn dialogue, and safety evaluation.
- **AudioMarathon: A Comprehensive Benchmark for Long-Context Audio Understanding and Efficiency in Audio LLMs** (2025), He et al. [pdf](https://arxiv.org/abs/2510.07293) - Long-context benchmark for audio LLMs covering 90 to 300 second inputs, multi-domain reasoning, and inference-efficiency trade-offs.
- **VoxRole** (2025), Wu et al. [pdf](https://arxiv.org/abs/2509.03940) - Comprehensive benchmark for speech-based role-playing agents with long-term persona consistency evaluation across 13,335 multi-turn dialogues.
- **CS3-Bench** (2025), Liu et al. [pdf](https://arxiv.org/abs/2510.07881) - Benchmark for Mandarin-English code-switching speech-to-speech systems with QA and open-ended interaction evaluation.
- **MTalk-Bench** (2025), Du et al. [pdf](https://arxiv.org/abs/2508.18240) [code](https://github.com/FreedomIntelligence/MTalk-Bench) - Multi-turn speech-to-speech benchmark covering semantic, paralinguistic, and ambient-sound abilities with arena and rubric protocols.
- **CCFQA: A Benchmark for Cross-Lingual and Cross-Modal Speech and Text Factuality Evaluation** (2025), Du et al. [pdf](https://arxiv.org/abs/2508.07295) - Factuality benchmark with parallel speech-text questions across eight languages for evaluating multilingual multimodal models.
- **SpeechR** (2025), Yang et al. [pdf](https://arxiv.org/abs/2508.02018) - Benchmark for speech reasoning in large audio-language models across factual retrieval, procedural inference, and normative judgment.
- **WildSpeech-Bench** (2025), Zhang et al. [pdf](https://arxiv.org/abs/2506.21875) - In-the-wild benchmark for end-to-end speech LLMs with query-aware evaluation over speech-specific phenomena and realistic spoken chat.
- **VoxEval** (2025), Wenqian Cui et al. [pdf](https://arxiv.org/abs/2501.04962) [code](https://github.com/dreamtheater123/VoxEval) - Spoken LM evaluation benchmark (SpeechQA).
- **SLAM-LLM** (2026), Ziyang Ma et al. [pdf](https://arxiv.org/abs/2601.09385) [code](https://github.com/X-LANCE/SLAM-LLM) - Speech/Language/Audio/Music multimodal LLM training framework.
- **SALMONN-omni** (2025), Bytedance [pdf](https://arxiv.org/html/2505.17060v1) - Single-model full-duplex Speech LLM without codec injection.
- **SpiRit-LM** (2025), Tu Anh Nguyen et al. [pdf](https://arxiv.org/abs/2402.05755) [code](https://github.com/facebookresearch/spiritlm) - Speech-text interleaving training for SpeechLM.
- **VoiceBench** (2024), Yiming Chen et al. [pdf](https://arxiv.org/abs/2410.17196) [code](https://github.com/MatthewCYM/VoiceBench) - Benchmark for evaluating LLM-based voice assistants.
- **Moshi** (2024), Kyutai [pdf](https://arxiv.org/abs/2410.00037) [code](https://github.com/kyutai-labs/moshi) - Real-time full-duplex speech-to-speech dialogue Speech-Text foundation model.
- **Language Model Can Listen While Speaking** (2024), Ziyang Ma et al. [pdf](https://arxiv.org/abs/2408.02622) - Full-duplex modeling for speaking while listening.
- **MSLM-S2ST** (2024), Peng et al. [pdf](https://arxiv.org/abs/2403.12408) - Multitask decoder-only SpeechLM for text-free speech-to-speech translation with speaker style preservation.
- **LTU** (2024), Gong et al. [pdf](https://arxiv.org/abs/2305.10790) [code](https://github.com/YuanGongND/ltu) - Audio/speech LLM with perception and reasoning capabilities (ICLR 2024).
- **SALMONN** (2024), Bytedance [pdf](https://arxiv.org/abs/2310.13289) [code](https://github.com/bytedance/SALMONN) - Multimodal LLM with universal auditory capabilities (speech+audio events+music).
- **AudioPaLM** (2023), Rubenstein et al. [pdf](https://arxiv.org/abs/2306.12925) - Speech-capable large model combining PaLM-2 and AudioLM (S2ST/ASR).
- **SpeechGPT** (2023), Zhang et al. [pdf](https://arxiv.org/abs/2305.11000) [code](https://github.com/0nutation/SpeechGPT) - SpeechLM with cross-modal dialogue capabilities (discrete speech representations + instruction tuning).
- **AudioLM** (2022), Borsos et al. [pdf](https://arxiv.org/abs/2209.03143) - Audio token + LM generative audio framework (textless speech generation).
- **SpeechT5** (2022), Ao et al. [pdf](https://arxiv.org/abs/2110.07205) [code](https://github.com/microsoft/SpeechT5) - Unified speech-text multitask pretraining (ASR/TTS/VC/enhancement).
- **SoundStream: An End-to-End Neural Audio Codec** (2021), Zeghidour et al. [pdf](https://arxiv.org/abs/2107.03312) - End-to-end neural audio codec with a fully convolutional encoder/decoder and residual vector quantizer; a single model with quantizer dropout operates from 3 to 18 kbps and its tokens underpin later speech-LM tokenizers.
- **D2: High-Capability Full-Duplex Spoken Language Models from Half-Duplex Backbones** (2026), Chang et al. [pdf](https://arxiv.org/abs/2610.17124) [code](https://d2-duplex-demo.github.io/) - Dialogue-to-Duplex converts pretrained half-duplex spoken LMs into full-duplex models via streaming representation distillation and supervised fine-tuning, and studies chunk-size trade-offs on Qwen3-Omni and LLaMA-Omni 2.
- **Beyond Voice Activity: Robust Turn-Taking Prediction for Full-Duplex Speech Interaction with Real User Conversations** (2026), Liu et al. [pdf](https://arxiv.org/abs/2612.10891) - RoCS-Turn predicts listen-versus-take-over states by combining user dialogue context with acoustic features at 160 ms steps, trained on causality-aware annotations collected from real user conversations.
- **High Fidelity Neural Audio Compression** (2022), Défossez et al. [pdf](https://arxiv.org/abs/2210.13438) [code](https://github.com/facebookresearch/encodec) - EnCodec, a streaming neural audio codec with residual vector quantization and entropy coding for high-fidelity compression.
- **High-Fidelity Audio Compression with Improved RVQGAN** (2023), Kumar et al. [pdf](https://arxiv.org/abs/2306.06546) [code](https://github.com/descriptinc/descript-audio-codec) - Descript Audio Codec improves residual vector quantization for high-fidelity, low-bitrate audio compression.
- **DualCodec: A Low-Frame-Rate, Semantically-Enhanced Neural Audio Codec for Speech Generation** (2025), Li et al. [pdf](https://arxiv.org/abs/2505.13000) [code](https://github.com/jiaqili3/DualCodec) - Encodes SSL and waveform streams in parallel so the first codec layer stays semantic at a low frame rate, improving LM-based speech generation efficiency.
- **ESDCodec: Ultra-Low Bitrate Speech Codec with Enhanced Semantic Disentanglement and Subband Decoding** (2026), Xu et al. [pdf](https://arxiv.org/abs/2611.14043) [code](https://github.com/vspeech/ESDCodec) - Pairs a frozen random codebook with a subband-conditioned decoder to reach 0.85 kbps speech coding that also improves LLM-based generation.
- **ZipCodec: Ultra-Low-Frame-Rate Streaming Speech Coding** (2026), Della Libera et al. [pdf](https://arxiv.org/abs/2609.11642) [code](https://github.com/lucadellalib/zipcodec) - Streaming codec at 6.25 Hz and 0.80 kbps (160 ms theoretical latency) built from WavLM distillation, a transformer encoder and a scalar spherical quantizer, with CPU real-time inference.
- **AmphionLive: An Open-Source Full-Duplex Voice Interaction Agent** (2026), Li et al. [pdf](https://arxiv.org/abs/2612.13684) [code](https://github.com/AmphionTeam/AmphionLive) - Technical report for an open full-duplex agent that couples an always-on spoken frontend to an asynchronous LLM backend, deciding turn-taking and barge-in every 80 ms and releasing the EmiliaDuplex corpus.
- **SpeechTokenizer: Unified Speech Tokenizer for Speech Large Language Models** (2024), Zhang et al. [pdf](https://arxiv.org/abs/2308.16692) [code](https://github.com/ZhangXInFD/SpeechTokenizer) - Unified speech tokenizer whose residual vector quantizer layers are trained to split semantic content from acoustic detail, producing discrete tokens that speech language models can consume directly.
- **HiFi-Codec: Group-residual Vector quantization for High Fidelity Audio Codec** (2023), Yang et al. [pdf](https://arxiv.org/abs/2305.02765) [code](https://github.com/yangdongchao/AcademiCodec) - Replaces per-layer residual quantization with group-residual vector quantization, reaching high-fidelity reconstruction with fewer codebooks so language models can generate audio with shorter token sequences.
- **Step-Audio 2 Technical Report** (2025), Wu et al. [pdf](https://arxiv.org/abs/2507.16632) [code](https://github.com/stepfun-ai/Step-Audio2) - End-to-end audio LLM that generates discrete audio tokens for speech conversation, adds reasoning-oriented RL and paralinguistic modeling, and calls retrieval or web tools to reduce hallucination.
- **Voxtral** (2025), Liu et al. [pdf](https://arxiv.org/abs/2507.13264) [code](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) - Open audio-chat models that pair a Whisper-style audio encoder with Mistral text decoders for multilingual transcription, speech translation and long-form audio understanding under a 32K context.
- **UniAudio 2.0: A Unified Audio Language Model with Text-Aligned Factorized Audio Tokenization** (2026), Yang et al. [pdf](https://arxiv.org/abs/2602.04683) [code](https://github.com/yangdongchao/UniAudio2) - Introduces ReasoningCodec, a discrete audio tokenizer that factorizes audio into reasoning and reconstruction tokens for a unified audio language model covering speech, sound and music.
- **Fish Audio Realtime1-Mini Technical Report** (2026), Cheng et al. [pdf](https://arxiv.org/abs/2612.21664) [code](https://github.com/fishaudio/fish-realtime) - Technical report for Fish Audio Realtime1-Mini: a causal streaming audio encoder aligned to a frozen 35B-A3B hybrid linear-attention MoE Thinker, trained with audio-text mid-training, SFT and three reinforcement-learning stages including simulated noisy phone calls with interrupting callers.
- **Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation** (2026), Xu et al. [pdf](https://arxiv.org/abs/2612.02084) [code](https://github.com/InternLM/Sage-Interaction) - Introduces Sage-Interaction, a 9B omni model built on MiniCPM-o 4.5 that combines full-duplex audio-video streaming with asynchronous agentic task delegation through role-playing multi-agent data generation and asymmetric audio-video supervision.
- **μ-Bench: Benchmarking Multi-User Task Completion in Shared Interaction Voice Agents** (2026), Lin et al. [pdf](https://arxiv.org/abs/2611.34920) [code](https://github.com/lqh1106/mu-bench) - Introduces μ-Bench, a closed-loop full-duplex multi-user voice-agent benchmark where simulated participants hold isolated goals, knowledge and permissions; 100 scenarios across 20 domains yield 800 cases scored by Joint Task Success, Pure JTS and ATC diagnostics.
- **EmotionThinker: Prosody-Aware Reinforcement Learning for Explainable Speech Emotion Reasoning** (2026), Wang et al. [pdf](https://arxiv.org/abs/2601.15668) [code](https://github.com/dingdongwang/EmotionThinker) - Reformulates speech emotion recognition as explainable reasoning using prosody-enhanced SpeechLLMs, the EmotionCoT-35K chain-of-thought dataset and GRPO-PTR reinforcement learning with progressive, trust-aware reasoning rewards; ICLR 2026 Oral.
- **Factorized Self-Supervised Speech Tokenization** (2026), Van Niekerk et al. [pdf](https://arxiv.org/abs/2611.18898) [code](https://github.com/ubisoft/ubisoft-laforge-facto) - Introduces Facto, a factorized speech tokenizer that separates time-varying content and prosody from static speaker and recording factors, improving token stability under noise and downstream TTS, voice conversion and spoken language modeling; NeurIPS 2026.
- **MoshiRAG: Asynchronous Knowledge Retrieval for Full-Duplex Speech Language Models** (2026), Chien et al. [pdf](https://arxiv.org/abs/2604.12928) [code](https://github.com/kyutai-labs/moshi-rag) - Equips the full-duplex Moshi model with asynchronous knowledge retrieval that predicts when to retrieve references and grounds responses without sacrificing real-time interaction.
- **Towards Fine-Grained Multi-Dimensional Speech Understanding: Data Pipeline, Benchmark, and Model** (2026), Li et al. [pdf](https://arxiv.org/abs/2605.12036) [code](https://github.com/ASLP-lab/FMSU-Bench) - Introduces a multi-dimensional speech annotation pipeline, the FMSU-Bench benchmark and the FM-Speech model built on Qwen3-Omni.
- **Kezek: Splitting Mono Two-Person Conversations into Per-Speaker Tracks for Full-Duplex Dialogue Data** (2026), Karl and Karl [pdf](https://arxiv.org/abs/2611.16933) [code](https://github.com/Manifestro/kezek) - Splits a mono recording of two speakers into per-speaker tracks while preserving timing, overlaps and short backchannels for full-duplex dialogue data.
- **DuplexKV: Understanding and Learning KV Cache Eviction in Full-Duplex Speech Models** (2026), Choi et al. [pdf](https://arxiv.org/abs/2612.29415) [code](https://github.com/jungwon-choi/DuplexKV) - Analyzes KV-cache growth and studies content- and role-aware eviction to reduce memory growth during continuous two-sided audio; accepted to ICLR 2027 (arXiv comment).
- **EMO-SUPERB: An In-depth Look at Speech Emotion Recognition** (2024), Wu et al. [pdf](https://arxiv.org/abs/2402.13018) - Reproducible speech emotion recognition benchmark covering six datasets and 15 self-supervised speech models with standardized, leakage-free evaluation splits (IEEE SLT 2024).
- **DualSpeechLM: Towards Unified Speech Understanding and Generation via Dual Speech Token Modeling with Large Language Models** (2025), Wang et al. [pdf](https://arxiv.org/abs/2508.08961) - Unified speech understanding and generation model built on a text LLM with dual speech token modeling (AAAI 2026).
- **ACR-Net: Mitigating Semantic Dominance via Contrastive Acoustic-Semantic Decoupling** (2026), Zhang et al. [pdf](https://arxiv.org/abs/2610.20114) - Contrastive acoustic-semantic decoupling to mitigate semantic dominance in multimodal speech emotion recognition (Interspeech 2026).
- **SETEAB: Multiscale approach with Squeeze-and-Excitation Temporal Enhanced Aware Block for Speech Emotion Recognition** (2026), Vo et al. [pdf](https://arxiv.org/abs/2609.06101) - Lightweight multiscale squeeze-and-excitation temporal block architecture for speech emotion recognition (Interspeech 2026).
- **SISER: Speaker-Invariant Speech Emotion Recognition with Entropy-Based Adversarial Training** (2026), Choi et al. [pdf](https://arxiv.org/abs/2609.02941) - Speaker-invariant speech emotion recognition using entropy-based adversarial training (Interspeech 2026).
- **Learning from Annotation Uncertainty: Entropy-Aware Curriculum for Speech Emotion Recognition** (2026), Omidi and Hansen [pdf](https://arxiv.org/abs/2606.27536) - Entropy-aware curriculum learning that models annotator disagreement for speech emotion recognition (Interspeech 2026).
- **SpeechEQ: Benchmarking Emotional Intelligence Quotient in Socially Aware Voice Conversational Models** (2026), Wu et al. [pdf](https://arxiv.org/abs/2606.25990) - Benchmark evaluating emotional intelligence in socially aware spoken conversational models.
- **Qwen-Audio-Jev: A Unified Interface for Audio Decisions** (2026), Chen et al. [pdf](https://arxiv.org/abs/2610.21614) [code](https://github.com/QwenAudio/Qwen-Audio-Jev) - Unified interface that answers structured audio-decision queries over one or two recordings in a single forward pass.
- **Closing the Modality Reasoning Gap for Speech Large Language Models** (2026), Wang et al. [pdf](https://arxiv.org/abs/2601.05543) - Analyzes the speech-text modality reasoning gap in speech LLMs, linking it to representational drift across Transformer layers and long-chain reasoning behavior; ACL 2026 Main.
- **VoiceMem: Streaming Dual-Brain Memory for Real-Time Interaction** (2026), Xie et al. [pdf](https://arxiv.org/abs/2608.26005) [code](https://github.com/xzf-thu/VoiceMem) - Introduces a streaming dual-brain memory architecture with informational and emotional memory components for real-time conversational interaction.
- **AU-Harness: An Open-Source Toolkit for Efficient and Unified Evaluation of AUdio-LLMs** (2025), Hoang Nguyen et al. [pdf](https://arxiv.org/abs/2509.08031) [code](https://github.com/ServiceNow/AU-Harness) - Open-source toolkit for efficient, unified evaluation of audio LLMs across tasks and inference backends.
- **AudioTrust: Benchmarking the Multifaceted Trustworthiness of Audio Large Language Models** (2025), Kai Li et al. [pdf](https://arxiv.org/abs/2505.16211) - Benchmark evaluating the multifaceted trustworthiness of audio large language models across safety and reliability dimensions.
- **SoundMind: RL-Incentivized Logic Reasoning for Audio-Language Models** (2025), Xingjian Diao et al. [pdf](https://arxiv.org/abs/2506.12935) - RL-incentivized logic reasoning benchmark and training framework for audio-language models.
- **Audio-NSP: Data-Centric Semi-Autoregressive Generation for Large Audio-Language Models** (2026), Cao et al. [pdf](https://arxiv.org/abs/2612.28142) - Data-centric semi-autoregressive generation framework that activates parallel sequence prediction in pre-trained large audio-language models through data construction alone, reducing audio decoding latency (Interspeech 2026).
- **Speech Tokenizers are Vulnerable: Transferable Semantic Attack and Robust Tokenizer** (2026), Zhang et al. [pdf](https://arxiv.org/abs/2611.14929) - Introduces T-SemAttack, a transferable semantic attack that perturbs speech tokenizer representations and degrades downstream ASR and audio-language models, and proposes a robust tokenizer defense (NeurIPS 2026).
- **BiMTokenizer: Preserving Semantic-Acoustic Balance in Low-Bitrate Speech Tokenization via Bidirectional State-Space Modeling** (2026), Zhang et al. [pdf](https://arxiv.org/abs/2609.00562) [code](https://github.com/ZhangXinWhut/BiMTokenizer) - Single-tower low-bitrate (~1.1 kbps) speech codec combining a bidirectional state-space backbone with Residual Spherical Leech Quantization to balance acoustic fidelity and semantic preservation (EMNLP 2026 Main).
- **Noise Adaptive Streaming Audio-Visual Speech Token Enhancement for Robust Full-Duplex Spoken Dialogue Models** (2026), Godiva et al. [pdf](https://arxiv.org/abs/2609.08390) [code](https://github.com/bellagodiva/av-ste) - Noise-adaptive streaming token enhancement that uses visual speech cues to improve robustness of full-duplex spoken dialogue models under background noise and overlapping speech (EMNLP 2026).
- **StreamAlign: Streaming Text-Aligned Speech Tokenization** (2026), Kim et al. [pdf](https://arxiv.org/abs/2609.09719) [project](https://ishlove77.github.io/StreamAlign/) - Streaming text-aligned speech tokenization that removes offline ASR dependence, enabling online speech token generation aligned with language-model token spaces (EMNLP 2026 Findings).
- **ChildVox: A Speech, Audio, and Large Audio-Language Model Benchmark in Understanding and Characterizing Sound across Childhood** (2026), Feng et al. [pdf](https://arxiv.org/abs/2605.29257) [code](https://github.com/tiantiaf0627/childvox-release) - Benchmark spanning speech, audio, and large audio-language models for characterizing sounds across childhood, from physiological sounds and vocalizations to spoken language (EMNLP 2026 Main).
- **Generative Spoken Dialogue Language Modeling** (2023), Nguyen et al. [pdf](https://aclanthology.org/2023.tacl-1.15.pdf) [code](https://github.com/facebookresearch/fairseq/tree/main/examples/textless_nlp/dgslm) - TACL 2023; generative spoken dialogue language model that models two-channel speech with discrete units and no text transcription.
- **VioLA: Conditional Language Models for Speech Recognition, Synthesis, and Translation** (2024), Wang et al. [pdf](https://arxiv.org/abs/2305.16107) [doi](https://doi.org/10.1109/TASLP.2024.3434425) - TASLP 2024; conditional autoregressive codec language model that treats speech recognition, synthesis, and translation as token-sequence tasks with task and language conditioning.
- **A Full-duplex Speech Dialogue Scheme Based On Large Language Models** (2024), Wang et al. [pdf](https://arxiv.org/abs/2405.19487) [doi](https://doi.org/10.52202/079017-0427) - NeurIPS 2024; duplex dialogue scheme in which an LLM emits control tokens during next-token prediction to decide when to listen, wait, respond, or interrupt while speaking.
- **Beyond Turn-Based Interfaces: Synchronous LLMs as Full-Duplex Dialogue Agents** (2024), Veluri et al. [pdf](https://aclanthology.org/2024.emnlp-main.1192/) - EMNLP 2024; synchronous LLM-based full-duplex dialogue agent that processes incoming speech while generating its own turn.
- **TurnGuide: Enhancing Meaningful Full Duplex Spoken Interactions via Dynamic Turn-Level Text-Speech Interleaving** (2026), Cui et al. [pdf](https://arxiv.org/abs/2508.07375) [code](https://github.com/dreamtheater123/TurnGuide) - Interspeech 2026; dynamic turn-level text-speech interleaving for meaningful full-duplex spoken interaction.
- **MTR-DuplexBench: Towards a Comprehensive Evaluation of Multi-Round Conversations for Full-Duplex Speech Language Models** (2026), Zhang et al. [pdf](https://aclanthology.org/2026.findings-acl.263/) [code](https://github.com/ZhangHe0918/MTR-DuplexBench) - Findings of ACL 2026; multi-round full-duplex dialogue benchmark with dialogue quality, conversational features, instruction following, and safety evaluation.
- **NTPP: Generative Speech Language Modeling for Dual-Channel Spoken Dialogue via Next-Token-Pair Prediction** (2025), Wang et al. [pdf](https://arxiv.org/abs/2506.00975) [code](https://github.com/Chaos96/NTPP) - ICML 2025; dual-channel speech language modeling via next-token-pair prediction for simultaneous listening and speaking.
- **FD-Bench: A Full-Duplex Benchmarking Pipeline Designed for Full Duplex Spoken Dialogue Systems** (2025), Peng et al. [pdf](https://arxiv.org/abs/2507.19040) [code](https://github.com/pengyizhou/FD-Bench) - Interspeech 2025; end-to-end full-duplex dialogue benchmarking pipeline for response timing, interruption handling, and robustness.
- **FLEXI: Benchmarking Full-duplex Human-LLM Speech Interaction** (2025), Ge et al. [pdf](https://arxiv.org/abs/2509.22243) [code](https://github.com/ChristineCHEN274/FLEXI) - Full-duplex human-LLM speech interaction benchmark with six scenarios and metrics for turn-taking, pauses, backchannels, interruptions, and query completion.
- **Prompt-Guided Turn-Taking Prediction** (2025), Inoue et al. [pdf](https://aclanthology.org/2025.sigdial-1.9/) - SIGDIAL 2025; prompt-conditioned turn-taking prediction using synthetic prompt data to adapt predicted interaction timing.

</details>

### Papers > Watermarking & Anti-Spoofing

<details>

<summary>Show Watermarking &amp; Anti-Spoofing papers</summary>

- **The Vulnerability of Neural Audio Watermarks under Speech Enhancement** (2026), Zhong et al. [pdf](https://arxiv.org/abs/2609.29040) - Shows that noise plus speech enhancement models can strip six neural watermarks including AudioSeal, WavMark, and SilentCipher.
- **SPADE: A Multilingual Dataset for Speech Partial Deepfake Detection and Localization** (2026), Tseng et al. [pdf](https://arxiv.org/abs/2609.25197) - SLT 2026 multilingual dataset for detecting and localizing partially manipulated speech.
- **GenTraceBench: A Benchmark for Tracing Audio Deepfakes Across Pre- and Post-training Stages** (2026), Wang et al. [pdf](https://arxiv.org/abs/2609.21738) - ISCSLP 2026 benchmark testing whether TTS fingerprints survive SFT, DPO, and GRPO adaptation.
- **CRAW: Codec Robust Audio Watermarking** (2026), Chernin et al. [pdf](https://arxiv.org/abs/2609.03107) [code](https://github.com/DavidC1212/craw) - Audio watermarking designed to survive neural codecs and denoisers.
- **On the Robustness of Audio Deepfake Detection under Audio Watermarking** (2026), Yong et al. [pdf](https://arxiv.org/abs/2608.24159) - Evaluates how audio watermarking affects deepfake detectors as a non-adversarial perturbation.
- **VoxWatermark: A Large-Scale Benchmark for Audio Watermark Detection under Perturbations** (2026), Sedaghati et al. [pdf](https://arxiv.org/abs/2606.15187) - Interspeech 2026 benchmark of 10 watermarking methods under no-box, black-box, and white-box perturbations.
- **Proactive Detection of Voice Cloning with Localized Watermarking** (2024), San Roman et al. [pdf](https://arxiv.org/abs/2401.17264) [code](https://github.com/facebookresearch/audioseal) - ICML 2024 AudioSeal paper on localized speech watermarking for voice cloning detection.
- **SilentCipher: Deep Audio Watermarking** (2024), Singh et al. [pdf](https://arxiv.org/abs/2406.03822) [code](https://github.com/sony/silentcipher) - Deep audio watermarking that removes the need for perceptual losses for stable training.
- **WavMark: Watermarking for Audio Generation** (2023), Chen et al. [pdf](https://arxiv.org/abs/2308.12770) [code](https://github.com/wavmark/wavmark) - Neural watermarking framework for tagging generated audio.
- **Improved DeepFake Detection Using Whisper Features** (2023), Kawa et al. [pdf](https://arxiv.org/abs/2306.01428) [code](https://github.com/piotrkawa/deepfake-whisper-features) - Interspeech 2023 study using Whisper encoder features for audio deepfake detection.
- **Automatic speaker verification spoofing and deepfake detection using wav2vec 2.0 and data augmentation** (2022), Tak et al. [pdf](https://arxiv.org/abs/2202.12233) [code](https://github.com/TakHemlata/SSL_Anti-spoofing) - Odyssey 2022 paper combining wav2vec 2.0 features with AASIST for spoofing detection.
- **AASIST: Audio Anti-Spoofing using Integrated Spectro-Temporal Graph Attention Networks** (2021), Jung et al. [pdf](https://arxiv.org/abs/2110.01200) [code](https://github.com/clovaai/aasist) - ICASSP 2022 graph attention model for unified spoofing detection.
- **Averaging Collusion Breaks Traceability in Personalized Neural Audio Watermarking** (2026), Liu et al. [pdf](https://arxiv.org/abs/2611.04400) [code](https://github.com/Silwan5z/neural-audio-watermark-collusion-attack) - Shows that sample-wise averaging of as few as two personalized watermarked copies breaks traceability across five neural watermarking systems, and proposes confidence screening as a partial defence.
- **Clustering-Free End-to-End Spoof Diarization with Encoder-Decoder Attractors** (2026), Jung et al. [pdf](https://arxiv.org/abs/2611.37187) [code](https://github.com/Bongsujung/E2E-SD) - E2E-SD reformulates spoof diarization as variable-cardinality temporal set prediction, jointly localizing spoofed regions and assigning spoofing methods with dynamic attractors instead of post-hoc clustering.
- **VeriSpoof: Beyond Real or Fake with One Audio LLM** (2026), Xiao and Dang [pdf](https://arxiv.org/abs/2611.04634) [code](https://github.com/swagshaw/VeriSpoof) - Uses one audio LLM for speech deepfake forensics, extending detection beyond binary real/fake classification to system attribution and evidence generation.
- **FakeMark: Deepfake Speech Attribution With Watermarked Artifacts** (2025), Ge et al. [pdf](https://arxiv.org/abs/2510.12042) [code](https://github.com/nii-yamagishilab/fakemark) - Injects artifact-correlated watermarks tied to deepfake systems so a trained collaborator can attribute the source generator and withstand distortions.
- **Legally validated evaluation framework for voice anonymization** (2025), Vauquier et al. [pdf](https://www.isca-archive.org/interspeech_2025/vauquier25_interspeech.pdf) - Interspeech 2025 framework using linkability and singling-out metrics derived from Article 29 Working Party Opinion 05/2014, rather than equal error rate alone, to evaluate voice anonymization.
- **First Steps Towards Voice Anonymization for Code-Switching Speech** (2025), Meyer et al. [pdf](https://arxiv.org/abs/2507.01765) - Interspeech 2025 study of voice anonymization on code-switched speech, extending evaluation beyond English read-speech benchmarks.
- **EASY: Emotion-aware Speaker Anonymization via Factorized Distillation** (2025), Yao et al. [pdf](https://arxiv.org/abs/2505.15004) - Interspeech 2025 method that uses factorized distillation to preserve emotion while anonymizing speaker identity.
- **DiffAnon: Diffusion-based Prosody Control for Voice Anonymization** (2026), Ülgen et al. [pdf](https://www.isca-archive.org/interspeech_2026/ulgen26b_interspeech.pdf) - Interspeech 2026 diffusion-based anonymization method using classifier-free guidance for inference-time prosody control and privacy-utility trade-offs.
- **SafeEar: Content Privacy-Preserving Audio Deepfake Detection** (2024), Li et al. [pdf](https://arxiv.org/abs/2409.09272) [code](https://github.com/LetterLiGo/SafeEar) - ACM CCS 2024 method that detects audio deepfakes without accessing speech content by combining a neural audio codec with content privacy preservation.
- **AV-Deepfake1M++: A Large-Scale Audio-Visual Deepfake Benchmark with Real-World Perturbations** (2025), Cai et al. [pdf](https://arxiv.org/abs/2507.20579) [code](https://github.com/ControlNet/AV-Deepfake1M) - ACM MM 2025 extension of AV-Deepfake1M providing about two million video clips with diverse audio-visual manipulations and real-world perturbation strategies.

</details>

### Papers > Surveys

<details>

<summary>Show surveys</summary>

- **A Survey of Full-Duplex Spoken Dialogue Systems: Architectural Hierarchy, Interaction Ontology, and Decision State Machine** (2026), Lu et al. [pdf](https://arxiv.org/abs/2606.19453) - Survey of full-duplex spoken-dialogue architectures, interaction phenomena, and decision-state modeling.
- **Automatic Speech Recognition in the Modern Era: Architectures, Training, and Evaluation** (2025), Nayeem et al. [pdf](https://arxiv.org/abs/2510.12827) - Survey of modern ASR architectures, training pipelines, evaluation practices, and open challenges.
- **Towards General Auditory Intelligence: Large Multimodal Models for Machine Listening and Speaking** (2025), Wang et al. [pdf](https://arxiv.org/abs/2511.01299) - Survey of large multimodal auditory models spanning machine listening, speaking, and audio-visual understanding.
- **Voice Cloning: Comprehensive Survey** (2025), Azzuni and Saddik [pdf](https://arxiv.org/abs/2505.00579) - Survey of voice cloning terminology, speaker adaptation, few-shot/zero-shot/multilingual settings, evaluation metrics, and datasets.
- **Recent Advances in Speech Language Models: A Survey** (2025), Cui et al. [pdf](https://aclanthology.org/2025.acl-long.682.pdf) - ACL 2025 SpeechLM survey on architectures, training, evaluation and challenges.
- **On The Landscape of Spoken Language Models: A Comprehensive Survey** (2025), Arora et al. [pdf](https://openreview.net/forum?id=BvxaP3sVbA) - TMLR 2025 survey unifying terminology and evaluation perspectives across pure-speech LM, speech-text hybrid, and end-to-end dialogue.
- **Towards Controllable Speech Synthesis in the Era of Large Language Models: A Systematic Survey** (2025), Xie et al. [pdf](https://aclanthology.org/2025.emnlp-main.40.pdf) - EMNLP 2025 survey of controllable TTS with LLM, diffusion, and natural-language control.
- **A Survey on Speech Large Language Models for Understanding** (2025), Peng et al. [pdf](https://doi.org/10.1109/JSTSP.2025.3640535) - IEEE JSTSP 2025 survey and taxonomy of Speech LLM for understanding.
- **WavChat: A Survey of Spoken Dialogue Models** (2024), Ji et al. [pdf](https://arxiv.org/abs/2411.13577) [project](https://github.com/jishengpeng/WavChat) - Survey of spoken dialogue models covering architectures, training, evaluation, and open challenges.
- **From Turn-Taking to Synchronous Dialogue: A Survey of Full-Duplex Spoken Language Models** (2025), Chen and Yu [pdf](https://arxiv.org/abs/2509.14515) [project](https://github.com/elpsykongloo/FD-SLMs) - Survey of full-duplex spoken language models structured around turn-taking and synchronous dialogue.

</details>

## Contributing

See the [contribution guide](CONTRIBUTING.md) to add or update an entry.

## Footnotes

See the [archived projects and datasets](docs/archived.md#english) for historical references.
