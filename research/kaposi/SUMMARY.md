# 卡波西肉瘤（Kaposi Sarcoma · 小卡宝 KaposiPal）2026 临床试验实采快照

- **病种**：卡波西肉瘤（Kaposi Sarcoma，NCCN #47，ICD-10: C46）
- **快照日期**：2026-11-24
- **抓取时间（UTC）**：2026-11-24T03:58:14.712Z
- **数据来源**：ClinicalTrials.gov API v2（`https://clinicaltrials.gov/api/v2/studies`）
- **采集脚本**：`scripts/fetch-kaposi-trials-2026.mjs`
- **去重后总记录数**：191 条
- **标题/适应症直接含 Kaposi 关键词**：161 条
- **登记状态为 RECRUITING（招募中，未核实）**：25 条
- **含中国/港澳台研究中心**：2 条

## 检索词与通道终态
- `Kaposi Sarcoma`：SUCCESS（抓取 191 / API totalCount=191）
- `Kaposi's Sarcoma`：SUCCESS（抓取 180 / API totalCount=180）
- `AIDS-related Kaposi Sarcoma`：SUCCESS（抓取 88 / API totalCount=88）
- `HHV-8 Kaposi Sarcoma`：SUCCESS（抓取 180 / API totalCount=180）

## 四件套文件
1. `manifest.json`：快照元数据与 SHA-256 校验
2. `trials.jsonl`：标准 12 字段 JSONL（191 行）
3. `trials.sqlite`：结构化 SQLite 数据库（`trials` 表 191 行、`trial_details` 表 191 行、`source_statuses` 表 4 行）
4. `SUMMARY.md`：本说明文档

## 口径声明
- 登记状态 ≠ 有效 ≠ 安全 ≠ 可入组；快照随时间过期，实际入组资格以研究中心与主诊医生核实为准
- 当前快照直接采自 ClinicalTrials.gov API v2 公开登记接口；ChiCTR/CDE 离线语料未覆盖卡波西肉瘤，如需国内中心补充需现场联网核验官方登记库
