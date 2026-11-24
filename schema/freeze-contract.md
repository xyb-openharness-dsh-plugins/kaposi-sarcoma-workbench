# 数据库迁移冻结合同（小卡宝 KaposiPal）

> 门禁脚本 `scripts/check-schema-words.mjs` 核对本文件记录的 `0001_initial.sql` SHA-256。
> 原则：`0001_initial.sql` 冻结后只增不改；后续结构变更只允许新增 `0003_*.sql`。

- **主 Schema 基准**：`schema/schema.sql`（与 `schema/0001_initial.sql` 同源）
- **冻结日期**：2026-11-24
- **0001_initial.sql SHA-256**：`6540b4c6d12bae51b6e705f8a943627889c074314511cd15dc05c7528752e16f`
- **0002_app_setting.sql**：运行时键值配置表（`data_root`）
