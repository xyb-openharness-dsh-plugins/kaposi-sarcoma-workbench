/* 卡波西肉瘤（Kaposi Sarcoma · 小卡宝 KaposiPal · NCCN #47）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是患者/照护者视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * 卡波西肉瘤数据层红线（0 判读列）：
 *   A. 全库不设 diagnosis / risk_level / activity_score / grade / stage / staging /
 *      line_of_treatment / efficacy / response_status / mrd / relapse_score /
 *      severity_grade / day_index / prognosis / eligible / suitability 等判读列；
 *   B. ACTSG TIS 分期仅在 ks_pathology.documented_tis_text 原文照录，严禁系统推算；
 *   C. CD4+ 计数（200 cells/μL 阈值）与双下肢水肿腿围差（2.0 cm 阈值）仅存客观数值，对照提示在读时计算；
 *   D. 放疗及病灶皮肤分级仅记录客观层级（0-4 / 0-3），不替代医生分级；
 *   E. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   F. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与页面目录（4） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age_years     INTEGER,
  meta          TEXT,            -- 侧栏第二行（如 AIDS相关型 · T0 I1 S0 · ART 第 18 天）
  headline      TEXT,            -- 看板顶部客观事实摘要
  anchor_date   TEXT,            -- ART/化疗/放疗状态卡计算锚点（YYYY-MM-DD，无则 NULL）
  anchor_label  TEXT,            -- 如「ART 启动日」「末次化疗日」
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡键序
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS section_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  key         TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- immune_viral / lesion_edema / hematology_nutrition / marrow_symptom
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（数值平滑曲线） / discrete_node（分类自评只画节点不连线）
  change_mode   TEXT NOT NULL DEFAULT 'pct',   -- pct（检验类百分比） / abs（康复与评分绝对差值）
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联 CTCAE v5.0 条目（如 贫血 / 低白蛋白血症 / 白细胞减少），无则 NULL
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_group_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 二、核心化验与监测指标（1） ---------- */

/* 化验与监测时序：可比组 = care_phase + method + org + unit，不做跨组合并 */
CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD，未知则 NULL
  care_phase    TEXT,            -- 初诊基线 / ART启动期 / 系统化疗期 / 局部放疗期 / 随访维持期（仅分轨标签）
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本，与 value 可并存或二选一
  unit          TEXT,
  ref_low       REAL,            -- 本张化验单自带参考下限
  ref_high      REAL,            -- 本张化验单自带参考上限
  method        TEXT,            -- 流式细胞术 / PCR定量 / 病灶计数 / 卷尺四点位 / 血常规 / 自评记录
  org           TEXT,            -- 检验机构或「本人自录」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、卡波西肉瘤专属临床实体（7） ---------- */

/* 1. 卡波西肉瘤病理、HHV-8/KSHV 状态与 ACTSG TIS 原话照录 */
CREATE TABLE IF NOT EXISTS ks_pathology (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key            TEXT NOT NULL REFERENCES subjects(profile_key),
  specimen_date          TEXT,            -- 活检病理报告日期
  biopsy_site            TEXT NOT NULL,   -- 如 左小腿内侧紫红斑块 / 硬腭黏膜结节
  histology_text         TEXT NOT NULL,   -- 组织学描述原话（梭形细胞增生伴裂隙状血管腔及红细胞外渗）
  ks_subtype             TEXT,            -- classic / endemic / iatrogenic / aids_related / unknown
  hhv8_lana_status       TEXT,            -- positive / negative / not_tested
  hiv_serology_status    TEXT,            -- positive / negative / not_tested
  cd4_at_baseline        REAL,            -- 基线 CD4+ T 细胞计数（cells/μL）
  oral_involvement       TEXT,            -- 口腔受累原话（无 / 局限于硬腭 / 广泛口腔结节）
  visceral_status_text   TEXT,            -- 内脏受累原话（未见明确内脏受累 / 疑及胃肠道 / 肺部）
  documented_tis_text    TEXT,            -- 病历原话照录的 ACTSG TIS 分期（如 T0 I1 S0），工作台不推算
  pathology_org          TEXT,
  report_ref             TEXT,
  is_private             INTEGER NOT NULL DEFAULT 0,
  ver                    INTEGER NOT NULL DEFAULT 1,
  superseded_by          INTEGER,
  created_on             TEXT
);

/* 2. ART 抗病毒与免疫抑制调整日志 */
CREATE TABLE IF NOT EXISTS art_immune_logs (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key            TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on              TEXT NOT NULL,
  regimen_kind           TEXT NOT NULL,   -- art_start / art_switch / immunosuppressant_taper / mtor_switch
  regimen_name           TEXT NOT NULL,   -- 如 比克恩丙诺片(BIC/FTC/TAF) / 他克莫司减量换用西罗莫司
  cd4_snapshot           REAL,            -- 当期 CD4+（cells/μL）
  viral_load_text        TEXT,            -- 当期 HIV RNA 原话（如 <20 copies/mL / 42,000 copies/mL）
  iris_watch_note        TEXT,            -- 免疫重建炎性综合征（IRIS）客观观察记录
  prescriber_org         TEXT,
  note                   TEXT,
  is_private             INTEGER NOT NULL DEFAULT 0,
  ver                    INTEGER NOT NULL DEFAULT 1,
  superseded_by          INTEGER,
  created_on             TEXT
);

