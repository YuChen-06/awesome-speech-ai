import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const sourcePath = 'docs/offline-chinese-speech.options.json';
const start = '<!-- offline-speech-options:begin; edit offline-chinese-speech.options.json -->';
const end = '<!-- offline-speech-options:end -->';
const locales = {
  en: {
    path: 'docs/offline-chinese-speech.md', catalog: 'README.md',
    headings: { tts: 'TTS: fixed voices for narration', asr: 'ASR: file transcription or live captions' },
    headers: ['Start with', 'Language focus and use', 'Code, model and voice terms', 'Offline mode and evidence'],
    languages: { cmn: 'Mandarin', en: 'English' },
    modes: { 'local-after-download': 'Local after downloading dependencies and weights', unknown: 'Offline mode unknown' },
    workflows: { 'preset-tts': 'Preset voice', 'file-transcription': 'File transcription', 'streaming-transcription': 'Streaming ASR' },
    licenses: { code: 'Code', model: 'Weights', voice: 'Voice' },
    unknown: 'unknown', publisher: 'publisher label', evidence: 'Upstream reviewed',
    notRun: 'Not run locally', recipe: 'Upstream recipe', colon: ': ',
  },
  zh: {
    path: 'docs/offline-chinese-speech.zh.md', catalog: 'README.zh.md',
    headings: { tts: 'TTS：用预置音色朗读', asr: 'ASR：录音转写或实时字幕' },
    headers: ['可先试', '语言与适用场景', '代码、权重及音色条款', '离线方式与核验'],
    languages: { cmn: '普通话', en: '英语' },
    modes: { 'local-after-download': '下载依赖和权重后在本地运行', unknown: '离线方式未知' },
    workflows: { 'preset-tts': '预置音色', 'file-transcription': '录音转写', 'streaming-transcription': '流式识别' },
    licenses: { code: '代码', model: '权重', voice: '音色' },
    unknown: '未知', publisher: '发布者标注', evidence: '已核对上游',
    notRun: '未本地实测', recipe: '上游示例', colon: '：',
  },
};

function textCell(value, field) {
  assert(typeof value === 'string' && value.trim().length > 0 && !/[|\r\n]/u.test(value), field);
}

function translated(value, field) {
  assert(value && Object.keys(value).sort().join(',') === 'en,zh', field);
  for (const language of Object.keys(locales)) textCell(value[language], field + '.' + language);
}

function catalogProjects(content) {
  return new Set([...content.matchAll(/^- \[[^\]]+\]\((https:\/\/[^)]+)\)/gm)].map((match) => match[1]));
}

function validateData(data, catalogs) {
  assert.equal(data.schemaVersion, 1, 'Unsupported options schema');
  assert(Array.isArray(data.items) && data.items.length > 0, 'Expected an options list');
  const ids = new Set();
  const projects = Object.values(catalogs).map(catalogProjects);
  const expectedWorkflows = { tts: ['preset-tts'], asr: ['file-transcription', 'streaming-transcription'] };
  for (const row of data.items) {
    assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(row.id) && !ids.has(row.id), 'Invalid or duplicate ID: ' + row.id);
    ids.add(row.id);
    assert(Object.hasOwn(expectedWorkflows, row.task), row.id + '.task');
    textCell(row.project, row.id + '.project');
    textCell(row.artifact, row.id + '.artifact');
    assert(Array.isArray(row.languageFocus) && row.languageFocus.includes('cmn')
      && new Set(row.languageFocus).size === row.languageFocus.length
      && row.languageFocus.every((language) => Object.hasOwn(locales.en.languages, language)), row.id + '.languageFocus');
    assert(Object.hasOwn(locales.en.modes, row.offline?.mode), row.id + '.offline.mode');
    assert(expectedWorkflows[row.task].includes(row.offline.workflow), row.id + '.offline.workflow');
    translated(row.usage, row.id + '.usage');
    assert.equal(row.evidence.status, 'upstream-reviewed', row.id + '.evidence.status');
    assert.equal(row.evidence.localTest, 'not-run', row.id + '.evidence.localTest');
    const date = row.evidence.checkedOn;
    assert(/^\d{4}-\d{2}-\d{2}$/u.test(date)
      && Number.isFinite(Date.parse(date + 'T00:00:00Z'))
      && new Date(date + 'T00:00:00Z').toISOString().slice(0, 10) === date, row.id + '.evidence.checkedOn');
    const { sources } = row.evidence;
    for (const [key, value] of Object.entries(sources)) {
      assert(typeof value === 'string' && /^https:\/\/[^()<>|\s]+$/u.test(value)
        && new URL(value).hostname, row.id + '.evidence.sources.' + key);
    }
    assert(sources.artifact && projects.every((entries) => entries.has(sources.project)),
      row.id + ' is not linked from both catalogs');
    assert.deepEqual(Object.keys(row.licenses).sort(), ['code', 'model', 'voice'], row.id + '.licenses');
    for (const [key, value] of Object.entries(row.licenses)) {
      const field = row.id + '.licenses.' + key;
      assert(['verified', 'publisher-tag', 'unknown', 'not-applicable'].includes(value.status), field);
      if (['verified', 'publisher-tag'].includes(value.status)) {
        assert(typeof value.identifier === 'string' && /^[A-Za-z0-9][A-Za-z0-9.+-]*$/u.test(value.identifier)
          && Object.hasOwn(sources, value.source), field);
      } else {
        assert.equal(value.identifier, null, field + ' must not imply a known license');
        assert(value.status !== 'not-applicable' || (key === 'voice' && row.task === 'asr'), field);
      }
      if (value.source !== undefined) assert(Object.hasOwn(sources, value.source), field + '.source');
      if (value.scope !== undefined) translated(value.scope, field + '.scope');
    }
  }
}

