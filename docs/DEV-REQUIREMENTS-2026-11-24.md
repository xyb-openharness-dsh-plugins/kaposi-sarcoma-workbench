# 开发硬约束清单（DEV-REQUIREMENTS）· 小卡宝 KaposiPal

- **更新日期**：2026-11-24
- **诚实声明**：0 患者访谈 / 0 临床审核。所有硬约束均须能被自动化门禁脚本、单元测试或无头浏览器探针直接验证。

## 硬红线清单

1. **前端语法与声明门禁**
   - `package.json` 的 `check` 脚本第一项必须是 `node scripts/check-frontend-syntax.mjs .`。
   - `scripts/check-claim-guard.mjs` 在位且通过。
2. **原生 React 会话直挂**
   - `src/client.js` 必须直接渲染 `conversation`（严禁 `h(conversation)`），确保点击顶栏「AI 对话」按钮正常工作不报错。
3. **9 大一级菜单 × 26 条叶子路由 + 250px 侧栏**
   - 完整实现 9 个一级分组与 26 条叶子路由；390px 移动端视口下 0 横向溢出，0 `pageerror`。
4. **A/B 双演示档案 + 真实新建档案闭环**
   - 档案 A：刚确诊、记录较少（如经典型或初诊 AIDS 相关型待评估，仅少量基线记录）；
   - 档案 B：长期随访、指标丰富（多时间点 CD4+/病毒载量/病灶计数/腿围差与 ART+PLD 治疗历程）；
   - 支持「＋ 新建档案」真实写入 `is_demo=0` 记录并与演示档案共存切换。
5. **4 组 8 项 194px 3D 翻转指标卡 + 病情一图秀**
   - 8 项指标：`CD4_COUNT`, `VIRAL_LOAD_LOG`, `LESION_COUNT`, `LEG_EDEMA_DIFF`, `HB`, `ALB`, `WBC`, `KS_PAIN_SKIN_GRADE`（离散节点）。
   - 指标卡严格 194px 定高、支持 3D 翻转查看口径/来源。
   - 一图秀全期独立归一化，`smoothPath` 绘制三次贝塞尔样条；`KS_PAIN_SKIN_GRADE` 仅画离散散点、不连线；开关顶部治疗泳道时，数值曲线 `path[d]` 坐标 100% 保持不变。
6. **治疗历程创建与专科表单落库**
   - 治疗历程页顶部与底部均有 `data-action="add-treatment"`（「＋ 记录新治疗事件」）按钮，点击打开专科 `<dialog id="dialog">` 表单（支持 ART 抗病毒、免疫抑制剂调整、脂质体阿霉素/紫杉醇化疗、局部放疗），提交真实写入 SQLite。
7. **临床试验三要素 + 35 号 `.tc-score` 评分方块 + 健康人群/预防性疫苗排除**
   - 试验快照实采自 ClinicalTrials.gov API v2，存放于 `research/kaposi/`（`manifest.json`, `trials.jsonl`, `trials.sqlite`, `SUMMARY.md`）及 `research/trials-snapshot.json`。
   - `trial-match.js` 必须对健康志愿者（Healthy Volunteers）或预防性疫苗（Preventive Vaccine）试验执行硬性排除（`pct: 0`，原因「硬性条件不满足」），并在 `test/trial-match.test.mjs` 中写明断言。
8. **防挤压 CSS 与私密三出口隔离**
   - 工具栏与 `<select>` / `<input>` 施加 `min-width: 180px` 与 `flex-shrink: 0`。
   - `feelings_logs` 默认 `is_private=1`；看板摘要、脱敏导出预览、AI 对话草稿上下文三出口强制隔离私密内容。
9. **零底本残留与零禁用判读词**
   - 严禁出现任何其他病种或参考工作台词条；数据库 0 判读列；患者可见文案通过 `check-wording.mjs` 与 `check-derivative-leftovers.mjs`。
