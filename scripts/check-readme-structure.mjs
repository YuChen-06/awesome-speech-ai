import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { normalizeEntryUrl } from './check-readme-entries.mjs';

const headingPattern = /^(##|###)\s+(.*)$/;
const zhToCanonical = new Map([
  ['语音基础模型与框架', 'Foundation Models & Frameworks'],
  ['端到端工具箱', 'End-to-End Toolkits'],
  ['自监督预训练', 'Self-supervised Pretraining'],
  ['文本转语音 TTS', 'Text-to-Speech (TTS)'],
  ['TTS > 基础模型', 'TTS > Foundation Models'],
  ['TTS > 零样本/少样本', 'TTS > Zero-Shot / Few-Shot'],
  ['TTS > 扩散/流匹配方法', 'TTS > Diffusion / Flow Matching Methods'],
  ['TTS > 低延迟/实时', 'TTS > Low-Latency / Real-time'],
  ['TTS > 服务端与部署', 'TTS > Server / Deployment'],
  ['自动语音识别 ASR', 'Automatic Speech Recognition (ASR)'],
  ['ASR > 基础模型', 'ASR > Foundation Models'],
  ['ASR > 实时/流式', 'ASR > Real-time / Streaming'],
  ['ASR > 端侧优化', 'ASR > On-Device / Edge'],
  ['ASR > 多语言', 'ASR > Multilingual'],
  ['ASR > VAD 与语音活动检测', 'ASR > VAD & Voice Activity Detection'],
  ['ASR > 说话人分离与 Diarization', 'ASR > Speaker Diarization'],
  ['ASR > 服务端/部署工具', 'ASR > Server / Deployment Tools'],
  ['ASR > 训练与配方', 'ASR > Training / Recipes'],
  ['声音克隆 Voice Cloning', 'Voice Cloning'],
  ['Voice Cloning > 零样本', 'Voice Cloning > Zero-Shot'],
  ['Voice Cloning > 少样本微调', 'Voice Cloning > Few-Shot Fine-tuning'],
  ['Voice Cloning > 跨语言', 'Voice Cloning > Cross-Lingual'],
  ['Voice Cloning > 歌声转换', 'Voice Cloning > Singing Voice Conversion'],
  ['音频增强', 'Audio Enhancement'],
  ['音频增强 > 去噪/降噪', 'Audio Enhancement > Denoising'],
  ['音频增强 > 音乐源分离', 'Audio Enhancement > Music Source Separation'],
  ['音频增强 > 语音增强/超分', 'Audio Enhancement > Speech Enhancement / Super-resolution'],
  ['音频增强 > 评测指标与基准', 'Audio Enhancement > Metrics & Benchmarks'],
  ['音频增强 > AEC 回声消除', 'Audio Enhancement > AEC (Echo Cancellation)'],
  ['音频增强 > 去混响 (Dereverb)', 'Audio Enhancement > Dereverb'],
  ['音频工程与开发工具', 'Audio Engineering Tools'],
  ['音频工程 > 神经音频编解码器', 'Audio Engineering > Audio Codec Models'],
  ['音频工程 > I/O 与格式处理', 'Audio Engineering > I/O & Format Processing'],
  ['音频工程 > 重采样与信号处理', 'Audio Engineering > Resampling & Signal Processing'],
  ['音频工程 > 歌声合成与制作（SVS/Vocal Synth）', 'Audio Engineering > Singing Voice Synthesis (SVS/Vocal Synth)'],
  ['音频工程 > 可视化与数据分析', 'Audio Engineering > Visualization & Data Analysis'],
  ['音频工程 > 数据增强', 'Audio Engineering > Data Augmentation'],
  ['音频工程 > 降噪插件', 'Audio Engineering > Noise Suppression Plugins'],
  ['音频工程 > 实时音频处理', 'Audio Engineering > Real-time Audio Processing'],
  ['数据集与评测基准', 'Datasets & Benchmarks'],
  ['数据集与评测 > 语音数据集', 'Datasets & Benchmarks > Speech Datasets'],
  ['数据集与评测 > 分离/增强数据集', 'Datasets & Benchmarks > Separation/Enhancement Datasets'],
  ['数据集与评测 > 评测基准与指标', 'Datasets & Benchmarks > Evaluation Metrics'],
  ['语音情感识别', 'Speech Emotion Recognition'],
  ['语音大模型与实时系统', 'Speech LLM & Real-time Systems'],
  ['语音大模型 > 端到端语音模型', 'Speech LLM > End-to-End Speech Models'],
  ['语音大模型 > 全双工对话系统', 'Speech LLM > Full-Duplex Dialogue Systems'],
  ['语音大模型 > 实时处理框架', 'Speech LLM > Real-time Processing Frameworks'],
  ['语音大模型 > 回合管理与生态组件', 'Speech LLM > Turn-taking & Ecosystem Components'],
  ['语音大模型 > 资源聚合', 'Speech LLM > Resource Aggregations'],
  ['论文 Papers', 'Papers'],
  ['Papers > 基础模型', 'Papers > Foundation Models'],
  ['Papers > TTS', 'Papers > TTS'],
  ['Papers > ASR', 'Papers > ASR'],
  ['Papers > Voice Cloning', 'Papers > Voice Cloning'],
  ['Papers > 音频增强', 'Papers > Audio Enhancement'],
  ['Papers > 语音大模型', 'Papers > Speech LLM'],
  ['Papers > 综述', 'Papers > Surveys'],
  ['TTS > 声码器', 'TTS > Vocoders'],
  ['TTS > 文本前端（G2P/文本归一化）', 'TTS > Text Frontend (G2P / Text Normalization)'],
  ['ASR > 唤醒词/关键词检测', 'ASR > Wake Word / Keyword Spotting'],
  ['ASR > 说话人验证/识别', 'ASR > Speaker Verification / Recognition'],
  ['ASR > 强制对齐', 'ASR > Forced Alignment'],
  ['ASR > 语音翻译', 'ASR > Speech Translation'],
  ['Papers > 语音翻译', 'Papers > Speech Translation'],
  ['音频工程 > 水印与防伪检测', 'Audio Engineering > Watermarking & Anti-Spoofing'],
  ['Papers > 水印与防伪', 'Papers > Watermarking & Anti-Spoofing'],
  ['贡献指南', 'Contributing'],
]);

const omittedContentsHeadings = new Set(['Contents', 'Contributing', 'Footnotes']);
const resourceEntryPattern = /^- \[[^\]]+\]\((https?:\/\/[^)]+)\)/i;
const paperEntryPattern = /^- \*\*(.+?)\*\* \(\d{4}\)/u;

