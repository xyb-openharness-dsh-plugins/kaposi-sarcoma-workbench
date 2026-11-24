# 开发计划（DEV-PLAN）· 小卡宝 KaposiPal

- **目标版本**：`0.1.0`
- **工作目录**：`/Users/qinxiaoqiang/Downloads/kaposi-sarcoma-workbench`
- **多智能体分工**：
  - **M0–M1 & M4 试验库（`ks-analyst`，已完成）**：
    1. 撰写 `scripts/fetch-kaposi-trials-2026.mjs`，从 ClinicalTrials.gov API v2 实采去重 191 条卡波西肉瘤临床试验快照（直接含 Kaposi 关键词 161 条、招募中 25 条、含中国中心 2 条），生成 `research/kaposi/` 四件套（`manifest.json`, `trials.jsonl`, `trials.sqlite`, `SUMMARY.md`）及 `research/trials-snapshot.json`，通过 `check-trial-snapshot.mjs` 校验。
    2. 补全 9 份卡波西肉瘤原创文档（`SPEC.md`, `DEV-REQUIREMENTS.md`, `DIFF-MATRIX.md`, `PATIENT-FLOW.md`, `SCENARIOS.md`, `USER-RESEARCH.md`, `INTERACTION-DESIGN.md`, `CLINICAL-DATA.md`, `DEV-PLAN.md`），注明 0 患者访谈 / 0 临床审核，0 他病种残留。
  - **M2–M5（`ks-builder`，下一棒）**：
    1. M2 Schema 与冻结合同：卡波西肉瘤专病业务表（0 判读列、`feelings_logs.is_private=1`）。
    2. M3 原型与 26 条叶子路由（`prototypes/v0.1/`）：9 大一级菜单 × 26 条叶子路由、250px 侧栏、A/B 双档案 + 新建档案、4 组 8 项 194px 3D 翻转卡、一图秀（`KS_PAIN_SKIN_GRADE` 离散散点不连线）、治疗历程创建弹窗、35 号 `.tc-score` 与健康人群/预防性疫苗硬排除、防挤压 CSS、私密三出口隔离。
    3. M4–M5 后端与单测（`dsh/`, `lib/`, `src/`, `public/`, `test/`）：`src/client.js` 直接渲染 `conversation`、`package.json` `check` 首项为 `node scripts/check-frontend-syntax.mjs .`、生成 `docs/shots/v0.1/` 10 张截图并打包 `xyb-community-kaposi-sarcoma-workbench-0.1.0.tgz`。
  - **M6（`ks-auditor`，独立验收）**：
    - 运行 `npm run check`、`npm run audit`、`dsh-wb-cli audit .`、三套真实无头浏览器探针与跨仓底本残留检查，全部绿灯后提请装机。