const link = (label, url) => '[' + label + '](' + url + ')';
const tableLine = (cells) => '| ' + cells.join(' | ') + ' |';

function renderOptions(data, language) {
  const t = locales[language];
  const rows = (task) => data.items.filter((row) => row.task === task).map((row) => {
    const { sources } = row.evidence;
    const licenses = Object.keys(t.licenses).flatMap((key) => {
      const value = row.licenses[key];
      if (value.status === 'not-applicable') return [];
      const name = value.identifier ?? t.unknown;
      const label = value.source ? link(name, sources[value.source]) : name;
      const qualifier = value.status === 'publisher-tag' ? ' (' + t.publisher + ')' : '';
      const scope = value.scope ? ' ' + value.scope[language] : '';
      return [t.licenses[key] + t.colon + label + qualifier + '.' + scope];
    });
    const checked = [t.modes[row.offline.mode], t.evidence + ' ' + row.evidence.checkedOn, t.notRun];
    if (sources.recipe) checked.push(link(t.recipe, sources.recipe));
    return tableLine([
      link(row.project, sources.project) + ' · ' + link(row.artifact, sources.artifact),
      row.languageFocus.map((locale) => t.languages[locale]).join(' / ') + ' · ' + t.workflows[row.offline.workflow] + '. ' + row.usage[language],
      licenses.join(' '), checked.join('; '),
    ]);
  });
  const sections = ['tts', 'asr'].map((task) => [
    '## ' + t.headings[task], '',
    tableLine(t.headers), tableLine(t.headers.map(() => '---')), ...rows(task),
  ].join('\n'));
  return start + '\n\n' + sections.join('\n\n') + '\n\n' + end;
}

function replaceOptions(doc, rendered) {
  const a = doc.indexOf(start);
  const b = doc.indexOf(end);
  assert(a >= 0 && b > a && doc.lastIndexOf(start) === a && doc.lastIndexOf(end) === b,
    'Expected exactly one ordered generated-options block');
  return doc.slice(0, a) + rendered + doc.slice(b + end.length);
}

async function main() {
  const args = process.argv.slice(2);
  assert(args.length === 1 && ['--check', '--write'].includes(args[0]), 'Use --check or --write');
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const read = (name) => readFile(resolve(root, name), 'utf8');
  const data = JSON.parse(await read(sourcePath));
  const catalogs = Object.fromEntries(await Promise.all(Object.entries(locales).map(async ([lang, t]) => [lang, await read(t.catalog)])));
  validateData(data, catalogs);
  const stale = [];
  for (const [lang, t] of Object.entries(locales)) {
    const current = await read(t.path);
    const expected = replaceOptions(current, renderOptions(data, lang));
    if (expected === current) continue;
    if (args[0] === '--write') await writeFile(resolve(root, t.path), expected);
    else stale.push(t.path);
  }
  assert(stale.length === 0, 'Regenerate with npm run render:offline-speech: ' + stale.join(', '));
  console.log('Offline speech options OK: ' + data.items.length + ' options in both guides.');
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