/* 3. 系统化疗、局部放疗、ART 与活检手术治疗周期（对应一图秀治疗泳道） */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- art / chemo / radio / targeted_immuno / surgery
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道，如 PLD 脂质体阿霉素）
  regimen_text     TEXT,              -- 完整方案原话（如 PLD 20mg/m2 q2-3w × 6周期）
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  total_dose_gy    REAL,              -- 局部放疗处方总剂量（Gy，如 24–30Gy）
  fractions        INTEGER,           -- 放疗分割次数
  cycle_count      INTEGER,           -- 化疗周期数
  concurrent_art   TEXT,              -- 同期抗病毒/免疫方案原话
  status_text      TEXT,              -- 已完成 / 进行中 / 计划中
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* 4. 双下肢水肿腿围差与弹力袜压力护理监测 */
CREATE TABLE IF NOT EXISTS lymphedema_measurements (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  measured_on           TEXT NOT NULL,
  affected_side         TEXT,          -- left / right / bilateral
  posture_protocol      TEXT NOT NULL, -- 测量体位与点位协议（同协议才可比）
  measurer              TEXT,          -- 本人 / 家属 / 专科护士
  thigh_mid_left_cm     REAL,          -- 髌骨上缘 10 cm（左）
  thigh_mid_right_cm    REAL,          -- 髌骨上缘 10 cm（右）
  calf_max_left_cm      REAL,          -- 髌骨下缘 10 cm / 小腿最粗处（左）
  calf_max_right_cm     REAL,          -- 髌骨下缘 10 cm / 小腿最粗处（右）
  ankle_left_cm         REAL,          -- 踝上最窄处（左）
  ankle_right_cm        REAL,          -- 踝上最窄处（右）
  max_diff_cm           REAL NOT NULL, -- 四点位左右最大绝对差值（cm）
  compression_garment   TEXT,          -- 压力袜使用情况（如 白天穿戴 II 级医用梯度压力袜）
  heaviness_nrs         INTEGER,       -- 下肢沉重/紧绷自评（0-10，NULL 未记录）
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* 5. 皮肤与黏膜病灶计数及护理日志 */
CREATE TABLE IF NOT EXISTS lesion_care_logs (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on         TEXT NOT NULL,
  lesion_count      INTEGER,           -- 可计数皮肤/黏膜病灶数
  dominant_sites    TEXT,              -- 主要分布部位（如 双小腿 / 足背 / 硬腭）
  morphology_text   TEXT,              -- 形态描述（紫红色斑片 / 融合斑块 / 结节伴少量渗液）
  ulceration_flag   INTEGER DEFAULT 0, -- 是否观察到破溃/渗血（0 否 / 1 是）
  pain_skin_level   INTEGER,           -- 病灶疼痛/破溃分级（0-3，离散节点）
  care_measure      TEXT,              -- 护理方式（避免摩擦 / 生理盐水湿敷 / 无菌敷料覆盖）
  note              TEXT,
  is_private        INTEGER NOT NULL DEFAULT 0,
  ver               INTEGER NOT NULL DEFAULT 1,
  superseded_by     INTEGER
);

/* 6. 内脏受累筛查日志（胃肠镜 / 胸部 CT / 支气管镜 / 便潜血） */
CREATE TABLE IF NOT EXISTS visceral_screening_logs (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  screened_on           TEXT NOT NULL,
  modality              TEXT NOT NULL, -- 胃肠镜 / 胸部CT / 支气管镜 / 大便潜血
  symptom_trigger       TEXT,          -- 检查缘由（黑便 / 咳嗽气促 / 基线分期评估 / 常规随访）
  finding_summary       TEXT NOT NULL, -- 报告客观描述原话
  org                   TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* 7. 局部放疗皮肤与疼痛护理日志 */
CREATE TABLE IF NOT EXISTS radiation_skin_logs (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on             TEXT NOT NULL,
  rt_fraction_no        INTEGER,       -- 放疗第几次（放疗后随访则为 NULL）
  skin_reaction_level   INTEGER,       -- 对照 CTCAE v5.0 皮肤反应 0-4（不作诊断）
  moist_desquamation    INTEGER DEFAULT 0, -- 是否存在湿性脱皮（0 否 / 1 是）
  location_area         TEXT,          -- 受累部位（小腿放疗野 / 足底 / 腹股沟）
  care_measure          TEXT,          -- 护理方式（温水轻洗 / 医嘱外用软膏 / 暴露透气）
  documented_by         TEXT,          -- 放疗科门诊记录 / 本人护理记录
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* ---------- 四、私密感受、复诊准备与临床试验（4） ---------- */

/* 私密与心理感受日志（缺省 is_private=1，强隔离） */
CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / body_image / stigma / family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 皮肤外观顾虑 / 免疫状态隐私 / 照护压力 / 复发担忧
  body          TEXT NOT NULL,
  author        TEXT,            -- 本人 / 家属
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* 复诊准备条目与问题清单 */
CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / reminder
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 CD4/腿围测量衍生）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

/* 临床试验匹配线索与本地收藏（无 eligible / suitability 列，pct 只在展示层计算） */
CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,          -- JSON 数组：逐条判据三态证据链
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

/* 患者/照护者看法（恒不为结论） */
CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（8） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- 病理报告 / 免疫分型与病毒载量 / 化疗小结 / 血常规生化 / 内镜与CT
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0, -- 核对采用才置 1；未采用不进事实层
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_pathology_profile ON ks_pathology(profile_key, specimen_date);
CREATE INDEX IF NOT EXISTS idx_art_profile ON art_immune_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_lymphedema_profile ON lymphedema_measurements(profile_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_lesion_profile ON lesion_care_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_visceral_profile ON visceral_screening_logs(profile_key, screened_on);
CREATE INDEX IF NOT EXISTS idx_rtskin_profile ON radiation_skin_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
