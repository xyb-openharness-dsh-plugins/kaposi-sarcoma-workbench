/* 36 号 · 疾病概要（卡波西肉瘤 Kaposi Sarcoma · 小卡宝 KaposiPal · NCCN #47）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: '卡波西肉瘤（Kaposi Sarcoma · ICD-10: C46）',
  brand: '小卡宝 KaposiPal',
  updated: '2026-11-24',
  disclaimer: '本概要基于公开医学指南与本地整理资料撰写（当前 0 患者访谈 · 0 临床审核），仅供背景认知与复诊沟通准备，不构成诊断或个体化治疗选择。',
  sections: [
    {
      id: 'definition',
      title: '1. 定义',
      intro: '卡波西肉瘤（KS）是由人类疱疹病毒 8 型（HHV-8 / KSHV）感染驱动的血管与淋巴内皮增殖性肿瘤，临床可分为经典型、地方型、医源性免疫抑制相关型与 AIDS 相关型四类。',
      points: [
        '病理特征：真皮或黏膜可见梭形细胞增生、裂隙状血管腔及红细胞外渗，免疫组化 HHV-8（LANA）核阳性、CD31/CD34/D2-40 阳性。',
        '四型临床背景：① 经典型多见于中老年下肢远端；② 地方型见于非洲部分地区；③ 医源性见于器官移植或免疫抑制剂使用后；④ AIDS 相关型与 HIV 合并免疫缺陷密切相关，CD4+ T 细胞计数与 HIV RNA 病毒载量是随访核心背景指标。',
        '分期原话照录：AIDS 相关型常用 ACTG（ACTSG）TIS 分期（T 肿瘤与水肿/内脏范围、I 免疫状态 CD4+ 200 阈值、S 全身症状与 KPS），本工作台仅照录医生病历原文，绝不推算分期。'
      ],
      sources: [
        {
          org: 'NCCN Clinical Practice Guidelines in Oncology',
          doc: 'Kaposi Sarcoma (NCCN #47)',
          version: '公开指南条目',
          original: false,
          secondaryUrl: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1442',
          note: '官方入口（需注册访问原件）'
        },
        {
          org: 'National Cancer Institute (NCI PDQ)',
          doc: 'Kaposi Sarcoma Treatment (PDQ) — Patient & Health Professional',
          version: '2025–2026',
          original: false,
          secondaryUrl: 'https://www.cancer.gov/types/soft-tissue-sarcoma/patient/kaposi-treatment-pdq',
          note: '公开科普与临床分型参考'
        }
      ]
    },
    {
      id: 'evidence',
      title: '2. 医学资料规范和指南情况',
      intro: '本工作台仅对照公开权威指南整理客观字段结构，明确标注来源与原件取得状态，所有数值解读与治疗决策均归主诊医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件状态', '本台的用途'],
        rows: [
          ['NCCN', 'Kaposi Sarcoma Guidelines (#47)', '公开条目', { url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1442', kind: 'hub', text: '官方入口（需自行注册）↗', note: 'NCCN 临床版需在官网注册登录后阅读，本台未随包分发原件' }, '对齐四型分类、ACTSG TIS 原话、ART/系统治疗与随访重点'],
          ['ACTG / ACTSG', 'AIDS-Related KS TIS Staging Criteria', '经典标准', { nolink: true, text: '公开文献口径已核', note: '对齐 T0/T1、I0/I1（CD4+ 200 阈值）、S0/S1 原话结构' }, '明确 CD4+ 200 cells/μL 与 T0/T1 口径，仅照录医生原话'],
          ['NCI CTCAE', 'Common Terminology Criteria for Adverse Events', 'v5.0', { url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf', kind: 'pdf', text: '官方 PDF 原件 ↗' }, '血红蛋白、白蛋白、白细胞与局部放疗皮肤反应客观分级对照'],
          ['ClinicalTrials.gov', 'API v2 离线快照', '2026-11-24', { url: 'https://clinicaltrials.gov/search?cond=Kaposi%20Sarcoma', kind: 'hub', text: '官方检索入口（已实采 191 条）↗', note: '官方检索入口，本台未取得全部方案全文原件，仅保存离线快照供粗筛对账' }, '展示研究三要素与粗筛符合度（登记状态未核实）']
        ]
      },
      sources: [
        {
          org: 'NCCN',
          doc: 'Kaposi Sarcoma Guidelines (#47)',
          version: '官方入口',
          entry: true,
          url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1442',
          note: 'NCCN 官网目录入口（需注册）'
        },
        {
          org: 'NCI / CTEP',
          doc: 'Common Terminology Criteria for Adverse Events (CTCAE) v5.0',
          version: '2017-11-27',
          original: true,
          kind: 'pdf',
          url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf'
        }
      ]
    },
    {
      id: 'landscape',
      title: '3. 临床关注与临床研究格局',
      ordering: { mode: 'source-order', sourceUrl: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1442', rationale: '按 NCCN #47 指南与临床研究常见关注维度顺序呈现，不作疗效或推荐排序。' },
      sources: [
        {
          org: 'NCCN',
          doc: 'Kaposi Sarcoma Guidelines (#47)',
          version: '官方入口',
          entry: true,
          url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1442',
          note: 'NCCN 官网目录入口（需注册）'
        }
      ],
      intro: '据 2026-11-24 从 ClinicalTrials.gov API v2 实采去重的 191 条卡波西肉瘤相关登记研究（其中直接含 Kaposi 词条 161 条、RECRUITING 招募中 25 条、含中国研究中心 2 条）：',
      points: [
        '基础免疫重建与免疫抑制调整：AIDS 相关型以规范 ART 抗病毒治疗为基础；医源性移植相关型常评估免疫抑制剂减量或换用西罗莫司（mTOR 抑制剂，如 NCT06236022）。',
        '系统治疗与免疫靶向：脂质体阿霉素（PLD）、紫杉醇等经典化疗，以及泊马度胺联合 PD-1 抑制剂（如 NCT04902443）、靶向偶联药物（NCT04303117）及肉瘤细胞治疗（NCT07066982）。',
        '红线排除：健康人群与预防性疫苗试验在本台粗筛中一律判「硬性条件不满足」（pct: 0），不误导已确诊患者。',
        '免责出口：以上仅陈述公开研究与治疗格局概览，不代表任何一项适合你；具体治疗方案与试验入排需要问你的医生。'
      ]
    },
    {
      id: 'trend',
      title: '4. 随访管理趋势与本台定位',
      intro: '卡波西肉瘤日益被视为需要长期免疫、皮肤病灶与水肿综合管理的慢性肿瘤，多学科协作（感染科、肿瘤科、皮肤科、放疗科、康复护理）是核心模式。',
      points: [
        '4 组 8 项核心指标：CD4+ 计数、HIV RNA 病毒载量（log10）、可计数皮肤/黏膜病灶数、双下肢水肿腿围差（2.0 cm 提示线）、血红蛋白 Hb、白蛋白 Alb、白细胞 WBC 与病灶疼痛/破溃皮肤分级（离散节点）。',
        '内脏筛查与专护：关注胃肠道隐匿出血（大便潜血/胃镜）与肺部症状（胸部 CT），配合下肢梯度压力袜护理。',
        '本机优先与私密三出口隔离：所有数据仅存本机 SQLite，私密记录在看板摘要、复诊导出与 AI 对话草稿三处代码级隔离。'
      ],
      sources: [
        {
          org: 'National Cancer Institute (NCI PDQ)',
          doc: 'Kaposi Sarcoma Treatment (PDQ)',
          version: '2025–2026',
          original: false,
          secondaryUrl: 'https://www.cancer.gov/types/soft-tissue-sarcoma/patient/kaposi-treatment-pdq',
          note: '公开患者教育与随访管理参考'
        }
      ]
    }
  ]
}
