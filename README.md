# 小卡宝 KaposiPal · 卡波西肉瘤工作台

> **定位声明**：面向卡波西肉瘤（Kaposi Sarcoma · 小卡宝 KaposiPal · NCCN #47 · ICD-10: C46）患者与照护者的本机优先病程整理与就诊准备工具。**仅做客观数据整理与复诊准备，绝不作诊断、不推算 ACTSG TIS 分期、不推荐处方用药；所有结论与解读归主诊医生。**（当前文档与合成示例均为 `0 患者访谈 · 0 临床审核`。）

---

## 疾病概要

### 1. 定义
卡波西肉瘤（Kaposi Sarcoma, KS）是由人类疱疹病毒 8 型（HHV-8 / KSHV）驱动的血管内皮增殖性肿瘤，临床分为经典型、地方型、医源性免疫抑制相关型与 AIDS 相关型四类；本工作台仅客观照录 ACTSG TIS 分期原话，绝不推算分期。

### 2. 医学资料规范和指南情况
对齐 NCCN #47 卡波西肉瘤指南、ACTG/ACTSG TIS 分期原话照录口径及 NCI CTCAE v5.0 客观分级对照，所有数值解读与方案决策均归主诊医生。

### 3. 目前治疗全景概要
覆盖基础免疫重建/调整（ART 抗病毒治疗、移植后免疫抑制剂减量或换用 mTOR 抑制剂）、系统治疗（脂质体阿霉素 PLD、紫杉醇、泊马度胺等）与局部放疗/护理；已通过 ClinicalTrials.gov API v2 实采去重 **191 条**卡波西肉瘤相关登记研究（`research/kaposi/`，快照日期 `2026-11-24`，含中国研究中心 2 条、RECRUITING 招募中 25 条），粗筛严格排除健康人群与预防性疫苗试验（判「硬性条件不满足」`pct: 0`）。

### 4. 发展趋势
面向 4 组 8 项核心指标（`CD4_COUNT`、`VIRAL_LOAD_LOG`、`LESION_COUNT`、`LEG_EDEMA_DIFF`、`HB`、`ALB`、`WBC`、`KS_PAIN_SKIN_GRADE`［离散节点］）与内脏筛查、下肢压力护理的长期多学科随访管理，结合私密记录三出口隔离（看板摘要 / 复诊导出 / AI 对话草稿）保护患者隐私。

---

## 界面实渲截图墙（v0.1.0 · 1280×860 @2x）

| 1. 档案 A 看板（初诊记录少） | 2. 档案 B 病情一图秀（曲线 + 泳道 + 离散节点） |
| :---: | :---: |
| ![档案 A 看板](docs/shots/v0.1/01-dashboard-profile-a.png) | ![病情一图秀](docs/shots/v0.1/02-onechart-profile-b.png) |
| 3. 4 组 8 项 194px 定高 3D 翻转指标卡 | 4. 治疗历程（化疗/放疗与记录新治疗事件） |
| ![3D 翻转指标卡](docs/shots/v0.1/03-metrics-3d-flip.png) | ![治疗历程](docs/shots/v0.1/04-treatment-courses.png) |
| 5. 双下肢水肿腿围差与 2.0 cm 提示线 | 6. 临床试验三要素与 35 号 `.tc-score` 方块 |
| ![水肿护理](docs/shots/v0.1/05-care-lymphedema.png) | ![临床试验对账](docs/shots/v0.1/06-trials-matching.png) |
| 7. 资料与化验报告原文 | 8. 私密记录区（三出口代码级隔离） |
| ![资料报告](docs/shots/v0.1/07-records-reports.png) | ![私密隔离区](docs/shots/v0.1/08-visits-private-feelings.png) |
| 9. `? 疾病概要` 整页浮窗 | 10. 全局设置 · 本机安全资料目录 |
| ![疾病概要浮窗](docs/shots/v0.1/09-disease-primer.png) | ![安全资料目录](docs/shots/v0.1/10-settings-workspace.png) |

---

## 开发顺序与架构

- **数据层（`schema/` & `lib/db.mjs`）**：25 张规范化 SQLite 表，0 判读列；`lib/privacy.mjs` 的 `filterPublicRecords()` 负责看板摘要 / 复诊导出 / AI 对话草稿三出口私密隔离；支持 A/B 演示档案（`is_demo=1`）与「＋ 新建档案」（`is_demo=0`）并存。
- **前端工作台（`prototypes/v0.1/` → `public/`）**：9 大一级菜单 × 26 条叶子路由、250px 侧边栏、194px 3D 翻转指标卡、全期独立归一化一图秀、治疗事件 `<dialog id="dialog">` 表单真实 POST 落库。
- **DSH 宿主插件（`dsh/` & `src/client.js` → `lib/client.js`）**：`customFrame: true`（业务区 65% / 原生 AI 面板 35%），直接挂载宿主 `conversation` 元素（不使用 `h(conversation)`），`agent-draft` 草稿只填不自动发送。

## 本地验证与打包

```bash
npm test
npm run check
npm run probe:primer
npm run probe:page-view
node scripts/probe-kaposi-m2.mjs
npm pack
```

感谢小x宝社区与 DataElement 社区。
