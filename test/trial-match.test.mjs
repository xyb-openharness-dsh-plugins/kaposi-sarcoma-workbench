import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, mkdtempSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { runInNewContext } from 'node:vm'
import { Workbench } from '../dsh/workbench.js'

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)))

function loadMatcher() {
  const src = readFileSync(join(ROOT, 'prototypes/v0.1/trial-match.js'), 'utf8')
  const box = { window: {} }
  box.globalThis = box.window
  runInNewContext(src, box)
  return box.window.KaposiTrialMatch
}

test('KaposiTrialMatch：卡波西肉瘤干预性含中国中心试验命中高档「字段都对得上」', () => {
  const M = loadMatcher()
  const trial = {
    title: 'The Effects of Sirolimus in Patients With Dilated Cardiomyopathy Infected With Kaposi Sarcoma-Associated Herpesvirus',
    rawStudyType: 'INTERVENTIONAL',
    overallStatus: 'RECRUITING',
    hasChinaSite: true,
    isKaposiSpecific: true,
  }
  const ev = M.items(trial, { type: 'interventional', region: 'china', subtype: 'all' })
  const sc = M.score(ev)
  assert.equal(sc.pct, 100)
  assert.equal(sc.tier, '字段都对得上')
  assert.equal(sc.unknown, 1) // 招募状态始终标待确认 '?'
})

test('KaposiTrialMatch：非卡波西肉瘤试验落入「硬性条件不满足」', () => {
  const M = loadMatcher()
  const trial = {
    title: 'Oral Capecitabine in Unresectable Colorectal Cancer',
    rawStudyType: 'INTERVENTIONAL',
    overallStatus: 'COMPLETED',
    hasChinaSite: false,
    isKaposiSpecific: false,
  }
  const ev = M.items(trial, { type: 'interventional', region: 'all', subtype: 'all' })
  const sc = M.score(ev)
  assert.equal(sc.tier, '硬性条件不满足')
  assert.equal(sc.pct, 0)
})

test('KaposiTrialMatch：可对照项不足 2 条不出百分数（pct === null）', () => {
  const M = loadMatcher()
  const sc = M.score([
    { state: '✓', hard: true },
    { state: '?', hard: false },
    { state: '?', hard: false },
  ])
  assert.equal(sc.pct, null)
  assert.equal(sc.tier, '需补充信息')
})

test('KaposiTrialMatch：待确认 "?" 不进入已对照分母', () => {
  const M = loadMatcher()
  const sc = M.score([
    { state: '✓', hard: true },
    { state: '✕', hard: false },
    { state: '?', hard: false },
  ])
  assert.equal(sc.m, 2)
  assert.equal(sc.ok, 1)
  assert.equal(sc.pct, 50)
  assert.equal(sc.tier, '部分对得上')
})

test('Workbench.trialMatch 真实读取 191 条卡波西肉瘤 SQLite 快照并支持关键词检索', () => {
  const dir = mkdtempSync(join(tmpdir(), 'kaposi-trials-'))
  try {
    const wb = new Workbench({ root: dir })
    wb.open()
    const all = wb.trialMatch('')
    assert.equal(all.available, true)
    assert.equal(all.total, 191)
    assert.ok(all.records.length > 0)

    const siro = wb.trialMatch('Sirolimus')
    assert.equal(siro.available, true)
    assert.ok(siro.records.some((r) => /sirolimus/i.test(r.fullTitle || r.title)))
    wb.close()
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('Workbench.trialMatch 返回诚实声明（未核实）', () => {
  const dir = mkdtempSync(join(tmpdir(), 'kaposi-trials2-'))
  try {
    const wb = new Workbench({ root: dir })
    wb.open()
    const res = wb.trialMatch('kaposi')
    assert.match(res.honestyNote, /未核实/)
    wb.close()
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('KaposiTrialMatch：健康人群 / 预防性疫苗试验判硬性条件不满足（pct: 0）', () => {
  const M = loadMatcher()
  const vaccine = {
    fullTitle: 'Phase 1 Safety and Immunogenicity of Prophylactic HHV-8 Vaccine in Healthy Volunteers',
    conditions: ['Kaposi Sarcoma', 'HHV-8 Infection'],
    studyType: 'INTERVENTIONAL',
    overallStatus: 'RECRUITING',
    hasChinaSite: true,
  }
  const s = M.score(M.items(vaccine, {}))
  assert.equal(s.pct, 0)
  assert.equal(s.tier, '硬性条件不满足')

  const therapeutic = {
    fullTitle: 'Therapeutic Immunotherapy for Patients With Kaposi Sarcoma',
    conditions: ['Kaposi Sarcoma'],
    studyType: 'INTERVENTIONAL',
    overallStatus: 'RECRUITING',
    hasChinaSite: true,
  }
  const s2 = M.score(M.items(therapeutic, {}))
  assert.notEqual(s2.tier, '硬性条件不满足')
})