export function canonicalizeZh(text) {
  if (zhToCanonical.has(text)) {
    return zhToCanonical.get(text);
  }

  if (/[\u4e00-\u9fff]/.test(text)) {
    throw new Error(`Unknown Chinese heading mapping: ${text}`);
  }

  return text;
}

export function canonicalizeEn(text) {
  return text;
}

export function extractHeadings(content, mapper = canonicalizeEn) {
  return content
    .split(/\r?\n/)
    .map((line) => line.match(headingPattern))
    .filter(Boolean)
    .map((match) => ({
      level: match[1].length,
      text: match[2].trim(),
      canonical: mapper(match[2].trim()),
    }));
}

export function normalizeUrl(value) {
  return normalizeEntryUrl(value);
}

function extractEntries(content, mapper) {
  const entries = [];
  let h2 = '';
  let h3 = '';
  for (const [index, line] of content.split(/\r?\n/).entries()) {
    const heading = line.match(headingPattern);
    if (heading) {
      const text = heading[2].trim();
      const canonical = mapper(text);
      if (heading[1].length === 2) {
        h2 = canonical;
        h3 = '';
      } else {
        h3 = canonical;
      }
      continue;
    }

    const resource = line.match(resourceEntryPattern);
    if (resource) {
      entries.push({
        kind: 'resource',
        line: index + 1,
        url: normalizeUrl(resource[1]),
        section: [h2, h3].filter(Boolean).join(' > '),
      });
      continue;
    }

    const paper = line.match(paperEntryPattern);
    if (paper) {
      entries.push({
        kind: 'paper',
        line: index + 1,
        title: paper[1],
        section: [h2, h3].filter(Boolean).join(' > '),
      });
    }
  }
  return entries;
}

export function githubSlug(heading) {
  return heading
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s/g, '-');
}

