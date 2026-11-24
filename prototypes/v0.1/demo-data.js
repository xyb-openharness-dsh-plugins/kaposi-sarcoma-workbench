/* 小卡宝 KaposiPal · 唯一源合成演示数据（A 初诊记录少 / B 长期随访指标多）
 * 说明：全部为虚构合成示例，0 患者访谈 · 0 临床审核，仅用于演示工作台数据组织结构。
 */
;(function (global) {
  'use strict'

  var TODAY = '2026-11-24'

  var METRIC_GROUPS = [
    { key: 'immune_viral', title: '组 1 · 免疫与病毒监测', desc: 'CD4+ T 淋巴细胞计数与 HIV RNA 病毒载量（ACTSG I 分期客观参考）' },
    { key: 'lesion_edema', title: '组 2 · 皮肤病灶与水肿监测', desc: '可计数皮肤/黏膜病灶数与双下肢水肿腿围差（2.0 cm 提示线）' },
    { key: 'hematology_nutrition', title: '组 3 · 血象与营养储备', desc: '血红蛋白 Hb（排查胃肠道隐匿失血/化疗贫血）与血清白蛋白 Alb' },
    { key: 'marrow_symptom', title: '组 4 · 骨髓与症状分级', desc: '白细胞 WBC（化疗骨髓抑制监测）与病灶疼痛/破溃分级（离散节点）' }
  ]

  var METRIC_DEFS = [
    {
      key: 'CD4_COUNT',
      title: 'CD4+ T 淋巴细胞计数',
      shortTitle: 'CD4+ 计数',
      category: 'immune_viral',
      catTitle: '免疫与病毒监测',
      unit: 'cells/μL',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#7c2d5e',
      ctcaeTerm: 'CD4 淋巴细胞减少',
      refNote: '正常参考 500–1600 cells/μL；ACTSG 免疫状态对照线 200 cells/μL（解读归医生）'
    },
    {
      key: 'VIRAL_LOAD_LOG',
      title: 'HIV RNA 病毒载量（log10）',
      shortTitle: 'HIV 载量 log',
      category: 'immune_viral',
      catTitle: '免疫与病毒监测',
      unit: 'log10 cp/mL',
      decimals: 2,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#2d7d6b',
      ctcaeTerm: null,
      refNote: '检测下限 <1.30 log10（<20 copies/mL 病毒学抑制参考）'
    },
    {
      key: 'LESION_COUNT',
      title: '可计数皮肤/黏膜病灶数',
      shortTitle: '病灶计数',
      category: 'lesion_edema',
      catTitle: '皮肤病灶与水肿监测',
      unit: '处',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#9f3a72',
      ctcaeTerm: null,
      refNote: '同一体位与标尺计数对照；结节融合成片时需备注描述（解读归医生）'
    },
    {
      key: 'LEG_EDEMA_DIFF',
      title: '双下肢水肿腿围差',
      shortTitle: '下肢腿围差',
      category: 'lesion_edema',
      catTitle: '皮肤病灶与水肿监测',
      unit: 'cm',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#b36b12',
      ctcaeTerm: '淋巴水肿',
      refNote: '固定晨起仰卧位四点位测量；差值 ≥2.0 cm 提示显著水肿（NCCN/康复护理参考）'
    },
    {
      key: 'HB',
      title: '血红蛋白（Hb）',
      shortTitle: '血红蛋白 Hb',
      category: 'hematology_nutrition',
      catTitle: '血象与营养储备',
      unit: 'g/L',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#4f6b82',
      ctcaeTerm: '贫血（CTCAE v5.0）',
      refNote: '参考 120–160 g/L（男）/ 115–150 g/L（女）；<100 g/L 对应 CTCAE 2 级贫血参考'
    },
    {
      key: 'ALB',
      title: '血清白蛋白（Alb）',
      shortTitle: '白蛋白 Alb',
      category: 'hematology_nutrition',
      catTitle: '血象与营养储备',
      unit: 'g/L',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#3b82f6',
      ctcaeTerm: '低白蛋白血症（CTCAE v5.0）',
      refNote: '参考 35–55 g/L；<30 g/L 易加重下肢水肿并影响化疗耐受性评估'
    },
    {
      key: 'WBC',
      title: '白细胞计数（WBC）',
      shortTitle: '白细胞 WBC',
      category: 'marrow_symptom',
      catTitle: '骨髓与症状分级',
      unit: '×10⁹/L',
      decimals: 2,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#6b4c9a',
      ctcaeTerm: '白细胞减少（CTCAE v5.0）',
      refNote: '参考 3.5–9.5 ×10⁹/L；系统化疗（PLD/紫杉醇）前常规核对骨髓储备'
    },
    {
      key: 'KS_PAIN_SKIN_GRADE',
      title: '病灶疼痛/破溃皮肤分级',
      shortTitle: '疼痛/皮肤分级',
      category: 'marrow_symptom',
      catTitle: '骨髓与症状分级',
      unit: '级',
      decimals: 0,
      chartMode: 'discrete_node',
      changeMode: 'abs',
      color: '#d97706',
      ctcaeTerm: '皮肤疼痛/溃疡（自评 0–3）',
      refNote: '0 无痛无破溃 · 1 轻度胀痛 · 2 渗液/活动受限 · 3 明显溃疡或影响睡眠（一图秀仅画离散节点）'
    }
  ]

  var TRIAL_SNAPSHOT_META = {
    snapshotDate: '2026-11-24',
    total: 191,
    relevant: 161,
    recruiting: 25,
    chinaSiteCount: 2,
    source: 'ClinicalTrials.gov API v2',
    note: '仅展示快照与粗筛对账，登记状态未核实，以官方登记页与主诊医生为准'
  }

  var TRIAL_SAMPLES = [
    {
      nctId: 'NCT06236022',
      title: '西罗莫司（Sirolimus）用于合并 KSHV/HHV-8 感染的扩张型心肌病患者研究',
      fullTitle: 'The Effects of Sirolimus in Patients With Dilated Cardiomyopathy Infected With Kaposi Sarcoma-Associated Herpesvirus',
      conditions: ['Dilated Cardiomyopathy', "Kaposi's Sarcoma-Associated Herpesvirus Infection"],
      interventions: ['Sirolimus'],
      rawStudyType: 'INTERVENTIONAL',
      studyType: '干预性研究（INTERVENTIONAL）',
      overallStatus: 'RECRUITING',
      phases: ['PHASE2'],
      hasChinaSite: true,
      isKaposiSpecific: true,
      locations: ['中国研究中心（见快照）'],
      baselineSummary: '成人合并 KSHV/HHV-8 感染患者；需核实是否合并皮肤/内脏 KS 病灶入组口径。',
      criteriaSummary: '纳入：确诊 KSHV 感染且符合心脏功能评估标准；排除：对 mTOR 抑制剂禁忌或未控制感染。',
      outcomesSummary: '主要终点：心功能与病毒载量变化及安全性评估（快照未见最终结果公布）。'
    },
    {
      nctId: 'NCT07066982',
      title: 'CD146/HER2 靶向 CAR-T 序贯输注治疗晚期肉瘤（含卡波西肉瘤）',
      fullTitle: 'Sequential Infusion of CD146-Targeted and HER2-Targeted CAR T Cells in Patients With Advanced Sarcomas',
      conditions: ['Sarcoma', 'Sarcoma, Kaposi', 'Sarcoma, Soft Tissue', 'Sarcoma Metastatic'],
      interventions: ['CD146/HER2 CAR-T cells'],
      rawStudyType: 'INTERVENTIONAL',
      studyType: '干预性研究（INTERVENTIONAL）',
      overallStatus: 'RECRUITING',
      phases: ['PHASE1'],
      hasChinaSite: true,
      isKaposiSpecific: true,
      locations: ['中国研究中心（见快照）'],
      baselineSummary: '晚期或转移性肉瘤（适应症清单含 Kaposi Sarcoma），既往标准治疗失败或难治患者。',
      criteriaSummary: '纳入：组织学确诊肉瘤、CD146/HER2 表达评估及足够器官功能；排除：活动性未控制感染。',
      outcomesSummary: '主要终点：I 期剂量限制性毒性（DLT）与客观缓解率（ORR）评估（招募中，暂无结果）。'
    },
    {
      nctId: 'NCT04902443',
      title: '泊马度胺联合纳武利尤单抗治疗伴或不伴 HIV 的病毒相关性恶性肿瘤（含 KS）',
      fullTitle: 'Pomalidomide and Nivolumab in People With Virus-Associated Malignancies With or Without HIV',
      conditions: ['Viral Associated Malignancies', 'Kaposi Sarcoma', 'EBV/KSHV-associated Lymphomas'],
      interventions: ['Pomalidomide', 'Nivolumab'],
      rawStudyType: 'INTERVENTIONAL',
      studyType: '干预性研究（INTERVENTIONAL）',
      overallStatus: 'RECRUITING',
      phases: ['PHASE1'],
      hasChinaSite: false,
      isKaposiSpecific: true,
      locations: ['美国 NCI 多中心'],
      baselineSummary: 'HIV 阳性或阴性的 KSHV/EBV 相关肿瘤（含卡波西肉瘤）；HIV 阳性者需稳定接受 ART。',
      criteriaSummary: '纳入：病理确诊 KS，既往接受过至少一线系统治疗或复发难治；核对 CD4+ 与血象下限。',
      outcomesSummary: '主要终点：联合方案最大耐受剂量（MTD）与安全性；次要终点：客观缓解率。'
    },
    {
      nctId: 'NCT04303117',
      title: 'PDS01ADC 单药及联合 M7824 治疗晚期卡波西肉瘤',
      fullTitle: 'PDS01ADC Monotherapy and in Combination With M7824 in Advanced Kaposi Sarcoma',
      conditions: ['Kaposi Sarcoma'],
      interventions: ['PDS01ADC', 'M7824'],
      rawStudyType: 'INTERVENTIONAL',
      studyType: '干预性研究（INTERVENTIONAL）',
      overallStatus: 'RECRUITING',
      phases: ['PHASE1', 'PHASE2'],
      hasChinaSite: false,
      isKaposiSpecific: true,
      locations: ['美国 NIH 临床中心'],
      baselineSummary: '晚期皮肤/内脏卡波西肉瘤患者（HIV 阳性需 ART 控制，HIV 阴性亦可评估）。',
      criteriaSummary: '纳入：组织学确诊 KS、可评估皮肤或内脏病灶；排除：活动性自身免疫病或严重器官功能障碍。',
      outcomesSummary: '主要终点：I/II 期安全性与 KS 病灶缓解率（ACTG 标准，招募中）。'
    },
    {
      nctId: 'NCT00006518',
      title: 'HIV、KSHV 感染及卡波西肉瘤等病毒相关增殖性疾病的样本库随访研究',
      fullTitle: 'Specimen Collections From Participants With HIV Infection, KSHV Infection, Viral-Related Proliferative Disorders',
      conditions: ['HIV', "Kaposi's Sarcoma", 'Lymphomas', "Multicentric Castleman's Disease"],
      interventions: ['生物样本采集'],
      rawStudyType: 'OBSERVATIONAL',
      studyType: '观察性研究（OBSERVATIONAL）',
      overallStatus: 'RECRUITING',
      phases: [],
      hasChinaSite: false,
      isKaposiSpecific: true,
      locations: ['美国 NCI'],
      baselineSummary: '合并或不合并 HIV 的 KSHV 相关疾病及卡波西肉瘤患者纵向队列。',
      criteriaSummary: '纳入：确诊 HIV 或 KSHV 相关疾病（含 KS、MCD、PEL），同意提供外周血或组织样本。',
      outcomesSummary: '主要终点：KSHV 病毒学与免疫微环境特征长期观察（非治疗性干预）。'
    },
    {
      nctId: 'NCT03300830',
      title: 'HIV 及 KSHV 相关肿瘤（含卡波西肉瘤）分子特征分析研究',
      fullTitle: 'Molecular Characterization of Viral-associated Tumors, Tumors Occurring in the Setting of HIV',
      conditions: ['Human Immunodeficiency Virus', "Castleman's Disease", "Kaposi's Sarcoma"],
      interventions: ['分子特征检测'],
      rawStudyType: 'OBSERVATIONAL',
      studyType: '观察性研究（OBSERVATIONAL）',
      overallStatus: 'RECRUITING',
      phases: [],
      hasChinaSite: false,
      isKaposiSpecific: true,
      locations: ['美国'],
      baselineSummary: 'HIV 相关或 KSHV 相关性肿瘤患者组织与血液分子谱系研究。',
      criteriaSummary: '纳入：确诊卡波西肉瘤等病毒相关性肿瘤，具备可检测病理样本。',
      outcomesSummary: '主要终点：肿瘤基因组与病毒转录本特征分析（观察性研究）。'
    }
  ]

  var profiles = [
    {
      id: 'ks_a',
      name: '林志远',
      ageYears: 36,
      tag: 'AIDS 相关型 · T0 I1 S0 · ART 第 18 天（初诊）',
      headline: '初诊活检确诊 AIDS 相关型卡波西肉瘤（HHV-8 LANA+），已启动 BIC/FTC/TAF 抗病毒第 18 天，暂未行系统化疗。',
      anchorDate: '2026-11-06',
      anchorLabel: 'ART 启动日',
      actionPlan: '（医生病历原话）先行规范 ART 抗病毒治疗并密切监测 CD4+ 计数与皮肤病灶变化；4 周后皮肤科与感染科联合复诊，评估是否单靠免疫重建观察或加用局部治疗；注意警惕 IRIS 免疫重建炎性综合征（病灶短期红肿增大或新发水肿及时就诊）。',
      isDemo: true,
      pathology: {
        specimenDate: '2026-10-30',
        biopsySite: '左小腿前外侧紫红色斑块（1.2 cm × 0.9 cm）',
        histologyText: '真皮层见梭形细胞束状增生，伴裂隙状血管腔及红细胞外渗、含铁血黄素沉积，符合卡波西肉瘤斑块期改变',
        ksSubtype: 'aids_related',
        ksSubtypeLabel: 'AIDS 相关型（流行型）',
        hhv8LanaStatus: 'positive',
        hivSerologyStatus: 'positive',
        cd4AtBaseline: 142,
        oralInvolvement: '硬腭黏膜见 1 处直径约 4 mm 扁平紫红斑，无溃疡及出血',
        visceralStatusText: '大便潜血阴性，胸部平扫 CT 未见肺实质及胸膜异常结节',
        documentedTisText: 'T0 I1 S0（病历原话照录，局限于皮肤及少量口腔病灶，CD4+ < 200 cells/μL，无 B 症状）',
        pathologyOrg: '北京协和医院病理科',
        reportRef: 'PATH-KS-2026-1030'
      },
      artImmuneLogs: [
        {
          id: 'art-a1',
          loggedOn: '2026-11-06',
          regimenKind: 'art_start',
          regimenName: '比克恩丙诺片（BIC/FTC/TAF，每日 1 片）',
          cd4Snapshot: 142,
          viralLoadText: '48,500 copies/mL（4.69 log10）',
          irisWatchNote: '启动初期，嘱观察左小腿病灶是否出现发热、痛性红肿或新发下肢水肿',
          prescriberOrg: '感染与免疫门诊',
          note: '按时固定晚间服药，未漏服'
        }
      ],
      treatments: [
        {
          id: 'tr-a1',
          courseKind: 'art',
          title: '启动 BIC/FTC/TAF 抗病毒',
          regimenText: '比克恩丙诺片 1 片 qd，作为 AIDS 相关型 KS 基础抗病毒治疗',
          startDate: '2026-11-06',
          endDate: null,
          statusText: '进行中（第 18 天）',
          org: '感染科门诊',
          note: '无明显胃肠道不适'
        }
      ],
      labs: [
        { id: 'la-1', metricKey: 'CD4_COUNT', date: '2026-10-28', carePhase: '初诊基线', value: 142, unit: 'cells/μL', refLow: 500, refHigh: 1600, method: '流式细胞术', org: '检验科', note: '基线低于 200 阈值' },
        { id: 'la-2', metricKey: 'VIRAL_LOAD_LOG', date: '2026-10-28', carePhase: '初诊基线', value: 4.69, unit: 'log10 cp/mL', refLow: 0, refHigh: 1.3, method: 'PCR定量', org: '检验科', note: '48,500 copies/mL' },
        { id: 'la-3', metricKey: 'LESION_COUNT', date: '2026-11-06', carePhase: 'ART启动期', value: 5, unit: '处', method: '标尺体表计数', org: '本人与医生共同核对', note: '左小腿 3 处、右足背 1 处、硬腭 1 处' },
        { id: 'la-4', metricKey: 'LEG_EDEMA_DIFF', date: '2026-11-06', carePhase: 'ART启动期', value: 0.6, unit: 'cm', refLow: 0, refHigh: 2.0, method: '晨起仰卧位四点位', org: '本人自测', note: '暂无明显双下肢不对称水肿' },
        { id: 'la-5', metricKey: 'HB', date: '2026-10-28', carePhase: '初诊基线', value: 128, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '检验科' },
        { id: 'la-6', metricKey: 'ALB', date: '2026-10-28', carePhase: '初诊基线', value: 40.5, unit: 'g/L', refLow: 35, refHigh: 55, method: '肝功生化', org: '检验科' },
        { id: 'la-7', metricKey: 'WBC', date: '2026-10-28', carePhase: '初诊基线', value: 4.6, unit: '×10⁹/L', refLow: 3.5, refHigh: 9.5, method: '血常规', org: '检验科' },
        { id: 'la-8', metricKey: 'KS_PAIN_SKIN_GRADE', date: '2026-11-06', carePhase: 'ART启动期', value: 1, unit: '级', method: '自评记录', org: '本人自录', note: '穿长袜轻微摩擦感，无破溃' }
      ],
      lesionLogs: [
        { id: 'le-a1', loggedOn: '2026-11-06', lesionCount: 5, dominantSites: '左小腿前外侧、右足背、硬腭', morphologyText: '紫红色扁平斑块，表面干燥完整', ulcerationFlag: 0, painSkinLevel: 1, careMeasure: '宽松纯棉长袜，避免搔抓或挤压病灶' }
      ],
      lymphedemaLogs: [
        { id: 'ly-a1', measuredOn: '2026-11-06', affectedSide: 'left', postureProtocol: '晨起仰卧位四点位', measurer: '本人自测', thighMidL: 45.2, thighMidR: 44.8, calfMaxL: 36.4, calfMaxR: 35.8, ankleL: 22.1, ankleR: 21.8, maxDiffCm: 0.6, compressionGarment: '暂未穿戴压力袜', heavinessNrs: 1, note: '建立基线腿围档案' }
      ],
      visceralLogs: [
        { id: 'vs-a1', screenedOn: '2026-10-29', modality: '胸部CT + 大便潜血', symptomTrigger: '初诊基线内脏受累排查', findingSummary: '胸部 CT 未见肺门纵隔淋巴结肿大及肺内结节；大便潜血阴性。', org: '放射科/检验科' }
      ],
      radiationSkinLogs: [],
      meds: [
        { id: 'med-a1', name: '比克恩丙诺片（BIC/FTC/TAF）', schedule: '50/200/25 mg，每日 1 次口服', since: '2026-11-06', note: '固定每晚 21:00 服用' }
      ],
      visitPrep: [
        { id: 'vp-a1', itemKind: 'question', content: 'ART 启动满 4 周时，是否需要同时复查 CD4+ 计数与 HIV 病毒载量以评估 IRIS 风险？', sourceRef: 'ART 启动第 18 天', selectedForExport: true, addedOn: '2026-11-20', answered: false },
        { id: 'vp-a2', itemKind: 'question', content: '硬腭扁平紫红斑日常刷牙与进食温热食物需要注意什么？', sourceRef: '初诊口腔检查', selectedForExport: true, addedOn: '2026-11-21', answered: false }
      ],
      feelings: [
        { id: 'feel-a1', kind: 'feel', notedOn: '2026-11-08', topic: '初诊心理适应与隐私顾虑', body: '刚确诊时很担心别人看到小腿上的紫斑会问起病因，目前只告诉了直系亲属，希望复诊摘要里不要出现我的隐私顾虑。', author: '本人', private: true }
      ],
      reports: [
        { id: 'rep-a1', title: '左小腿皮肤活检病理报告', kind: '病理报告', reportedOn: '2026-10-30', sourceState: '原件已登记', keyFinding: '梭形细胞增生伴裂隙状血管腔，IHC: HHV-8(LANA)+、CD34+、D2-40+，符合卡波西肉瘤。', fullText: '送检左小腿皮肤组织，真皮浅中层可见不规则裂隙状血管腔及梭形细胞束，免疫组化 HHV-8(LANA) 核阳性，CD31(+)、CD34(+)、D2-40(+)。' }
      ],
      docs: [
        { id: 'doc-a1', name: '2026-10-30 病理活检原件.pdf', docType: '病理报告', docDate: '2026-10-30', state: '已核对' }
      ],
      hospitals: [
        { id: 'h-a1', name: '北京协和医院', dept: '感染内科 / 皮肤科', contact: '东单院区门诊楼 3 层', ver: 1 }
      ],
      savedTrials: ['NCT00006518']
    },
    {
      id: 'ks_b',
      name: '周建国',
      ageYears: 54,
      tag: 'AIDS 相关型 · T1 I1 S0 · PLD+局部放疗后 20 个月随访',
      headline: '伴双下肢淋巴水肿的 AIDS 相关型卡波西肉瘤长期随访：完成 ART + 6 周期 PLD 脂质体阿霉素及右小腿局部放疗（24Gy/12f），目前持续病毒学抑制、病灶消退稳定。',
      anchorDate: '2025-03-20',
      anchorLabel: '末次化疗/放疗完成日',
      actionPlan: '（医生病历原话）继续长期规律服用 ART 方案维持 HIV RNA <20 copies/mL；每 3 个月复查 CD4+ 计数、血常规与肝肾功；双下肢白天坚持穿戴 II 级医用梯度压力袜并每日自测腿围；若腿围差再升高 ≥2.5 cm 或出现黑便、新发破溃结节，提前返院评估。',
      isDemo: true,
      pathology: {
        specimenDate: '2024-06-18',
        biopsySite: '右小腿伸侧融合性紫红斑块伴瘤周水肿',
        histologyText: '真皮全层见成束梭形细胞伴血管裂隙与明显间质水肿，红细胞外渗显著，符合结节/斑块期卡波西肉瘤',
        ksSubtype: 'aids_related',
        ksSubtypeLabel: 'AIDS 相关型（流行型 · 伴瘤周水肿 T1）',
        hhv8LanaStatus: 'positive',
        hivSerologyStatus: 'positive',
        cd4AtBaseline: 86,
        oralInvolvement: '初诊时软腭见 2 处结节（治疗后已消退）',
        visceralStatusText: '2024-07 胃镜提示胃体散在 2 枚扁平紫红斑（活检证实黏膜受累），2025-09 复查胃镜已完全消退；胸部 CT 阴性',
        documentedTisText: 'T1 I1 S0（初诊病历原话照录：伴右下肢瘤周显著水肿及胃黏膜受累，基线 CD4+ 86 cells/μL）',
        pathologyOrg: '上海市公共卫生临床中心病理科',
        reportRef: 'PATH-KS-2024-0618'
      },
      artImmuneLogs: [
        {
          id: 'art-b1',
          loggedOn: '2024-06-25',
          regimenKind: 'art_start',
          regimenName: '多替拉韦/拉米夫定/替诺福韦（DTG + 3TC + TDF）',
          cd4Snapshot: 86,
          viralLoadText: '124,000 copies/mL（5.09 log10）',
          irisWatchNote: '启动 ART 同期因 T1 伴水肿及胃黏膜受累，2 周后联合系统化疗预防 IRIS 加重',
          prescriberOrg: '感染与肿瘤多学科门诊'
        },
        {
          id: 'art-b2',
          loggedOn: '2025-04-10',
          regimenKind: 'art_switch',
          regimenName: '换用比克恩丙诺片（BIC/FTC/TAF，单片简化）',
          cd4Snapshot: 245,
          viralLoadText: '<20 copies/mL（1.20 log10）',
          irisWatchNote: '病毒学持续抑制，CD4+ 越过 200 cells/μL 阈值',
          prescriberOrg: '感染与肿瘤多学科门诊'
        }
      ],
      treatments: [
        {
          id: 'tr-b1',
          courseKind: 'art',
          title: 'ART 抗病毒全程维持',
          regimenText: '2024-06 启动 DTG+3TC+TDF，2025-04 简化为 BIC/FTC/TAF 长期维持',
          startDate: '2024-06-25',
          endDate: null,
          statusText: '长期维持中',
          org: '感染科'
        },
        {
          id: 'tr-b2',
          courseKind: 'chemo',
          title: 'PLD 脂质体阿霉素 × 6 周期',
          regimenText: '聚乙二醇化脂质体阿霉素 20 mg/m² q3w × 6 周期，手足皮肤预防护理',
          startDate: '2024-07-10',
          endDate: '2024-11-18',
          cycleCount: 6,
          concurrentArt: '同期维持 ART 抗病毒',
          statusText: '已完成',
          org: '肿瘤内科'
        },
        {
          id: 'tr-b3',
          courseKind: 'radio',
          title: '右小腿残留斑块局部放疗',
          regimenText: '右小腿外侧残留疼痛性结节局部放疗 24 Gy / 12 f（2 Gy/f）',
          startDate: '2025-02-24',
          endDate: '2025-03-20',
          totalDoseGy: 24,
          fractions: 12,
          statusText: '已完成',
          org: '放疗科'
        }
      ],
      labs: [
        { id: 'lb-1', metricKey: 'CD4_COUNT', date: '2024-06-20', carePhase: '初诊基线', value: 86, unit: 'cells/μL', refLow: 500, refHigh: 1600, method: '流式细胞术', org: '检验科' },
        { id: 'lb-2', metricKey: 'CD4_COUNT', date: '2024-10-15', carePhase: '系统化疗期', value: 158, unit: 'cells/μL', refLow: 500, refHigh: 1600, method: '流式细胞术', org: '检验科' },
        { id: 'lb-3', metricKey: 'CD4_COUNT', date: '2025-03-25', carePhase: '局部放疗期', value: 232, unit: 'cells/μL', refLow: 500, refHigh: 1600, method: '流式细胞术', org: '检验科' },
        { id: 'lb-4', metricKey: 'CD4_COUNT', date: '2025-11-10', carePhase: '随访维持期', value: 318, unit: 'cells/μL', refLow: 500, refHigh: 1600, method: '流式细胞术', org: '检验科' },
        { id: 'lb-5', metricKey: 'CD4_COUNT', date: '2026-11-12', carePhase: '随访维持期', value: 386, unit: 'cells/μL', refLow: 500, refHigh: 1600, method: '流式细胞术', org: '检验科', note: '稳步回升 >200' },

        { id: 'lb-6', metricKey: 'VIRAL_LOAD_LOG', date: '2024-06-20', carePhase: '初诊基线', value: 5.09, unit: 'log10 cp/mL', refLow: 0, refHigh: 1.3, method: 'PCR定量', org: '检验科' },
        { id: 'lb-7', metricKey: 'VIRAL_LOAD_LOG', date: '2024-10-15', carePhase: '系统化疗期', value: 1.85, unit: 'log10 cp/mL', refLow: 0, refHigh: 1.3, method: 'PCR定量', org: '检验科' },
        { id: 'lb-8', metricKey: 'VIRAL_LOAD_LOG', date: '2025-03-25', carePhase: '局部放疗期', value: 1.20, unit: 'log10 cp/mL', refLow: 0, refHigh: 1.3, method: 'PCR定量', org: '检验科' },
        { id: 'lb-9', metricKey: 'VIRAL_LOAD_LOG', date: '2025-11-10', carePhase: '随访维持期', value: 1.20, unit: 'log10 cp/mL', refLow: 0, refHigh: 1.3, method: 'PCR定量', org: '检验科' },
        { id: 'lb-10', metricKey: 'VIRAL_LOAD_LOG', date: '2026-11-12', carePhase: '随访维持期', value: 1.20, unit: 'log10 cp/mL', refLow: 0, refHigh: 1.3, method: 'PCR定量', org: '检验科', note: '<20 cp/mL 持续抑制' },

        { id: 'lb-11', metricKey: 'LESION_COUNT', date: '2024-06-20', carePhase: '初诊基线', value: 24, unit: '处', method: '标尺体表计数', org: '门诊核对' },
        { id: 'lb-12', metricKey: 'LESION_COUNT', date: '2024-10-15', carePhase: '系统化疗期', value: 11, unit: '处', method: '标尺体表计数', org: '门诊核对' },
        { id: 'lb-13', metricKey: 'LESION_COUNT', date: '2025-03-25', carePhase: '局部放疗期', value: 4, unit: '处', method: '标尺体表计数', org: '门诊核对' },
        { id: 'lb-14', metricKey: 'LESION_COUNT', date: '2025-11-10', carePhase: '随访维持期', value: 2, unit: '处', method: '标尺体表计数', org: '本人自录' },
        { id: 'lb-15', metricKey: 'LESION_COUNT', date: '2026-11-12', carePhase: '随访维持期', value: 2, unit: '处', method: '标尺体表计数', org: '本人自录', note: '仅余右踝淡褐色色素沉着斑' },

        { id: 'lb-16', metricKey: 'LEG_EDEMA_DIFF', date: '2024-06-20', carePhase: '初诊基线', value: 3.4, unit: 'cm', refLow: 0, refHigh: 2.0, method: '晨起仰卧位四点位', org: '专科护士' },
        { id: 'lb-17', metricKey: 'LEG_EDEMA_DIFF', date: '2024-10-15', carePhase: '系统化疗期', value: 2.3, unit: 'cm', refLow: 0, refHigh: 2.0, method: '晨起仰卧位四点位', org: '本人自测' },
        { id: 'lb-18', metricKey: 'LEG_EDEMA_DIFF', date: '2025-03-25', carePhase: '局部放疗期', value: 1.8, unit: 'cm', refLow: 0, refHigh: 2.0, method: '晨起仰卧位四点位', org: '本人自测' },
        { id: 'lb-19', metricKey: 'LEG_EDEMA_DIFF', date: '2025-11-10', carePhase: '随访维持期', value: 1.4, unit: 'cm', refLow: 0, refHigh: 2.0, method: '晨起仰卧位四点位', org: '本人自测' },
        { id: 'lb-20', metricKey: 'LEG_EDEMA_DIFF', date: '2026-11-12', carePhase: '随访维持期', value: 1.3, unit: 'cm', refLow: 0, refHigh: 2.0, method: '晨起仰卧位四点位', org: '本人自测', note: '穿戴 II 级压力袜后稳定 <2.0 cm' },

        { id: 'lb-21', metricKey: 'HB', date: '2024-06-20', carePhase: '初诊基线', value: 102, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '检验科' },
        { id: 'lb-22', metricKey: 'HB', date: '2024-10-15', carePhase: '系统化疗期', value: 96, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '检验科', note: '化疗期轻中度贫血' },
        { id: 'lb-23', metricKey: 'HB', date: '2025-03-25', carePhase: '局部放疗期', value: 118, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '检验科' },
        { id: 'lb-24', metricKey: 'HB', date: '2026-11-12', carePhase: '随访维持期', value: 136, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '检验科' },

        { id: 'lb-25', metricKey: 'ALB', date: '2024-06-20', carePhase: '初诊基线', value: 31.2, unit: 'g/L', refLow: 35, refHigh: 55, method: '肝功生化', org: '检验科' },
        { id: 'lb-26', metricKey: 'ALB', date: '2024-10-15', carePhase: '系统化疗期', value: 34.5, unit: 'g/L', refLow: 35, refHigh: 55, method: '肝功生化', org: '检验科' },
        { id: 'lb-27', metricKey: 'ALB', date: '2025-03-25', carePhase: '局部放疗期', value: 38.8, unit: 'g/L', refLow: 35, refHigh: 55, method: '肝功生化', org: '检验科' },
        { id: 'lb-28', metricKey: 'ALB', date: '2026-11-12', carePhase: '随访维持期', value: 42.6, unit: 'g/L', refLow: 35, refHigh: 55, method: '肝功生化', org: '检验科' },

        { id: 'lb-29', metricKey: 'WBC', date: '2024-06-20', carePhase: '初诊基线', value: 4.10, unit: '×10⁹/L', refLow: 3.5, refHigh: 9.5, method: '血常规', org: '检验科' },
        { id: 'lb-30', metricKey: 'WBC', date: '2024-10-15', carePhase: '系统化疗期', value: 2.95, unit: '×10⁹/L', refLow: 3.5, refHigh: 9.5, method: '血常规', org: '检验科', note: 'PLD 第 4 周期前轻度白细胞下降' },
        { id: 'lb-31', metricKey: 'WBC', date: '2025-03-25', carePhase: '局部放疗期', value: 4.80, unit: '×10⁹/L', refLow: 3.5, refHigh: 9.5, method: '血常规', org: '检验科' },
        { id: 'lb-32', metricKey: 'WBC', date: '2026-11-12', carePhase: '随访维持期', value: 5.42, unit: '×10⁹/L', refLow: 3.5, refHigh: 9.5, method: '血常规', org: '检验科' },

        { id: 'lb-33', metricKey: 'KS_PAIN_SKIN_GRADE', date: '2024-06-20', carePhase: '初诊基线', value: 3, unit: '级', method: '自评记录', org: '本人自录', note: '右小腿结节破溃渗液伴夜间胀痛' },
        { id: 'lb-34', metricKey: 'KS_PAIN_SKIN_GRADE', date: '2024-10-15', carePhase: '系统化疗期', value: 2, unit: '级', method: '自评记录', org: '本人自录', note: '破溃收口，行走仍轻度紧绷' },
        { id: 'lb-35', metricKey: 'KS_PAIN_SKIN_GRADE', date: '2025-03-25', carePhase: '局部放疗期', value: 1, unit: '级', method: '自评记录', org: '本人自录', note: '放疗野轻度色素沉着与干燥' },
        { id: 'lb-36', metricKey: 'KS_PAIN_SKIN_GRADE', date: '2026-11-12', carePhase: '随访维持期', value: 0, unit: '级', method: '自评记录', org: '本人自录', note: '无痛无破溃' }
      ],
      lesionLogs: [
        { id: 'le-b1', loggedOn: '2024-06-20', lesionCount: 24, dominantSites: '右小腿、右足背、软腭', morphologyText: '融合性紫红斑块伴表面少量渗液', ulcerationFlag: 1, painSkinLevel: 3, careMeasure: '生理盐水湿敷 + 无菌敷料保护，避免负重久站' },
        { id: 'le-b2', loggedOn: '2026-11-12', lesionCount: 2, dominantSites: '右踝外侧', morphologyText: '平坦淡褐色陈旧色素斑，无结节隆起', ulcerationFlag: 0, painSkinLevel: 0, careMeasure: '每日温水清洁并涂抹无刺激保湿乳' }
      ],
      lymphedemaLogs: [
        { id: 'ly-b1', measuredOn: '2024-06-20', affectedSide: 'right', postureProtocol: '晨起仰卧位四点位', measurer: '专科护士', thighMidL: 44.0, thighMidR: 46.2, calfMaxL: 34.5, calfMaxR: 37.9, ankleL: 21.5, ankleR: 24.1, maxDiffCm: 3.4, compressionGarment: '渗液未愈暂未穿压力袜', heavinessNrs: 7 },
        { id: 'ly-b2', measuredOn: '2026-11-12', affectedSide: 'right', postureProtocol: '晨起仰卧位四点位', measurer: '本人自测', thighMidL: 44.2, thighMidR: 44.9, calfMaxL: 34.6, calfMaxR: 35.9, ankleL: 21.6, ankleR: 22.4, maxDiffCm: 1.3, compressionGarment: '白天穿戴 II 级医用梯度压力袜', heavinessNrs: 1 }
      ],
      visceralLogs: [
        { id: 'vs-b1', screenedOn: '2024-07-02', modality: '电子胃镜', symptomTrigger: '基线 Hb 102 g/L 排查消化道受累', findingSummary: '胃体下部见 2 枚直径 5–8 mm 紫红色扁平黏膜下斑块，活检证实 KS 胃黏膜受累。', org: '消化内镜中心' },
        { id: 'vs-b2', screenedOn: '2025-09-18', modality: '电子胃镜（复查）', symptomTrigger: '化疗与 ART 结束后复查', findingSummary: '原胃体紫红色病灶完全消退，黏膜光滑，未见活动性出血。', org: '消化内镜中心' }
      ],
      radiationSkinLogs: [
        { id: 'rs-b1', loggedOn: '2025-03-18', rtFractionNo: 11, skinReactionLevel: 1, moistDesquamation: 0, locationArea: '右小腿外侧放疗野', careMeasure: '温水轻洗，涂抹医嘱保湿凝胶，穿宽松棉裤', documentedBy: '放疗科门诊记录' },
        { id: 'rs-b2', loggedOn: '2025-04-02', rtFractionNo: null, skinReactionLevel: 0, moistDesquamation: 0, locationArea: '右小腿外侧', careMeasure: '放疗后 2 周红斑消退，仅遗留轻度色素沉着', documentedBy: '本人护理记录' }
      ],
      meds: [
        { id: 'med-b1', name: '比克恩丙诺片（BIC/FTC/TAF）', schedule: '50/200/25 mg，每日 1 次口服', since: '2025-04-10', note: '简化单片方案长期维持' }
      ],
      visitPrep: [
        { id: 'vp-b1', itemKind: 'question', content: '右小腿陈旧色素沉着斑已稳定 1 年余，下一次复查间隔能否由 3 个月调整为 6 个月？', sourceRef: '随访满 20 个月', selectedForExport: true, addedOn: '2026-11-15', answered: false },
        { id: 'vp-b2', itemKind: 'checklist', content: '带齐 2026-11-12 CD4+/病毒载量、血常规生化化验单及近 3 个月晨起腿围记录表', sourceRef: '常规复诊准备', selectedForExport: true, addedOn: '2026-11-15', answered: false }
      ],
      feelings: [
        { id: 'feel-b1', kind: 'feel', notedOn: '2026-11-14', topic: '长期随访中的社交顾虑', body: '夏天还是不敢穿短裤露出右踝的色素斑，和同事一起体检时也会提前把 HIV 相关用药单据收好，不想被问起。', author: '本人', private: true }
      ],
      reports: [
        { id: 'rep-b1', title: '2024-06 右小腿皮肤活检病理报告', kind: '病理报告', reportedOn: '2024-06-18', sourceState: '原件已登记', keyFinding: '梭形细胞增生伴血管裂隙及间质水肿，HHV-8(LANA) 阳性。', fullText: '送检右小腿紫红色斑块组织，真皮全层梭形细胞增生，HHV-8(LANA) 强阳性。' },
        { id: 'rep-b2', title: '2025-09 复查电子胃镜报告', kind: '内镜与CT', reportedOn: '2025-09-18', sourceState: '原件已登记', keyFinding: '原胃体紫红色病灶完全消退，未见新发黏膜下隆起。', fullText: '胃底、胃体及胃窦黏膜光滑，原 2024-07 见之 2 处紫红色扁平斑块完全消退。' }
      ],
      docs: [
        { id: 'doc-b1', name: '2024-06-18 病理报告.pdf', docType: '病理报告', docDate: '2024-06-18', state: '已核对' },
        { id: 'doc-b2', name: '2025-09-18 胃镜复查报告.pdf', docType: '内镜与CT', docDate: '2025-09-18', state: '已核对' }
      ],
      hospitals: [
        { id: 'h-b1', name: '上海市公共卫生临床中心', dept: '感染与免疫肿瘤科 / 放疗科', contact: '金山区漕廊公路 2901 号', ver: 1 }
      ],
      savedTrials: ['NCT04902443', 'NCT06236022']
    }
  ]

  global.DEMO_DATA = {
    TODAY: TODAY,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    TRIAL_SNAPSHOT_META: TRIAL_SNAPSHOT_META,
    TRIAL_SAMPLES: TRIAL_SAMPLES,
    profiles: profiles
  }
})(typeof window !== 'undefined' ? window : globalThis)
