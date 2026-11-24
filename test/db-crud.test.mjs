import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import {
  openStore, closeStore, tableNames, seedDemoData,
  readBootstrap, createSubject, deleteSubject, addRecord, saveHospital,
} from '../lib/db.mjs'

test('openStore 建全 25 张卡波西肉瘤业务表且含 A/B 演示档案', () => {
  const db = openStore(':memory:')
  const tables = tableNames(db)
  assert.equal(tables.length, 25)
  assert.ok(tables.includes('ks_pathology'))
  assert.ok(tables.includes('art_immune_logs'))
  assert.ok(tables.includes('lesion_care_logs'))
  assert.ok(tables.includes('visceral_screening_logs'))

  const seeded = seedDemoData(db)
  assert.equal(seeded.skipped, false)
  assert.equal(seeded.profiles, 2)

  const b = readBootstrap(db)
  assert.equal(b.profiles.length, 2)
  assert.equal(b.METRIC_DEFS.length, 8)
  assert.equal(b.profiles[0].id, 'ks_a')
  assert.equal(b.profiles[1].id, 'ks_b')
  closeStore(db)
})

test('createSubject 写入 is_demo=0 真实档案且支持删除（演示档案不可删）', () => {
  const dir = mkdtempSync(join(tmpdir(), 'kaposi-db-'))
  try {
    const db = openStore(join(dir, 'test.sqlite'))
    seedDemoData(db)
    const created = createSubject(db, { name: '测试患者甲', ageYears: 48, meta: '经典型' })
    assert.equal(created.isDemo, false)
    assert.equal(created.records.length, 3)

    const cantDel = deleteSubject(db, 'ks_a')
    assert.equal(cantDel.deleted, null)

    const del = deleteSubject(db, created.profileKey)
    assert.equal(del.deleted, created.profileKey)
    assert.equal(del.records.length, 2)
    closeStore(db)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('addRecord 支持化验、治疗事件、病灶、腿围、内脏筛查、ART 与私密感受落库 SQLite', () => {
  const db = openStore(':memory:')
  seedDemoData(db)
  const created = createSubject(db, { name: '李明', meta: '随访' })
  const k = created.profileKey

  assert.equal(addRecord(db, { kind: 'lab', profileKey: k, payload: { metricKey: 'CD4_COUNT', date: '2026-11-20', value: 260, unit: 'cells/μL' } }).ok, true)
  assert.equal(addRecord(db, { kind: 'treatment', profileKey: k, payload: { startDate: '2026-11-21', courseKind: 'chemo', title: 'PLD 第 1 周期', regimenText: '20mg/m2' } }).ok, true)
  assert.equal(addRecord(db, { kind: 'lesion', profileKey: k, payload: { loggedOn: '2026-11-21', lesionCount: 4 } }).ok, true)
  assert.equal(addRecord(db, { kind: 'lymphedema', profileKey: k, payload: { measuredOn: '2026-11-21', maxDiffCm: 1.5 } }).ok, true)
  assert.equal(addRecord(db, { kind: 'visceral', profileKey: k, payload: { screenedOn: '2026-11-21', modality: '胸部CT', findingSummary: '未见异常' } }).ok, true)
  assert.equal(addRecord(db, { kind: 'art_immune', profileKey: k, payload: { loggedOn: '2026-11-21', regimenName: 'BIC/FTC/TAF' } }).ok, true)
  assert.equal(addRecord(db, { kind: 'feelings', profileKey: k, payload: { body: '担心皮肤斑块' }, private: true }).ok, true)
  assert.equal(saveHospital(db, { profileKey: k, name: '协和医院', dept: '感染科' }).ok, true)

  const b = readBootstrap(db)
  const p = b.profiles.find((x) => x.id === k)
  assert.equal(p.labs.length, 1)
  assert.equal(p.treatments.length, 1)
  assert.equal(p.lesionLogs.length, 1)
  assert.equal(p.lymphedemaLogs.length, 1)
  assert.equal(p.visceralLogs.length, 1)
  assert.equal(p.artImmuneLogs.length, 1)
  assert.equal(p.feelings.length, 1)
  assert.equal(p.feelings[0].private, true)
  assert.equal(p.hospitals.length, 1)
  closeStore(db)
})
