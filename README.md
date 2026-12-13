# Awesome Speech AI [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

- [简体中文](./README.zh.md) | **English**

> Speech recognition, synthesis, and audio cleanup tools, plus models, datasets, and papers.

[Find a tool](docs/catalog-guide.md) · [Offline Mandarin and mixed Chinese–English speech](docs/offline-chinese-speech.md) · [Third-party license audit](docs/license-audit.md)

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

- [ESPnet](https://github.com/espnet/espnet) ![stars](https://img.shields.io/github/stars/espnet/espnet.svg?cacheSeconds=86400) - End-to-end speech processing toolkit (ASR/TTS/translation/enhancement).
- [FunASR](https://github.com/modelscope/FunASR) ![stars](https://img.shields.io/github/stars/modelscope/FunASR.svg?cacheSeconds=86400) - End-to-end speech toolkit covering ASR, VAD, punctuation, diarization, and deployment workflows.
- [NVIDIA NeMo](https://github.com/NVIDIA-NeMo/Speech) ![stars](https://img.shields.io/github/stars/NVIDIA-NeMo/Speech.svg?cacheSeconds=86400) - NVIDIA speech AI framework (training + deployment for ASR/TTS/speaker).
- [SpeechBrain](https://github.com/speechbrain/speechbrain) ![stars](https://img.shields.io/github/stars/speechbrain/speechbrain.svg?cacheSeconds=86400) - PyTorch-based speech toolkit (ASR/speaker/enhancement/separation and more).
- [PaddleSpeech](https://github.com/PaddlePaddle/PaddleSpeech) ![stars](https://img.shields.io/github/stars/PaddlePaddle/PaddleSpeech.svg?cacheSeconds=86400) - Speech toolkit covering ASR/TTS/speaker/KWS with recipes and deployment tools.
- [Izwi](https://github.com/izwi-ai/izwi) ![stars](https://img.shields.io/github/stars/izwi-ai/izwi.svg?cacheSeconds=86400) - Local speech toolkit for transcription, speaker diarization, and synthesis, with a self-hosted OpenAI-compatible API.
- [audio.cpp](https://github.com/0xShug0/audio.cpp) ![stars](https://img.shields.io/github/stars/0xShug0/audio.cpp.svg?cacheSeconds=86400) - C++ and ggml runtime for local speech recognition, synthesis, and voice activity detection (Apache-2.0 code; model terms vary).
- [SLAM-LLM](https://github.com/X-LANCE/SLAM-LLM) ![stars](https://img.shields.io/github/stars/X-LANCE/SLAM-LLM.svg?cacheSeconds=86400) - Training and inference framework for speech, audio, and music LLMs with recipes for ASR, speech translation, and speech-to-speech models.

### Self-supervised Pretraining

- [S3PRL](https://github.com/s3prl/s3prl) ![stars](https://img.shields.io/github/stars/s3prl/s3prl.svg?cacheSeconds=86400) - Self-supervised speech pretraining & representation learning toolkit.
- [WavLM (in UniLM)](https://github.com/microsoft/unilm/tree/master/wavlm) ![stars](https://img.shields.io/github/stars/microsoft/unilm.svg?cacheSeconds=86400) - WavLM code and resources (part of the UniLM repository).
- [HuBERT (HF checkpoints)](https://huggingface.co/facebook/hubert-large-ls960-ft) - HuBERT-Large ASR checkpoint fine-tuned on LibriSpeech 960 h and distributed through Transformers; the base model is a masked-prediction speech encoder.
- [wav2vec 2.0 (HF checkpoints)](https://huggingface.co/facebook/wav2vec2-large-960h-lv60-self) - wav2vec2-large checkpoint self-trained on LibriSpeech 960 h and fine-tuned for English ASR, released for Transformers pipelines.
- [XLS-R (HF checkpoints)](https://huggingface.co/facebook/wav2vec2-xls-r-300m) - 300M cross-lingual wav2vec 2.0 encoder pre-trained on multilingual audio for fine-tuning on low-resource ASR, translation, and speaker tasks.
- [W2v-BERT 2.0](https://huggingface.co/facebook/w2v-bert-2.0) - Conformer-based multilingual speech encoder that combines contrastive and masked-prediction pre-training and serves as a feature extractor or fine-tuning base.
- [data2vec-audio](https://huggingface.co/facebook/data2vec-audio-large-960h) - data2vec audio model fine-tuned on LibriSpeech 960 h for English ASR, using self-supervised representations of masked latent targets.

## Text-to-Speech (TTS)

### TTS > Foundation Models

- [Chatterbox](https://github.com/resemble-ai/chatterbox) ![stars](https://img.shields.io/github/stars/resemble-ai/chatterbox.svg?cacheSeconds=86400) - Open-source TTS family by Resemble AI with multilingual support, zero-shot cloning, and paralinguistic tag control.
- [Coqui TTS](https://github.com/idiap/coqui-ai-TTS) ![stars](https://img.shields.io/github/stars/idiap/coqui-ai-TTS.svg?cacheSeconds=86400) - Maintained Idiap fork of the Coqui text-to-speech toolkit with training and inference support (MPL-2.0 code; model licenses vary).
- [Bark](https://github.com/suno-ai/bark) ![stars](https://img.shields.io/github/stars/suno-ai/bark.svg?cacheSeconds=86400) - Text-prompted audio/speech generation model.
- [StyleTTS 2](https://github.com/yl4579/StyleTTS2) ![stars](https://img.shields.io/github/stars/yl4579/StyleTTS2.svg?cacheSeconds=86400) - TTS implementation based on style diffusion + adversarial training.
- [Tortoise-TTS](https://github.com/neonbjb/tortoise-tts) ![stars](https://img.shields.io/github/stars/neonbjb/tortoise-tts.svg?cacheSeconds=86400) - Multi-speaker TTS reference implementation (slower inference).
- [Amphion](https://github.com/open-mmlab/Amphion) ![stars](https://img.shields.io/github/stars/open-mmlab/Amphion.svg?cacheSeconds=86400) - Audio/Music/Speech Generation toolkit with multiple TTS recipes and models.
- [CosyVoice](https://github.com/QwenAudio/CosyVoice) ![stars](https://img.shields.io/github/stars/QwenAudio/CosyVoice.svg?cacheSeconds=86400) - LLM-based multilingual/streaming TTS full-stack with training/inference/deployment.
- [Parler-TTS](https://github.com/huggingface/parler-tts) ![stars](https://img.shields.io/github/stars/huggingface/parler-tts.svg?cacheSeconds=86400) - High-quality TTS with natural language prompting.
- [MeloTTS](https://github.com/myshell-ai/MeloTTS) ![stars](https://img.shields.io/github/stars/myshell-ai/MeloTTS.svg?cacheSeconds=86400) - Multilingual TTS library.
- [Fish Speech](https://github.com/fishaudio/fish-speech) ![stars](https://img.shields.io/github/stars/fishaudio/fish-speech.svg?cacheSeconds=86400) - Multilingual expressive TTS; current code and Drama 3 license files use custom community terms, while S2-Pro weights use a separate research license.
- [KittenTTS](https://github.com/KittenML/KittenTTS) ![stars](https://img.shields.io/github/stars/KittenML/KittenTTS.svg?cacheSeconds=86400) - CPU-friendly TTS library with KittenTTS 2 Mini, Nano, and Pico ONNX models (repository code: Apache-2.0; model terms vary, and the full KittenTTS 2 checkpoint uses the Stellon Labs Community License).
- [Orpheus-TTS](https://github.com/canopyai/orpheus-tts) ![stars](https://img.shields.io/github/stars/canopyai/orpheus-tts.svg?cacheSeconds=86400) - Llama-3b based TTS with emotion control and streaming inference.
- [MOSS-TTSD](https://github.com/OpenMOSS/MOSS-TTSD) ![stars](https://img.shields.io/github/stars/OpenMOSS/MOSS-TTSD.svg?cacheSeconds=86400) - Long-form spoken dialogue generation model for expressive multi-speaker synthesis and zero-shot voice cloning.
- [CSM](https://github.com/SesameAILabs/csm) ![stars](https://img.shields.io/github/stars/SesameAILabs/csm.svg?cacheSeconds=86400) - Sesame's conversational speech generation model using text and audio context with a LLaMA backbone and Mimi audio decoder.
- [Dia](https://github.com/nari-labs/dia) ![stars](https://img.shields.io/github/stars/nari-labs/dia.svg?cacheSeconds=86400) - Nari Labs 1.6B TTS model for realistic multi-speaker dialogue with audio conditioning and nonverbal tags.
- [Kokoro](https://github.com/hexgrad/kokoro) ![stars](https://img.shields.io/github/stars/hexgrad/kokoro.svg?cacheSeconds=86400) - Lightweight 82M open-weight TTS model and inference library with Apache-licensed weights for efficient deployment.
- [Higgs Audio](https://github.com/boson-ai/higgs-audio) ![stars](https://img.shields.io/github/stars/boson-ai/higgs-audio.svg?cacheSeconds=86400) - Boson AI text-audio foundation model for expressive TTS, multi-speaker dialogue, and zero-shot voice cloning.
- [MegaTTS3](https://github.com/bytedance/MegaTTS3) ![stars](https://img.shields.io/github/stars/bytedance/MegaTTS3.svg?cacheSeconds=86400) - ByteDance lightweight diffusion-transformer TTS with accent intensity control and zero-shot voice cloning.
- [FireRedTTS-1S](https://github.com/FireRedTeam/FireRedTTS) ![stars](https://img.shields.io/github/stars/FireRedTeam/FireRedTTS.svg?cacheSeconds=86400) - Streamable LLM-based TTS system on the repository default branch; the original FireRedTTS v1 code remains on a separate branch.
- [OuteTTS](https://github.com/edwko/OuteTTS) ![stars](https://img.shields.io/github/stars/edwko/OuteTTS.svg?cacheSeconds=86400) - Pure language-model TTS with voice cloning and llama.cpp / Transformers / vLLM backends.
- [Llasa](https://github.com/zhenye234/LLaSA_training) ![stars](https://img.shields.io/github/stars/zhenye234/LLaSA_training.svg?cacheSeconds=86400) - LLaMA-based TTS on single-codebook X-Codec2 tokens, studying train- and inference-time compute scaling.
- [SoulX-Podcast](https://github.com/Soul-AILab/SoulX-Podcast) ![stars](https://img.shields.io/github/stars/Soul-AILab/SoulX-Podcast.svg?cacheSeconds=86400) - Multi-speaker, multi-dialect podcast-style long-form dialogue speech generation.
- [Step-Audio-EditX](https://github.com/stepfun-ai/Step-Audio-EditX) ![stars](https://img.shields.io/github/stars/stepfun-ai/Step-Audio-EditX.svg?cacheSeconds=86400) - A 3B LLM-based audio editing model for emotion, speaking style, and paralinguistic editing plus zero-shot TTS.
- [Inflect v3](https://github.com/owenawsong/Inflect) ![stars](https://img.shields.io/github/stars/owenawsong/Inflect.svg?cacheSeconds=86400) - Compact English TTS family for local inference, with three model sizes and CPU and CUDA support for Mini.
- [Ninada](https://github.com/hemanth/ninada) ![stars](https://img.shields.io/github/stars/hemanth/ninada.svg?cacheSeconds=86400) - Local ONNX TTS for Classical Sanskrit, Indian English, and ten other Indian languages, with browser, Node.js, and Python runtimes.
- [Libra-TTS](https://github.com/ekambrar100/Libra-TTS) ![stars](https://img.shields.io/github/stars/ekambrar100/Libra-TTS.svg?cacheSeconds=86400) - Distilled Qwen3-TTS model with 16 languages, eight preset voices, and local inference via ONNX, MLX, or CUDA (Apache-2.0 weights).
- [Scylla's Band v4](https://github.com/lowkeytea/scyllasband) ![stars](https://img.shields.io/github/stars/lowkeytea/scyllasband.svg?cacheSeconds=86400) - Controllable local speech synthesis model with 14 preset voices, multilingual speech, and score-driven English singing.
- [tiny-voca](https://github.com/n4ze3m/tiny-voca) ![stars](https://img.shields.io/github/stars/n4ze3m/tiny-voca.svg?cacheSeconds=86400) - Compact 4.5M-parameter American English TTS with two synthetic voices, CPU/browser inference, and a published training recipe.
- [MagpieTTS Multilingual 357M](https://huggingface.co/nvidia/magpie_tts_multilingual_357m) - NVIDIA speech synthesis model with 12 languages, five preset voices, and long-form generation (NVIDIA Open Model License weights).
- [FireRedTTS3](https://github.com/FireRedTeam/FireRedTTS3) ![stars](https://img.shields.io/github/stars/FireRedTeam/FireRedTTS3.svg?cacheSeconds=86400) - Unified speech generation and editing model with zero-shot cloning across 24 languages and 21 Chinese dialects plus instruction-guided voice design.
- [dots.tts](https://github.com/studio-dots-ai/dots.tts) ![stars](https://img.shields.io/github/stars/studio-dots-ai/dots.tts.svg?cacheSeconds=86400) - Fully continuous 2B-parameter autoregressive TTS over a 48 kHz AudioVAE, with pretrained, MeanFlow-distilled and streaming checkpoints.
- [ChatTTS](https://github.com/2noise/ChatTTS) ![stars](https://img.shields.io/github/stars/2noise/ChatTTS.svg?cacheSeconds=86400) - Dialogue-oriented Chinese and English TTS that models prosody, including laughter, pauses and interjections; code is AGPL-3.0 and released weights are non-commercial.
- [Style-Bert-VITS2](https://github.com/litagin02/Style-Bert-VITS2) ![stars](https://img.shields.io/github/stars/litagin02/Style-Bert-VITS2.svg?cacheSeconds=86400) - Japanese Bert-VITS2 variant adding BERT-conditioned style-strength control, with training code, ONNX conversion and CPU-capable inference.
- [Silero Models](https://github.com/snakers4/silero-models) ![stars](https://img.shields.io/github/stars/snakers4/silero-models.svg?cacheSeconds=86400) - CPU-oriented multilingual TTS with PyTorch Hub and pip use, including Russian stress handling and CIS and Indic voice sets.
- [Irodori-TTS](https://github.com/Aratako/Irodori-TTS) ![stars](https://img.shields.io/github/stars/Aratako/Irodori-TTS.svg?cacheSeconds=86400) - Japanese flow-matching TTS (rectified-flow DiT over DACVAE latents) whose v5-Small release supports text-described voice design, reference-audio cloning and up to 60 seconds per generation.
- [Maya-1](https://huggingface.co/maya-research/maya1) - 3.30B-parameter Llama-style TTS model that predicts SNAC 24 kHz audio codes from text plus a natural-language voice description, with reference inference code in the model repository.

### TTS > Zero-Shot / Few-Shot

- [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) ![stars](https://img.shields.io/github/stars/QwenLM/Qwen3-TTS.svg?cacheSeconds=86400) - Open-source TTS model with voice cloning and streaming/inference tooling.
- [Zonos](https://github.com/Zyphra/Zonos) ![stars](https://img.shields.io/github/stars/Zyphra/Zonos.svg?cacheSeconds=86400) - Open multilingual TTS model with strong expressiveness.
- [Index-TTS](https://github.com/index-tts/index-tts) ![stars](https://img.shields.io/github/stars/index-tts/index-tts.svg?cacheSeconds=86400) - Controllable zero-shot TTS.
- [VoxCPM](https://github.com/OpenBMB/VoxCPM) ![stars](https://img.shields.io/github/stars/OpenBMB/VoxCPM.svg?cacheSeconds=86400) - Tokenizer-free TTS with continuous space modeling, 5-second voice cloning.
- [GLM-TTS](https://github.com/zai-org/GLM-TTS) ![stars](https://img.shields.io/github/stars/zai-org/GLM-TTS.svg?cacheSeconds=86400) - Controllable/emotional zero-shot TTS with multi-reward RL, supports streaming.
- [Sopro](https://github.com/samuel-vitorino/sopro) ![stars](https://img.shields.io/github/stars/samuel-vitorino/sopro.svg?cacheSeconds=86400) - Lightweight real-time TTS with zero-shot voice cloning.
- [Audio8 TTS Realistic-Air](https://huggingface.co/Edge0/Audio8-TTS-Realistic-Air) - Zero-shot TTS model with 0.6B parameters and 23 languages (Apache-2.0 weights for this variant).
- [ZeroTTS](https://github.com/zeroweight-ai/ZeroTTS) ![stars](https://img.shields.io/github/stars/zeroweight-ai/ZeroTTS.svg?cacheSeconds=86400) - Vietnamese zero-shot TTS with streaming ONNX inference on CPU.
- [VoiceCraft](https://github.com/jasonppy/VoiceCraft) ![stars](https://img.shields.io/github/stars/jasonppy/VoiceCraft.svg?cacheSeconds=86400) - Token-infilling codec language model for zero-shot speech editing and TTS; code is CC BY-NC-SA 4.0 and released weights use the non-commercial Coqui Public Model License.
- [IndicF5](https://github.com/AI4Bharat/IndicF5) ![stars](https://img.shields.io/github/stars/AI4Bharat/IndicF5.svg?cacheSeconds=86400) - Zero-shot TTS for 11 Indian languages trained on 1,417 hours of Indic speech, conditioned on a reference clip and its transcript.
- [VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) ![stars](https://img.shields.io/github/stars/pnnbao97/VieNeu-TTS.svg?cacheSeconds=86400) - Vietnamese on-device TTS with instant voice cloning, 48 kHz output and 25 preset voices; v3 Turbo is the latest open release (Apache-2.0 weights) while v4 is API-only.

### TTS > Diffusion / Flow Matching Methods

- [F5-TTS](https://github.com/SWivid/F5-TTS) ![stars](https://img.shields.io/github/stars/SWivid/F5-TTS.svg?cacheSeconds=86400) - Flow-matching TTS (code: MIT; official pretrained weights: CC BY-NC 4.0).
- [Matcha-TTS](https://github.com/shivammehta25/Matcha-TTS) ![stars](https://img.shields.io/github/stars/shivammehta25/Matcha-TTS.svg?cacheSeconds=86400) - Fast non-autoregressive TTS with conditional flow matching (official ICASSP 2024 code).
- [Grad-TTS](https://github.com/WelkinYang/GradTTS) ![stars](https://img.shields.io/github/stars/WelkinYang/GradTTS.svg?cacheSeconds=86400) - PyTorch implementation of Grad-TTS (diffusion probabilistic model for TTS).
- [RapFlow-TTS](https://github.com/naver-ai/RapFlow-TTS) ![stars](https://img.shields.io/github/stars/naver-ai/RapFlow-TTS.svg?cacheSeconds=86400) - Official Interspeech 2025 TTS implementation using improved consistency flow matching for rapid high-fidelity synthesis with fewer steps.

### TTS > Vocoders

- [HiFi-GAN](https://github.com/jik876/hifi-gan) ![stars](https://img.shields.io/github/stars/jik876/hifi-gan.svg?cacheSeconds=86400) - GAN-based neural vocoder for efficient high-fidelity speech synthesis.
- [BigVGAN](https://github.com/NVIDIA/BigVGAN) ![stars](https://img.shields.io/github/stars/NVIDIA/BigVGAN.svg?cacheSeconds=86400) - NVIDIA universal neural vocoder trained at scale for robust out-of-distribution audio (ICLR 2023).
- [Vocos](https://github.com/gemelo-ai/vocos) ![stars](https://img.shields.io/github/stars/gemelo-ai/vocos.svg?cacheSeconds=86400) - Fourier-based neural vocoder that predicts spectral coefficients for fast high-quality synthesis.
- [Parallel WaveGAN](https://github.com/kan-bayashi/ParallelWaveGAN) ![stars](https://img.shields.io/github/stars/kan-bayashi/ParallelWaveGAN.svg?cacheSeconds=86400) - PyTorch vocoder codebase used by ESPnet recipes that implements Parallel WaveGAN alongside MelGAN, multi-band MelGAN, HiFi-GAN and StyleMelGAN, with pretrained LJSpeech checkpoints linked from the README.
- [MelGAN](https://github.com/descriptinc/melgan-neurips) ![stars](https://img.shields.io/github/stars/descriptinc/melgan-neurips.svg?cacheSeconds=86400) - Official Descript MelGAN repository whose torch.hub entry point loads two pretrained vocoders (`linda_johnson` and `multi_speaker`) for mel-spectrogram inversion.
- [WaveGlow](https://github.com/NVIDIA/waveglow) ![stars](https://img.shields.io/github/stars/NVIDIA/waveglow.svg?cacheSeconds=86400) - NVIDIA's flow-based mel-spectrogram vocoder that generates audio in a single non-autoregressive network, with a 256-channel LJSpeech checkpoint (`waveglow_256channels.pt`) published from the README.
- [WaveRNN](https://github.com/fatchord/WaveRNN) ![stars](https://img.shields.io/github/stars/fatchord/WaveRNN.svg?cacheSeconds=86400) - PyTorch WaveRNN implementation from the DeepMind paper with a Tacotron front end; two LJSpeech pretrained models (WaveRNN with mixture-of-logistics output at 800k steps and Tacotron at 180k) ship in the repository's `pretrained/` folder.
- [DiffWave](https://github.com/lmnt-com/diffwave) ![stars](https://img.shields.io/github/stars/lmnt-com/diffwave.svg?cacheSeconds=86400) - LMNT's diffusion vocoder with a pip-installable package and a 31 MB 22.05 kHz LJSpeech checkpoint; the README reports a real-time factor of 0.87 for the released model.

### TTS > Low-Latency / Real-time

- [Kyutai pocket-tts](https://github.com/kyutai-labs/pocket-tts) ![stars](https://img.shields.io/github/stars/kyutai-labs/pocket-tts.svg?cacheSeconds=86400) - CPU-friendly small TTS for on-device/low-resource real-time playback.
- [Kyutai delayed-streams-modeling](https://github.com/kyutai-labs/delayed-streams-modeling) ![stars](https://img.shields.io/github/stars/kyutai-labs/delayed-streams-modeling.svg?cacheSeconds=86400) - Delayed Stream Modeling (DSM): unified framework for streaming STT/TTS.
- [Kyutai unmute](https://github.com/kyutai-labs/unmute) ![stars](https://img.shields.io/github/stars/kyutai-labs/unmute.svg?cacheSeconds=86400) - Voice interface layer adding listen/speak capabilities to text LLMs.
- [LLMVoX](https://github.com/mbzuai-oryx/LLMVoX) ![stars](https://img.shields.io/github/stars/mbzuai-oryx/LLMVoX.svg?cacheSeconds=86400) - Autoregressive streaming TTS for LLM outputs with multi-queue generation and end-to-end latency as low as 300ms.
- [MOSS-TTS-Realtime](https://github.com/OpenMOSS/MOSS-TTS#moss-tts-realtime) ![stars](https://img.shields.io/github/stars/OpenMOSS/MOSS-TTS.svg?cacheSeconds=86400) - Multi-turn context-aware real-time streaming TTS for low-latency voice agents with incremental synthesis and 180 ms TTFB.
- [RealtimeTTS](https://github.com/KoljaB/RealtimeTTS) ![stars](https://img.shields.io/github/stars/KoljaB/RealtimeTTS.svg?cacheSeconds=86400) - Low-latency streaming TTS library wrapping multiple local and cloud engines.
- [TontaubeV1.1 Flash](https://huggingface.co/TontaubeAI/TontaubeV1.1-Flash) - Single-voice English streaming TTS with local CPU, GPU, and browser inference.
- [Antalia-2 Mini](https://huggingface.co/cloud0day3/antalia-mini) - Single-voice Turkish TTS model with 7.6 million parameters and local CPU or browser inference.
- [Phonon 31M EN](https://github.com/gradium-ai/xn-ptts) ![stars](https://img.shields.io/github/stars/gradium-ai/xn-ptts.svg?cacheSeconds=86400) - Rust runtime for streaming English text-to-speech on CPU and in the browser (31M English weights are Apache-2.0).
- [Flock Speech](https://github.com/flockspeech/flockspeech) ![stars](https://img.shields.io/github/stars/flockspeech/flockspeech.svg?cacheSeconds=86400) - Local CPU text-to-speech with ONNX models and two US English voices for narration and dialogue.
- [Paradee 8M](https://github.com/sahilmahendrakar/paradee) ![stars](https://img.shields.io/github/stars/sahilmahendrakar/paradee.svg?cacheSeconds=86400) - Small CPU-friendly Kokoro-82M distillation with an 8.5 MB INT8 ONNX checkpoint, eight preset voices, and four languages.
- [sanoTTS](https://github.com/Ampixa/sanoTTS) ![stars](https://img.shields.io/github/stars/Ampixa/sanoTTS.svg?cacheSeconds=86400) - Tiny neural speech synthesis family with offline inference on supported ESP32-S3 configurations and in the browser via WebAssembly.
- [Maya 2 Native](https://github.com/MayaResearch/maya2-native) ![stars](https://img.shields.io/github/stars/MayaResearch/maya2-native.svg?cacheSeconds=86400) - Streaming TTS for 11 Indian languages and English, with 20 built-in voices and a WebSocket interface.
- [canto-tts](https://github.com/typangaa/canto-tts) ![stars](https://img.shields.io/github/stars/typangaa/canto-tts.svg?cacheSeconds=86400) - Cantonese (Hong Kong) TTS SDK running on ONNX Runtime on CPU, using Jyutping phoneme input and a 0.1B MOSS-TTS-Nano backbone.
- [Breeze-TTS-2.cpp](https://github.com/HoppouAI/Breeze-TTS-2.cpp) ![stars](https://img.shields.io/github/stars/HoppouAI/Breeze-TTS-2.cpp.svg?cacheSeconds=86400) - C++/ggml runtime for Breeze TTS 2 GGUF weights, with Vulkan or CPU inference, voice design/cloning and a streaming HTTP/WebSocket server.
- [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) ![stars](https://img.shields.io/github/stars/thewh1teagle/kokoro-onnx.svg?cacheSeconds=86400) - ONNX Runtime port of Kokoro-82M with ~300 MB fp32 and ~80 MB quantized models published as GitHub release assets, plus a pip package and near-real-time CPU synthesis.
- [TTS.cpp](https://github.com/mmwillet/TTS.cpp) ![stars](https://img.shields.io/github/stars/mmwillet/TTS.cpp.svg?cacheSeconds=86400) - GGUF/ggml inference project for Kokoro, Parler-TTS, Dia and Orpheus with quantized GGUF conversions on Hugging Face; the README describes it as macOS-first and still a proof of concept.

### TTS > Server / Deployment

- [parler-tts-server](https://github.com/fedirz/parler-tts-server) ![stars](https://img.shields.io/github/stars/fedirz/parler-tts-server.svg?cacheSeconds=86400) - OpenAI-compatible TTS API server for Parler-TTS (Docker deployable).
- [parler-tts-fastapi](https://github.com/parisneo/parler-tts-fastapi) ![stars](https://img.shields.io/github/stars/parisneo/parler-tts-fastapi.svg?cacheSeconds=86400) - FastAPI service for Parler-TTS with streaming response.
- [Qwen3-TTS OpenAI FastAPI](https://github.com/groxaxo/Qwen3-TTS-Openai-Fastapi) ![stars](https://img.shields.io/github/stars/groxaxo/Qwen3-TTS-Openai-Fastapi.svg?cacheSeconds=86400) - OpenAI-compatible API server for Qwen3-TTS (FastAPI-based).
- [faster-qwen3-tts](https://github.com/andimarafioti/faster-qwen3-tts) ![stars](https://img.shields.io/github/stars/andimarafioti/faster-qwen3-tts.svg?cacheSeconds=86400) - Real-time Qwen3-TTS inference acceleration using CUDA Graph capture.
- [Wyoming Piper](https://github.com/OHF-Voice/wyoming-piper) ![stars](https://img.shields.io/github/stars/OHF-Voice/wyoming-piper.svg?cacheSeconds=86400) - Wyoming protocol server for Piper (Home Assistant integration).
- [TTS-WebUI](https://github.com/rsxdalv/TTS-WebUI) ![stars](https://img.shields.io/github/stars/rsxdalv/TTS-WebUI.svg?cacheSeconds=86400) - Unified WebUI aggregating multiple TTS/VC/Audio models (extensible).
- [Piper (maintained)](https://github.com/OHF-Voice/piper1-gpl) ![stars](https://img.shields.io/github/stars/OHF-Voice/piper1-gpl.svg?cacheSeconds=86400) - Fast local neural TTS engine with GPL-3.0-or-later code; check each voice’s terms separately.
- [Tsubaki TTS Engine](https://github.com/MrHryhorii/SmartStack/tree/main/ONNX_Runner) ![stars](https://img.shields.io/github/stars/MrHryhorii/SmartStack.svg?cacheSeconds=86400) - Local C#/.NET TTS server combining Piper synthesis with OpenVoice V2 voice cloning, real-time streaming, and an OpenAI-compatible API for Windows and Linux.
- [VibeVoice](https://github.com/microsoft/VibeVoice) ![stars](https://img.shields.io/github/stars/microsoft/VibeVoice.svg?cacheSeconds=86400) - Speech research toolkit with streaming text input in Realtime-0.5B; the original long-form multi-speaker TTS code was removed.
- [Parler-tts-streaming (SSE)](https://github.com/inferless/Parler-tts-streaming) ![stars](https://img.shields.io/github/stars/inferless/Parler-tts-streaming.svg?cacheSeconds=86400) - SSE streaming audio output example for Parler-TTS.
- [Home Assistant Piper Add-on](https://github.com/home-assistant/app-piper) ![stars](https://img.shields.io/github/stars/home-assistant/app-piper.svg?cacheSeconds=86400) - Official Home Assistant add-on for Piper.
- [StyleTTS-WebUI](https://github.com/JarodMica/StyleTTS-WebUI) ![stars](https://img.shields.io/github/stars/JarodMica/StyleTTS-WebUI.svg?cacheSeconds=86400) - WebUI wrapper for StyleTTS2.
- [StyleTTS2_GUI](https://github.com/effusiveperiscope/StyleTTS2_GUI) ![stars](https://img.shields.io/github/stars/effusiveperiscope/StyleTTS2_GUI.svg?cacheSeconds=86400) - Windows GUI packaging for StyleTTS2.
- [SilentVoice](https://github.com/blaite164/SilentVoice-TTS) ![stars](https://img.shields.io/github/stars/blaite164/SilentVoice-TTS.svg?cacheSeconds=86400) - Windows real-time TTS desktop app aggregating local CPU/GPU TTS models, OpenVoice v2, and cloud APIs with local/cloud LLM typo correction, game overlay, and OBS subtitles.
- [any-tts](https://github.com/Rheosoph/any-tts) ![stars](https://img.shields.io/github/stars/Rheosoph/any-tts.svg?cacheSeconds=86400) - Rust inference library with a unified API for local synthesis via Kokoro, Qwen3-TTS, and other model backends (model terms vary).
- [Minimal TTS](https://github.com/alirezazd/minimal-tts) ![stars](https://img.shields.io/github/stars/alirezazd/minimal-tts.svg?cacheSeconds=86400) - Offline desktop read-aloud app with synchronized word highlighting and batch conversion via a command-line tool, using Kokoro-82M.
- [Inknarrate](https://github.com/NadirWeb-App/Inknarrate-OS) ![stars](https://img.shields.io/github/stars/NadirWeb-App/Inknarrate-OS.svg?cacheSeconds=86400) - Browser-local text-to-speech workspace with sentence-level editing, document imports, and WAV, MP3, or subtitle export.
- [Abogen](https://github.com/denizsafak/abogen) ![stars](https://img.shields.io/github/stars/denizsafak/abogen.svg?cacheSeconds=86400) - Kokoro-based audiobook converter for EPUBs, PDFs, and text with synchronized subtitles and chaptered M4B export.
- [Chickadee](https://github.com/sahilmahendrakar/chickadee) ![stars](https://img.shields.io/github/stars/sahilmahendrakar/chickadee.svg?cacheSeconds=86400) - Local Chromium read-aloud extension with in-page sentence highlighting, built-in CPU Paradee, and optional WebGPU Kokoro.
- [RHVoice](https://github.com/RHVoice/RHVoice) ![stars](https://img.shields.io/github/stars/RHVoice/RHVoice.svg?cacheSeconds=86400) - Multilingual speech synthesizer with NVDA, Speech Dispatcher, SAPI5, and Android TTS integration (voice terms vary).
- [VOICEVOX ENGINE](https://github.com/VOICEVOX/voicevox_engine) ![stars](https://img.shields.io/github/stars/VOICEVOX/voicevox_engine.svg?cacheSeconds=86400) - Local Japanese text-to-speech HTTP engine for the VOICEVOX editor (LGPL-3.0 code option; voice terms vary).
- [mlx-audio](https://github.com/Neywa-Labs/mlx-audio) ![stars](https://img.shields.io/github/stars/Neywa-Labs/mlx-audio.svg?cacheSeconds=86400) - Apple Silicon MLX library that runs TTS, STT and speech-to-speech models behind an OpenAI-compatible API server and web UI.
- [Kokoro-FastAPI](https://github.com/remsky/Kokoro-FastAPI) ![stars](https://img.shields.io/github/stars/remsky/Kokoro-FastAPI.svg?cacheSeconds=86400) - Dockerized OpenAI-compatible `/v1/audio/speech` server for Kokoro-82M, with CPU, CUDA and ROCm images on GHCR and a hash-pinned model download.
- [Chatterbox TTS Server](https://github.com/devnen/Chatterbox-TTS-Server) ![stars](https://img.shields.io/github/stars/devnen/Chatterbox-TTS-Server.svg?cacheSeconds=86400) - Self-hosted Web UI and OpenAI-compatible API around the Chatterbox family, including the 23-language Multilingual model and the 350M Turbo model with paralinguistic tags.
- [ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) ![stars](https://img.shields.io/github/stars/DrewThomasson/ebook2audiobook.svg?cacheSeconds=86400) - Converts EPUB, PDF and text files into chaptered M4B audiobooks through pluggable TTS engines, with GUI, CLI and Docker entry points and optional voice cloning.
- [Audiblez](https://github.com/santinic/audiblez) ![stars](https://img.shields.io/github/stars/santinic/audiblez.svg?cacheSeconds=86400) - Pip-installable EPUB-to-M4B audiobook generator built on Kokoro-82M, with a v4 GUI and optional CUDA acceleration.
- [Speech Note (dsnote)](https://github.com/mkiol/dsnote) ![stars](https://img.shields.io/github/stars/mkiol/dsnote.svg?cacheSeconds=86400) - Linux and Sailfish OS desktop app for offline speech-to-text, text-to-speech and translation, shipping as the `net.mkiol.SpeechNote` Flatpak and supporting Coqui, Parler-TTS, F5-TTS and Qwen3-TTS engines.
- [Voice-Pro](https://github.com/abus-aikorea/voice-pro) ![stars](https://img.shields.io/github/stars/abus-aikorea/voice-pro.svg?cacheSeconds=86400) - Gradio WebUI for multilingual dubbing and translation that combines Whisper transcription, Demucs separation and TTS/cloning engines such as Edge-TTS, Kokoro, F5-TTS, CosyVoice and VoxCPM2.

### TTS > Text Frontend (G2P / Text Normalization)

- [eSpeak NG](https://github.com/espeak-ng/espeak-ng) ![stars](https://img.shields.io/github/stars/espeak-ng/espeak-ng.svg?cacheSeconds=86400) - Compact formant synthesizer for 100+ languages, widely used as a phonemizer backend for neural TTS.
- [phonemizer](https://github.com/bootphon/phonemizer) ![stars](https://img.shields.io/github/stars/bootphon/phonemizer.svg?cacheSeconds=86400) - Python text-to-phones converter for many languages using eSpeak, Festival, and other backends.
- [WeTextProcessing](https://github.com/wenet-e2e/WeTextProcessing) ![stars](https://img.shields.io/github/stars/wenet-e2e/WeTextProcessing.svg?cacheSeconds=86400) - WFST-based text normalization and inverse text normalization for Chinese, English, and Japanese.
- [NeMo Text Processing](https://github.com/NVIDIA/NeMo-text-processing) ![stars](https://img.shields.io/github/stars/NVIDIA/NeMo-text-processing.svg?cacheSeconds=86400) - NVIDIA WFST-based text normalization and inverse text normalization for ASR and TTS.
- [Misaki](https://github.com/hexgrad/misaki) ![stars](https://img.shields.io/github/stars/hexgrad/misaki.svg?cacheSeconds=86400) - Grapheme-to-phoneme engine designed for Kokoro TTS, with language-specific phonemization.
- [RenikudPlus](https://github.com/maxmelichov/RenikudPlus) ![stars](https://img.shields.io/github/stars/maxmelichov/RenikudPlus.svg?cacheSeconds=86400) - Hebrew text frontend with stress-marked IPA and optional vowel points.
- [yomi](https://github.com/hdae/yomi) ![stars](https://img.shields.io/github/stars/hdae/yomi.svg?cacheSeconds=86400) - Browser-local Japanese grapheme-to-phoneme frontend in TypeScript that outputs pitch-accent positions and accent-phrase boundaries.
- [dizione](https://github.com/n4ze3m/dizione) ![stars](https://img.shields.io/github/stars/n4ze3m/dizione.svg?cacheSeconds=86400) - English phonemizer combining a pronunciation dictionary, text rules, and a compact model for out-of-vocabulary words.
- [pyopenjtalk-plus](https://github.com/tsukumijima/pyopenjtalk-plus) ![stars](https://img.shields.io/github/stars/tsukumijima/pyopenjtalk-plus.svg?cacheSeconds=86400) - Python Open JTalk frontend for Japanese phonemization and pitch-accent analysis, with an updated dictionary and prebuilt wheels.
- [Libtashkeel](https://github.com/mush42/libtashkeel) ![stars](https://img.shields.io/github/stars/mush42/libtashkeel.svg?cacheSeconds=86400) - Rust library and command-line tool for restoring Arabic diacritics, with Python bindings for text preprocessing.
- [SEA-G2P](https://github.com/pnnbao97/sea-g2p) ![stars](https://img.shields.io/github/stars/pnnbao97/sea-g2p.svg?cacheSeconds=86400) - Rust-based text-to-phoneme converter for Vietnamese, Thai and Indonesian with English code-switching, exposed to Python and C, and used as the phonemizer inside VieNeu-TTS.
- [CharsiuG2P](https://github.com/lingjzhu/CharsiuG2P) ![stars](https://img.shields.io/github/stars/lingjzhu/CharsiuG2P.svg?cacheSeconds=86400) - ByT5-based multilingual G2P covering 100 languages through the Hugging Face checkpoint `charsiu/g2p_multilingual_byT5_tiny_16_layers_100`; the README warns that its Uzbek dictionary is incorrect.
- [Epitran](https://github.com/dmort27/epitran) ![stars](https://img.shields.io/github/stars/dmort27/epitran.svg?cacheSeconds=86400) - Rule-based orthography-to-IPA transliteration library with mapping tables for many languages, including low-resource ones; Mandarin and Cantonese require CC-CEDICT/CC-Canto dictionaries that cannot be redistributed with the package.
- [num2words](https://github.com/savoirfairelinux/num2words) ![stars](https://img.shields.io/github/stars/savoirfairelinux/num2words.svg?cacheSeconds=86400) - Number-to-words library for TTS text normalization that converts cardinals, ordinals and decimals from the Python API or the `num2words` command; the latest release is 0.5.14 (December 2024).
- [pypinyin](https://github.com/mozillazg/python-pinyin) ![stars](https://img.shields.io/github/stars/mozillazg/python-pinyin.svg?cacheSeconds=86400) - Han-to-Pinyin converter that chooses readings by phrase to disambiguate polyphones and can also output zhuyin or Wade-Giles, commonly used to prepare Mandarin text for TTS front ends.

## Automatic Speech Recognition (ASR)

### ASR > Foundation Models

- [Whisper](https://github.com/openai/whisper) ![stars](https://img.shields.io/github/stars/openai/whisper.svg?cacheSeconds=86400) - General-purpose ASR foundation model with multilingual support and translation capabilities.
- [Canary-1B-v2](https://huggingface.co/nvidia/canary-1b-v2) - Official NVIDIA multilingual ASR + speech translation foundation model with word-level timestamps and language-ID support.
- [SenseVoice](https://github.com/QwenAudio/SenseVoice) ![stars](https://img.shields.io/github/stars/QwenAudio/SenseVoice.svg?cacheSeconds=86400) - Speech foundation model for multilingual ASR, spoken language identification, emotion recognition, and audio event detection with low-latency inference.
- [Kaldi](https://github.com/kaldi-asr/kaldi) ![stars](https://img.shields.io/github/stars/kaldi-asr/kaldi.svg?cacheSeconds=86400) - Classic ASR toolkit with rich research/production ecosystem.
- [WeNet](https://github.com/wenet-e2e/wenet) ![stars](https://img.shields.io/github/stars/wenet-e2e/wenet.svg?cacheSeconds=86400) - Production-oriented end-to-end ASR toolkit with streaming/offline recipes.
- [Vosk](https://github.com/alphacep/vosk-api) ![stars](https://img.shields.io/github/stars/alphacep/vosk-api.svg?cacheSeconds=86400) - Offline ASR API with multilingual models and streaming support (API code: Apache-2.0; model terms vary).
- [Voxtral Mini 3B](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) - Mistral's open audio-language model for multilingual transcription, translation, long-form audio understanding, and voice-driven function calling.
- [VibeVoice-ASR](https://huggingface.co/microsoft/VibeVoice-ASR) - Microsoft's long-form speech recognition model for structured who/when/what transcription with multilingual and custom-context support.
- [FireRedASR2S](https://github.com/FireRedTeam/FireRedASR2S) ![stars](https://img.shields.io/github/stars/FireRedTeam/FireRedASR2S.svg?cacheSeconds=86400) - All-in-one ASR system with released ASR, VAD, language-identification, and punctuation modules, downloadable weights, and broad Chinese dialect coverage.
- [FireRedASR](https://github.com/FireRedTeam/FireRedASR) ![stars](https://img.shields.io/github/stars/FireRedTeam/FireRedASR.svg?cacheSeconds=86400) - Industrial-grade Mandarin, Chinese dialect, and English ASR models (AED and LLM variants) with lyrics recognition.
- [Distil-Whisper](https://github.com/huggingface/distil-whisper) ![stars](https://img.shields.io/github/stars/huggingface/distil-whisper.svg?cacheSeconds=86400) - Distilled Whisper variants that are about 6x faster and 50% smaller within 1% WER.
- [Oruk Fourier 2B](https://huggingface.co/oruk/oruk-fourier-2b) - Open-weight 2B English ASR model (Qwen3-ASR architecture, CC BY-NC 4.0) with 5.52% Open ASR v1.16.3 average WER and BF16, GGUF, ONNX, and MLX weights.
- [Granite Speech 4.1 2B Plus](https://huggingface.co/ibm-granite/granite-speech-4.1-2b-plus) - Speech recognition model with prompt-selectable speaker-attributed transcription or word-level timestamps (Apache-2.0 weights).
- [Canary-Qwen-2.5B](https://huggingface.co/nvidia/canary-qwen-2.5b) - NVIDIA speech-augmented language model that pairs a FastConformer encoder with a Qwen decoder for English transcription, released with NeMo inference code.
- [MMS-1B-all](https://huggingface.co/facebook/mms-1b-all) - Meta's 1B-parameter MMS Wav2Vec2 ASR checkpoint that swaps per-language adapters to cover 1,162 languages (CC-BY-NC 4.0 weights).

### ASR > Real-time / Streaming

- [Earlybird](https://github.com/sahilmahendrakar/earlybird) ![stars](https://img.shields.io/github/stars/sahilmahendrakar/earlybird.svg?cacheSeconds=86400) - Compact English streaming recognizer trained on truncated audio to predict unfinished words with confidence estimates (MIT code and weights).
- [Kyutai Hibiki](https://github.com/kyutai-labs/hibiki) ![stars](https://img.shields.io/github/stars/kyutai-labs/hibiki.svg?cacheSeconds=86400) - Streaming speech-to-speech translation (S2ST) system.
- [Hibiki-Zero](https://github.com/kyutai-labs/hibiki-zero) ![stars](https://img.shields.io/github/stars/kyutai-labs/hibiki-zero.svg?cacheSeconds=86400) - Simultaneous translation from French, Spanish, Portuguese, and German to English, with voice transfer and text output (MIT code; CC BY-NC-SA 4.0 checkpoint).
- [NAST-S2x](https://github.com/ictnlp/NAST-S2x) ![stars](https://img.shields.io/github/stars/ictnlp/NAST-S2x.svg?cacheSeconds=86400) - Non-autoregressive end-to-end simultaneous speech-to-any translation (S2S & S2T).
- [SimulStreaming](https://github.com/ufal/SimulStreaming) ![stars](https://img.shields.io/github/stars/ufal/SimulStreaming.svg?cacheSeconds=86400) - Whisper-based incremental transcription and translation, with an optional EuroLLM translation stage; successor to [WhisperStreaming](https://github.com/ufal/whisper_streaming).
- [sherpa](https://github.com/k2-fsa/sherpa) ![stars](https://img.shields.io/github/stars/k2-fsa/sherpa.svg?cacheSeconds=86400) - Streaming ASR inference/service framework (PyTorch-based, deployment-ready).
- [Nemotron Speech ASR (weights)](https://huggingface.co/nvidia/nemotron-speech-streaming-en-0.6b) - Ultra-low-latency streaming ASR weights.
- [StreamSpeech](https://github.com/ictnlp/StreamSpeech) ![stars](https://img.shields.io/github/stars/ictnlp/StreamSpeech.svg?cacheSeconds=86400) - All-in-One streaming model: ASR+ST+TTS for simultaneous interpretation.
- [RealtimeSTT](https://github.com/KoljaB/RealtimeSTT) ![stars](https://img.shields.io/github/stars/KoljaB/RealtimeSTT.svg?cacheSeconds=86400) - Low-latency speech-to-text library with VAD, wake-word activation, and instant transcription.
- [WhisperLive](https://github.com/collabora/WhisperLive) ![stars](https://img.shields.io/github/stars/collabora/WhisperLive.svg?cacheSeconds=86400) - Nearly-live Whisper transcription server and clients with faster-whisper / TensorRT backends.
- [Voxtral Mini 4B Realtime](https://huggingface.co/mistralai/Voxtral-Mini-4B-Realtime-2602) - Native streaming transcription model for 13 languages with configurable decoding delay (Apache-2.0 weights).
- [Hikari](https://github.com/sbintuitions/hikari) ![stars](https://img.shields.io/github/stars/sbintuitions/hikari.svg?cacheSeconds=86400) - Streaming English transcription and simultaneous speech-to-text translation from English to Japanese, German, or Russian, and from Japanese to English.
- [sys2txt](https://github.com/Joe-Heffer/sys2txt) ![stars](https://img.shields.io/github/stars/Joe-Heffer/sys2txt.svg?cacheSeconds=86400) - Linux CLI for local Whisper transcription of system audio through PulseAudio or PipeWire, in one shot or in chunks.
- [Nemotron 3.5 ASR Streaming 0.6B](https://huggingface.co/nvidia/nemotron-3.5-asr-streaming-0.6b) - Cache-aware RNN-T streaming recognition for 32 language locales out of the box and eight more with fine-tuning (OpenMDW-1.1 weights).
- [Kyutai STT](https://huggingface.co/kyutai/stt-1b-en_fr) - Streaming speech-to-text family with a 1B English-French model at 0.5 s delay and a 2.6B English model, built on Mimi audio tokens and semantic VAD.

### ASR > On-Device / Edge

- [whisper.cpp](https://github.com/ggml-org/whisper.cpp) ![stars](https://img.shields.io/github/stars/ggml-org/whisper.cpp.svg?cacheSeconds=86400) - C/C++ on-device Whisper inference with CPU/Metal support and real-time microphone examples.
- [WhisperKit](https://github.com/argmaxinc/argmax-oss-swift) ![stars](https://img.shields.io/github/stars/argmaxinc/argmax-oss-swift.svg?cacheSeconds=86400) - On-device speech AI toolkit for Apple Silicon with WhisperKit transcription, local streaming, and CoreML-based deployment.
- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) ![stars](https://img.shields.io/github/stars/k2-fsa/sherpa-onnx.svg?cacheSeconds=86400) - On-device/offline/streaming ASR+TTS+VAD+enhancement all-in-one (ONNX runtime, no cloud needed).
- [sherpa-ncnn](https://github.com/k2-fsa/sherpa-ncnn) ![stars](https://img.shields.io/github/stars/k2-fsa/sherpa-ncnn.svg?cacheSeconds=86400) - On-device real-time ASR + VAD + TTS (ncnn-based, mobile-friendly, no cloud needed).
- [Moonshine](https://github.com/moonshine-ai/moonshine) ![stars](https://img.shields.io/github/stars/moonshine-ai/moonshine.svg?cacheSeconds=86400) - Edge ASR models and tooling (MIT by default for ASR code and weights, with exceptions for certain legacy non-English non-streaming weights).
- [speech.cpp](https://github.com/nyosegawa/speech.cpp) - MIT-licensed C++/ggml runtime for local TTS, ASR, VAD, diarization, and enhancement across CPU, Metal, and Vulkan, with an OpenAI-compatible server; supported model terms remain separate.
- [NeMo-Speech.cpp](https://github.com/NVIDIA/NeMo-Speech.cpp) ![stars](https://img.shields.io/github/stars/NVIDIA/NeMo-Speech.cpp.svg?cacheSeconds=86400) - Native C++ inference runtime for running supported Nemotron and Parakeet speech models locally.
- [Handy](https://github.com/cjpais/Handy) ![stars](https://img.shields.io/github/stars/cjpais/Handy.svg?cacheSeconds=86400) - Offline desktop dictation app for Windows, macOS, and Linux that inserts transcribed speech into the active text field.
- [FluidAudio](https://github.com/FluidInference/FluidAudio) ![stars](https://img.shields.io/github/stars/FluidInference/FluidAudio.svg?cacheSeconds=86400) - Swift and Core ML toolkit for on-device transcription, voice activity detection, and speaker diarization on Apple devices.
- [Google AI Edge Gallery / LiteRT Speech](https://github.com/google-ai-edge/gallery) ([LiteRT](https://github.com/google-ai-edge/LiteRT), [speech samples](https://github.com/google-ai-edge/litert-samples)) - On-device speech demos and runtimes covering ASR/TTS bundles such as Parakeet, PocketTTS, Kokoro, and Phonon; Gallery/LiteRT code is Apache-2.0, while each model bundle keeps its own terms.
- [Myna](https://github.com/canonical/myna) ![stars](https://img.shields.io/github/stars/canonical/myna.svg?cacheSeconds=86400) - Ubuntu Desktop dictation technology preview with hotkey input and offline Whisper, Parakeet, or FunASR engines.
- [Transcriptor](https://github.com/shimadachi/transcriptor) ![stars](https://img.shields.io/github/stars/shimadachi/transcriptor.svg?cacheSeconds=86400) - Local desktop recorder and transcriber with speaker diarization, word-level timestamps, and local language-model summaries (MIT code).
- [Hush (khawkins98)](https://github.com/khawkins98/Hush) ![stars](https://img.shields.io/github/stars/khawkins98/Hush.svg?cacheSeconds=86400) - Local push-to-talk dictation and meeting transcription with simultaneous microphone and system audio on macOS (upstream Apache-2.0 notice is provisional).
- [OSTT](https://github.com/kristoferlund/ostt) ![stars](https://img.shields.io/github/stars/kristoferlund/ostt.svg?cacheSeconds=86400) - Terminal dictation for Linux and macOS with local Parakeet or Whisper and configurable transcript output.
- [CrispASR](https://github.com/CrispStrobe/CrispASR) ![stars](https://img.shields.io/github/stars/CrispStrobe/CrispASR.svg?cacheSeconds=86400) - C++ ggml runtime forked from whisper.cpp that runs Whisper, Parakeet, Canary, Voxtral and Qwen3 ASR backends from one binary and compiles to WebAssembly; v0.8.59 released 2026-12-11 (MIT code).
- [Transformers.js](https://github.com/huggingface/transformers.js) ![stars](https://img.shields.io/github/stars/huggingface/transformers.js.svg?cacheSeconds=86400) - JavaScript library that runs Transformers models in the browser through ONNX Runtime WebAssembly/WebGPU, including an automatic-speech-recognition pipeline; v4.3.2 released 2026-10-28 (Apache-2.0).
- [PocketSphinx](https://github.com/cmusphinx/pocketsphinx) ![stars](https://img.shields.io/github/stars/cmusphinx/pocketsphinx.svg?cacheSeconds=86400) - Compact C speech recognizer with recognition, live and align modes for constrained devices; v5.1.1 released 2026-06-06 (BSD-2-Clause).
- [text-processing-rs](https://github.com/FluidInference/text-processing-rs) ![stars](https://img.shields.io/github/stars/FluidInference/text-processing-rs.svg?cacheSeconds=86400) - Rust port of NVIDIA NeMo Text Processing for inverse text normalization and text normalization, with optional NeMo WFST grammars that reproduce NeMo output in en, de, es, fr, hi, ja and zh; v0.3.5 released 2026-12-12 (Apache-2.0).
- [Buzz](https://github.com/chidiwilliams/buzz) ![stars](https://img.shields.io/github/stars/chidiwilliams/buzz.svg?cacheSeconds=86400) - Offline desktop Whisper transcription app that exports SRT and VTT subtitles and supports live microphone input (v1.4.5, MIT).

### ASR > Multilingual

- [Whisper-small Cantonese W500](https://huggingface.co/cantonese-asr-lab/whisper-small-cantonese-w500-adaptive) - Cantonese ASR checkpoint with separate scripted and spontaneous speech results (weights: Apache-2.0; download gated on Hugging Face).
- [Omnilingual ASR](https://github.com/facebookresearch/omnilingual-asr) ![stars](https://img.shields.io/github/stars/facebookresearch/omnilingual-asr.svg?cacheSeconds=86400) - Open multilingual ASR framework for 1600+ languages with CTC/LLM-ASR models and inference tooling.
- [Parakeet-TDT-0.6B-v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) - Official multilingual speech-to-text model for 25 European languages with automatic language detection and timestamps.
- [Qwen3-ASR](https://github.com/QwenLM/Qwen3-ASR) ![stars](https://img.shields.io/github/stars/QwenLM/Qwen3-ASR.svg?cacheSeconds=86400) - Open multilingual ASR models for 52 languages and dialects, with LID, alignment, and unified streaming/offline inference.
- [OWSM-CTC v4](https://huggingface.co/espnet/owsm_ctc_v4_1B) - Official open Whisper-style encoder-only multilingual ASR model with non-autoregressive CTC decoding and ST/LID support.
- [SeamlessM4T](https://github.com/facebookresearch/seamless_communication) ![stars](https://img.shields.io/github/stars/facebookresearch/seamless_communication.svg?cacheSeconds=86400) - Multilingual multimodal translation model supporting speech-to-text and speech-to-speech.
- [sherpa-onnx omnilingual ASR](https://huggingface.co/csukuangfj2/sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-v2-2026-02-05) - 1600+ language ASR weights for sherpa-onnx (on-device/offline inference).

For multilingual ASR foundation models, see Whisper and Vosk above.
- [Dolphin](https://github.com/DataoceanAI/Dolphin) ![stars](https://img.shields.io/github/stars/DataoceanAI/Dolphin.svg?cacheSeconds=86400) - Multilingual multitask ASR model focused on Eastern languages and Chinese dialects.
- [GigaAM Multilingual](https://huggingface.co/ai-sage/GigaAM-Multilingual) - Conformer-CTC ASR family with 220M and 600M models evaluated on Russian, Kazakh, Kyrgyz, and Uzbek (MIT weights).
- [GigaAM Multilingual v2](https://huggingface.co/ai-sage/GigaAM-Multilingual-v2) - 776M RNN-T speech recognition model for 21 languages, with full-context and streaming modes and raw or formatted transcripts (MIT weights).
- [ufakzeka-kulak](https://github.com/ufakai/ufakzeka-kulak) ![stars](https://img.shields.io/github/stars/ufakai/ufakzeka-kulak.svg?cacheSeconds=86400) - Compact Turkish speech recognition model for offline CPU inference with NeMo, ONNX, GGUF, and MLX exports.
- [ReazonSpeech](https://github.com/reazon-research/ReazonSpeech) ![stars](https://img.shields.io/github/stars/reazon-research/ReazonSpeech.svg?cacheSeconds=86400) - Japanese speech recognition packages and pretrained models for sherpa-onnx, NeMo, and ESPnet.
- [PhoWhisper](https://github.com/VinAIResearch/PhoWhisper) ![stars](https://img.shields.io/github/stars/VinAIResearch/PhoWhisper.svg?cacheSeconds=86400) - Whisper models fine-tuned for Vietnamese speech recognition using speech from diverse Vietnamese accents.
- [NavAI Whisper Small Uzbek](https://huggingface.co/navai-uz/whisper-small-uzbek) - Whisper Small checkpoint for Latin-script Uzbek transcription trained with human-transcribed speech (Apache-2.0 weights).
- [BuzzASR](https://github.com/lemn-lab/buzzasr-code) ![stars](https://img.shields.io/github/stars/lemn-lab/buzzasr-code.svg?cacheSeconds=86400) - Separate Whisper large-v3 fine-tunes for 102 FLEURS languages, with training and evaluation code.
- [Klang Pianissimo](https://klang.ai/pianissimo/) - Parakeet v3 fine-tunes for Swedish, Danish, and Norwegian (Bokmål and Nynorsk), with word-level timestamps (named weights: CC BY 4.0).
- [Cohere Transcribe 2 / 2 Nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0) ([Nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano)) - Cohere Labs ASR models for 14 languages, offered as 2B and 0.5B variants with word-level timestamps and automatic language detection (Apache-2.0 weights).
- [Breeze-ASR-26 (Taigi)](https://huggingface.co/MediaTek-Research/Breeze-ASR-26) - Taiwanese Hokkien ASR model fine-tuned from Whisper-large-v2 on about 10,000 hours of synthetic Taigi speech, outputting Mandarin Chinese character transcriptions (Apache-2.0 weights).
- [Breeze-ASR-25](https://huggingface.co/MediaTek-Research/Breeze-ASR-25) - Whisper-large-v2 fine-tune optimized for Taiwanese Mandarin and Mandarin-English code-switching, with enhanced timestamp alignment for captioning (Apache-2.0 weights; MIT code).
- [MMS-LID-256](https://huggingface.co/facebook/mms-lid-256) - MMS language-identification checkpoint with 256 output classes, fine-tuned from the 1B-parameter MMS Wav2Vec2 model (CC-BY-NC 4.0).
- [VoxLingua107 ECAPA LID](https://huggingface.co/speechbrain/lang-id-voxlingua107-ecapa) - SpeechBrain ECAPA-TDNN spoken-language classifier for 107 languages, reporting 6.7% error on the VoxLingua107 development set (Apache-2.0).
- [IndicConformer](https://github.com/AI4Bharat/IndicConformerASR) ![stars](https://img.shields.io/github/stars/AI4Bharat/IndicConformerASR.svg?cacheSeconds=86400) - AI4Bharat's 600M-parameter hybrid RNNT IndicConformer covering all 22 official Indian languages, with MIT code and released weights.
- [Cohere Transcribe Arabic](https://huggingface.co/CohereLabs/cohere-transcribe-arabic-07-2026) - Cohere Labs' Apache-2.0 Arabic/English ASR checkpoint fine-tuned from cohere-transcribe-03-2026, carrying an `arabic-dialect` metadata tag; download is gated.
- [Thonburian Whisper](https://github.com/biodatlab/thonburian-whisper) ![stars](https://img.shields.io/github/stars/biodatlab/thonburian-whisper.svg?cacheSeconds=86400) - Thai Whisper fine-tunes trained on Common Voice 13, Gowajee, Thai Elderly Speech and Thai Dialect corpora, released with MIT code and Apache-2.0 weights.
- [SunflowerASR 51 African Languages](https://huggingface.co/Sunbird/SunflowerASR-51-african-languages) - Sunbird's Apache-2.0 ASR checkpoint covering 51 African languages, distributed as safetensors with gated access.

### ASR > VAD & Voice Activity Detection

- [inaSpeechSegmenter](https://github.com/ina-foss/inaSpeechSegmenter) ![stars](https://img.shields.io/github/stars/ina-foss/inaSpeechSegmenter.svg?cacheSeconds=86400) - CNN-based speech/music/noise segmentation toolkit suited for voice activity detection and archive-scale media processing.
- [Silero VAD](https://github.com/snakers4/silero-vad) ![stars](https://img.shields.io/github/stars/snakers4/silero-vad.svg?cacheSeconds=86400) - Lightweight high-quality VAD (PyTorch/ONNX) for streaming audio segmentation.
- [WebRTC VAD](https://github.com/wiseman/py-webrtcvad) ![stars](https://img.shields.io/github/stars/wiseman/py-webrtcvad.svg?cacheSeconds=86400) - Classic high-performance VAD (WebRTC implementation) for edge/streaming segmentation.
- [Frame-VAD Multilingual MarbleNet v2.0](https://huggingface.co/nvidia/Frame_VAD_Multilingual_MarbleNet_v2.0) - NVIDIA speech activity model that returns speech probabilities in 20 ms frames, with PyTorch inference and ONNX export (NVIDIA Open Model License weights).
- [extract-speech](https://github.com/RustedBytes/extract-speech) ![stars](https://img.shields.io/github/stars/RustedBytes/extract-speech.svg?cacheSeconds=86400) - Rust library and optional CLI for detecting speech with multiple VAD models and extracting speech-only audio clips (code license declared as MIT AND Apache-2.0; model terms vary).
- [Brouhaha](https://huggingface.co/pyannote/brouhaha) - Joint estimator for voice activity, speech-to-noise ratio, and C50 room clarity (gated OpenRAIL weights).
- [FireRedVAD](https://github.com/FireRedTeam/FireRedVAD) ![stars](https://img.shields.io/github/stars/FireRedTeam/FireRedVAD.svg?cacheSeconds=86400) - Standalone DFSMN-based voice-activity and audio-event detector released with weights, supporting streaming and non-streaming VAD plus speech/singing/music detection (Apache-2.0 code and weights).
- [@ricky0123/vad](https://github.com/ricky0123/vad) ![stars](https://img.shields.io/github/stars/ricky0123/vad.svg?cacheSeconds=86400) - Browser and Node VAD package that runs Silero VAD through ONNX Runtime Web/Node and emits speech segments via callbacks; vad-web v0.0.31 released 2026-09-12 (ISC code; Silero VAD weights MIT).
- [auditok](https://github.com/amsehili/auditok) ![stars](https://img.shields.io/github/stars/amsehili/auditok.svg?cacheSeconds=86400) - Lightweight audio-activity detection library that splits streams into events by energy thresholding, with an optional WebRTC VAD for speech (v0.5.2, MIT).

### ASR > Wake Word / Keyword Spotting

- [openWakeWord](https://github.com/dscripka/openWakeWord) ![stars](https://img.shields.io/github/stars/dscripka/openWakeWord.svg?cacheSeconds=86400) - Wake-word and phrase detection framework with pretrained and custom-trainable models (code: Apache-2.0; included weights: CC BY-NC-SA 4.0).
- [microWakeWord](https://github.com/kahrendt/microWakeWord) ![stars](https://img.shields.io/github/stars/kahrendt/microWakeWord.svg?cacheSeconds=86400) - Wake-word training toolkit for on-device detection on resource-constrained microcontrollers, with ESPHome integration.
- [Rustpotter](https://github.com/GiviMAD/rustpotter) ![stars](https://img.shields.io/github/stars/GiviMAD/rustpotter.svg?cacheSeconds=86400) - Rust wake-word detector that supports matching recorded reference examples or training a custom neural classifier (Apache-2.0 code).
- [ESP-SR](https://github.com/espressif/esp-sr) ![stars](https://img.shields.io/github/stars/espressif/esp-sr.svg?cacheSeconds=86400) - Espressif's on-device speech framework bundling WakeNet wake-word models, MultiNet command recognition and VADNet; ESP-SR 2.6.2 was published to the ESP component registry on 2026-11-11 (ESPRESSIF MIT license, grant scoped to Espressif products).
- [WeKws](https://github.com/wenet-e2e/wekws) ![stars](https://img.shields.io/github/stars/wenet-e2e/wekws.svg?cacheSeconds=86400) - WeNet's end-to-end keyword-spotting toolkit for streaming wake-word detection on IoT devices, with recipes for single, multiple, customizable and personalized wake words (Apache-2.0).

### ASR > Speaker Diarization

- [pyannote-audio](https://github.com/pyannote/pyannote-audio) ![stars](https://img.shields.io/github/stars/pyannote/pyannote-audio.svg?cacheSeconds=86400) - Python toolkit for labeling who spoke when, with speech activity, speaker change, and overlap detection.
- [diart](https://github.com/juanmc2005/diart) ![stars](https://img.shields.io/github/stars/juanmc2005/diart.svg?cacheSeconds=86400) - Labels speakers as audio streams in.
- [simple_diarizer](https://github.com/cvqluu/simple_diarizer) ![stars](https://img.shields.io/github/stars/cvqluu/simple_diarizer.svg?cacheSeconds=86400) - Labels speaker intervals in audio files using pretrained speech detection and speaker embedding models (GPL-3.0).
- [diarize](https://github.com/notch-up/diarize) ![stars](https://img.shields.io/github/stars/notch-up/diarize.svg?cacheSeconds=86400) - CPU-only ONNX diarization: one speaker per interval, with no overlap modeling.
- [3D-Speaker / CAM++](https://github.com/modelscope/3D-Speaker) ![stars](https://img.shields.io/github/stars/modelscope/3D-Speaker.svg?cacheSeconds=86400) - Speaker diarization recipes and CAM++/ERes2Net verification models, with a separately released speech corpus.
- [DiariZen](https://github.com/BUTSpeechFIT/DiariZen) ![stars](https://img.shields.io/github/stars/BUTSpeechFIT/DiariZen.svg?cacheSeconds=86400) - Speaker diarization toolkit from BUT built on Pyannote 3.1, with WavLM-based local end-to-end neural diarization and pruning recipes.
- [whisper-diarization](https://github.com/MahmoudAshraf97/whisper-diarization) ![stars](https://img.shields.io/github/stars/MahmoudAshraf97/whisper-diarization.svg?cacheSeconds=86400) - Combines Whisper with diarization to show who said what.
- [Streaming Sortformer](https://huggingface.co/nvidia/diar_streaming_sortformer_4spk-v2) - NVIDIA NeMo streaming diarization model for up to 4 speakers using an arrival-order speaker cache (CC-BY-4.0).
- [pyannote community-1](https://huggingface.co/pyannote/speaker-diarization-community-1) - Local speaker diarization pipeline with CC BY 4.0 weights; download requires accepting the Hugging Face access conditions.
- [Nemotron 3 Diarization](https://huggingface.co/nvidia/Nemotron-3-Diarization) - Streaming and offline speaker diarization with up to eight speakers (OpenMDW-1.1 weights).
- [WhisperDRZ](https://github.com/fluxions-ai/whisperdrz) - Whisper large-v3 fine-tune for speaker-attributed transcription with word timestamps and non-speech event tags (MIT code and weights).
- [MOSS-Transcribe-Diarize](https://github.com/OpenMOSS/MOSS-Transcribe-Diarize) ![stars](https://img.shields.io/github/stars/OpenMOSS/MOSS-Transcribe-Diarize.svg?cacheSeconds=86400) - Joint long-form multilingual transcription and speaker diarization with timestamps (Apache-2.0 code and weights).
- [Pandemonium](https://github.com/BUTSpeechFIT/Pandemonium) ![stars](https://img.shields.io/github/stars/BUTSpeechFIT/Pandemonium.svg?cacheSeconds=86400) - Takes an English meeting recording and supplied speaker intervals; returns timestamped text per speaker (CC BY 4.0 weights).
- [VBx](https://github.com/BUTSpeechFIT/VBx) ![stars](https://img.shields.io/github/stars/BUTSpeechFIT/VBx.svg?cacheSeconds=86400) - Reference speaker diarization implementation that clusters speaker x-vectors with a variational Bayesian hidden Markov model (Apache-2.0 declared in the upstream README; no standalone licence file).
- [Sommelier](https://github.com/naver-ai/sommelier) ![stars](https://img.shields.io/github/stars/naver-ai/sommelier.svg?cacheSeconds=86400) - Podcast and meeting pipeline combining Sortformer diarization, Whisper-family ASR with ROVER voting, and Demucs-based background music removal.
- [aTrain](https://github.com/aTrainTranscription/aTrain) ![stars](https://img.shields.io/github/stars/aTrainTranscription/aTrain.svg?cacheSeconds=86400) - Offline transcription GUI built on faster-whisper with a speaker-detection mode based on pyannote.audio; v1.5.0 released 2026-12-11 (AGPL-3.0).
- [Sortformer 4spk v1 (offline)](https://huggingface.co/nvidia/diar_sortformer_4spk-v1) - NVIDIA's 123M-parameter offline Sortformer diarizer that resolves speaker permutation by arrival order and supports up to four speakers (CC-BY-NC 4.0 weights).
- [pyannote/segmentation-3.0](https://huggingface.co/pyannote/segmentation-3.0) - MIT-licensed pyannote segmentation checkpoint whose task tags cover speaker segmentation, speaker-change and overlapped-speech detection, and resegmentation; download is gated.
- [senko](https://github.com/narcotic-sh/senko) ![stars](https://img.shields.io/github/stars/narcotic-sh/senko.svg?cacheSeconds=86400) - MIT-licensed diarization pipeline that bundles CAM++ speaker embeddings and pyannote segmentation 3.0, reporting 13.5% DER on VoxConverse (PyPI 0.2.2).
- [FASTDIAR](https://github.com/microsoft/fastdiar) ![stars](https://img.shields.io/github/stars/microsoft/fastdiar.svg?cacheSeconds=86400) - Microsoft's streaming diarizer with confidence-gated online clustering at a fixed 960 ms delay; release v0.1.0 ships 2.4M, 4.6M and 10.4M-parameter checkpoints (MIT).

### ASR > Speaker Verification / Recognition

- [WeSpeaker](https://github.com/wenet-e2e/wespeaker) ![stars](https://img.shields.io/github/stars/wenet-e2e/wespeaker.svg?cacheSeconds=86400) - Research and production toolkit for speaker verification, recognition, and diarization.
- [Resemblyzer](https://github.com/resemble-ai/Resemblyzer) ![stars](https://img.shields.io/github/stars/resemble-ai/Resemblyzer.svg?cacheSeconds=86400) - Python package for deriving speaker embeddings to compare and analyze voices (no upstream commit since 2023).
- [TitaNet-Large (NeMo)](https://huggingface.co/nvidia/speakerverification_en_titanet_large) - NVIDIA NeMo TitaNet-Large English speaker-embedding checkpoint for speaker verification and diarization; the model card lists VoxCeleb, Fisher, Switchboard, LibriSpeech, and SRE as training data (CC BY 4.0 weights).
- [WeSpeaker ResNet34 (pyannote)](https://huggingface.co/pyannote/wespeaker-voxceleb-resnet34-LM) - Wrapper around WeSpeaker's wespeaker-voxceleb-resnet34-LM embedding model for pyannote.audio 3.1+, usable for cosine-distance speaker comparison (CC BY 4.0 weights).
- [ReDimNet2](https://github.com/PalabraAI/redimnet2) ![stars](https://img.shields.io/github/stars/PalabraAI/redimnet2.svg?cacheSeconds=86400) - Official ReDimNet2 speaker-verification implementation whose v1.0.0 GitHub release ships B0-B6 pretrained checkpoints; it extends ReDimNet with time-pooled dimension reshaping (MIT code).
- [ECAPA-TDNN VoxCeleb (SpeechBrain)](https://huggingface.co/speechbrain/spkrec-ecapa-voxceleb) - Pretrained ECAPA-TDNN speaker-embedding model trained on VoxCeleb 1+2, reporting 0.80% EER on the cleaned VoxCeleb1 test set (Apache-2.0).
- [x-vector VoxCeleb (SpeechBrain)](https://huggingface.co/speechbrain/spkrec-xvect-voxceleb) - SpeechBrain x-vector speaker-embedding checkpoint (TDNN with statistical pooling) trained on VoxCeleb 1+2, reporting 3.2% EER on VoxCeleb1 test (Apache-2.0).
- [pyannote/embedding](https://huggingface.co/pyannote/embedding) - Speaker-embedding checkpoint from pyannote (pytorch_model.bin) trained on VoxCeleb for speaker verification and identification; MIT-licensed but gated on Hugging Face.

### ASR > Server / Deployment Tools

- [WhisperX](https://github.com/m-bain/whisperX) ![stars](https://img.shields.io/github/stars/m-bain/whisperX.svg?cacheSeconds=86400) - Whisper alignment enhancement with word-level timestamps and optional speaker diarization.
- [whisper-timestamped](https://github.com/linto-ai/whisper-timestamped) ![stars](https://img.shields.io/github/stars/linto-ai/whisper-timestamped.svg?cacheSeconds=86400) - Whisper word-level timestamps and confidence.
- [faster-whisper](https://github.com/SYSTRAN/faster-whisper) ![stars](https://img.shields.io/github/stars/SYSTRAN/faster-whisper.svg?cacheSeconds=86400) - Whisper accelerated inference with CTranslate2 for efficient deployment.
- [speaches](https://github.com/speaches-ai/speaches) ![stars](https://img.shields.io/github/stars/speaches-ai/speaches.svg?cacheSeconds=86400) - OpenAI API-compatible server for streaming transcription/translation (STT powered by faster-whisper).
- [whisper-websocket-server](https://github.com/rpdrewes/whisper-websocket-server) ![stars](https://img.shields.io/github/stars/rpdrewes/whisper-websocket-server.svg?cacheSeconds=86400) - Whisper WebSocket speech recognition service for end-to-end voice assistants.
- [whisper-cpp-server](https://github.com/litongjava/whisper-cpp-server) ![stars](https://img.shields.io/github/stars/litongjava/whisper-cpp-server.svg?cacheSeconds=86400) - Server based on whisper.cpp with C++ inference and browser interface.
- [insanely-fast-whisper](https://github.com/Vaibhavs10/insanely-fast-whisper) ![stars](https://img.shields.io/github/stars/Vaibhavs10/insanely-fast-whisper.svg?cacheSeconds=86400) - CLI for very fast Whisper transcription with Transformers, batching, and Flash Attention.
- [WhisperLiveKit](https://github.com/QuentinFuxa/WhisperLiveKit) ![stars](https://img.shields.io/github/stars/QuentinFuxa/WhisperLiveKit.svg?cacheSeconds=86400) - Self-hosted WebSocket server for streaming transcription with optional speaker diarization and translation.
- [Wyoming Faster Whisper](https://github.com/OHF-Voice/wyoming-faster-whisper) ![stars](https://img.shields.io/github/stars/OHF-Voice/wyoming-faster-whisper.svg?cacheSeconds=86400) - Wyoming-protocol server that exposes faster-whisper speech-to-text to Home Assistant and other Wyoming clients; v3.12.0 released 2026-12-08 (MIT).
- [punct_cap_seg_47_language](https://huggingface.co/1-800-BAD-CODE/punct_cap_seg_47_language) - ONNX model for punctuation restoration, truecasing and sentence-boundary detection across 47 languages, with a punctuators inference package (Apache-2.0).

### ASR > Forced Alignment

- [Montreal Forced Aligner](https://github.com/MontrealCorpusTools/Montreal-Forced-Aligner) ![stars](https://img.shields.io/github/stars/MontrealCorpusTools/Montreal-Forced-Aligner.svg?cacheSeconds=86400) - Kaldi-based command-line forced aligner producing word- and phone-level timestamps.
- [ctc-forced-aligner](https://github.com/MahmoudAshraf97/ctc-forced-aligner) ![stars](https://img.shields.io/github/stars/MahmoudAshraf97/ctc-forced-aligner.svg?cacheSeconds=86400) - Text-to-speech alignment using CTC forced alignment with multilingual wav2vec2 / MMS models.
- [easyaligner](https://github.com/kb-labb/easyaligner) ![stars](https://img.shields.io/github/stars/kb-labb/easyaligner.svg?cacheSeconds=86400) - GPU-accelerated forced alignment of speech and transcripts with batched wav2vec2 inference and reversible text normalization (MIT code; checkpoint terms vary).
- [ctc-segmentation](https://github.com/lumaku/ctc-segmentation) ![stars](https://img.shields.io/github/stars/lumaku/ctc-segmentation.svg?cacheSeconds=86400) - Python library for aligning utterances to long recordings using outputs from a CTC model.
- [Batchalign](https://github.com/TalkBank/batchalign) ![stars](https://img.shields.io/github/stars/TalkBank/batchalign.svg?cacheSeconds=86400) - TalkBank pipeline for transcribing recordings and adding word-level forced alignment to CHAT transcripts (BSD-3-Clause).
- [Subaligner](https://github.com/baxtree/subaligner) ![stars](https://img.shields.io/github/stars/baxtree/subaligner.svg?cacheSeconds=86400) - Subtitle alignment toolkit that synchronizes existing subtitles or creates new ones using pretrained DNNs, forced alignment and Whisper transcription; v0.3.15 released 2026-06-01 (MIT).

### ASR > Speech Translation

- [VideoLingo](https://github.com/Huanshere/VideoLingo) ![stars](https://img.shields.io/github/stars/Huanshere/VideoLingo.svg?cacheSeconds=86400) - Automated video subtitle segmentation, translation, alignment, and dubbing pipeline.
- [pyvideotrans](https://github.com/jianchang512/pyvideotrans) ![stars](https://img.shields.io/github/stars/jianchang512/pyvideotrans.svg?cacheSeconds=86400) - Video translation tool that transcribes, translates, and re-dubs videos with embedded subtitles (GPL-3.0).
- [Babelfish-SimulST](https://github.com/timekettle/Babelfish-SimulST) ![stars](https://img.shields.io/github/stars/timekettle/Babelfish-SimulST.svg?cacheSeconds=86400) - Bidirectional Chinese–English simultaneous speech translation with append-only text, using vLLM or patched llama.cpp (code and weights: Apache-2.0).
- [Hy-SimulMT](https://github.com/Tencent-Hunyuan/Hy-SimulMT) ![stars](https://img.shields.io/github/stars/Tencent-Hunyuan/Hy-SimulMT.svg?cacheSeconds=86400) - Chinese–English simultaneous speech translation; the BF16 SGLang-Omni path outputs translated text and needs separate TTS for audio (released inference code and weights: Apache-2.0).
- [Canary-1B-Flash](https://huggingface.co/nvidia/canary-1b-flash) - NVIDIA NeMo FastConformer ASR and speech-translation model for English, German, Spanish and French, with FLEURS En-De translation results on its model card (CC BY 4.0 weights).
- [whisper_streaming](https://github.com/ufal/whisper_streaming) ![stars](https://img.shields.io/github/stars/ufal/whisper_streaming.svg?cacheSeconds=86400) - Real-time Whisper pipeline using LocalAgreement policy for streaming transcription and speech translation from microphone or files, with a demo server and CLI.

### ASR > Training / Recipes

- [k2](https://github.com/k2-fsa/k2) ![stars](https://img.shields.io/github/stars/k2-fsa/k2.svg?cacheSeconds=86400) - Differentiable FSA/FST algorithms library (PyTorch-compatible), foundational for ASR recipes.
- [icefall](https://github.com/k2-fsa/icefall) ![stars](https://img.shields.io/github/stars/k2-fsa/icefall.svg?cacheSeconds=86400) - Speech recipes collection based on k2 + lhotse (streaming transducer/zipformer, etc.).
- [lhotse](https://github.com/lhotse-speech/lhotse) ![stars](https://img.shields.io/github/stars/lhotse-speech/lhotse.svg?cacheSeconds=86400) - Speech data preparation toolkit with manifests, CutSet abstractions, dataset recipes, and sampling utilities for ASR training.
- [NeMo Curator](https://github.com/NVIDIA-NeMo/Curator) ![stars](https://img.shields.io/github/stars/NVIDIA-NeMo/Curator.svg?cacheSeconds=86400) - Scalable speech data curation pipelines for transcription, filtering, and preparing training manifests.
- [pyctcdecode](https://github.com/kensho-technologies/pyctcdecode) ![stars](https://img.shields.io/github/stars/kensho-technologies/pyctcdecode.svg?cacheSeconds=86400) - Python CTC beam-search decoder with KenLM integration and hotword boosting.
- [kaldifst](https://github.com/k2-fsa/kaldifst) ![stars](https://img.shields.io/github/stars/k2-fsa/kaldifst.svg?cacheSeconds=86400) - Python bindings for OpenFST and Kaldi FST extensions, used to build decoding graphs and read Kaldi ark/scp files.

## Voice Cloning

### Voice Cloning > Zero-Shot

- [MeanVC](https://github.com/ASLP-lab/MeanVC) ![stars](https://img.shields.io/github/stars/ASLP-lab/MeanVC.svg?cacheSeconds=86400) - Lightweight, streaming zero-shot voice conversion system for real-time timbre transfer with efficient single-step inference.
- [NeuTTS](https://github.com/neuphonic/neutts) ![stars](https://img.shields.io/github/stars/neuphonic/neutts.svg?cacheSeconds=86400) - On-device TTS collection with instant voice cloning, multilingual variants, and real-time local inference workflows.
- [OpenVoice](https://github.com/myshell-ai/OpenVoice) ![stars](https://img.shields.io/github/stars/myshell-ai/OpenVoice.svg?cacheSeconds=86400) - Zero-shot cross-lingual voice cloning with controllable style.
- [Real-Time-Voice-Cloning](https://github.com/CorentinJ/Real-Time-Voice-Cloning) ![stars](https://img.shields.io/github/stars/CorentinJ/Real-Time-Voice-Cloning.svg?cacheSeconds=86400) - Voice cloning stack that clones a voice from a few seconds of reference audio and synthesizes arbitrary speech; upstream now points users to newer research.
- [ZipVoice](https://github.com/k2-fsa/ZipVoice) ![stars](https://img.shields.io/github/stars/k2-fsa/ZipVoice.svg?cacheSeconds=86400) - Fast zero-shot voice cloning and TTS with strong speaker similarity, compact model size, and cross-lingual generation demos.
- [ZeroVOX](https://github.com/gooofy/zerovox) ![stars](https://img.shields.io/github/stars/gooofy/zerovox.svg?cacheSeconds=86400) - Zero-shot real-time TTS system, fully offline.
- [X-VC](https://github.com/Jerrister/X-VC) ![stars](https://img.shields.io/github/stars/Jerrister/X-VC.svg?cacheSeconds=86400) - Zero-shot streaming voice conversion in codec space, released with training code, checkpoints and an online real-time demo.
- [MeanVC2](https://github.com/ASLP-lab/MeanVC2) ![stars](https://img.shields.io/github/stars/ASLP-lab/MeanVC2.svg?cacheSeconds=86400) - Streaming zero-shot voice converter using conditional flow matching, reporting 110 ms end-to-end latency at 40 ms chunks with an 18M-parameter model.
- [StreamVoiceAnon](https://github.com/Plachtaa/StreamVoiceAnon) ![stars](https://img.shields.io/github/stars/Plachtaa/StreamVoiceAnon.svg?cacheSeconds=86400) - Real-time streaming voice conversion for speaker anonymization, conditioned on a reference utterance, with released training code and checkpoints.

### Voice Cloning > Few-Shot Fine-tuning

- [GPT-SoVITS](https://github.com/RVC-Boss/GPT-SoVITS) ![stars](https://img.shields.io/github/stars/RVC-Boss/GPT-SoVITS.svg?cacheSeconds=86400) - Few-shot TTS/VC WebUI for fast voice cloning and cross-lingual cloning.
- [MetaVoice-1B](https://github.com/metavoiceio/metavoice-src) ![stars](https://img.shields.io/github/stars/metavoiceio/metavoice-src.svg?cacheSeconds=86400) - Voice cloning model with few-shot finetuning support, minute-scale adaptation, zero-shot cloning, and cross-lingual cloning workflows.
- [MOSS-TTS-Nano](https://github.com/OpenMOSS/MOSS-TTS-Nano) ![stars](https://img.shields.io/github/stars/OpenMOSS/MOSS-TTS-Nano.svg?cacheSeconds=86400) - Multilingual tiny speech generation model with voice cloning, finetuning support, low-latency CPU-friendly inference, and automatic chunked long-text cloning.
- [VoxCPM2](https://huggingface.co/openbmb/VoxCPM2) - Tokenizer-free multilingual TTS with controllable voice cloning, SFT/LoRA finetuning, and speaker adaptation from 5-10 minutes of audio.

### Voice Cloning > Cross-Lingual

- [OmniVoice](https://github.com/k2-fsa/OmniVoice) ![stars](https://img.shields.io/github/stars/k2-fsa/OmniVoice.svg?cacheSeconds=86400) - Massively multilingual zero-shot TTS model supporting 600+ languages with voice cloning and omnilingual speech generation.
- [Spark-TTS](https://github.com/SparkAudio/Spark-TTS) ![stars](https://img.shields.io/github/stars/SparkAudio/Spark-TTS.svg?cacheSeconds=86400) - Zero-shot cross-lingual voice cloning and code-switching speech generation with official voice-cloning demos.
- [XTTS v2](https://coqui-tts.readthedocs.io/en/latest/models/xtts.html) - Cross-language voice cloning and streaming inference in 17 languages (noncommercial weights under the Coqui Public Model License).
- [YourTTS](https://github.com/Edresson/YourTTS) ![stars](https://img.shields.io/github/stars/Edresson/YourTTS.svg?cacheSeconds=86400) - Multilingual zero-shot multi-speaker TTS and zero-shot voice conversion with strong low-resource cross-lingual transfer.

See also [OpenVoice](#voice-cloning--zero-shot) and [GPT-SoVITS](#voice-cloning--few-shot-fine-tuning) above.

### Voice Cloning > Singing Voice Conversion

- [RVC WebUI](https://github.com/rvc-project/retrieval-based-voice-conversion-webui) ![stars](https://img.shields.io/github/stars/rvc-project/retrieval-based-voice-conversion-webui.svg?cacheSeconds=86400) - Retrieval-based Voice Conversion: Training + Real-time voice changing/singing voice conversion WebUI.
- [DDSP-SVC](https://github.com/yxlllc/DDSP-SVC) ![stars](https://img.shields.io/github/stars/yxlllc/DDSP-SVC.svg?cacheSeconds=86400) - Real-time end-to-end singing voice conversion system based on DDSP with lower hardware cost.
- [NeuCoSVC](https://github.com/thuhcsi/NeuCoSVC) ![stars](https://img.shields.io/github/stars/thuhcsi/NeuCoSVC.svg?cacheSeconds=86400) - Official any-to-any singing voice conversion system with neural concatenative modeling and WavLM-based feature matching.
- [SoulX-Singer-SVC](https://github.com/Soul-AILab/SoulX-Singer) ![stars](https://img.shields.io/github/stars/Soul-AILab/SoulX-Singer.svg?cacheSeconds=86400) - Zero-shot singing voice conversion model for multilingual timbre/style transfer with transcription-free audio-to-audio inference.
- [HQ-SVC](https://github.com/ShawnPi233/HQ-SVC) ![stars](https://img.shields.io/github/stars/ShawnPi233/HQ-SVC.svg?cacheSeconds=86400) - Zero-shot singing voice conversion for low-resource training on one consumer GPU with under 80 hours of data (AAAI 2026), with inference code and weights.

## Audio Enhancement

### Audio Enhancement > Denoising

- [RNNoise](https://github.com/xiph/rnnoise) ![stars](https://img.shields.io/github/stars/xiph/rnnoise.svg?cacheSeconds=86400) - Classic real-time noise suppression library (C, on-device friendly).
- [DeepFilterNet](https://github.com/Rikorose/DeepFilterNet) ![stars](https://img.shields.io/github/stars/Rikorose/DeepFilterNet.svg?cacheSeconds=86400) - Noise suppression model using deep filtering.
- [DCCRN](https://github.com/wangtianrui/DCCRN) ![stars](https://img.shields.io/github/stars/wangtianrui/DCCRN.svg?cacheSeconds=86400) - Phase-aware speech enhancement (Deep Complex CRN) reference implementation.
- [MP-SENet](https://github.com/yxlu-0102/MP-SENet) ![stars](https://img.shields.io/github/stars/yxlu-0102/MP-SENet.svg?cacheSeconds=86400) - Monaural speech enhancement model with parallel denoising of magnitude and phase spectra for high-quality enhancement.
- [FullSubNet+](https://github.com/RookieJunChen/FullSubNet-plus) ![stars](https://img.shields.io/github/stars/RookieJunChen/FullSubNet-plus.svg?cacheSeconds=86400) - Channel-attention FullSubNet speech enhancement model with training, inference, and evaluation utilities for noisy-speech restoration.
- [CleanUNet](https://github.com/NVIDIA/CleanUNet) ![stars](https://img.shields.io/github/stars/NVIDIA/CleanUNet.svg?cacheSeconds=86400) - Waveform-based speech denoising (ICASSP 2022).
- [Enhanced-RNNoise](https://github.com/tannu64/Enhanced-RNNoise-Real-time-Audio-Noise-Suppression) ![stars](https://img.shields.io/github/stars/tannu64/Enhanced-RNNoise-Real-time-Audio-Noise-Suppression.svg?cacheSeconds=86400) - Enhanced RNNoise with feedback suppression + dereverb + denoising.
- [FastEnhancer](https://github.com/aask1357/fastenhancer) ![stars](https://img.shields.io/github/stars/aask1357/fastenhancer.svg?cacheSeconds=86400) - Speed-optimized streaming neural speech enhancement.
- [GTCRN](https://github.com/Xiaobin-Rong/gtcrn) ![stars](https://img.shields.io/github/stars/Xiaobin-Rong/gtcrn.svg?cacheSeconds=86400) - Ultra-light speech enhancement model for real-time denoising with strong low-compute performance.
- [noisereduce](https://github.com/timsainb/noisereduce) ![stars](https://img.shields.io/github/stars/timsainb/noisereduce.svg?cacheSeconds=86400) - Python spectral-gating denoiser with stationary and non-stationary modes for speech and other audio.
- [DPDFNet](https://github.com/ceva-ip/DPDFNet) ![stars](https://img.shields.io/github/stars/ceva-ip/DPDFNet.svg?cacheSeconds=86400) - Streaming speech denoiser with pretrained 8, 16, and 48 kHz models and ONNX/TFLite inference exports.
- [Inworld Voice Isolator](https://github.com/inworld-ai/voice-isolator) ![stars](https://img.shields.io/github/stars/inworld-ai/voice-isolator.svg?cacheSeconds=86400) - Full-band 48 kHz speech denoiser with separate pretrained checkpoints for offline recordings and live streaming.
- [pb_bss](https://github.com/fgnt/pb_bss) ![stars](https://img.shields.io/github/stars/fgnt/pb_bss.svg?cacheSeconds=86400) - EM-based blind source separation toolkit for multi-channel recordings that also integrates Deep Clustering with a probabilistic spatial mixture model (Interspeech 2017) and installs from PyPI as pb-bss (MIT).
- [UL-UNAS](https://github.com/Xiaobin-Rong/UL-UNAS) ![stars](https://img.shields.io/github/stars/Xiaobin-Rong/UL-UNAS.svg?cacheSeconds=86400) - Official IEEE TASLP implementation of architecture-search-derived ultra-lightweight U-Net speech enhancement, with a released checkpoint (2026-02-01) and ONNX streaming inference code (2026-02-13).
- [SEMamba](https://github.com/RoyChao19477/SEMamba) ![stars](https://img.shields.io/github/stars/RoyChao19477/SEMamba.svg?cacheSeconds=86400) - Mamba-based speech enhancement from IEEE SLT 2024 that ships the ckpts/vd.pth checkpoint trained on VCTK-DEMAND plus DNS-2020, together with training and evaluation recipes (MIT).

### Audio Enhancement > Music Source Separation

- [Ultimate Vocal Remover (UVR)](https://github.com/Anjok07/ultimatevocalremovergui) ![stars](https://img.shields.io/github/stars/Anjok07/ultimatevocalremovergui.svg?cacheSeconds=86400) - Vocal/accompaniment separation GUI (integrates Demucs/MDX/VR model ecosystem).
- [Demucs](https://github.com/adefossez/demucs) ![stars](https://img.shields.io/github/stars/adefossez/demucs.svg?cacheSeconds=86400) - Hybrid time/frequency music source separation model with released pretrained models and training code (MIT).
- [Open-Unmix](https://github.com/sigsep/open-unmix-pytorch) ![stars](https://img.shields.io/github/stars/sigsep/open-unmix-pytorch.svg?cacheSeconds=86400) - MUSDB18 classic baseline source separation implementation.
- [Asteroid](https://github.com/asteroid-team/asteroid) ![stars](https://img.shields.io/github/stars/asteroid-team/asteroid.svg?cacheSeconds=86400) - PyTorch toolkit for audio source separation with recipes and pretrained models.
- [Spleeter](https://github.com/deezer/spleeter) ![stars](https://img.shields.io/github/stars/deezer/spleeter.svg?cacheSeconds=86400) - Classic source separation tool (2/4/5 stems; older dependencies, optional).
- [python-audio-separator](https://github.com/nomadkaraoke/python-audio-separator) ![stars](https://img.shields.io/github/stars/nomadkaraoke/python-audio-separator.svg?cacheSeconds=86400) - Multi-model stem separation CLI/library (UVR model ecosystem aggregation for easy engineering integration).
- [Music Source Separation Training (MSST)](https://github.com/ZFTurbo/Music-Source-Separation-Training) ![stars](https://img.shields.io/github/stars/ZFTurbo/Music-Source-Separation-Training.svg?cacheSeconds=86400) - Universal training code for music source separation with switchable MDX23C, Demucs4HT, BS-RoFormer, Mel-Band RoFormer and related architectures, plus a maintained list of pretrained checkpoints.

### Audio Enhancement > Speech Enhancement / Super-resolution

- [VoiceFixer](https://github.com/haoheliu/voicefixer) ![stars](https://img.shields.io/github/stars/haoheliu/voicefixer.svg?cacheSeconds=86400) - Universal speech restoration/enhancement for historical audio/old recordings.
- [Resemble Enhance](https://github.com/resemble-ai/resemble-enhance) ![stars](https://img.shields.io/github/stars/resemble-ai/resemble-enhance.svg?cacheSeconds=86400) - AI-powered speech enhancement toolkit for denoising, distortion restoration, and bandwidth extension.
- [NovaSR](https://github.com/ysharma3501/NovaSR) ![stars](https://img.shields.io/github/stars/ysharma3501/NovaSR.svg?cacheSeconds=86400) - Audio super-resolution model (16kHz->48kHz, ultra-lightweight).
- [AP-BWE](https://github.com/yxlu-0102/AP-BWE) ![stars](https://img.shields.io/github/stars/yxlu-0102/AP-BWE.svg?cacheSeconds=86400) - Amplitude and Phase-aware Bandwidth Extension for audio super-resolution.
- [BAE-Net](https://github.com/yuguochencuc/BAE-Net) ![stars](https://img.shields.io/github/stars/yuguochencuc/BAE-Net.svg?cacheSeconds=86400) - Bandwidth Extension network for audio quality enhancement.
- [AudioSR](https://github.com/haoheliu/versatile_audio_super_resolution) ![stars](https://img.shields.io/github/stars/haoheliu/versatile_audio_super_resolution.svg?cacheSeconds=86400) - Diffusion-based audio super-resolution that upsamples arbitrary input sample rates to 48 kHz for speech, music and environmental audio; MIT code with basic and speech checkpoints on Hugging Face.
- [WeSep](https://github.com/wenet-e2e/wesep) ![stars](https://img.shields.io/github/stars/wenet-e2e/wesep.svg?cacheSeconds=86400) - Target speaker extraction toolkit covering speaker, spatial, visual and textual cues; the wesep_2024 branch ships a pretrained BSRNN + ECAPA extractor with LibriMix and VoxCeleb recipes and a TSE command-line tool.
- [Falcon (Audio-Visual Target Speaker Extraction)](https://github.com/JusperLee/Falcon) ![stars](https://img.shields.io/github/stars/JusperLee/Falcon.svg?cacheSeconds=86400) - Causal, streaming audio-visual target speaker extraction model released with Falcon and Falcon-Big checkpoints, a live demo and a studio application (NeurIPS 2026).
- [Declipping toolbox (Rajmic et al.)](https://github.com/rajmic/declipping2020_codes) ![stars](https://img.shields.io/github/stars/rajmic/declipping2020_codes.svg?cacheSeconds=86400) - MATLAB toolbox published with the 2021 audio-declipping survey (arXiv:2007.07663) that bundles implementations and example audio for many declipping algorithms, plus a crossfading variant and the analysis social-sparsity declipper (GPL-3.0).

### Audio Enhancement > Metrics & Benchmarks

- [speechmetrics](https://github.com/aliutkus/speechmetrics) ![stars](https://img.shields.io/github/stars/aliutkus/speechmetrics.svg?cacheSeconds=86400) - Wrapper library for speech quality metrics (PESQ/STOI/SI-SDR/etc.).
- [pystoi](https://github.com/mpariente/pystoi) ![stars](https://img.shields.io/github/stars/mpariente/pystoi.svg?cacheSeconds=86400) - Python implementation of STOI (Short-Time Objective Intelligibility).
- [PESQ](https://github.com/ludlows/PESQ) ![stars](https://img.shields.io/github/stars/ludlows/PESQ.svg?cacheSeconds=86400) - Python wrapper for PESQ (Perceptual Evaluation of Speech Quality).
- [ViSQOL](https://github.com/google/visqol) ![stars](https://img.shields.io/github/stars/google/visqol.svg?cacheSeconds=86400) - Google's full-reference perceptual speech/audio quality metric with MOS-LQO scoring, speech mode, CLI, and C++/Python APIs.
- [fast_bss_eval](https://github.com/fakufaku/fast_bss_eval) ![stars](https://img.shields.io/github/stars/fakufaku/fast_bss_eval.svg?cacheSeconds=86400) - NumPy and PyTorch implementation of BSS Eval metrics for evaluating separated sources against references.
- [NISQA](https://github.com/gabrielmittag/NISQA) ![stars](https://img.shields.io/github/stars/gabrielmittag/NISQA.svg?cacheSeconds=86400) - Non-intrusive speech quality assessment framework with multidimensional quality prediction and reusable training/finetuning pipelines.
- [SHEET](https://github.com/unilight/sheet) ![stars](https://img.shields.io/github/stars/unilight/sheet.svg?cacheSeconds=86400) - Toolkit for training and evaluating speech MOS predictors, with reproducible recipes and pretrained models.
- [torchaudio SQUIM](https://docs.pytorch.org/audio/stable/generated/torchaudio.pipelines.SQUIM_OBJECTIVE.html) - Official torchaudio speech quality and intelligibility estimators covering objective and subjective prediction bundles.
- [SIG-Challenge](https://github.com/microsoft/SIG-Challenge) ![stars](https://img.shields.io/github/stars/microsoft/SIG-Challenge.svg?cacheSeconds=86400) - Official benchmark and challenge for real-time speech signal improvement with released assets and subjective evaluation protocols.
- [UrgentMOS](https://github.com/vvwangvv/URGENT-MOS) ![stars](https://img.shields.io/github/stars/vvwangvv/URGENT-MOS.svg?cacheSeconds=86400) - VoiceMOS Challenge baseline for single-recording MOS and pairwise comparative MOS of enhanced speech.
- [P.808 Toolkit](https://github.com/microsoft/P.808) ![stars](https://img.shields.io/github/stars/microsoft/P.808.svg?cacheSeconds=86400) - Toolkit for crowdsourced speech-quality listening tests using ITU-T P.808, with ACR, DCR, and CCR workflows.
- [VERSA](https://github.com/wavlab-speech/versa) ![stars](https://img.shields.io/github/stars/wavlab-speech/versa.svg?cacheSeconds=86400) - Configurable evaluation toolkit for speech and audio with reference-free, reference-based, and corpus-level scoring.

### Audio Enhancement > AEC (Echo Cancellation)

- [speexdsp](https://github.com/xiph/speexdsp) ![stars](https://img.shields.io/github/stars/xiph/speexdsp.svg?cacheSeconds=86400) - Speex DSP library with AEC/NS/AGC.
- [aec-rs](https://github.com/thewh1teagle/aec) ![stars](https://img.shields.io/github/stars/thewh1teagle/aec.svg?cacheSeconds=86400) - Rust AEC library based on speexdsp.
- [webrtcaec3.js](https://github.com/ennuicastr/webrtcaec3.js) ![stars](https://img.shields.io/github/stars/ennuicastr/webrtcaec3.js.svg?cacheSeconds=86400) - WebRTC AEC3 port to WebAssembly/JavaScript.
- [aec3-rs](https://github.com/RubyBit/aec3-rs) ![stars](https://img.shields.io/github/stars/RubyBit/aec3-rs.svg?cacheSeconds=86400) - WebRTC AEC3 port to Rust.
- [NKF-AEC](https://github.com/fjiang9/NKF-AEC) ![stars](https://img.shields.io/github/stars/fjiang9/NKF-AEC.svg?cacheSeconds=86400) - Official low-complexity acoustic echo cancellation implementation with neural Kalman filtering and pretrained inference code.
- [LocalVQE](https://github.com/localai-org/LocalVQE) ![stars](https://img.shields.io/github/stars/localai-org/LocalVQE.svg?cacheSeconds=86400) - Streaming 16 kHz acoustic echo cancellation, noise suppression and dereverberation models derived from DeepVQE, with a C++/GGML runtime, a PyTorch reference and Apache-2.0 weights on Hugging Face.

### Audio Enhancement > Dereverb

- [ClearerVoice-Studio](https://github.com/modelscope/ClearerVoice-Studio) ![stars](https://img.shields.io/github/stars/modelscope/ClearerVoice-Studio.svg?cacheSeconds=86400) - Speech processing toolkit covering enhancement/separation/super-resolution.
- [StoRM](https://github.com/sp-uhh/storm) ![stars](https://img.shields.io/github/stars/sp-uhh/storm.svg?cacheSeconds=86400) - Diffusion-based speech enhancement and dereverberation.
- [SGMSE](https://github.com/sp-uhh/sgmse) ![stars](https://img.shields.io/github/stars/sp-uhh/sgmse.svg?cacheSeconds=86400) - Score-based generative models for speech enhancement and dereverberation.
- [Uformer](https://github.com/felixfuyihui/Uformer) ![stars](https://img.shields.io/github/stars/felixfuyihui/Uformer.svg?cacheSeconds=86400) - UNet + Conformer for speech enhancement and dereverberation.
- [RVAE-EM](https://github.com/Audio-WestlakeU/RVAE-EM) ![stars](https://img.shields.io/github/stars/Audio-WestlakeU/RVAE-EM.svg?cacheSeconds=86400) - Generative single-channel speech dereverberation based on an RVAE speech prior with CTF/EM inference.
- [Neural-Speech-Dereverberation](https://github.com/DiegoLeon96/Neural-Speech-Dereverberation) ![stars](https://img.shields.io/github/stars/DiegoLeon96/Neural-Speech-Dereverberation.svg?cacheSeconds=86400) - Speech dereverberation model collection.
- [NARA-WPE](https://github.com/fgnt/nara_wpe) ![stars](https://img.shields.io/github/stars/fgnt/nara_wpe.svg?cacheSeconds=86400) - Weighted prediction error implementations for online and offline speech dereverberation.
- [NBSS / SpatialNet](https://github.com/Audio-WestlakeU/NBSS) ![stars](https://img.shields.io/github/stars/Audio-WestlakeU/NBSS.svg?cacheSeconds=86400) - Official NBC/NBC2 and SpatialNet implementations for multichannel joint speech separation, denoising and dereverberation, including SMS-WSJ-Plus RIR simulation and training scripts.

## Speech Emotion Recognition

- [emotion2vec](https://github.com/ddlBoJack/emotion2vec) ![stars](https://img.shields.io/github/stars/ddlBoJack/emotion2vec.svg?cacheSeconds=86400) - Self-supervised pre-trained universal speech emotion representation model (ACL 2024) for cross-dataset/multilingual SER.
- [IEMOCAP](https://sail.usc.edu/iemocap/) - Interactive Emotional Dyadic Motion Capture database (USC SAIL): 12-hour multimodal benchmark for categorical emotion recognition.
- [RAVDESS](https://zenodo.org/records/1188976) - Audiovisual dataset of emotional speech and song from 24 actors, with eight categories for speech including neutral (CC BY-NC-SA 4.0).
- [CREMA-D](https://github.com/CheyneyComputerScience/CREMA-D) - Crowd-sourced Emotional Multimodal Actors Dataset: 7,442 clips from 91 actors with 6 emotions and crowd-validated labels.
- [MERaLiON-SER-v1](https://huggingface.co/MERaLiON/MERaLiON-SER-v1) - 309M-parameter multilingual SER model that predicts seven categorical emotions plus valence, arousal, and dominance.
- [EmoBox](https://github.com/emo-box/EmoBox) ![stars](https://img.shields.io/github/stars/emo-box/EmoBox.svg?cacheSeconds=86400) - Multilingual multi-corpus SER toolkit and benchmark from INTERSPEECH 2024, with data preparation scripts, fixed partitions and intra-/cross-corpus leaderboards covering 32 emotion corpora in 14 languages.
- [audEERING Dimensional Emotion Model (Wav2Vec2)](https://huggingface.co/audeering/wav2vec2-large-robust-12-ft-emotion-msp-dim) - Wav2Vec2-Large-Robust fine-tuned on MSP-Podcast v1.7 to regress arousal, dominance and valence in a 0-1 range and to expose pooled transformer states; the model card states research use only.
- [SpeechBrain Emotion Diarization (WavLM Large)](https://huggingface.co/speechbrain/emotion-diarization-wavlm-large) - WavLM-Large checkpoint that predicts an emotion label for each speaker segment (emotion diarization), scored with Emotion Diarization Error Rate and trained on five emotional speech corpora.
- [MELD](https://github.com/declare-lab/MELD) ![stars](https://img.shields.io/github/stars/declare-lab/MELD.svg?cacheSeconds=86400) - Multi-party conversational emotion-recognition corpus released with the ACL 2019 MELD paper; audio, transcripts and visual features are distributed on Hugging Face while the repo hosts baselines and the leaderboard.
- [ESD (Emotional Speech Dataset)](https://github.com/HLTSingapore/Emotional-Speech-Data) ![stars](https://img.shields.io/github/stars/HLTSingapore/Emotional-Speech-Data.svg?cacheSeconds=86400) - Emotional Speech Dataset with 350 parallel utterances from 10 Mandarin and 10 English speakers across five emotions, released for emotional voice conversion and TTS; access requires a signed research licence.
- [nkululeko](https://github.com/felixbur/nkululeko) ![stars](https://img.shields.io/github/stars/felixbur/nkululeko.svg?cacheSeconds=86400) - Experiment framework for speaker-characteristics tasks such as emotion recognition, wrapping feature extraction, model training and report generation (including confusion matrices for corpora like emoDB) behind a high-level interface, with a JOSS paper and hosted docs (MIT).

## Audio Engineering Tools

### Audio Engineering > Audio Codec Models

- [EnCodec](https://github.com/facebookresearch/encodec) ![stars](https://img.shields.io/github/stars/facebookresearch/encodec.svg?cacheSeconds=86400) - High-fidelity neural audio codec (Meta) supporting mono 24 kHz and stereo 48 kHz compression via RVQ.
- [Descript Audio Codec (DAC)](https://github.com/descriptinc/descript-audio-codec) ![stars](https://img.shields.io/github/stars/descriptinc/descript-audio-codec.svg?cacheSeconds=86400) - High-fidelity neural audio codec with 90x compression factor for 44.1/24/16 kHz mono and stereo audio.
- [SpeechTokenizer](https://github.com/ZhangXInFD/SpeechTokenizer) ![stars](https://img.shields.io/github/stars/ZhangXInFD/SpeechTokenizer.svg?cacheSeconds=86400) - Unified speech tokenizer (ICLR 2024) bridging semantic and acoustic representations via residual vector quantization.
- [SAC](https://github.com/Soul-AILab/SAC) ![stars](https://img.shields.io/github/stars/Soul-AILab/SAC.svg?cacheSeconds=86400) - Semantic-acoustic dual-stream neural speech codec with released training and inference resources for discrete speech representations across bitrates.
- [SiTok](https://sitok-demo.github.io/) - Diffusion autoencoder for speech tokenization, with a paper and audio demos.
- [SNAC](https://github.com/hubertsiuzdak/snac) ![stars](https://img.shields.io/github/stars/hubertsiuzdak/snac.svg?cacheSeconds=86400) - Multi-scale neural audio codec producing hierarchical low-bitrate tokens for speech and music.
- [WavTokenizer](https://github.com/jishengpeng/WavTokenizer) ![stars](https://img.shields.io/github/stars/jishengpeng/WavTokenizer.svg?cacheSeconds=86400) - Single-codebook acoustic codec at 40/75 tokens per second for audio language modeling (ICLR 2025).
- [X-Codec-2.0](https://github.com/zhenye234/X-Codec-2.0) ![stars](https://img.shields.io/github/stars/zhenye234/X-Codec-2.0.svg?cacheSeconds=86400) - Semantic-acoustic single-codebook speech codec used by Llasa TTS.
- [Stable Codec](https://github.com/Stability-AI/stable-codec) ![stars](https://img.shields.io/github/stars/Stability-AI/stable-codec.svg?cacheSeconds=86400) - Transformer-based low-bitrate speech codecs from Stability AI.
- [AudioDec](https://github.com/facebookresearch/AudioDec) ![stars](https://img.shields.io/github/stars/facebookresearch/AudioDec.svg?cacheSeconds=86400) - Streamable 48 kHz neural speech codec at 12.8 kbps with low-latency GPU/CPU decoding and a two-stage training recipe; released under CC BY-NC 4.0 with pretrained v0.2 models.
- [BigCodec](https://github.com/Aria-K-Alethia/BigCodec) ![stars](https://img.shields.io/github/stars/Aria-K-Alethia/BigCodec.svg?cacheSeconds=86400) - Low-bitrate neural speech codec that emits a single token per frame, with training and inference code (MIT) and a released checkpoint under CC BY-SA 4.0.
- [FocalCodec](https://github.com/lucadellalib/focalcodec) ![stars](https://img.shields.io/github/stars/lucadellalib/focalcodec.svg?cacheSeconds=86400) - Single-codebook 16/24 kHz speech codec built on focal modulation, shipped with causal streaming checkpoints, ONNX export and a SpeechBrain training recipe (NeurIPS 2025).
- [MuCodec](https://github.com/tencent-ailab/MuCodec) ![stars](https://img.shields.io/github/stars/tencent-ailab/MuCodec.svg?cacheSeconds=86400) - Stereo 48 kHz music codec whose released 0.35 kbps checkpoint was trained on the Million Song Dataset; MIT code with weights licensed CC BY-NC 4.0.
- [SemantiCodec](https://huggingface.co/haoheliu/SemantiCodec) - Ultra-low-bitrate semantic audio codec with MIT checkpoints at 25, 50 and 100 tokens per second covering 0.31-1.40 kbps; the pip-installable SemantiCodec-inference package downloads them automatically for CPU, CUDA and MPS.
- [DualCodec](https://github.com/jiaqili3/DualCodec) ![stars](https://img.shields.io/github/stars/jiaqili3/DualCodec.svg?cacheSeconds=86400) - Low-frame-rate neural speech codec (12.5 Hz or 25 Hz) that injects SSL features for semantic enhancement, published with an Interspeech 2025 paper, a PyPI package and 12hz_v1/25hz_v1 checkpoints on Hugging Face (MIT code).
- [HILCodec](https://github.com/aask1357/hilcodec) ![stars](https://img.shields.io/github/stars/aask1357/hilcodec.svg?cacheSeconds=86400) - Lightweight streaming convolution-based neural audio codec from arXiv:2405.04752 with full training/inference code and ONNX export notebooks; released checkpoints and training logs are distributed through Google Drive links in the README (MIT code).
- [SoCodec](https://github.com/hhguo/SoCodec) ![stars](https://img.shields.io/github/stars/hhguo/SoCodec.svg?cacheSeconds=86400) - Semantic-ordered multi-stream speech codec that compresses audio to discrete codes at 0.47 kbps with a 120 ms frame shift, released as a drop-in replacement for EnCodec-style multi-stream codecs in speech language models.
- [S3Tokenizer](https://github.com/xingchensong/S3Tokenizer) ![stars](https://img.shields.io/github/stars/xingchensong/S3Tokenizer.svg?cacheSeconds=86400) - Standalone pure-PyTorch reimplementation of CosyVoice's supervised semantic speech tokenizer (S3Tokenizer), providing 25 Hz and 50 Hz variants converted from the CosyVoice-300M ONNX deposits and reporting a ~790x inference speedup over the original offline extraction script (Apache-2.0).

### Audio Engineering > I/O & Format Processing

- [python-soundfile](https://github.com/bastibe/python-soundfile) ![stars](https://img.shields.io/github/stars/bastibe/python-soundfile.svg?cacheSeconds=86400) - Python audio I/O via libsndfile (WAV/FLAC/OGG/etc.).
- [torchaudio](https://github.com/pytorch/audio) ![stars](https://img.shields.io/github/stars/pytorch/audio.svg?cacheSeconds=86400) - PyTorch audio library (I/O, features, datasets, models).
- [FFmpeg](https://ffmpeg.org/) - Canonical cross-platform media toolkit for recording, converting, streaming, muxing, demuxing, and container/format-level audio-video I/O workflows.
- [ffmpeg-python](https://github.com/kkroening/ffmpeg-python) ![stars](https://img.shields.io/github/stars/kkroening/ffmpeg-python.svg?cacheSeconds=86400) - Python bindings for FFmpeg with complex filter graph support.
- [libsndfile](https://github.com/libsndfile/libsndfile) ![stars](https://img.shields.io/github/stars/libsndfile/libsndfile.svg?cacheSeconds=86400) - Cross-platform C audio I/O library (WAV/AIFF/FLAC/OGG etc.).
- [Symphonia](https://github.com/pdeljanov/Symphonia) ![stars](https://img.shields.io/github/stars/pdeljanov/Symphonia.svg?cacheSeconds=86400) - Pure Rust audio demuxing/decoding library.
- [TorchCodec](https://github.com/meta-pytorch/torchcodec) ![stars](https://img.shields.io/github/stars/meta-pytorch/torchcodec.svg?cacheSeconds=86400) - PyTorch audio and video I/O library that decodes audio into tensors and encodes audio from tensors.
- [praatIO](https://github.com/timmahrt/praatIO) ![stars](https://img.shields.io/github/stars/timmahrt/praatIO.svg?cacheSeconds=86400) - Python toolkit for reading and editing Praat TextGrid annotations and their associated audio (MIT code).
- [miniaudio](https://github.com/mackron/miniaudio) ![stars](https://img.shields.io/github/stars/mackron/miniaudio.svg?cacheSeconds=86400) - Embeddable C library for cross-platform audio playback and capture, with built-in WAV, FLAC, and MP3 decoding.

### Audio Engineering > Resampling & Signal Processing

- [resampy](https://github.com/bmcfee/resampy) ![stars](https://img.shields.io/github/stars/bmcfee/resampy.svg?cacheSeconds=86400) - High-quality audio resampling (sinc interpolation).
- [libsamplerate](https://github.com/libsndfile/libsamplerate) ![stars](https://img.shields.io/github/stars/libsndfile/libsamplerate.svg?cacheSeconds=86400) - High-quality sample rate conversion (SRC).
- [zita-resampler](https://kokkinizita.linuxaudio.org/linuxaudio/zita-resampler/resampler.html) - High-quality C++ audio resampling library designed for real-time processing, with fixed-ratio and variable-ratio SRC APIs.
- [libsoxr](https://sourceforge.net/projects/soxr/) - High-quality SoX resampler library for PCM audio with configurable constant-ratio and variable-rate sample-rate conversion.
- [python-soxr](https://github.com/dofuuz/python-soxr) ![stars](https://img.shields.io/github/stars/dofuuz/python-soxr.svg?cacheSeconds=86400) - Python wrapper for libsoxr (high-quality/streaming resampling).
- [Pedalboard](https://github.com/spotify/pedalboard) ![stars](https://img.shields.io/github/stars/spotify/pedalboard.svg?cacheSeconds=86400) - Python audio effects library with filters, compression, noise gates, and support for VST3 and Audio Unit plugins.
- [pyroomacoustics](https://github.com/LCAV/pyroomacoustics) ![stars](https://img.shields.io/github/stars/LCAV/pyroomacoustics.svg?cacheSeconds=86400) - Python toolkit for room-acoustic simulation, microphone-array beamforming, and sound-source localization.
- [Rubato](https://github.com/HEnquist/rubato) ![stars](https://img.shields.io/github/stars/HEnquist/rubato.svg?cacheSeconds=86400) - Rust audio resampling library with adjustable-ratio asynchronous sinc and synchronous FFT resamplers.
- [Cathar](https://github.com/vbasky/cathar) ![stars](https://img.shields.io/github/stars/vbasky/cathar.svg?cacheSeconds=86400) - Rust CLI and library for audio restoration, including denoising, hum removal, and loudness normalization.
- [Rubber Band Library](https://github.com/breakfastquay/rubberband) ![stars](https://img.shields.io/github/stars/breakfastquay/rubberband.svg?cacheSeconds=86400) - C++ library and command-line tool for independently changing audio tempo and pitch.

### Audio Engineering > Singing Voice Synthesis (SVS/Vocal Synth)

- [DiffSinger](https://github.com/openvpi/DiffSinger) ![stars](https://img.shields.io/github/stars/openvpi/DiffSinger.svg?cacheSeconds=86400) - High-fidelity controllable SVS system with shallow diffusion mechanism.
- [NNSVS](https://github.com/nnsvs/nnsvs) ![stars](https://img.shields.io/github/stars/nnsvs/nnsvs.svg?cacheSeconds=86400) - Research-oriented singing voice synthesis toolkit with complete recipes for building custom voicebanks.
- [OpenUtau](https://github.com/openutau/OpenUtau) ![stars](https://img.shields.io/github/stars/openutau/OpenUtau.svg?cacheSeconds=86400) - Open-source UTAU editor/singing synthesis platform (cross-platform GUI) with DiffSinger integration support.
- [Sinsy](https://github.com/r9y9/sinsy) ![stars](https://img.shields.io/github/stars/r9y9/sinsy.svg?cacheSeconds=86400) - Classic HMM/DNN-based singing voice synthesis system (Sinsy family).
- [TuneLab](https://github.com/LiuYunPlayer/TuneLab) ![stars](https://img.shields.io/github/stars/LiuYunPlayer/TuneLab.svg?cacheSeconds=86400) - Singing synthesis/tuning editor (engineering software tool for music production).
- [utaformatix3](https://github.com/sdercolin/utaformatix3) ![stars](https://img.shields.io/github/stars/sdercolin/utaformatix3.svg?cacheSeconds=86400) - Multi-voice-synthesis software project format converter.
- [vLabeler](https://github.com/sdercolin/vlabeler) ![stars](https://img.shields.io/github/stars/sdercolin/vlabeler.svg?cacheSeconds=86400) - GUI for labeling singing recordings and editing UTAU voicebank timing, with configurable labelers.
- [Cantor](https://github.com/apothecary103/Cantor) ![stars](https://img.shields.io/github/stars/apothecary103/Cantor.svg?cacheSeconds=86400) - Local Rust singing workstation with a browser piano-roll editor, built-in UTAU resampling, and MIDI, USTX, and MusicXML import.

### Audio Engineering > Visualization & Data Analysis

- [librosa](https://github.com/librosa/librosa) ![stars](https://img.shields.io/github/stars/librosa/librosa.svg?cacheSeconds=86400) - Audio/music analysis library (feature extraction, visualization, utilities).
- [openSMILE](https://github.com/audeering/opensmile) ![stars](https://img.shields.io/github/stars/audeering/opensmile.svg?cacheSeconds=86400) - Extracts acoustic features from recordings or live audio. The audEERING Research License Agreement limits commercial use.
- [Praat](https://github.com/praat/praat.github.io) ![stars](https://img.shields.io/github/stars/praat/praat.github.io.svg?cacheSeconds=86400) - Phonetics-by-computer tool for speech analysis, annotation, and visualization.
- [Parselmouth](https://github.com/YannickJadoul/Parselmouth) ![stars](https://img.shields.io/github/stars/YannickJadoul/Parselmouth.svg?cacheSeconds=86400) - Praat in Python: Pythonic interface to Praat's speech analysis algorithms.
- [Sonic Visualiser](https://github.com/sonic-visualiser/sonic-visualiser) ![stars](https://img.shields.io/github/stars/sonic-visualiser/sonic-visualiser.svg?cacheSeconds=86400) - Audio (incl. speech) visualization, analysis, and annotation desktop app.
- [AudioLens](https://github.com/SimZhou/vscode-audiolens) ![stars](https://img.shields.io/github/stars/SimZhou/vscode-audiolens.svg?cacheSeconds=86400) - VS Code audio inspection extension with per-channel waveforms, spectrograms, raw PCM parameters, and Remote SSH support for speech dataset debugging.
- [pyloudnorm](https://github.com/csteinmetz1/pyloudnorm) ![stars](https://img.shields.io/github/stars/csteinmetz1/pyloudnorm.svg?cacheSeconds=86400) - Python implementation of ITU-R BS.1770-4 integrated loudness measurement and loudness normalization for audio quality control.
- [ELAN](https://archive.mpi.nl/tla/elan) - Desktop annotation tool with multiple time-aligned tiers for transcribing and analyzing audio or video recordings.

### Audio Engineering > Data Augmentation

- [audiomentations](https://github.com/iver56/audiomentations) ![stars](https://img.shields.io/github/stars/iver56/audiomentations.svg?cacheSeconds=86400) - Python audio data augmentation library.
- [torch-audiomentations](https://github.com/iver56/torch-audiomentations) ![stars](https://img.shields.io/github/stars/iver56/torch-audiomentations.svg?cacheSeconds=86400) - PyTorch audio data augmentation library.
- [AugLy](https://github.com/facebookresearch/AugLy) ![stars](https://img.shields.io/github/stars/facebookresearch/AugLy.svg?cacheSeconds=86400) - Meta's multimodal augmentation library with a dedicated audio module, composable transforms, and transform metadata for robustness workflows.
- [TorchRIR](https://github.com/taishi-n/torchrir) ![stars](https://img.shields.io/github/stars/taishi-n/torchrir.svg?cacheSeconds=86400) - PyTorch room impulse response simulator for fixed scenes, moving sources, or moving microphones.

### Audio Engineering > Noise Suppression Plugins

- [DeepFilterNet LADSPA Plugin](https://github.com/Rikorose/DeepFilterNet/tree/main/ladspa) ![stars](https://img.shields.io/github/stars/Rikorose/DeepFilterNet.svg?cacheSeconds=86400) - Real-time LADSPA noise suppression plugin with PipeWire virtual-microphone integration.
- [noise-suppression-for-voice](https://github.com/werman/noise-suppression-for-voice) ![stars](https://img.shields.io/github/stars/werman/noise-suppression-for-voice.svg?cacheSeconds=86400) - RNNoise-based real-time noise suppression plugin (VST2/VST3/LV2/LADSPA/AU/AUv3).
- [IPlugRNNoise](https://github.com/olilarkin/IPlugRNNoise) ![stars](https://img.shields.io/github/stars/olilarkin/IPlugRNNoise.svg?cacheSeconds=86400) - RNNoise noise suppression plugin using iPlug2 framework.
- [ReNameNoise](https://github.com/mumble-voip/ReNameNoise) ![stars](https://img.shields.io/github/stars/mumble-voip/ReNameNoise.svg?cacheSeconds=86400) - RNNoise fork with non-conflicting symbols and CMake support.

### Audio Engineering > Real-time Audio Processing

- [RTNeural](https://github.com/jatinchowdhury18/RTNeural) ![stars](https://img.shields.io/github/stars/jatinchowdhury18/RTNeural.svg?cacheSeconds=86400) - Lightweight C++ neural inference engine for real-time audio processing and plugins.
- [Neutone SDK](https://github.com/Neutone/neutone_sdk) ![stars](https://img.shields.io/github/stars/Neutone/neutone_sdk.svg?cacheSeconds=86400) - Open-source framework for deploying PyTorch neural audio models into real-time and offline DAW host plugins.
- [webrtc-audio-processing](https://github.com/alfatraining/webrtc-audio-processing) ![stars](https://img.shields.io/github/stars/alfatraining/webrtc-audio-processing.svg?cacheSeconds=86400) - WebRTC AudioProcessing (AEC/NS/AGC 3A) standalone library.
- [Lyra](https://github.com/google/lyra) ![stars](https://img.shields.io/github/stars/google/lyra.svg?cacheSeconds=86400) - Google's ultra-low-bitrate speech codec for real-time voice communication and on-device usage.
- [Opus codec](https://github.com/xiph/opus) ![stars](https://img.shields.io/github/stars/xiph/opus.svg?cacheSeconds=86400) - Low-latency audio codec for VoIP/WebRTC real-time transmission.
- [tpt-dsp](https://github.com/tpt-solutions/tpt-dsp) ![stars](https://img.shields.io/github/stars/tpt-solutions/tpt-dsp.svg?cacheSeconds=86400) - Rust DSP library for real-time audio graphs, with effects, dynamics, and WebAssembly support.
- [Codec 2](https://github.com/drowe67/codec2) ![stars](https://img.shields.io/github/stars/drowe67/codec2.svg?cacheSeconds=86400) - LGPL-2.1 open-source speech codec for communications-quality voice between 700 and 3200 bit/s, still actively developed and deployed in the FreeDV HF radio system.
- [CamillaDSP](https://github.com/HEnquist/camilladsp) ![stars](https://img.shields.io/github/stars/HEnquist/camilladsp.svg?cacheSeconds=86400) - Rust real-time DSP engine that processes audio in fixed-size chunks through a YAML-configured IIR/FIR filter pipeline, usable for microphone-path EQ and room correction; dual-licensed GPL-3.0 / MPL-2.0.

### Audio Engineering > Watermarking & Anti-Spoofing

- [AudioSeal](https://github.com/facebookresearch/audioseal) ![stars](https://img.shields.io/github/stars/facebookresearch/audioseal.svg?cacheSeconds=86400) - Meta's localized watermarking for AI-generated speech, detecting watermarked segments at sample level (MIT).
- [WavMark](https://github.com/wavmark/wavmark) ![stars](https://img.shields.io/github/stars/wavmark/wavmark.svg?cacheSeconds=86400) - Neural audio watermarking tool robust to noise, MP3 compression, filtering, and speed changes (MIT).
- [SilentCipher](https://github.com/sony/silentcipher) ![stars](https://img.shields.io/github/stars/sony/silentcipher.svg?cacheSeconds=86400) - Sony's deep audio watermarking for 16 kHz and 44.1 kHz audio, installable from PyPI (MIT).
- [Perth](https://github.com/resemble-ai/Perth) ![stars](https://img.shields.io/github/stars/resemble-ai/Perth.svg?cacheSeconds=86400) - Resemble AI's Python library and CLI for embedding and detecting imperceptible audio watermarks (MIT).
- [AASIST](https://github.com/clovaai/aasist) ![stars](https://img.shields.io/github/stars/clovaai/aasist.svg?cacheSeconds=86400) - Official spectro-temporal graph attention network for audio anti-spoofing, a common ASVspoof baseline (MIT).
- [SSL_Anti-spoofing](https://github.com/TakHemlata/SSL_Anti-spoofing) ![stars](https://img.shields.io/github/stars/TakHemlata/SSL_Anti-spoofing.svg?cacheSeconds=86400) - Wav2vec 2.0 front end with AASIST back end and data augmentation for spoofing and deepfake detection (MIT).
- [deepfake-whisper-features](https://github.com/piotrkawa/deepfake-whisper-features) ![stars](https://img.shields.io/github/stars/piotrkawa/deepfake-whisper-features.svg?cacheSeconds=86400) - Audio deepfake detection using Whisper encoder features, from the Interspeech 2023 paper (MIT).
- [AntiDeepfake](https://github.com/nii-yamagishilab/AntiDeepfake) ![stars](https://img.shields.io/github/stars/nii-yamagishilab/AntiDeepfake.svg?cacheSeconds=86400) - Yamagishi Lab project for SSL-based speech deepfake detection, including training/evaluation code under BSD-3-Clause and published checkpoints under CC BY-NC-SA 4.0 archived on Zenodo.
- [audiowmark](https://github.com/swesterfeld/audiowmark) ![stars](https://img.shields.io/github/stars/swesterfeld/audiowmark.svg?cacheSeconds=86400) - C++ audio watermarking library and CLI that embeds a 128-bit message and decodes it blindly, remaining readable after MP3/OGG re-encoding.
- [AudioMarkBench](https://github.com/mileskuo42/AudioMarkBench) ![stars](https://img.shields.io/github/stars/mileskuo42/AudioMarkBench.svg?cacheSeconds=86400) - Benchmark harness for audio-watermark robustness under black-box adversarial attacks, bundling attack implementations and the audio sets used for evaluation.
- [SA-toolkit](https://github.com/deep-privacy/SA-toolkit) ![stars](https://img.shields.io/github/stars/deep-privacy/SA-toolkit.svg?cacheSeconds=86400) - PyTorch toolkit that assembles speaker-anonymization pipelines from building blocks (speaker embedding, ASR, TTS) and ships an anonymize CLI, TorchScript-ready models, a Colab notebook and a Gradio demo (Apache-2.0).
- [Speaker Anonymization Pipeline (DigitalPhonetics)](https://github.com/DigitalPhonetics/speaker-anonymization) ![stars](https://img.shields.io/github/stars/DigitalPhonetics/speaker-anonymization.svg?cacheSeconds=86400) - GPL-3.0 anonymization pipeline that hides speaker identity by chaining Whisper-large-v3 ASR with the IMS-Toucan TTS stack, with pretrained components fetched from IMS-Toucan v2.5 release assets and a multilingual configuration variant.
- [VoicePrivacy Challenge 2026](https://github.com/Voice-Privacy-Challenge/Voice-Privacy-Challenge-2026) ![stars](https://img.shields.io/github/stars/Voice-Privacy-Challenge/Voice-Privacy-Challenge-2026.svg?cacheSeconds=86400) - GPL-3.0 baseline recipe for the VoicePrivacy Challenge 2026, providing per-track anonymization systems, download scripts for models and trial data, and the official anonymization evaluation code last updated 2026-09-01.
- [PartialSpoof](https://github.com/nii-yamagishilab/PartialSpoof) ![stars](https://img.shields.io/github/stars/nii-yamagishilab/PartialSpoof.svg?cacheSeconds=86400) - Partially spoofed speech database (CC BY 4.0 on Zenodo) paired with a BSD-3-Clause countermeasure baseline that adds SegmentEER and RangeEER metrics for segment-level spoofing localisation.

## Datasets & Benchmarks

### Datasets & Benchmarks > Speech Datasets

- [Emilia Dataset](https://huggingface.co/datasets/amphion/Emilia-Dataset) - Large-scale multilingual speech generation dataset (6 languages, 101k+ hours) with Emilia-Pipe preprocessing; access is gated, and the dataset card CC BY 4.0 metadata conflicts with documentation describing CC BY-NC 4.0.
- [LibriSpeech](https://www.openslr.org/12) - English ASR corpus (paired speech-text) commonly used for training and evaluation.
- [Common Voice](https://github.com/common-voice/common-voice) ![stars](https://img.shields.io/github/stars/common-voice/common-voice.svg?cacheSeconds=86400) - Community-driven multilingual speech dataset.
- [FLEURS](https://huggingface.co/datasets/google/fleurs) - Multilingual speech dataset (many languages) for ASR evaluation.
- [IndicVoices](https://huggingface.co/datasets/ai4bharat/IndicVoices) - Read, extemporaneous, and conversational speech across 22 Indian languages (CC BY 4.0; access agreement required).
- [Multilingual LibriSpeech (MLS)](https://www.openslr.org/94) - Large-scale multilingual speech dataset for ASR.
- [VCTK Corpus](https://datashare.ed.ac.uk/handle/10283/3443) - English multi-speaker speech corpus with 110 speakers, diverse accents, and roughly 400 utterances per speaker, widely used in TTS and voice cloning.
- [VoxpopuliTTS](https://voxpopulitts.github.io/) - 30K-hour multilingual TTS-oriented corpus refined from VoxPopuli for zero-shot speech generation and related synthesis tasks.
- [AISHELL-1](https://www.openslr.org/33) - Mandarin speech corpus for ASR.
- [ASCEND](https://huggingface.co/datasets/CAiRE/ASCEND) - Chinese–English conversational speech collected in Hong Kong, with 10.62 hours total including code-switching (data: CC BY-SA 4.0).
- [CS-Dialogue](https://huggingface.co/datasets/BAAI/CS-Dialogue) - 104 hours of spontaneous Mandarin–English conversations with full-length audio and transcripts (data: CC BY-NC-SA 4.0).
- [Kazakh Speech Corpus (KSC)](https://www.openslr.org/102) - Crowdsourced Kazakh read-speech corpus with about 332 hours of transcribed audio for ASR (CC BY 4.0).
- [GigaSpeech](https://github.com/SpeechColab/GigaSpeech) ![stars](https://img.shields.io/github/stars/SpeechColab/GigaSpeech.svg?cacheSeconds=86400) - Large-scale English speech corpus for ASR/SLU research.
- [AMI Meeting Corpus](https://groups.inf.ed.ac.uk/ami/corpus/) - 100-hour multimodal meeting corpus with close-talk and far-field audio plus rich meeting annotations.
- [Switchboard-1 Release 2](https://catalog.ldc.upenn.edu/LDC97S62) - Classic English conversational telephone-speech corpus of roughly 260 hours and about 2,400 calls, widely used for ASR and speaker research.
- [VoxKnesset](https://huggingface.co/datasets/ivrit-ai/VoxKnesset) - Longitudinal Hebrew parliamentary speech dataset with age and demographic metadata for speaker and speech modeling.
- [Samrómur Milljón](https://huggingface.co/datasets/language-and-voice-lab/samromur_milljon) - Icelandic read-speech corpus with roughly one million automatically verified utterances (CC BY 4.0).
- [GigaSpeech2](https://github.com/SpeechColab/GigaSpeech2) ![stars](https://img.shields.io/github/stars/SpeechColab/GigaSpeech2.svg?cacheSeconds=86400) - Official large-scale multi-domain ASR corpus for low-resource languages with automated crawling and transcript refinement.
- [LEMAS](https://lemas-project.github.io/LEMAS-Project/) - 150K-hour multilingual audio suite with word-level timestamps for TTS, speech editing, and related generative speech tasks.
- [Swivuriso](https://huggingface.co/datasets/dsfsi-anv/za-african-next-voices) - Large-scale multilingual South African speech dataset targeting 3,000 hours across 7 languages for low-resource ASR research.
- [WAXAL](https://huggingface.co/datasets/google/WaxalNLP) - Open multilingual African speech corpus covering 27 languages with ASR and TTS subsets for low-resource speech research.
- [WenetSpeech-Chuan](https://github.com/ASLP-lab/WenetSpeech-Chuan) ![stars](https://img.shields.io/github/stars/ASLP-lab/WenetSpeech-Chuan.svg?cacheSeconds=86400) - Large-scale Sichuanese speech corpus with rich annotation and released ASR/TTS evaluation resources.
- [WenetSpeech-Formal](https://huggingface.co/datasets/TaurenMountain/WenetSpeech-Formal) - Chinese speech dataset with verbatim and LLM-assisted written-style transcripts for spoken-to-written normalization (CC BY 4.0 dataset).
- [WenetSpeech-Wu](https://github.com/ASLP-lab/WenetSpeech-Wu-Repo) ![stars](https://img.shields.io/github/stars/ASLP-lab/WenetSpeech-Wu-Repo.svg?cacheSeconds=86400) - Large-scale Wu dialect speech corpus with multi-dimensional annotations, translations, emotion labels, and speaker metadata.
- [WenetSpeech-Yue](https://github.com/ASLP-lab/WenetSpeech-Yue) ![stars](https://img.shields.io/github/stars/ASLP-lab/WenetSpeech-Yue.svg?cacheSeconds=86400) - Large-scale Cantonese speech corpus with rich annotations and released ASR/TTS benchmark resources.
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
- [EmiliaDuplex](https://huggingface.co/datasets/AmphionLive/EmiliaDuplex) - 55.8k-hour two-channel dialogue corpus for full-duplex speech models across ten languages, with gated access.
- [DuplexChat](https://github.com/sarulab-speech/DuplexChat) ![stars](https://img.shields.io/github/stars/sarulab-speech/DuplexChat.svg?cacheSeconds=86400) - Bilingual Japanese-English two-speaker full-duplex dialogue corpus distributed as reconstruction metadata; source audio is not redistributed.
- [VoxConverse](https://github.com/joonson/voxconverse) ![stars](https://img.shields.io/github/stars/joonson/voxconverse.svg?cacheSeconds=86400) - Audio-visual speaker-diarization dataset of over 50 hours of YouTube multispeaker clips with RTTM annotations (CC BY 4.0).
- [CN-Celeb](https://cnceleb.org/) - Multi-genre Chinese celebrity speaker-recognition corpus: 3,000 speakers, 600k+ utterances and 1,200+ hours across 11 genres, split into non-overlapping CN-Celeb1 (997 speakers) and CN-Celeb2 (1,996 speakers). Free for research institutes and individuals; commercial use is not permitted and copyright stays with the original media owners.
- [AliMeeting](https://www.openslr.org/119/) - 118.75-hour Mandarin meeting corpus released for the ICASSP 2022 M2MeT challenge: 8-channel far-field microphone array plus per-participant headsets, 212 train / 8 eval / 20 test sessions of 15-30 minutes with 2-4 speakers, and high-quality transcripts (CC BY-SA 4.0).
- [CHiME-6](https://www.openslr.org/150/) - English multi-channel far-field meeting data used in the CHiME-6 Challenge, derived from CHiME-5 with array synchronization errors fixed; train/dev/eval audio plus JSON transcriptions and session floorplans (CC BY-SA 4.0).
- [AISHELL-3](https://www.openslr.org/93/) - About 85 hours of Mandarin read speech from 218 native speakers (88,035 utterances) recorded for multi-speaker TTS, with gender and age-group metadata plus transcripts (Apache-2.0).
- [AISHELL-4](https://www.openslr.org/111/) - Real-recorded Mandarin conference corpus captured with 8-channel circular microphone arrays: 211 sessions, 4-8 speakers and 120 hours total, aimed at speech enhancement, separation, recognition and speaker diarization (CC BY-SA 4.0).
- [MUSAN](https://www.openslr.org/17/) - Music, speech and noise corpus widely used for augmentation and noise-robustness training of ASR, speaker and enhancement systems; distributed as a single 11 GB archive (CC BY 4.0).
- [LibriTTS](https://www.openslr.org/60/) - About 585 hours of 24 kHz English multi-speaker read speech derived from LibriSpeech audiobook material, split at sentence breaks with both original and normalized text for TTS research (CC BY 4.0).
- [Hi-Fi Multi-Speaker English TTS Dataset (Hi-Fi TTS)](https://www.openslr.org/109/) - Multi-speaker English TTS corpus built from LibriVox audiobooks and Project Gutenberg texts: about 291.6 hours from 10 speakers (at least 17 hours each) sampled at 44.1 kHz (CC BY 4.0).
- [CoVoST 2](https://huggingface.co/datasets/facebook/covost2) - Large-scale speech-to-text translation corpus built on Common Voice, covering 21 languages into English and English into 15 languages, about 2,880 hours from 78k speakers. License records disagree: the GitHub repository states CC0-1.0 while the Hugging Face dataset card metadata lists CC BY-NC 4.0, so confirm before commercial use.
- [WenetSpeech](https://github.com/wenet-e2e/WenetSpeech) ![stars](https://img.shields.io/github/stars/wenet-e2e/WenetSpeech.svg?cacheSeconds=86400) - Multi-domain Mandarin corpus of 10,000+ hours from YouTube and podcasts with OCR/ASR-generated transcripts and confidence labels; download requires a password request (CC BY 4.0).
- [NOTSOFAR-1](https://huggingface.co/datasets/microsoft/NOTSOFAR) - CHiME-8 NOTSOFAR-1 distant-meeting corpus of 315 meetings of about six minutes recorded in 30 conference rooms, distributed with multi-channel and single-channel dev sets under CC BY 4.0 alongside an MIT baseline system.

### Datasets & Benchmarks > Separation/Enhancement Datasets

- [DNS Challenge](https://github.com/microsoft/DNS-Challenge) - Deep Noise Suppression challenge dataset for speech enhancement benchmarking.
- [AEC Challenge](https://github.com/microsoft/AEC-Challenge) ![stars](https://img.shields.io/github/stars/microsoft/AEC-Challenge.svg?cacheSeconds=86400) - Official acoustic echo cancellation challenge datasets with real and synthetic recordings from thousands of devices, speakers, and environments.
- [Clarity Enhancement Challenge (CEC)](https://claritychallenge.org/docs/cec3/cec3_intro) - Official hearing-aid speech enhancement challenge series with downloadable datasets, real/simulated scenes, and intelligibility/quality-oriented evaluation tracks.
- [WHAM! / WHAMR!](http://wham.whisper.ai/) - Canonical noisy and reverberant speech separation datasets extending WSJ0-2mix with real ambient noise and room effects.
- [VoiceBank + DEMAND (VBD)](https://datashare.ed.ac.uk/handle/10283/2791) - Classic paired clean/noisy dataset widely used for speech enhancement.
- [LibriCSS](https://github.com/chenzhuo1011/libri_css) ![stars](https://img.shields.io/github/stars/chenzhuo1011/libri_css.svg?cacheSeconds=86400) - Continuous speech separation benchmark and evaluation pipeline for long-form overlapping far-field LibriSpeech-based recordings.
- [RIR-Mega-Speech](https://huggingface.co/datasets/mandipgoswami/rir-mega-speech) - Reverberant speech corpus with per-file acoustic metadata for robust ASR and dereverberation evaluation.
- [URGENT 2026 Track 1](https://huggingface.co/datasets/lichenda/urgent26_track1_universal_se) - Pre-simulated universal speech enhancement training and validation set for the ICASSP 2026 URGENT challenge.
- [LibriMix](https://github.com/JorisCos/LibriMix) ![stars](https://img.shields.io/github/stars/JorisCos/LibriMix.svg?cacheSeconds=86400) - Open-source speech separation dataset built from LibriSpeech and WHAM noise for noisy two-speaker and three-speaker mixtures.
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
- [MCL-MLAAD](https://github.com/xuanxixi/Multilingual-Source-Tracing) ![stars](https://img.shields.io/github/stars/xuanxixi/Multilingual-Source-Tracing.svg?cacheSeconds=86400) - Multilingual speech deepfake source-tracing benchmark covering mono- and cross-lingual protocols across six languages.
- [IndicSynth](https://github.com/vdivyas/IndicSynth) ![stars](https://img.shields.io/github/stars/vdivyas/IndicSynth.svg?cacheSeconds=86400) - Large-scale synthetic speech dataset for multilingual deepfake detection and anti-spoofing research across 12 low-resource Indian languages.
- [XMAD-Bench](https://github.com/ristea/xmad-bench) ![stars](https://img.shields.io/github/stars/ristea/xmad-bench.svg?cacheSeconds=86400) - Cross-domain multilingual audio deepfake benchmark with distinct speakers, generators, and real-source splits for in-the-wild robustness testing.
- [ASVspoof](https://www.asvspoof.org/) - Canonical anti-spoofing benchmark and evaluation protocol for speech deepfake detection and spoofing-aware speaker verification, with official baselines and scoring packages.
- [TidyVoice 2026 Challenge](https://tidyvoice2026.github.io/) - Interspeech 2026 cross-lingual speaker verification benchmark built on the multilingual TidyVoiceX dataset, with public protocols, baselines, and leaderboard.
- [UltraEval-Audio](https://github.com/OpenBMB/UltraEval-Audio) ![stars](https://img.shields.io/github/stars/OpenBMB/UltraEval-Audio.svg?cacheSeconds=86400) - Unified evaluation framework for speech understanding and generation models across 34+ benchmarks.
- [CV3-Eval](https://github.com/QwenAudio/CV3-Eval) ![stars](https://img.shields.io/github/stars/QwenAudio/CV3-Eval.svg?cacheSeconds=86400) - Open benchmark and evaluation toolkit for zero-shot speech synthesis in the wild, covering multilingual, cross-lingual, and emotion cloning settings.
- [Open ASR Leaderboard](https://github.com/huggingface/open_asr_leaderboard) ![stars](https://img.shields.io/github/stars/huggingface/open_asr_leaderboard.svg?cacheSeconds=86400) - Reproducible ASR benchmark and leaderboard covering English short-form, long-form, and multilingual tracks with standardized WER and RTFx evaluation.
- [Open TTS Leaderboard](https://github.com/huggingface/open-tts-leaderboard) ![stars](https://img.shields.io/github/stars/huggingface/open-tts-leaderboard.svg?cacheSeconds=86400) - Reproducible TTS evaluation scripts for intelligibility, generation speed, and streaming latency across benchmark datasets.
- [FA-Bench](https://github.com/olewave/fa-bench) ![stars](https://img.shields.io/github/stars/olewave/fa-bench.svg?cacheSeconds=86400) - Benchmark for word and phoneme timestamp accuracy in clean and noisy speech; requires separately obtained TIMIT and Buckeye corpora.
- [JiWER](https://github.com/jitsi/jiwer) ![stars](https://img.shields.io/github/stars/jitsi/jiwer.svg?cacheSeconds=86400) - Lightweight Python toolkit for ASR error metrics including WER, MER, WIL, WIP, and CER with fast minimum-edit-distance computation.
- [MeetEval](https://github.com/fgnt/meeteval) ![stars](https://img.shields.io/github/stars/fgnt/meeteval.svg?cacheSeconds=86400) - Meeting transcription evaluation toolkit covering cpWER, ORC WER, MIMO WER, time-constrained variants, and DER wrappers.
- [pyannote.metrics](https://github.com/pyannote/pyannote-metrics) ![stars](https://img.shields.io/github/stars/pyannote/pyannote-metrics.svg?cacheSeconds=86400) - Toolkit for reproducible evaluation, diagnostics, and error analysis of speaker diarization systems across detection, segmentation, and diarization tasks.
- [DIHARD Challenge](https://dihardchallenge.github.io/dihard3/) - Canonical hard-domain speaker diarization benchmark series with multi-domain audio, standardized scoring, and shared-task leaderboards.
- [VocalBench](https://github.com/SJTU-OmniAgent/VocalBench) ![stars](https://img.shields.io/github/stars/SJTU-OmniAgent/VocalBench.svg?cacheSeconds=86400) - Benchmark for vocal conversational abilities covering semantics, acoustics, chat quality, robustness, and latency.
- [MMSU](https://huggingface.co/datasets/ddwang2000/MMSU) - Multitask spoken language understanding and reasoning benchmark with 47 tasks across 17 speech datasets, covering instruction following, knowledge, reasoning, safety, and emotion recognition.
- [VoiceBench](https://github.com/MatthewCYM/VoiceBench) ![stars](https://img.shields.io/github/stars/MatthewCYM/VoiceBench.svg?cacheSeconds=86400) - Comprehensive benchmark for evaluating LLM-based voice assistants.
- [VoiceAssistant-Eval](https://github.com/mathllm/VoiceAssistant-Eval) ![stars](https://img.shields.io/github/stars/mathllm/VoiceAssistant-Eval.svg?cacheSeconds=86400) - Benchmark and evaluation code for voice assistants across listening, speaking, and viewing.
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
- [WearVox](https://github.com/facebookresearch/WearVox) ![stars](https://img.shields.io/github/stars/facebookresearch/WearVox.svg?cacheSeconds=86400) - Egocentric multichannel voice assistant benchmark for wearable scenarios such as AI glasses.
- [CS3-Bench](https://huggingface.co/datasets/VocalNet/CS3-Bench) - Benchmark for Mandarin-English code-switching speech-to-speech systems spanning knowledge QA and open-ended conversation.
- [ContextASR-Bench](https://huggingface.co/datasets/MrSupW/ContextASR-Bench) - Large-scale contextual ASR benchmark targeting named-entity recognition and domain-aware transcription with structured context signals.
- [Voxlect](https://github.com/tiantiaf0627/voxlect) ![stars](https://img.shields.io/github/stars/tiantiaf0627/voxlect.svg?cacheSeconds=86400) - Global dialect and regional-language benchmark for speech foundation models built on 30 public corpora across major speech varieties.
- [SimbaBench](https://huggingface.co/datasets/UBC-NLP/SimbaBench_dataset) - Large-scale African speech benchmark covering 61 languages across ASR, TTS, and spoken language identification tasks.
- [NADI 2025](https://nadi.dlnlp.ai/2025/index.html) - Official multidialectal Arabic speech processing shared task covering dialect identification, ASR, and spoken-dialect diacritization restoration.
- [Bambara ASR Benchmark](https://huggingface.co/datasets/MALIBA-AI/bambara-asr-benchmark) - Standardized Bambara ASR benchmark with a public leaderboard for controlled evaluation on formal constitutional speech.
- [NV-Bench](https://huggingface.co/datasets/CharlesNi/NV-Bench) - Benchmark for expressive TTS with paired human reference audio, 14 nonverbal vocalization categories, and controllability/fidelity evaluation.
- [InstructTTSEval](https://huggingface.co/datasets/CaasiHUANG/InstructTTSEval) - Benchmark for instruction-following TTS with 6k English/Chinese test cases covering acoustic parameters, descriptive styles, and role-play prompts.
- [TTS General Benchmark](https://huggingface.co/datasets/sarvamai/tts-general-benchmark) - Multilingual TTS benchmark across 11 Indian languages with high-quality and telephony evaluation subsets.
- [TTS Robustness Benchmark](https://huggingface.co/datasets/sarvamai/tts-robustness-benchmark) - Stress-test benchmark for multilingual TTS robustness covering numerics, abbreviations, code-mixing, named entities, URLs, and other hard cases.
- [TTSDS2](https://github.com/ttsds/ttsds) ![stars](https://img.shields.io/github/stars/ttsds/ttsds.svg?cacheSeconds=86400) - Continually updated multilingual TTS benchmark and evaluation pipeline with subjective ratings, leakage-resistant test sets, and human-quality scoring.
- [VoiceMOS Challenge](https://sites.google.com/view/voicemos-challenge/) - Official benchmark series for automatic MOS prediction on synthesized speech, with shared-task tracks and evaluation protocols for speech quality assessment.
- [WenetSpeech-Wu-Bench](https://huggingface.co/datasets/ASLP-lab/WenetSpeech-Wu-Bench) - Benchmark for Wu dialect ASR, AST, speaker traits, emotion recognition, TTS, and instruction-following TTS.
- [GigaSpeechBench](https://huggingface.co/datasets/speechcolab/GigaSpeechBench) - Human-annotated multilingual ASR and speech translation benchmark with 54 test subsets, covering dialects, accents, specialist domains, and speech from older adults and children (CC BY 4.0 dataset).
- [Puno Quechua ASR benchmark](https://github.com/QuechuaBase/asr-puno-quechua) ![stars](https://img.shields.io/github/stars/QuechuaBase/asr-puno-quechua.svg?cacheSeconds=86400) - Reproducible ASR splits and evaluation for Puno Quechua read and spontaneous speech; Common Voice audio is obtained separately.
- [Whisper-RIR-Mega](https://huggingface.co/datasets/mandipgoswami/whisper-rirmega-bench) - Paired clean-reverberant benchmark for measuring Whisper-style ASR robustness across room acoustics.
- [UTMOS22](https://github.com/sarulab-speech/UTMOS22) ![stars](https://img.shields.io/github/stars/sarulab-speech/UTMOS22.svg?cacheSeconds=86400) - SSL-based MOS prediction system widely used as an automatic naturalness metric for TTS.
- [SpeechMOS](https://github.com/tarepan/SpeechMOS) ![stars](https://img.shields.io/github/stars/tarepan/SpeechMOS.svg?cacheSeconds=86400) - Easy-to-use torch.hub wrappers for speech MOS predictors such as UTMOS.
- [OpenSTBench](https://github.com/sjtuayj/OpenSTBench) ![stars](https://img.shields.io/github/stars/sjtuayj/OpenSTBench.svg?cacheSeconds=86400) - Evaluation toolkit for offline and streaming speech translation across translation quality, speech quality, and latency.
- [OmniSTEval](https://github.com/pe-trik/OmniSTEval) ![stars](https://img.shields.io/github/stars/pe-trik/OmniSTEval.svg?cacheSeconds=86400) - Evaluates simultaneous speech translation on short and long recordings, resegmenting long outputs to score translation quality and latency.
- [voicetest](https://github.com/voicetestdev/voicetest) ![stars](https://img.shields.io/github/stars/voicetestdev/voicetest.svg?cacheSeconds=86400) - CLI for scenario-based voice-agent regression tests with agent imports, simulated conversations, and optional audio checks.
- [Duplex-MPE](https://huggingface.co/datasets/ChengqianMa/Duplex-MPE) - Evaluates when full-duplex voice assistants answer, stay silent, or stop talking in paired synthetic English multi-party conversations.
- [BenchmarkSTT](https://github.com/ebu/benchmarkstt) ![stars](https://img.shields.io/github/stars/ebu/benchmarkstt.svg?cacheSeconds=86400) - EBU command-line toolkit for comparing speech transcripts using configurable normalization, word error rate, and visual diffs.
- [VoxMem](https://github.com/swagshaw/voxmem) ![stars](https://img.shields.io/github/stars/swagshaw/voxmem.svg?cacheSeconds=86400) - Benchmark for cross-session spoken conversation memory, covering what was said, who spoke, vocal cues, and environmental sounds.
- [LiveKit eot-bench](https://github.com/livekit/eot-bench) ![stars](https://img.shields.io/github/stars/livekit/eot-bench.svg?cacheSeconds=86400) - Benchmark using real pauses in human–agent conversations across 14 languages to compare endpointing latency and premature cutoffs.
- [PASQA](https://huggingface.co/ly-corporation/PASQA) - Speech quality prediction model focused on pitch-accent correctness in synthesized Japanese speech.
- [EdAcc](https://groups.inf.ed.ac.uk/edacc/) - Paired English conversations with a wide range of international accents and accompanying ASR evaluation scripts.
- [dscore](https://github.com/nryant/dscore) ![stars](https://img.shields.io/github/stars/nryant/dscore.svg?cacheSeconds=86400) - Reference diarization scoring suite that computes diarization error rate (DER) and Jaccard error rate (JER) from RTTM reference and hypothesis files, including optimal speaker mapping (BSD-2-Clause).
- [sacreBLEU](https://github.com/mjpost/sacrebleu) ![stars](https://img.shields.io/github/stars/mjpost/sacrebleu.svg?cacheSeconds=86400) - Reproducible BLEU implementation with standard tokenizers and built-in test-set handling, widely used as the scoring layer for speech translation, captioning and other text-generation evaluations (Apache-2.0).
- [MIVAS Bench](https://github.com/bluejay-ai-dev/mivas-bench) ![stars](https://img.shields.io/github/stars/bluejay-ai-dev/mivas-bench.svg?cacheSeconds=86400) - MIT-licensed benchmark that runs speech-to-speech models inside multi-agent industry workflows for healthcare, legal services and customer support, scoring tool use, handoff paths and final database state with deterministic verifiers.
- [AudioBench](https://github.com/AudioLLMs/AudioBench) ![stars](https://img.shields.io/github/stars/AudioLLMs/AudioBench.svg?cacheSeconds=86400) - Benchmark harness for audio LLMs covering speech, audio-scene and voice understanding over 50+ datasets with a public leaderboard; its source code is CC BY-NC (non-commercial) and each dataset keeps its own terms.
- [NVIDIA NeMo Voice Agent](https://github.com/NVIDIA-NeMo/labs-Voice-Agent) ![stars](https://img.shields.io/github/stars/NVIDIA-NeMo/labs-Voice-Agent.svg?cacheSeconds=86400) - Apache-2.0 NVIDIA NeMo framework that runs a WebSocket voice agent on Nemotron and other open models (streaming ASR, end-of-utterance detection, TTS, diarization) and ships a voice-agent evaluation harness with 328 scenarios across four benchmark suites (eva_airline, tau2_airline, tau2_retail, tau2_telecom).

## Speech LLM & Real-time Systems

### Speech LLM > End-to-End Speech Models

- [Mini-Omni2](https://github.com/gpt-omni/mini-omni2) ![stars](https://img.shields.io/github/stars/gpt-omni/mini-omni2.svg?cacheSeconds=86400) - Omni-interactive model with end-to-end voice conversations, real-time speech output, and interruption-aware duplex interaction.
- [Fun-Audio-Chat](https://github.com/QwenAudio/Fun-Audio-Chat) ![stars](https://img.shields.io/github/stars/QwenAudio/Fun-Audio-Chat.svg?cacheSeconds=86400) - Large audio language model for natural low-latency voice interaction, speech function calling, audio understanding, and spoken QA.
- [Qwen2.5-Omni](https://github.com/QwenLM/Qwen2.5-Omni) ![stars](https://img.shields.io/github/stars/QwenLM/Qwen2.5-Omni.svg?cacheSeconds=86400) - End-to-end multimodal model with real-time streaming speech generation.
- [Baichuan-Audio](https://github.com/baichuan-inc/Baichuan-Audio) ![stars](https://img.shields.io/github/stars/baichuan-inc/Baichuan-Audio.svg?cacheSeconds=86400) - End-to-end speech interaction framework (audio understanding + generation).
- [LLaMA-Omni](https://github.com/ictnlp/LLaMA-Omni) ![stars](https://img.shields.io/github/stars/ictnlp/LLaMA-Omni.svg?cacheSeconds=86400) - Low-latency end-to-end speech interaction model built on Llama-3.1.
- [Ming-UniAudio](https://github.com/inclusionAI/Ming-UniAudio) ![stars](https://img.shields.io/github/stars/inclusionAI/Ming-UniAudio.svg?cacheSeconds=86400) - Unified speech LLM for speech understanding, generation, and free-form editing with a continuous speech tokenizer.
- [Step-Audio-R1](https://github.com/stepfun-ai/Step-Audio-R1) ![stars](https://img.shields.io/github/stars/stepfun-ai/Step-Audio-R1.svg?cacheSeconds=86400) - Real-time speech interaction model (open-source code & weights).
- [Step-Audio2](https://github.com/stepfun-ai/Step-Audio2) ![stars](https://img.shields.io/github/stars/stepfun-ai/Step-Audio2.svg?cacheSeconds=86400) - End-to-end multimodal audio model for speech conversation, audio understanding, emotional reasoning, and tool use.
- [VocalNet](https://github.com/SJTU-OmniAgent/VocalNet) ![stars](https://img.shields.io/github/stars/SJTU-OmniAgent/VocalNet.svg?cacheSeconds=86400) - Speech LLM with multi-token prediction for faster real-time generation.
- [LLaSO](https://github.com/EIT-NLP/LLaSO) ![stars](https://img.shields.io/github/stars/EIT-NLP/LLaSO.svg?cacheSeconds=86400) - Reproducible research stack (data + benchmarks + reference models) for SpeechLM.
- [Freeze-Omni](https://github.com/VITA-MLLM/Freeze-Omni) ![stars](https://img.shields.io/github/stars/VITA-MLLM/Freeze-Omni.svg?cacheSeconds=86400) - Low-latency speech-to-speech dialogue with frozen LLM.
- [MooER](https://github.com/MooreThreads/MooER) ![stars](https://img.shields.io/github/stars/MooreThreads/MooER.svg?cacheSeconds=86400) - LLM-based ASR/AST with small-data pseudo-label training.
- [ESPnet-SpeechLM](https://github.com/espnet/espnet/tree/master/egs2/TEMPLATE/speechlm1) - ESPnet official SpeechLM toolkit.
- [TADA](https://github.com/humeai/tada) ![stars](https://img.shields.io/github/stars/humeai/tada.svg?cacheSeconds=86400) - Hume AI TTS with Text-Acoustic Dual Alignment (real-time factor 0.09).
- [speech-to-speech](https://github.com/huggingface/speech-to-speech) ![stars](https://img.shields.io/github/stars/huggingface/speech-to-speech.svg?cacheSeconds=86400) - Hugging Face end-to-end speech dialogue pipeline (STT+LLM+TTS).
- [Voice Agent With NVIDIA Open Models](https://github.com/pipecat-ai/nemotron-january-2026) - Sample voice agent using Nemotron Speech ASR + Nemotron 3 Nano LLM + Magpie TTS (reference implementation).
- [Ultravox](https://github.com/fixie-ai/ultravox) ![stars](https://img.shields.io/github/stars/fixie-ai/ultravox.svg?cacheSeconds=86400) - Open multimodal LLM for real-time voice that maps speech directly into an LLM representation without a separate ASR stage.
- [GLM-4-Voice](https://github.com/zai-org/GLM-4-Voice) ![stars](https://img.shields.io/github/stars/zai-org/GLM-4-Voice.svg?cacheSeconds=86400) - Zhipu AI end-to-end Chinese/English voice model for real-time conversation with controllable emotion, intonation, rate, and dialect.
- [Qwen3-Omni](https://github.com/QwenLM/Qwen3-Omni) ![stars](https://img.shields.io/github/stars/QwenLM/Qwen3-Omni.svg?cacheSeconds=86400) - Qwen's end-to-end multilingual omni-modal model for text, audio, image, and video input with real-time text and speech output.
- [MiniCPM-o 4.5](https://huggingface.co/openbmb/MiniCPM-o-4_5) - OpenBMB's efficient omnimodal model for real-time streaming audio/video interaction with text and speech output.
- [Kimi-Audio](https://github.com/MoonshotAI/Kimi-Audio) ![stars](https://img.shields.io/github/stars/MoonshotAI/Kimi-Audio.svg?cacheSeconds=86400) - Open audio foundation model for audio understanding, generation, and spoken conversation.
- [Qwen2-Audio](https://github.com/QwenLM/Qwen2-Audio) ![stars](https://img.shields.io/github/stars/QwenLM/Qwen2-Audio.svg?cacheSeconds=86400) - Analyzes audio and answers spoken requests in text. The 7B and 7B-Instruct weights use Apache-2.0.
- [Audio Flamingo](https://github.com/NVIDIA/audio-flamingo) ![stars](https://img.shields.io/github/stars/NVIDIA/audio-flamingo.svg?cacheSeconds=86400) - NVIDIA audio understanding LLM series for speech, sound, and music; checkpoints are non-commercial.
- [Mini-Omni](https://github.com/gpt-omni/mini-omni) ![stars](https://img.shields.io/github/stars/gpt-omni/mini-omni.svg?cacheSeconds=86400) - Real-time end-to-end speech LLM that can hear and talk while thinking with streaming audio output.
- [LLaMA-Omni2](https://github.com/ictnlp/LLaMA-Omni2) ![stars](https://img.shields.io/github/stars/ictnlp/LLaMA-Omni2.svg?cacheSeconds=86400) - Modular LLM-based real-time spoken chatbot with autoregressive streaming speech synthesis; models are research-only.
- [VITA-Audio](https://github.com/VITA-MLLM/VITA-Audio) ![stars](https://img.shields.io/github/stars/VITA-MLLM/VITA-Audio.svg?cacheSeconds=86400) - Fast interleaved cross-modal token generation for low-latency speech LLMs (NeurIPS 2025).
- [LFM3-Audio-2B](https://huggingface.co/LiquidAI/LFM3-Audio-2B) - Audio-language model for multilingual transcription, synthesis, and translation; live ASR and conversational voice are English-only (LFM Open License v1.0).
- [Westlake-Omni](https://github.com/xinchen-ai/Westlake-Omni) ![stars](https://img.shields.io/github/stars/xinchen-ai/Westlake-Omni.svg?cacheSeconds=86400) - Chinese emotional speech-interaction model with unified discrete speech and text tokens that emits text and speech together.
- [Phi-4-multimodal-instruct](https://huggingface.co/microsoft/Phi-4-multimodal-instruct) - Microsoft multimodal model that accepts speech and images and returns text, covering multilingual ASR, speech translation, and speech summarization.
- [MERaLiON-3-10B](https://huggingface.co/MERaLiON/MERaLiON-3-10B) - A*STAR speech-text LLM for ASR, speech translation, and paralinguistic question answering in English, Chinese, and five Southeast Asian languages, under a gated public licence.
- [Covo-Audio-Chat](https://github.com/Tencent/Covo-Audio) ![stars](https://img.shields.io/github/stars/Tencent/Covo-Audio.svg?cacheSeconds=86400) - Tencent's 7B end-to-end audio language model that takes continuous audio and generates speech inside one architecture; the model card also describes a full-duplex Chat-FD variant, but only the Chat checkpoint is released. Code and weights are academic-use only.
- [MiMo-Audio](https://github.com/XiaomiMiMo/MiMo-Audio) ![stars](https://img.shields.io/github/stars/XiaomiMiMo/MiMo-Audio.svg?cacheSeconds=86400) - Xiaomi's audio language model family with a from-scratch RVQ tokenizer; Base and Instruct checkpoints cover audio understanding and speech generation, including zero-shot voice conversion and speech continuation. Audio in; text and speech out.
- [MOSS-Audio](https://github.com/OpenMOSS/MOSS-Audio) ![stars](https://img.shields.io/github/stars/OpenMOSS/MOSS-Audio.svg?cacheSeconds=86400) - OpenMOSS audio-understanding LLM in 4B and 8B Instruct/Thinking variants; audio in, text out. It targets speech, environmental-sound and music understanding, captioning, timestamped ASR and time-aware QA, and does not synthesize speech.
- [Apriel Voice 27B Preview](https://huggingface.co/ServiceNow-AI/Apriel-Voice-27B-preview) - ServiceNow's 27B speech-interface model on a Gemma 4 backbone: audio in, text and tool calls out, covering multilingual ASR, speech translation and spoken function calling. It is not a native full-duplex speech generator and needs an external TTS.
- [LFM3-Omni-2B](https://huggingface.co/LiquidAI/LFM3-Omni-2B) - Liquid AI's 2B on-device omni model that accepts text, image, video and audio and answers in text or 24 kHz speech, replacing separate ASR, VLM, LLM and TTS stages. Weights use the LFM Open License v1.0.
- [Baichuan-Omni-1.5](https://github.com/baichuan-inc/Baichuan-Omni-1.5) ![stars](https://img.shields.io/github/stars/baichuan-inc/Baichuan-Omni-1.5.svg?cacheSeconds=86400) - Baichuan's 7B omni-modal model on a Qwen2.5-7B backbone with an 8-layer RVQ audio tokenizer at 12.5 Hz: text, image, video and audio in, text and speech out. Code and weights are Apache-2.0.
- [VITA-1.5](https://github.com/VITA-MLLM/VITA) ![stars](https://img.shields.io/github/stars/VITA-MLLM/VITA.svg?cacheSeconds=86400) - Tencent's VITA-1.5 omni model for real-time vision and speech interaction: audio and image/video in, text and speech out, with speech produced by an end-to-end TTS module that takes LLM embeddings. Code and weights use custom VITA1.5 terms limited to academic, research and education use.
- [Voxtral Small 24B](https://huggingface.co/mistralai/Voxtral-Small-24B-2507) - Mistral's 24B audio-text model built on Mistral Small 3: 32k context for audio up to 30 minutes, multilingual transcription/translation, audio QA and voice-triggered function calling. Audio in, text out only; weights are Apache-2.0.
- [Gemma 3n E4B](https://huggingface.co/google/gemma-3n-E4B-it) - Google's Gemma 3n E4B omni model accepts audio, image, video and text and returns text only, covering multilingual ASR and speech translation. Weights are gated and released under the Gemma Terms of Use.

### Speech LLM > Full-Duplex Dialogue Systems

- [Moshi](https://github.com/kyutai-labs/moshi) ![stars](https://img.shields.io/github/stars/kyutai-labs/moshi.svg?cacheSeconds=86400) - Speech-text foundation model and full-duplex spoken dialogue framework for real-time voice dialogue, built on the Mimi streaming neural audio codec.
- [ELLSA](https://github.com/bytedance/SALMONN/tree/ELLSA) ![stars](https://img.shields.io/github/stars/bytedance/SALMONN.svg?cacheSeconds=86400) - Streaming full-duplex multimodal interaction model unifying speech, text, vision, and action in an end-to-end framework.
- [PersonaPlex](https://github.com/NVIDIA/personaplex) ![stars](https://img.shields.io/github/stars/NVIDIA/personaplex.svg?cacheSeconds=86400) - Full-duplex speech-to-speech dialogue with role/voice control.
- [J-Moshi](https://github.com/nu-dialogue/j-moshi) ![stars](https://img.shields.io/github/stars/nu-dialogue/j-moshi.svg?cacheSeconds=86400) - Japanese full-duplex spoken dialogue system.
- [FLM-Audio](https://github.com/cofe-ai/flm-audio) ![stars](https://img.shields.io/github/stars/cofe-ai/flm-audio.svg?cacheSeconds=86400) - Native full-duplex audio-language model (listen/speak/internal monologue).
- [FireRedChat](https://github.com/FireRedTeam/FireRedChat) ![stars](https://img.shields.io/github/stars/FireRedTeam/FireRedChat.svg?cacheSeconds=86400) - Fully self-hosted full-duplex voice interaction stack (ASR/TTS/turn-taking).
- [Sophon-Realtime](https://github.com/adventists-ai/sophon-realtime) ![stars](https://img.shields.io/github/stars/adventists-ai/sophon-realtime.svg?cacheSeconds=86400) - Self-hostable full-duplex speech-to-speech model family with real-time interruption and a shared 32B backbone (Apache-2.0 code and released family weights).
- [Haru-122B-A10B-Preview / Haru-4B](https://github.com/higurashi-ai/Haru) ![stars](https://img.shields.io/github/stars/higurashi-ai/Haru.svg?cacheSeconds=86400) - Multilingual full-duplex spoken-dialogue models with PyTorch, MLX, vLLM-Omni, and llama.cpp implementations; native 7.5 Hz full-duplex audio/text. The repository and listed releases use Apache-2.0; conversions and dependencies retain separate terms.
- [RightNow Duplex v0](https://huggingface.co/RightNowAI/duplex-v0) - Apache-2.0 duplex layer for interruption-aware speech reasoning and turn-taking; it runs on Step-Audio R1.1 unchanged, which is a separate dependency.
- [AmphionLive](https://github.com/AmphionTeam/AmphionLive) ![stars](https://img.shields.io/github/stars/AmphionTeam/AmphionLive.svg?cacheSeconds=86400) - Open full-duplex voice-agent stack with 0.6B to 9B speech models, the EmiliaDuplex dataset, and local harnesses for coding agents.
- [hertz-dev](https://github.com/Standard-Intelligence/hertz-dev) ![stars](https://img.shields.io/github/stars/Standard-Intelligence/hertz-dev.svg?cacheSeconds=86400) - Open base model for full-duplex conversational audio with streaming microphone and WebRTC inference clients.
- [Gander (Omni-Interaction-Agent)](https://github.com/Omni-Interaction-Gander/Omni-Interaction-Agent) ![stars](https://img.shields.io/github/stars/Omni-Interaction-Gander/Omni-Interaction-Agent.svg?cacheSeconds=86400) - Open native-duplex audio-visual interaction agent built on a MiniCPM-o 4.5 backbone: a streaming Talker emits speech while a Thinker runs an asynchronous agent loop, with learned turn-taking, interruption, backchannels and function calling.
- [X-Talk](https://github.com/xcc-zach/xtalk) ![stars](https://img.shields.io/github/stars/xcc-zach/xtalk.svg?cacheSeconds=86400) - Pure-Python full-duplex cascaded dialogue framework with interruptible streaming, parallel paralinguistic encoding, WebSocket transport and one-script model swapping; it is an ASR+LLM+TTS system, not an end-to-end speech model.
- [Raon-Speech / Raon-SpeechChat](https://github.com/krafton-ai/Raon-Speech) ![stars](https://img.shields.io/github/stars/krafton-ai/Raon-Speech.svg?cacheSeconds=86400) - KRAFTON's 9B English/Korean speech LM: Raon-Speech covers STT, TTS, spoken chat and text QA, while the Raon-SpeechChat checkpoint adds full-duplex conversation with pause, backchannel and interruption handling. Repo code is Apache-2.0; the 9B weights are CC BY-NC 4.0.

### Speech LLM > Real-time Processing Frameworks

- [Agent Voice Response (AVR)](https://github.com/agentvoiceresponse/avr-infra) ![stars](https://img.shields.io/github/stars/agentvoiceresponse/avr-infra.svg?cacheSeconds=86400) - Telephony-first real-time voice agent platform for Asterisk AudioSocket with pluggable ASR, LLM, TTS, and speech-to-speech backends.
- [FastRTC](https://github.com/gradio-app/fastrtc) ![stars](https://img.shields.io/github/stars/gradio-app/fastrtc.svg?cacheSeconds=86400) - Python framework for real-time voice/video apps over WebRTC/WebSockets with built-in turn taking.
- [Pipecat](https://github.com/pipecat-ai/pipecat) ![stars](https://img.shields.io/github/stars/pipecat-ai/pipecat.svg?cacheSeconds=86400) - Open-source framework for building real-time voice/multimodal agents.
- [StreamCore AI](https://github.com/streamcoreai/streamcore-server) ![stars](https://img.shields.io/github/stars/streamcoreai/streamcore-server.svg?cacheSeconds=86400) - Self-hostable Go voice-agent server with WebRTC and WHIP, SIP bridging, and pluggable STT, LLM, and TTS backends.
- [LiveKit Agents](https://github.com/livekit/agents) ![stars](https://img.shields.io/github/stars/livekit/agents.svg?cacheSeconds=86400) - Framework for building realtime voice AI agents (WebRTC + multi-provider integrations).
- [Soniqo Speech Core](https://github.com/soniqo/speech-core) ![stars](https://img.shields.io/github/stars/soniqo/speech-core.svg?cacheSeconds=86400) - On-device C++ speech runtime for voice activity detection, streaming transcription, speaker diarization, and TTS.
- [TEN Framework](https://github.com/TEN-framework/ten-framework) ![stars](https://img.shields.io/github/stars/TEN-framework/ten-framework.svg?cacheSeconds=86400) - Framework for real-time conversational voice agents with RTC/WebSocket transport, turn detection, and speech pipelines.
- [Vocode Core](https://github.com/vocodedev/vocode-core) ![stars](https://img.shields.io/github/stars/vocodedev/vocode-core.svg?cacheSeconds=86400) - Build voice-based LLM agents (telephony/meeting integrations).
- [VoxServe](https://github.com/vox-serve/vox-serve) ![stars](https://img.shields.io/github/stars/vox-serve/vox-serve.svg?cacheSeconds=86400) - Streaming-native serving engine for low-latency, high-throughput inference of TTS and speech-to-speech models.
- [vLLM-Omni](https://github.com/vllm-project/vllm-omni) ![stars](https://img.shields.io/github/stars/vllm-project/vllm-omni.svg?cacheSeconds=86400) - Framework built on vLLM for efficient inference and serving of omni-modality models, including speech.
- [SGLang-Omni](https://github.com/sgl-project/sglang-omni) ![stars](https://img.shields.io/github/stars/sgl-project/sglang-omni.svg?cacheSeconds=86400) - SGLang-based high-performance serving for TTS, ASR, and unified multimodal models.
- [Qwen Audio Agent](https://github.com/QwenAudio/qwen-audio-agent) ![stars](https://img.shields.io/github/stars/QwenAudio/qwen-audio-agent.svg?cacheSeconds=86400) - Voice-agent runtime that keeps a duplex conversation active while tools and delegated tasks run in the background.
- [vox](https://github.com/mrtozner/vox) ![stars](https://img.shields.io/github/stars/mrtozner/vox.svg?cacheSeconds=86400) - Offline Rust CLI and library for voice dialogue with a local language model, speaker identification, and interruption handling.
- [OpenLive](https://github.com/katipally/openlive) ![stars](https://img.shields.io/github/stars/katipally/openlive.svg?cacheSeconds=86400) - Desktop voice and vision layer for existing AI agents, with on-device speech processing and an Agent Client Protocol integration.
- [jambonz](https://github.com/jambonz/jambonz-feature-server) ![stars](https://img.shields.io/github/stars/jambonz/jambonz-feature-server.svg?cacheSeconds=86400) - Self-hosted SIP telephony platform whose core feature server connects phone calls to streaming speech and voice AI services.
- [Dograh](https://github.com/dograh-hq/dograh) ![stars](https://img.shields.io/github/stars/dograh-hq/dograh.svg?cacheSeconds=86400) - Self-hosted voice-agent platform positioned as an open alternative to Vapi and Retell: visual workflow builder, speech-to-speech or STT+LLM+TTS pipelines, bring-your-own model keys, MCP tooling and telephony support under BSD-2-Clause.
- [Bolna](https://github.com/bolna-ai/bolna) ![stars](https://img.shields.io/github/stars/bolna-ai/bolna.svg?cacheSeconds=86400) - MIT-licensed self-hosted platform (v0.11.86) that defines voice agents in JSON and runs ASR + LLM + TTS over WebSockets with Twilio/Plivo telephony; the hosted API and no-code dashboard are separate closed-source products. It is an orchestration cascade, not a speech-to-speech model.
- [xiaozhi-esp32-server](https://github.com/xinnan-tech/xiaozhi-esp32-server) ![stars](https://img.shields.io/github/stars/xinnan-tech/xiaozhi-esp32-server.svg?cacheSeconds=86400) - MIT backend (v0.9.8) for xiaozhi-esp32 devices: MQTT+UDP and WebSocket transports, streaming ASR, streaming TTS, VAD and speaker recognition, with FunASR able to run locally. A cascade server, not an end-to-end speech model.
- [AI Native Call Center](https://github.com/rasonyang/ai-native-callcenter) ![stars](https://img.shields.io/github/stars/rasonyang/ai-native-callcenter.svg?cacheSeconds=86400) - Apache-2.0 self-hosted call centre (v0.9.8): one Go binary with FreeSWITCH and PostgreSQL answers SIP calls and routes them to provider speech-to-speech models (OpenAI, Gemini Live, Grok, Qwen, Doubao) or a cascaded ASR+LLM+TTS gateway. The speech models themselves are external.

### Speech LLM > Turn-taking & Ecosystem Components

- [SAVA](https://github.com/inworld-ai/sava) ![stars](https://img.shields.io/github/stars/inworld-ai/sava.svg?cacheSeconds=86400) - Streaming model that detects voice activity and end of turn from the same audio input, with local CPU inference (Apache-2.0 inference code and weights).
- [LiveKit Adaptive Interruption Handling](https://docs.livekit.io/agents/logic/turns/adaptive-interruption-handling) - Adaptive interruption handling for distinguishing real barge-ins from backchannels in voice agents.
- [Smart Turn (Pipecat)](https://github.com/pipecat-ai/smart-turn) ![stars](https://img.shields.io/github/stars/pipecat-ai/smart-turn.svg?cacheSeconds=86400) - End-to-end semantic VAD for turn-end detection (low false interruption).
- [TEN VAD](https://github.com/TEN-framework/ten-vad) ![stars](https://img.shields.io/github/stars/TEN-framework/ten-vad.svg?cacheSeconds=86400) - Low-latency streaming voice activity detector for conversational AI (Apache-2.0-based license with additional restrictions, including on competing with Agora).
- [TEN Turn Detection](https://github.com/TEN-framework/ten-turn-detection) ![stars](https://img.shields.io/github/stars/TEN-framework/ten-turn-detection.svg?cacheSeconds=86400) - Official bilingual semantic turn detector for finished, unfinished, and wait states in full-duplex voice dialogue.
- [Mimi (Kyutai codec)](https://huggingface.co/kyutai/mimi) - Streaming neural audio codec used by Moshi/PersonaPlex (speech tokenizer).
- [Full-Duplex-Bench](https://github.com/DanielLin94144/Full-Duplex-Bench) ![stars](https://img.shields.io/github/stars/DanielLin94144/Full-Duplex-Bench.svg?cacheSeconds=86400) - Turn-taking/interruption/overlap evaluation benchmark for full-duplex dialogue.
- [wavekat-turn](https://github.com/wavekat/wavekat-turn) ![stars](https://img.shields.io/github/stars/wavekat/wavekat-turn.svg?cacheSeconds=86400) - Rust end-of-turn detection library with a unified interface for audio and transcript backends.
- [Easy Turn](https://github.com/ASLP-lab/Easy-Turn) ![stars](https://img.shields.io/github/stars/ASLP-lab/Easy-Turn.svg?cacheSeconds=86400) - Acoustic and linguistic turn detector that distinguishes completed and unfinished turns, backchannels, and requests to wait.
- [DuplexGen](https://github.com/duplexgen/duplexgen-code) ![stars](https://img.shields.io/github/stars/duplexgen/duplexgen-code.svg?cacheSeconds=86400) - EMNLP 2026 pipeline that synthesizes human-AI turn-taking dialogues, from spoken-style rewriting to interruption-slot prediction and two-channel TTS.
- [Vogent Turn](https://github.com/vogent/vogent-turn) ![stars](https://img.shields.io/github/stars/vogent/vogent-turn.svg?cacheSeconds=86400) - Multimodal 80M turn detector that combines a Whisper-Tiny audio encoder with a SmolLM text model to score whether a caller has finished; weights are gated under a modified Apache-2.0 licence with a clause aimed at horizontal voice-agent platforms.
- [ServiceNow EVA](https://github.com/ServiceNow/eva) ![stars](https://img.shields.io/github/stars/ServiceNow/eva.svg?cacheSeconds=86400) - Bot-to-bot evaluation framework for complete spoken conversations, scoring task accuracy (EVA-A) and conversational experience (EVA-X) across 213 enterprise scenarios, with judge code, a perturbation suite and a public dataset.
- [DuplexJev](https://github.com/adventists-ai/duplexjev) ![stars](https://img.shields.io/github/stars/adventists-ai/duplexjev.svg?cacheSeconds=86400) - Apache-2.0 speech-decision model family (4B/27B/32B) that reads raw audio in one pass and returns typed turn-taking, barge-in and paralinguistic decisions; it is the decision layer for full-duplex agents, not a speech generator.
- [Cue v1](https://github.com/PYPE-AI-MAIN/cue-v1) ![stars](https://img.shields.io/github/stars/PYPE-AI-MAIN/cue-v1.svg?cacheSeconds=86400) - Turn-taking decision model that combines a Gemma 4 E4B text-context classifier with Smart Turn v3.2 audio logits to choose reply, wait or hold and to distinguish real barge-ins from backchannels, with a LiveKit integration.
- [LiveKit Turn Detector](https://huggingface.co/livekit/turn-detector) - LiveKit's open-weights end-of-utterance model that scores whether a transcript is a finished turn: Qwen2.5-0.5B backbone, 14 languages, ONNX export. The LiveKit Model License permits use only together with the LiveKit Agents framework, not standalone.
- [MaAI](https://github.com/maai-kyoto/maai) ![stars](https://img.shields.io/github/stars/maai-kyoto/maai.svg?cacheSeconds=86400) - Kyoto University's MIT-licensed MaAI predicts turn-taking, backchannels and head nods in real time from two-channel or single-channel audio using Voice Activity Projection, running on CPU for English, Chinese and Japanese; it is published on PyPI as maai.
- [xiaozhi-esp32](https://github.com/78/xiaozhi-esp32) ![stars](https://img.shields.io/github/stars/78/xiaozhi-esp32.svg?cacheSeconds=86400) - MIT ESP-IDF firmware (v2.6.0) that turns ESP32, ESP32-S3, C3, C5, C6 and P4 boards into voice assistants, with ESP-SR offline wake word, Opus streaming over WebSocket or MQTT+UDP, device-side MCP control and 171 board release variants.
- [Willow](https://github.com/HeyWillow/willow) ![stars](https://img.shields.io/github/stars/HeyWillow/willow.svg?cacheSeconds=86400) - Apache-2.0 ESP-IDF firmware for ESP32-S3 voice assistants (S3-BOX-3 is the default board target) that streams audio to a self-hosted inference server for STT, LLM and TTS; the project positions itself as a local Echo/Google Home alternative.
- [Wyoming Protocol](https://github.com/OHF-Voice/wyoming) ![stars](https://img.shields.io/github/stars/OHF-Voice/wyoming.svg?cacheSeconds=86400) - Open Home Foundation's Wyoming protocol: JSONL plus PCM audio over a peer-to-peer TCP link, used by Home Assistant to reach STT, TTS and wake-word services. It has no authentication or encryption by design and is meant for trusted networks.
- [VoiceMode](https://github.com/mbailey/voicemode) ![stars](https://img.shields.io/github/stars/mbailey/voicemode.svg?cacheSeconds=86400) - MIT MCP voice layer for Claude Code and other MCP clients, with optional fully local Whisper.cpp speech-to-text and Kokoro text-to-speech so it can run offline; distributed on PyPI as voice-mode.

### Speech LLM > Resource Aggregations

- [Awesome-SpeechLM](https://github.com/ddlBoJack/Awesome-Speech-Language-Model) ![stars](https://img.shields.io/github/stars/ddlBoJack/Awesome-Speech-Language-Model.svg?cacheSeconds=86400) - SpeechLM and end-to-end voice dialogue system resource aggregation.
- [awesome-llm-speech-to-speech](https://github.com/tleyden/awesome-llm-speech-to-speech) ![stars](https://img.shields.io/github/stars/tleyden/awesome-llm-speech-to-speech.svg?cacheSeconds=86400) - LLM speech-to-speech models and frameworks aggregation.
- [Awesome-FullDuplexSDM](https://github.com/Ruiqi-Yan/Awesome-Full-Duplex-SDM) ![stars](https://img.shields.io/github/stars/Ruiqi-Yan/Awesome-Full-Duplex-SDM.svg?cacheSeconds=86400) - Full-duplex speech dialogue models aggregation.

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

</details>

### Papers > TTS

<details>

<summary>Show TTS papers</summary>

- **Caesura: Learning to Speak Before Learning to Read** (2026), Karl [pdf](https://arxiv.org/abs/2612.05410) [code](https://github.com/Manifestro/caesura) - Conversational-speech-pretrained English TTS; the project reports Apache-2.0 for code and weights.
- **DELTA-TTS: Adapting Autoregressive Model into Diffusion Language Model for Text-to-Speech** (2026), Moon et al. [pdf](https://arxiv.org/abs/2607.04140) [project](https://slpr-lab.github.io/DELTA-TTS) - Adapts an autoregressive TTS model to confidence-ordered diffusion decoding; linked dependencies and data retain separate terms.
- **TaDiCodec: Text-aware Diffusion Speech Tokenizer for Speech Language Modeling** (2025), Wang et al. [pdf](https://arxiv.org/abs/2508.16790) [code](https://github.com/HeCheng0625/Diffusion-Speech-Tokenizer) - Text-aware diffusion speech tokenizer; no project-wide license claim is made here.
- **CapSpeech: Enabling Downstream Applications in Style-Captioned Text-to-Speech** (2025), Wang et al. [pdf](https://arxiv.org/abs/2506.02863) [code](https://github.com/WangHelin1997/CapSpeech) - Style-captioned TTS benchmark/data suite; the repository states CC BY-NC 4.0 for released artifacts.
- **ParaStyleTTS** (2025), [pdf](https://arxiv.org/abs/2510.18308) [code](https://github.com/haoweilou/ParaStyleTTS) - TTS style control for paralinguistic information such as laughter, breath, and speaking manner.
- **A-DMA: Accelerating Diffusion TTS via Dual-Modality Alignment** (2025), [pdf](https://arxiv.org/abs/2505.19595) [code](https://github.com/ZhikangNiu/A-DMA) - Diffusion-TTS acceleration through dual-modality alignment; code is MIT, while model and data terms remain separate.


- **LEMAS** (2026), Zhao et al. [pdf](https://arxiv.org/abs/2601.04233) - 150K-hour multilingual audio suite with word-level timestamps and benchmark generative speech models for zero-shot TTS and speech editing.
- **NV-Bench** (2026), Ni et al. [pdf](https://arxiv.org/abs/2603.15352) - First benchmark for evaluating nonverbal vocalization synthesis in expressive TTS with paired reference audio and dual controllability/fidelity metrics.
- **MINT-Bench: A Comprehensive Multilingual Benchmark for Instruction-Following Text-to-Speech** (2026), Chen et al. [pdf](https://arxiv.org/abs/2604.17958) - Multilingual instruction-following TTS benchmark spanning 10 languages with hierarchical taxonomy and hybrid evaluation of content, control, and perceptual quality.
- **CodecMOS-Accent** (2026), Huang et al. [pdf](https://arxiv.org/abs/2603.14328) - MOS benchmark spanning 24 systems, 32 speakers, and ten English accents for codec resynthesis and accented TTS evaluation.
- **FlexiVoice** (2026), [pdf](https://arxiv.org/abs/2601.04656) - Zero-shot TTS with natural language instructions and optional speech references for disentangled style, timbre, and content control.
- **MOSS-TTSD** (2026), [pdf](https://arxiv.org/abs/2603.19739) - Long-form text-to-spoken-dialogue generation model for expressive multi-speaker dialogue TTS and zero-shot voice cloning.
- **TTSDS2** (2025), Minixhofer et al. [pdf](https://arxiv.org/abs/2506.19441) [code](https://github.com/ttsds/ttsds) - Multilingual TTS benchmark and resource suite with subjective ratings, continually refreshed test sets, and strong correlation to human judgments.
- **InstructTTSEval** (2025), Huang et al. [pdf](https://arxiv.org/abs/2506.16381) [code](https://github.com/KexinHUANG19/InstructTTSEval) - Benchmark for complex natural-language instruction following in TTS with English/Chinese subsets and automatic judging.
- **IndexTTS2** (2025), [pdf](https://arxiv.org/abs/2506.21619) [code](https://github.com/index-tts/index-tts) - Industrial-level controllable zero-shot TTS with exact duration control, timbre/emotion disentanglement, and soft text instruction support.
- **VoxpopuliTTS: a large-scale multilingual TTS corpus for zero-shot speech generation** (2025), Liu et al. [pdf](https://aclanthology.org/2025.coling-main.685.pdf) - 30K-hour multilingual TTS corpus refined from VoxPopuli for zero-shot speech generation and related synthesis tasks.
- **Fast F5-TTS / EPSS** (2025), [pdf](https://arxiv.org/pdf/2505.19931) - Training-free acceleration for Flow-Matching TTS via step pruning.
- **DiTTo-TTS** (2025), Keon Lee et al., [pdf](https://proceedings.iclr.cc/paper_files/paper/2025/file/80e77d9ed2f74dcaf1a42cb1a2593559-Paper-Conference.pdf) - DiT-based TTS scalable to large data without phoneme/duration dependencies.
- **CosyVoice 2** (2024), Du et al. [pdf](https://arxiv.org/abs/2412.10117) [code](https://github.com/QwenAudio/CosyVoice) - Scalable streaming/non-streaming LLM-based TTS with low latency.
- **VALL-E 2** (2024), Chen et al. [pdf](https://arxiv.org/abs/2406.05370) - Neural codec language model for zero-shot TTS reaching human parity.
- **ARDiT-TTS** (2024), Liu et al. [pdf](https://arxiv.org/html/2406.05551v1) - Autoregressive diffusion Transformer for low-latency TTS.
- **Parler-TTS** (2024), Lyth et al. [pdf](https://arxiv.org/abs/2402.01912) [code](https://github.com/huggingface/parler-tts) - High-fidelity TTS with natural language prompting.
- **Latent Space of Diffusion TTS** (2024), Varshavsky-Hassid et al. [pdf](https://arxiv.org/abs/2402.12423) - Exploring diffusion TTS latent space for training-free audio editing.
- **VoiceCraft: Zero-Shot Speech Editing and Text-to-Speech in the Wild** (2024), Peng et al. [pdf](https://arxiv.org/abs/2403.16973) [code](https://github.com/jasonppy/VoiceCraft) - Token-infilling neural codec language model for zero-shot speech editing and zero-shot TTS on realistic in-the-wild audio such as audiobooks, podcasts, and internet videos.
- **Voicebox** (2023), Meta, [pdf](https://export.arxiv.org/pdf/2306.15687v1.pdf) - Text-guided multilingual universal speech generation via Flow-Matching and infilling.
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

</details>

### Papers > Voice Cloning

<details>

<summary>Show Voice Cloning papers</summary>

- **X-VC: Zero-shot Streaming Voice Conversion in Codec Space** (2026), Zheng et al. [pdf](https://arxiv.org/abs/2604.12456) - Zero-shot streaming voice conversion in codec space with one-step conversion, strong same-language/cross-lingual speaker similarity, and low-latency inference.
- **PFluxTTS** (2026), Vikentii Pankov et al., [pdf](https://arxiv.org/abs/2602.04160) - Hybrid flow-matching TTS focused on robust cross-lingual voice cloning and inference-time model fusion.
- **RVCBench: Benchmarking the Robustness of Voice Cloning Across Modern Audio Generation Models** (2026), Ruinan Jin et al. [pdf](https://arxiv.org/abs/2602.00443) [code](https://github.com/Nanboy-Ronan/RVCBench) - Robustness benchmark for modern voice cloning across input variation, generation challenges, post-processing, adversarial perturbations, and cross-lingual settings.
- **Mimic Blocker: Secure Zero-Shot Voice Conversion Against Unauthorized Voice Cloning** (2025), Yu et al. [pdf](https://www.isca-archive.org/interspeech_2025/yu25c_interspeech.pdf) [code](https://github.com/yugwangyeol/Mimic-Blocker) - Defensive zero-shot voice conversion framework for blocking unauthorized voice cloning while preserving intelligibility and conversion utility.
- **EZ-VC: Easy Zero-shot Any-to-Any Voice Conversion** (2025), Joglekar et al. [pdf](https://aclanthology.org/2025.findings-emnlp.1077.pdf) [code](https://github.com/ez-vc/ez-vc) - Textless zero-shot any-to-any voice conversion that emphasizes strong speaker preservation across unseen languages and accents.
- **Cross-Lingual F5-TTS** (2025), Liu et al. [pdf](https://arxiv.org/abs/2509.14579) - Cross-lingual voice cloning and speech synthesis without requiring audio-prompt transcripts.
- **RT-VC: Real-Time Zero-Shot Voice Conversion with Speech Articulatory Coding** (2025), Yisi Liu et al., [pdf](https://aclanthology.org/2025.acl-demo.37.pdf) [code](https://github.com/Berkeley-Speech-Group/RT-VC) - Real-time zero-shot voice conversion with articulatory coding and low-latency synthesis.
- **ClonEval** (2025), Iwona Christop et al. [pdf](https://arxiv.org/abs/2504.20581) [code](https://github.com/amu-cai/cloneval) - Benchmark for evaluating voice cloning systems.
- **OpenVoice** (2023), MyShell AI [pdf](https://arxiv.org/abs/2312.01479) [code](https://github.com/myshell-ai/OpenVoice) - Flexible instant voice cloning with style control.
- **AUTOVC: Zero-Shot Voice Style Transfer with Only Autoencoder Loss** (2019), Qian et al. [pdf](https://arxiv.org/abs/1905.05879) [code](https://github.com/auspicious3000/autovc) - Autoencoder-based any-to-any voice conversion that separates content from speaker style through a bottleneck and a pretrained speaker encoder, without parallel data.
- **StarGAN-VC: Non-parallel Many-to-Many Voice Conversion with Star Generative Adversarial Networks** (2018), Kameoka et al. [pdf](https://arxiv.org/abs/1806.02169) - StarGAN-based many-to-many voice conversion that shares one generator across speaker pairs and conditions it on target speaker attributes.
- **Voice Conversion With Just Nearest Neighbors** (2023), Baas et al. [pdf](https://arxiv.org/abs/2305.18975) [code](https://github.com/bshall/knn-vc) - Training-free voice conversion that replaces WavLM features of the source with nearest-neighbour frames from the target speaker and resynthesizes with a HiFi-GAN vocoder.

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

</details>

### Papers > Speech LLM

<details>

<summary>Show Speech LLM papers</summary>

- **SALM-Duplex** (2025) [pdf](https://arxiv.org/abs/2505.15670) - Full-duplex speech interaction with continuous input, interruption handling, and turn-taking; listed as a paper reference because no separately verified official code release was found.
- **MOSS-Speech** (2025) [pdf](https://arxiv.org/abs/2510.00499) [code](https://github.com/OpenMOSS/MOSS-Speech) - End-to-end speech-to-speech without a text-only intermediate representation; code is Apache-2.0, while model and data terms remain separate.
- **TASTE2** (2026) [pdf](https://arxiv.org/abs/2609.08956) - Incremental full-duplex speech interaction with interruption-aware streaming generation.
- **NemotronLabs VoiceChat** (2026) [pdf](https://arxiv.org/abs/2609.21967) - Full-duplex speech-to-speech dialogue with native tool calling; OpenMDW and NGC terms are not conflated with the paper.
- **BayLing-Duplex** (2026) [pdf](https://arxiv.org/abs/2606.14528) - Autoregressive full-duplex dialogue in which one model decides when to listen, speak, or stop; dependencies retain their own terms.
- **LM-SPT** (2025) [pdf](https://arxiv.org/abs/2506.16738) - Semantic speech tokenization for SpeechLMs; code is Apache-2.0, while released weights and Emilia data are CC BY-NC 4.0.
- **StableToken** (2025) [pdf](https://arxiv.org/abs/2509.22220) - Noise-robust semantic speech tokenizer under Tencent custom terms, including a stated EU-use restriction.
- **Realtime-Venus** (2026) [pdf](https://arxiv.org/abs/2609.13814) - Asynchronous full-duplex runtime with delegated work and dual-loop scheduling; code and model are reported Apache-2.0, while third-party materials remain separate.
- **Voice-Light** (2026) [pdf](https://arxiv.org/abs/2609.20995) - Cascaded full-duplex speech agent with causal turn-taking, speculative generation, and tool calling; no overall license claim is made here.
- **SteerDuplex** (2026) [pdf](https://arxiv.org/abs/2609.12623) - Controllable full-duplex dialogue and SteerBench; checkpoint and training-code availability are not assumed beyond the paper.
- **StepAudio 3 Realtime** (2026) [pdf](https://arxiv.org/abs/2609.14005) - Real-time speech reasoning with asynchronous tool execution; code and model terms are not asserted here.
- **SoulX-Duplug** (2026) [pdf](https://arxiv.org/abs/2603.14877) [code](https://github.com/Soul-AILab/SoulX-Duplug) - Streaming state prediction combining streaming ASR and semantic VAD; code, weights, and evaluation data are separate scopes.
- **HumDial-FDBench** (2026) [pdf](https://arxiv.org/abs/2604.21406) - Full-duplex benchmark from dual-channel human recordings covering interruption, overlap, and backchanneling; underlying recording permissions are not inferred.
- **MultiTalk** (2026) [pdf](https://arxiv.org/abs/2609.36903) - Long-horizon bilingual multi-party full-duplex modeling with MultiTalkBench and synthetic data; benchmark, data, code, and weights are separate scopes.
- **DuplexAct-Bench** (2026) [pdf](https://arxiv.org/abs/2609.39446) [project](https://alitaxky.icu/DuplexAct-Bench/) - Bilingual benchmark for interruption, yielding, proactive initiation, active silence, and backchanneling; license was not verified.
- **Duplex-MPE** (2026) [pdf](https://arxiv.org/abs/2609.31948) [dataset](https://huggingface.co/datasets/ChengqianMa/Duplex-MPE) - Selective participation benchmark for three- or four-speaker conversation; the linked dataset is CC BY 4.0, without implying code/model terms.
- **Enabling Streaming User Transcription in Full-Duplex S2S** (2026) [pdf](https://arxiv.org/abs/2609.15759) - Adds a parallel ASR head for user transcription in full-duplex speech-to-speech; no code release is asserted.
- **A frontend-backend architecture for tool calls in full-duplex speech models** (2026) [pdf](https://arxiv.org/abs/2609.19334) - Separates tool-call handling into a text backend; listed as a paper reference only.
- **HEAR Who Said What: Unlocking Speaker-Attributed Reasoning via Counterfactual Voice Grounding** (2026) [pdf](https://arxiv.org/abs/2608.29120) [code](https://github.com/dwsmart32/HEAR) - Speaker-attributed reasoning benchmark and A2R model; code is MIT, while HEAR/CASH-60K are CC BY-NC 4.0 and source corpora retain their terms.


- **HumDial-EIBench** (2026), Wang et al. [pdf](https://arxiv.org/abs/2604.11594) - Human-recorded multi-turn emotional intelligence benchmark for audio language models.
- **Full-Duplex-Bench-v3** (2026), Lin et al. [pdf](https://arxiv.org/abs/2604.04847) - Benchmark for tool use, latency, and turn-taking in full-duplex voice agents under real-world disfluency.
- **DuplexCascade** (2026), [pdf](https://arxiv.org/html/2603.09180v1) - VAD-free cascaded full-duplex S2S dialogue with micro-turn optimization.
- **Privacy-Preserving End-to-End Full-Duplex Speech Dialogue Models** (2026), [pdf](https://arxiv.org/html/2603.08179v1) - Privacy leakage analysis and streaming anonymization for full-duplex dialogue.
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
- **MSLM-S2ST** (2024), [pdf](https://arxiv.org/abs/2403.12408) - Multitask decoder-only SpeechLM for text-free speech-to-speech translation with speaker style preservation.
- **LTU** (2024), Gong et al. [pdf](https://arxiv.org/abs/2305.10790) [code](https://github.com/YuanGongND/ltu) - Audio/speech LLM with perception and reasoning capabilities (ICLR 2024).
- **SALMONN** (2024), Bytedance [pdf](https://arxiv.org/abs/2310.13289) [code](https://github.com/bytedance/SALMONN) - Multimodal LLM with universal auditory capabilities (speech+audio events+music).
- **AudioPaLM** (2023), Rubenstein et al. [pdf](https://arxiv.org/abs/2306.12925) - Speech-capable large model combining PaLM-2 and AudioLM (S2ST/ASR).
- **SpeechGPT** (2023), Zhang et al. [pdf](https://arxiv.org/abs/2305.11000) [code](https://github.com/0nutation/SpeechGPT) - SpeechLM with cross-modal dialogue capabilities (discrete speech representations + instruction tuning).
- **AudioLM** (2022), Borsos et al. [pdf](https://arxiv.org/abs/2209.03143) - Audio token + LM generative audio framework (textless speech generation).
- **SpeechT5** (2022), Ao et al. [pdf](https://arxiv.org/abs/2110.07205) [code](https://github.com/microsoft/SpeechT5) - Unified speech-text multitask pretraining (ASR/TTS/VC/enhancement).
- **SoundStream: An End-to-End Neural Audio Codec** (2021), Zeghidour et al. [pdf](https://arxiv.org/abs/2107.03312) - End-to-end neural audio codec with a fully convolutional encoder/decoder and residual vector quantizer; a single model with quantizer dropout operates from 3 to 18 kbps and its tokens underpin later speech-LM tokenizers.
- **D2: High-Capability Full-Duplex Spoken Language Models from Half-Duplex Backbones** (2026), Chang et al. [pdf](https://arxiv.org/abs/2610.17124) [code](https://d2-duplex-demo.github.io/) - Dialogue-to-Duplex converts pretrained half-duplex spoken LMs into full-duplex models via streaming representation distillation and supervised fine-tuning, and studies chunk-size trade-offs on Qwen3-Omni and LLaMA-Omni 2.
- **Beyond Voice Activity: Robust Turn-Taking Prediction for Full-Duplex Speech Interaction with Real User Conversations** (2026), Liu et al. [pdf](https://arxiv.org/abs/2612.10891) - RoCS-Turn predicts listen-versus-take-over states by combining user dialogue context with acoustic features at 160 ms steps, trained on causality-aware annotations collected from real user conversations.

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

</details>

### Papers > Surveys

<details>

<summary>Show surveys</summary>

- **A Survey of Full-Duplex Spoken Dialogue Systems: Architectural Hierarchy, Interaction Ontology, and Decision State Machine** (2026), Lu et al. [pdf](https://arxiv.org/abs/2606.19453) - Survey of full-duplex spoken-dialogue architectures, interaction phenomena, and decision-state modeling.


- **Automatic Speech Recognition in the Modern Era: Architectures, Training, and Evaluation** (2025), [pdf](https://arxiv.org/abs/2510.12827) - Survey of modern ASR architectures, training pipelines, evaluation practices, and open challenges.
- **Towards General Auditory Intelligence: Large Multimodal Models for Machine Listening and Speaking** (2025), [pdf](https://arxiv.org/abs/2511.01299) - Survey of large multimodal auditory models spanning machine listening, speaking, and audio-visual understanding.
- **Voice Cloning: Comprehensive Survey** (2025), [pdf](https://arxiv.org/abs/2505.00579) - Survey of voice cloning terminology, speaker adaptation, few-shot/zero-shot/multilingual settings, evaluation metrics, and datasets.
- **Recent Advances in Speech Language Models: A Survey (ACL 2025)** (2025), ACL, [pdf](https://aclanthology.org/2025.acl-long.682.pdf) - ACL 2025 SpeechLM survey on architectures, training, evaluation and challenges.
- **On The Landscape of Spoken Language Models: A Comprehensive Survey** (2025), TMLR, [pdf](https://openreview.net/forum?id=BvxaP3sVbA) - SLM survey unifying terminology and evaluation perspectives across pure-speech LM, speech-text hybrid, and end-to-end dialogue.
- **Towards Controllable Speech Synthesis in the Era of Large Language Models: A Systematic Survey** (2025), EMNLP, [pdf](https://aclanthology.org/2025.emnlp-main.40.pdf) - Survey on controllable TTS with LLM/diffusion/natural language control.
- **A Survey on Speech Large Language Models for Understanding** (2025), IEEE JSTSP, [pdf](https://doi.org/10.1109/JSTSP.2025.3640535) - Survey and taxonomy of Speech LLM for understanding.

</details>

---

## Contributing

See the [contribution guide](CONTRIBUTING.md) to add or update an entry.

## Footnotes

See the [archived projects and datasets](docs/archived.md#english) for historical references.
