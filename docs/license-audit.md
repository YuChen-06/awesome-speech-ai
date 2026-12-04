# Third-party license audit / 第三方许可核对

[Machine-readable audit records / 机器可读核对记录](license-audit.json)

## What is covered

The inventory is the regular catalog entries in the English README. The Chinese
README mirrors them; do not count it twice. Papers, the archive, and guide links
do not enter the denominator. A recorded entry means at least one artifact has
upstream evidence, not that every variant or use case has been cleared. Check
the exact release terms before using or redistributing it. The catalog's [CC0](../LICENSE)
does not change third-party terms.

```sh
npm run check:license-audit
node scripts/check-license-audit.mjs --remaining
```

The first command checks the ledger against the live checkout and reports
coverage. The second lists the unrecorded URLs with their sections in catalog
order so another batch can resume without repeating work. Neither command
checks the remote sources or downloads models.

For each entry, record the exact primary link from the README, the UTC check
date, and separate statements for code, model weights, data, and access or
service conditions if applicable. Link to the upstream license text, package,
model card or data release that supports that exact statement. A GitHub badge
alone does not establish license scope. For a moved project, keep the catalog
URL as the key and cite the current upstream location. When possible use a
release-pinned URL or record the Git blob ID alongside the checked file.

| Status | Meaning |
|---|---|
| `declared` | An upstream source names the terms for that specific artifact. This does not mean unrestricted. |
| `restricted` | The recorded terms include notable use, access or distribution conditions. Read the cited source. |
| `explicit-unknown` | Upstream explicitly describes the terms as unknown. |
| `unclear` | Sources conflict or do not establish final terms. See the note and evidence. |
| `not-reviewed` | This audit did not check that artifact. No terms are inferred. |

Avoid assigning the repo license to converted weights, training datasets,
voice packs, or hosted APIs. A download gate is an access condition, not an
extra license conclusion. These are source checks, not local model tests or
legal clearance.

## 中文说明

覆盖率以英文 README 的正式目录条目为分母，中英文镜像计一次；论文、
归档和指南链接不计入。已记录表示至少核对过一种发布物的上游依据，
不表示该项目的所有版本、用途或文件都已核实。使用或分发前应核对具体
版本。[目录本身的 CC0](../LICENSE) 不改变第三方条款。

运行上面的第一个命令可校验记录并查看覆盖率。第二个命令按目录顺序列出
尚无记录的条目、栏目和链接，方便接着核对。两条命令都不会访问上游或
下载模型。

逐条保留 README 主链接、UTC 核对日期和具体证据。代码、权重、数据、
下载门槛与托管服务条件分开记；优先链接上游具体版本的许可证、包页面、
模型卡或数据发布页，不单靠 GitHub 徽章。不把代码许可套到转换权重、
训练数据、音色或接口服务上。

- `declared`：上游为具体发布物标了条款，不等于不受限制。
- `restricted`：记录的条款有明确的使用、获取或分发限制，以原文为准。
- `explicit-unknown`：上游明确注明条款未知。
- `unclear`：来源冲突，或不能确认最终条款；见备注和证据。
- `not-reviewed`：该发布物未核对，不推断许可。

此表仅核对上游信息，不代表模型实测或对使用方式的法律确认。