function contentsBlock(content) {
  const lines = content.split(/\r?\n/);
  const start = lines.findIndex((line) => /^##\s+Contents\s*$/u.test(line));
  if (start === -1) throw new Error('Missing Contents heading');
  const entries = [];
  for (let index = start + 1; index < lines.length; index++) {
    if (/^##\s+/u.test(lines[index])) break;
    const match = lines[index].match(/^- \[([^\]]+)\]\(#([^)]+)\)/u);
    if (match) entries.push({ title: match[1], anchor: match[2] });
  }
  return entries;
}

export function checkContents(content, mapper = canonicalizeEn) {
  const problems = [];
  const headings = content.split(/\r?\n/)
    .map((line) => line.match(/^(##|###)\s+(.*)$/u))
    .filter(Boolean)
    .map((match) => ({ level: match[1].length, text: match[2].trim() }));
  const levelTwo = headings.filter((heading) => heading.level === 2 && heading.text !== 'Contents');
  const anchors = new Map(levelTwo.map((heading) => [githubSlug(heading.text), heading.text]));
  const listed = new Set();

  for (const entry of contentsBlock(content)) {
    if (!anchors.has(entry.anchor)) {
      problems.push(`Contents anchor "#${entry.anchor}" (${entry.title}) does not match a level-two heading`);
      continue;
    }
    if (listed.has(entry.anchor)) {
      problems.push(`Contents anchor "#${entry.anchor}" (${entry.title}) is listed more than once`);
    }
    listed.add(entry.anchor);
  }

  for (const heading of levelTwo) {
    if (omittedContentsHeadings.has(mapper(heading.text))) continue;
    const slug = githubSlug(heading.text);
    if (!listed.has(slug)) {
      problems.push(`Contents is missing section "#${slug}" (${heading.text})`);
    }
  }

  return problems;
}

export function findStructureProblems(readmeEn, readmeZh) {
  const problems = [];
  const enHeadings = extractHeadings(readmeEn, canonicalizeEn);
  const zhHeadings = extractHeadings(readmeZh, canonicalizeZh);

  if (enHeadings.length !== zhHeadings.length) {
    problems.push(`Heading count mismatch: README.md=${enHeadings.length}, README.zh.md=${zhHeadings.length}`);
  }

  for (let index = 0; index < Math.min(enHeadings.length, zhHeadings.length); index += 1) {
    const en = enHeadings[index];
    const zh = zhHeadings[index];
    if (en.level !== zh.level || en.canonical !== zh.canonical) {
      problems.push(
        `Heading mismatch at position ${index + 1}: README.md="${'#'.repeat(en.level)} ${en.text}" (expected canonical: ${en.canonical}), README.zh.md="${'#'.repeat(zh.level)} ${zh.text}" (actual canonical: ${zh.canonical})`,
      );
    }
  }

  const enEntries = extractEntries(readmeEn, canonicalizeEn);
  const zhEntries = extractEntries(readmeZh, canonicalizeZh);
  const compareKind = (kind) => {
    const enKind = enEntries.filter((entry) => entry.kind === kind);
    const zhKind = zhEntries.filter((entry) => entry.kind === kind);
    if (enKind.length !== zhKind.length) {
      problems.push(
        `README ${kind} entry count mismatch: README.md=${enKind.length}, README.zh.md=${zhKind.length}`,
      );
    }

    const zhByTitle = new Map();
    if (kind === 'paper') {
      for (const entry of zhKind) {
        const matches = zhByTitle.get(entry.title) ?? [];
        matches.push(entry);
        zhByTitle.set(entry.title, matches);
      }
    }

    for (let index = 0; index < enKind.length; index += 1) {
      const en = enKind[index];
      const label = `${kind} ${index + 1}${en.url ? ` (${en.url})` : en.title ? ` (${en.title})` : ''}`;
      const zh = kind === 'paper' ? zhByTitle.get(en.title)?.[0] : zhKind[index];
      if (kind === 'resource' && index < zhKind.length) {
        if (en.url !== zhKind[index].url) {
          problems.push(
            `README entry order mismatch at entry ${index + 1}: README.md=${en.url} (line ${en.line}), README.zh.md=${zhKind[index].url} (line ${zhKind[index].line})`,
          );
        }
      }
      if (kind === 'paper' && !zh) continue;

      if (!en.section) {
        problems.push(`${label}: entry is not inside a category section`);
      } else if (zh && !zh.section) {
        problems.push(`${label}: entry is not inside a category section in README.zh.md (line ${zh.line})`);
      } else if (zh && en.section !== zh.section) {
        problems.push(
          `${label}: section differs (README.md="${en.section}" line ${en.line}, README.zh.md="${zh.section}" line ${zh.line})`,
        );
      }
      if (kind === 'paper' && !en.section.startsWith('Papers')) {
        problems.push(`${label}: paper entry is outside Papers categories (README.md="${en.section}" line ${en.line})`);
      }
      if (kind === 'resource' && (en.section.startsWith('Papers') || omittedContentsHeadings.has(en.section))) {
        problems.push(`${label}: resource entry is in an invalid section (README.md="${en.section}" line ${en.line})`);
      }
    }
  };
  compareKind('resource');
  compareKind('paper');

  for (const [file, content, mapper] of [
    ['README.md', readmeEn, canonicalizeEn],
    ['README.zh.md', readmeZh, canonicalizeZh],
  ]) {
    for (const problem of checkContents(content, mapper)) {
      problems.push(`${file}: ${problem}`);
    }
  }

  return { problems, headings: enHeadings, entries: enEntries };
}

async function main() {
  const [readmeEn, readmeZh] = await Promise.all([
    readFile('README.md', 'utf8'),
    readFile('README.zh.md', 'utf8'),
  ]);
  const { problems, headings, entries } = findStructureProblems(readmeEn, readmeZh);
  if (problems.length > 0) {
    console.error('README structure check failed:');
    for (const problem of problems) console.error(`- ${problem}`);
    process.exit(1);
  }
  console.log(`README structure OK: ${headings.length} headings and ${entries.length} entries aligned.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
