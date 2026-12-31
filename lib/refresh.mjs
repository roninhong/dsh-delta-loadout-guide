/**
 * Manual refresh of the bundled loadout snapshot.
 *
 * The Client page never fetches by itself. Only a user click reaches this
 * Host-side service, which reads DerGame's public tabular API, recalculates
 * every plan under the bundled compatibility/container catalog, and replaces
 * data/guide.json + the small refresh report only after a complete result has
 * been validated. It deliberately does not rewrite client.js while the Host
 * is live: the page receives the new compiled guide in the POST response and
 * reads it again on the next open, so saving a refresh never triggers a
 * client-bundle HMR reset back to the conversation view.
 */
import { readFile, rename, writeFile, unlink } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { compileGuide } from '../tools/build.mjs'

export const ROUTE_PATH = '/dsh-delta-loadout-guide/api/guide'
const ENDPOINT = 'https://dergame.cn/api/Items/search'
const REQUEST_TIMEOUT_MS = 15000
const REQUEST_RETRY_DELAYS_MS = [450, 1100]
const REQUEST_CONCURRENCY = 3
const SHANGHAI_OFFSET_MS = 8 * 60 * 60 * 1000
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const TIER_SOURCE = { label: 'NTGame 战备门槛表（2026-11-09 核验）', url: 'https://ntgame.com/delta-force/beginner-guide/' }
const PRISON_TIER_SOURCE = { label: '九游/鹰眼 战备门槛攻略（2026-12-05）', url: 'https://www.9game.cn/sjzxd/12255365.html' }
const COMPAT_SOURCE = datasetVersion => ({ label: `DFTTK 配件兼容库（数据集 ${datasetVersion}）`, url: 'https://dfttk.com/' })
const ATT_LABEL = { muzzle: '枪口', barrel: '枪管', stock: '枪托', magazine: '弹匣', handguard: '护木', scope: '瞄具', foregrip: '前握把', rearGrip: '后握把', functional: '功能配件' }
const MODE_NAMES = { confidential: '机密', 'top-secret': '绝密' }

export class LoadoutRefreshError extends Error {
  constructor(code, userMessage, cause) {
    super(userMessage, cause ? { cause } : undefined)
    this.name = 'LoadoutRefreshError'
    this.code = code
    this.userMessage = userMessage
  }
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
const isInteger = value => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
const norm = value => String(value).replace(/（/g, '(').replace(/）/g, ')').replace(/\s+/g, '').replace(/[－—–]/g, '-').toLowerCase()

function shanghaiIso(iso) {
  return new Date(new Date(iso).getTime() + SHANGHAI_OFFSET_MS).toISOString().slice(0, 19) + '+08:00'
}

function shanghaiStamp(iso) {
  return new Date(new Date(iso).getTime() + SHANGHAI_OFFSET_MS).toISOString().slice(0, 19).replace('T', ' ')
}

function captureWindow(startIso, endIso) {
  const start = shanghaiStamp(startIso), end = shanghaiStamp(endIso)
  if (start === end) return start
  return start.slice(0, 10) === end.slice(0, 10) ? `${start.slice(0, 10)} ${start.slice(11)}–${end.slice(11)}` : `${start}–${end}`
}

function rowFromApi(item, group, category = null) {
  const price = isInteger(item?.value?.new) ? item.value.new : null
  const cv = isInteger(item?.combat_value) ? item.combat_value : null
  const grade = Number(item?.grade)
  return {
    id: String(item?.id ?? ''),
    name: typeof item?.name === 'string' ? item.name : '',
    group,
    grade: Number.isFinite(grade) ? grade : null,
    price,
    cv,
    category,
  }
}

function usableRow(row) {
  return row && row.id && row.name && isInteger(row.price) && isInteger(row.cv)
}

/**
 * Fetch only the rows capable of affecting the guide: four strong guns, the
 * fixed helmet, allowed containers and compatible attachments. The category
 * endpoints cap at 100 rows, so missing compatible parts are queried by name.
 */
export async function fetchLiveMarket(catalog, options = {}) {
  const fetchImpl = options.fetchImpl || globalThis.fetch
  const now = options.now || (() => new Date())
  const onProgress = options.onProgress || (() => {})
  if (typeof fetchImpl !== 'function') throw new LoadoutRefreshError('fetch-unavailable', '当前主机不支持联网请求，无法更新数据。')

  const startedAt = now().toISOString()
  async function query(label, body) {
    let lastError
    for (let attempt = 0; attempt <= REQUEST_RETRY_DELAYS_MS.length; attempt++) {
      try {
        const response = await fetchImpl(ENDPOINT, {
          method: 'POST',
          headers: {
            accept: 'application/json',
            'content-type': 'application/json; charset=utf-8',
            'user-agent': 'dsh-delta-loadout-guide/1.0.2',
          },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        })
        if (!response.ok) {
          const retryable = response.status === 429 || response.status >= 500
          const error = new Error(`${label}: HTTP ${response.status}`)
          error.retryable = retryable
          throw error
        }
        let json
        try {
          json = await response.json()
        } catch (cause) {
          const error = new Error(`${label}: 返回内容不是有效 JSON`, { cause })
          error.retryable = true
          throw error
        }
        if (!json || json.code !== 0 || !Array.isArray(json.data) || typeof json.updateTime !== 'string' || json.updateTime === '') {
          throw new LoadoutRefreshError('source-invalid', `行情表「${label}」格式异常，已保留原数据。`)
        }
        return json
      } catch (error) {
        if (error instanceof LoadoutRefreshError) throw error
        lastError = error
        if (error.retryable === false || attempt === REQUEST_RETRY_DELAYS_MS.length) break
        await sleep(REQUEST_RETRY_DELAYS_MS[attempt])
      }
    }
    throw new LoadoutRefreshError('source-unreachable', `无法获取 DerGame 的「${label}」行情（${lastError?.message || '网络错误'}），已保留原数据，可稍后重试。`, lastError)
  }

  const baseQueries = [
    { group: 'gun', label: '枪械', body: { type: ['枪械'] } },
    { group: 'helmet', label: '头盔', body: { type: ['头盔'] } },
    { group: 'chestRig', label: '胸挂', body: { type: ['胸挂'] } },
    { group: 'backpack', label: '背包', body: { type: ['背包'] } },
  ]
  const attachmentTasks = catalog.attachmentTypes.map(type => ({ label: type, body: { type: [type] } }))
  const tasks = [...baseQueries.map(task => ({ kind: 'base', ...task })), ...attachmentTasks.map(task => ({ kind: 'attachment', ...task }))]
  const totalFirst = tasks.length
  let completed = 0
  const progress = detail => onProgress({ phase: 'fetching', completed, total: totalFirst, detail })

  async function runPool(queue) {
    let cursor = 0
    let failure = null
    async function worker() {
      while (failure === null) {
        const index = cursor++
        if (index >= queue.length) return
        try {
          queue[index].result = await query(queue[index].label, queue[index].body)
          completed++
          progress('正在拉取 DerGame 行情')
        } catch (error) {
          failure = error
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(REQUEST_CONCURRENCY, queue.length) }, () => worker()))
    if (failure) throw failure
  }

  progress('正在拉取 DerGame 行情')
  await runPool(tasks)

  const sourceTimes = new Set()
  const rawRows = []
  const rowsById = new Map()
  const addRow = row => {
    if (!row.id || !row.name) return
    const existing = rowsById.get(row.id)
    if (existing) {
      if (!usableRow(existing) && usableRow(row)) Object.assign(existing, row)
      return
    }
    rowsById.set(row.id, row)
    rawRows.push(row)
  }
  for (const task of tasks) {
    sourceTimes.add(task.result.updateTime)
    if (task.kind === 'base') {
      for (const item of task.result.data) addRow(rowFromApi(item, task.group))
    }
  }
  const catalogAttachment = new Map(catalog.attachments.map(part => [part.id, part]))
  for (const task of tasks.filter(task => task.kind === 'attachment')) {
    for (const item of task.result.data) {
      const part = catalogAttachment.get(String(item?.id ?? ''))
      if (part) addRow(rowFromApi(item, 'attachment', part.category))
    }
  }

  // The category endpoints stop at 100 rows. Query only compatible catalog
  // parts absent from those responses (or returned without a usable quote).
  const missing = catalog.attachments.filter(part => !usableRow(rowsById.get(part.id)))
  const missingNames = [...new Set(missing.map(part => part.name))]
  const lookupTasks = missingNames.map(name => ({
    kind: 'lookup',
    label: name,
    body: { name },
    ids: new Set(missing.filter(part => part.name === name).map(part => part.id)),
  }))
  if (lookupTasks.length > 0) {
    completed = 0
    for (const task of lookupTasks) task.result = null
    // A fresh total keeps progress accurate while exact-name lookups run.
    onProgress({ phase: 'fetching', completed: 0, total: lookupTasks.length, detail: '补查超出分类上限的兼容配件' })
    let cursor = 0
    let failure = null
    let lookupDone = 0
    async function lookupWorker() {
      while (failure === null) {
        const index = cursor++
        if (index >= lookupTasks.length) return
        try {
          lookupTasks[index].result = await query(lookupTasks[index].label, lookupTasks[index].body)
          lookupDone++
          onProgress({ phase: 'fetching', completed: lookupDone, total: lookupTasks.length, detail: '补查超出分类上限的兼容配件' })
        } catch (error) {
          failure = error
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(REQUEST_CONCURRENCY, lookupTasks.length) }, () => lookupWorker()))
    if (failure) throw failure
    for (const task of lookupTasks) {
      sourceTimes.add(task.result.updateTime)
      for (const item of task.result.data) {
        const part = catalogAttachment.get(String(item?.id ?? ''))
        if (part && task.ids.has(part.id) && item.primary === '配件') addRow(rowFromApi(item, 'attachment', part.category))
      }
    }
  }

  if (sourceTimes.size !== 1) throw new LoadoutRefreshError('source-changed-during-read', 'DerGame 行情在拉取期间发生了更新，本轮未替换旧数据；请再点一次更新。')
  const retrievedAtEnd = now().toISOString()
  const rows = rawRows.filter(usableRow)
  for (const gun of catalog.strongGuns) if (!usableRow(rowsById.get(gun.id))) throw new LoadoutRefreshError('source-incomplete', `DerGame 行情缺少「${gun.name}」的价格或战备值，已保留原数据。`)
  if (!usableRow(rowsById.get(catalog.helmet.id))) throw new LoadoutRefreshError('source-incomplete', `DerGame 行情缺少「${catalog.helmet.name}」的价格或战备值，已保留原数据。`)
  return {
    source: 'DerGame 小Der数据报 · POST https://dergame.cn/api/Items/search（表格式 API 响应）',
    sourceUrl: 'https://dergame.cn/',
    retrievedAtStart: startedAt,
    retrievedAtEnd,
    sourceUpdatedAt: [...sourceTimes][0],
    rows,
    catalogAttachments: catalog.attachments.length,
    catalogAttachmentsQuoted: catalog.attachments.filter(part => usableRow(rowsById.get(part.id))).length,
    exactNameLookups: lookupTasks.length,
    queries: tasks.length + lookupTasks.length,
  }
}

function pareto(points) {
  const byCost = new Map()
  for (const point of points) {
    const old = byCost.get(point.price)
    if (!old || point.cv > old.cv || (point.cv === old.cv && point.parts.length < old.parts.length)) byCost.set(point.price, point)
  }
  const sorted = [...byCost.values()].sort((a, b) => a.price - b.price || b.cv - a.cv)
  const out = []
  let maxCv = -1
  for (const point of sorted) if (point.cv > maxCv) { out.push(point); maxCv = point.cv }
  return out
}

function combine(a, b) {
  const out = []
  for (const x of a) for (const y of b) out.push({ price: x.price + y.price, cv: x.cv + y.cv, parts: [...x.parts, ...y.parts] })
  return pareto(out)
}

/** Recalculate the same single-gun, low-cost + maximum-practical-carry plans. */
export function buildGuideFromMarket(catalog, market) {
  const rows = market.rows
  const byId = new Map(rows.map(row => [row.id, row]))
  const strongGuns = catalog.strongGuns.map(gun => {
    const row = byId.get(gun.id)
    if (!usableRow(row) || row.group !== 'gun') throw new LoadoutRefreshError('source-incomplete', `DerGame 行情缺少「${gun.name}」的有效报价，已保留原数据。`)
    return { ...row, name: gun.name }
  })
  const helmetRow = byId.get(catalog.helmet.id)
  if (!usableRow(helmetRow)) throw new LoadoutRefreshError('source-incomplete', `DerGame 行情缺少「${catalog.helmet.name}」的有效报价，已保留原数据。`)
  const baseHelmet = { cat: 'helmet', id: catalog.helmet.id, name: helmetRow.name, price: helmetRow.price, cv: helmetRow.cv, tableId: helmetRow.id }

  const categories = catalog.attachmentCategories
  const categoryById = new Map(rows.filter(row => row.group === 'attachment').map(row => [row.id, row.category]))
  const gunFrontiers = new Map()
  for (const gun of strongGuns) {
    const basePart = { cat: 'gun', id: gun.id, name: gun.name, price: gun.price, cv: gun.cv, tableId: gun.id }
    let frontier = [{ price: gun.price, cv: gun.cv, parts: [basePart] }]
    for (const category of categories) {
      const options = [{ price: 0, cv: 0, parts: [] }]
      for (const row of rows) {
        if (row.group !== 'attachment' || row.category !== category) continue
        const part = catalog.attachments.find(candidate => candidate.id === row.id)
        if (!part?.weaponIds.includes(gun.id)) continue
        options.push({ price: row.price, cv: row.cv, parts: [{ cat: category, id: row.id, name: row.name, price: row.price, cv: row.cv, tableId: row.id }] })
      }
      frontier = combine(frontier, pareto(options))
    }
    gunFrontiers.set(gun.name, frontier)
  }

  const allowedContainers = new Map(catalog.allowedContainers.map(container => [norm(container.name), container]))
  const goodPacks = new Set(catalog.practicalBackpackNames)
  const gearRows = (group, grades) => rows
    .filter(row => row.group === group && grades.includes(row.grade) && (group !== 'backpack' || goodPacks.has(row.name)))
    .map(row => {
      const meta = allowedContainers.get(norm(row.name))
      if (!meta || meta.type !== group || !Number.isSafeInteger(meta.capacity)) return null
      return {
        price: row.price,
        cv: row.cv,
        capacity: meta.capacity,
        mods: meta.mods,
        parts: [{ cat: group, id: row.id, name: row.name, price: row.price, cv: row.cv, capacity: meta.capacity, mods: meta.mods, tableId: row.id }],
      }
    })
    .filter(Boolean)
  const chests = gearRows('chestRig', [4])
  const packs = gearRows('backpack', [3, 4])
  if (chests.length === 0 || packs.length === 0) throw new LoadoutRefreshError('source-incomplete', 'DerGame 行情缺少合规胸挂或实用背包的有效报价，已保留原数据。')
  const gearPairs = []
  for (const chest of chests) for (const pack of packs) gearPairs.push({ price: chest.price + pack.price, cv: chest.cv + pack.cv, capacity: chest.capacity + pack.capacity, parts: [...chest.parts, ...pack.parts] })

  const priceSource = { label: `DerGame 价格表（API 表格式响应，抓取 ${captureWindow(market.retrievedAtStart, market.retrievedAtEnd)}）`, url: 'https://dergame.cn/' }
  const cvSource = { label: `DerGame 战备估值（源自报更新 ${market.sourceUpdatedAt}）`, url: 'https://dergame.cn/' }
  const compatSource = COMPAT_SOURCE(catalog.compatibilityDataset)
  const updatedAt = shanghaiIso(market.retrievedAtEnd)
  const modes = new Map([['confidential', { id: 'confidential', name: '机密', plans: [] }], ['top-secret', { id: 'top-secret', name: '绝密', plans: [] }]])
  const summaries = []
  const frontiers = {}

  for (const spec of catalog.thresholds) {
    const byCap = new Map()
    for (const [gunName, frontier] of gunFrontiers) {
      for (const gf of frontier) for (const gp of gearPairs) {
        const totalCv = gf.cv + gp.cv + baseHelmet.cv
        if (totalCv < spec.floor) continue
        const candidate = { price: gf.price + gp.price + baseHelmet.price, cv: totalCv, capacity: gp.capacity, gun: gunName, buffer: totalCv - spec.threshold, parts: [baseHelmet, ...gp.parts, ...gf.parts] }
        const old = byCap.get(candidate.capacity)
        if (!old || candidate.price < old.price || (candidate.price === old.price && candidate.cv > old.cv)) byCap.set(candidate.capacity, candidate)
      }
    }
    const points = [...byCap.values()].sort((a, b) => a.price - b.price || b.capacity - a.capacity || b.cv - a.cv)
    const frontier = []
    let maxCapacity = -1
    for (const point of points) if (point.capacity > maxCapacity) { frontier.push(point); maxCapacity = point.capacity }
    if (frontier.length === 0) throw new LoadoutRefreshError('no-feasible-plan', `${MODE_NAMES[spec.mode]} ${spec.threshold.toLocaleString('en-US')} 档没有找到达标方案，已保留原数据。`)
    frontiers[String(spec.threshold)] = frontier.map(point => ({ price: point.price, cv: point.cv, buffer: point.buffer, capacity: point.capacity, gun: point.gun }))
    for (const variant of [{ key: 'save', title: '省钱', point: frontier[0] }, { key: 'carry', title: '多带出', point: frontier[frontier.length - 1] }]) {
      const planId = `${spec.mode}-${spec.threshold}-${variant.key}`
      const plan = variant.point
      const weaponParts = plan.parts.filter(part => part.cat === 'gun' || categories.includes(part.cat))
      const helmet = plan.parts.find(part => part.cat === 'helmet')
      const chest = plan.parts.find(part => part.cat === 'chestRig')
      const backpack = plan.parts.find(part => part.cat === 'backpack')
      if (!weaponParts.some(part => part.cat === 'gun') || !helmet || !chest || !backpack || plan.parts.some(part => part.cat === 'armor')) throw new LoadoutRefreshError('policy-check-failed', '重算结果不符合当前购买约束，已保留原数据。')
      if (variant.key === 'carry' && plan.capacity !== 45) throw new LoadoutRefreshError('policy-check-failed', '多带出方案未达到当前 45 格上限，已保留原数据。')
      const ordered = [...weaponParts, helmet, chest, backpack]
      const items = ordered.map(part => {
        let prefix, notes = ''
        if (part.cat === 'gun') prefix = '主武器'
        else if (categories.includes(part.cat)) prefix = `主武器配件·${ATT_LABEL[part.cat]}`
        else if (part.cat === 'helmet') { prefix = '头盔'; notes = ' · 听力 +10%' }
        else if (part.cat === 'chestRig' || part.cat === 'backpack') { prefix = part.cat === 'chestRig' ? '胸挂' : '背包'; notes = ` · ${part.capacity}格${part.mods.length ? '（' + part.mods.join('，') + '）' : ''}` }
        else throw new LoadoutRefreshError('policy-check-failed', '重算结果含有未知物品类别，已保留原数据。')
        return { name: `${prefix}｜${part.name}${notes}`, readiness: part.cv, price: part.price }
      })
      const cost = items.reduce((sum, item) => sum + item.price, 0)
      const totalCv = ordered.reduce((sum, part) => sum + part.cv, 0)
      if (cost !== plan.price || totalCv !== plan.cv) throw new LoadoutRefreshError('calculation-check-failed', '重算合计不一致，已保留原数据。')
      const target = `${MODE_NAMES[spec.mode]}·${spec.short}｜${spec.threshold.toLocaleString('en-US')} · ${variant.title} → ${plan.cv.toLocaleString('en-US')}战备·${plan.capacity}格`
      const sources = [priceSource, cvSource, spec.threshold === 780000 ? PRISON_TIER_SOURCE : TIER_SOURCE]
      const attachmentCount = weaponParts.filter(part => categories.includes(part.cat)).length
      if (attachmentCount > 0) sources.push(compatSource)
      modes.get(spec.mode).plans.push({ id: planId, target, updatedAt, priceSources: sources, items })
      summaries.push({ planId, mode: spec.mode, threshold: spec.threshold, variant: variant.key, cost, cv: totalCv, difference: totalCv - cost, buffer: totalCv - spec.threshold, capacity: plan.capacity, gun: weaponParts.find(part => part.cat === 'gun').name, attachments: attachmentCount, steps: items.length })
    }
  }

  const rawGuide = { schemaVersion: 1, currencyLabel: '哈夫币', modes: [...modes.values()] }
  const compiledGuide = compileGuide(rawGuide)
  const planCount = summaries.length
  const stepCount = summaries.reduce((sum, plan) => sum + plan.steps, 0)
  if (compiledGuide.modes.length !== 2 || planCount !== 10 || stepCount !== 81) throw new LoadoutRefreshError('calculation-check-failed', '重算后的方案结构不完整，已保留原数据。')
  return {
    rawGuide,
    compiledGuide,
    report: {
      schemaVersion: 1,
      trigger: 'manual-button',
      startedAt: market.retrievedAtStart,
      completedAt: market.retrievedAtEnd,
      updatedAt,
      sourceUpdatedAt: market.sourceUpdatedAt,
      source: market.source,
      sourceUrl: market.sourceUrl,
      queries: market.queries,
      exactNameLookups: market.exactNameLookups,
      catalogAttachments: market.catalogAttachments,
      catalogAttachmentsQuoted: market.catalogAttachmentsQuoted,
      marketRows: market.rows.length,
      compatibilityDataset: catalog.compatibilityDataset,
      plans: planCount,
      steps: stepCount,
      summaries,
      frontiers,
    },
  }
}

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'))
}

async function replaceAtomically(entries) {
  const staged = []
  try {
    for (const [target, text] of entries) {
      const temp = `${target}.tmp-${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2)}`
      await writeFile(temp, text, 'utf8')
      staged.push([temp, target])
    }
    for (const [temp, target] of staged) await rename(temp, target)
  } finally {
    for (const [temp] of staged) await unlink(temp).catch(() => {})
  }
}

/**
 * One Host instance owns at most one active refresh. A success replaces the
 * guide, compiled snapshot and refresh report; any failure leaves all three
 * files untouched and the previous plans visible.
 */
export function createLoadoutService(options = {}) {
  const root = options.root || ROOT
  const fetchImpl = options.fetchImpl || globalThis.fetch
  const now = options.now || (() => new Date())
  const guidePath = path.join(root, 'data', 'guide.json')
  const catalogPath = path.join(root, 'data', 'catalog.json')
  const statePath = path.join(root, 'data', 'refresh-state.json')
  let guidePromise = null
  let active = null
  let lastRefresh = null
  let refreshStateLoaded = false

  async function loadGuide() {
    return compileGuide(await readJson(guidePath))
  }
  async function getGuide() {
    if (!guidePromise) guidePromise = loadGuide()
    try { return await guidePromise } catch (error) { guidePromise = null; throw error }
  }
  async function loadRefreshState() {
    if (refreshStateLoaded) return
    refreshStateLoaded = true
    try { lastRefresh = (await readJson(statePath)).lastRefresh || null } catch (error) { if (error.code !== 'ENOENT') lastRefresh = null }
  }
  async function state() {
    await loadRefreshState()
    const guide = await getGuide()
    return { ok: true, guide, updating: Boolean(active), progress: active ? { ...active } : null, lastRefresh }
  }
  async function update() {
    if (active) throw new LoadoutRefreshError('busy', '正在更新行情，请稍候。')
    const startedAt = now().toISOString()
    active = { startedAt, phase: 'starting', completed: 0, total: 0, detail: '准备更新' }
    const progress = value => { if (active) Object.assign(active, value) }
    try {
      const catalog = await readJson(catalogPath)
      progress({ phase: 'fetching', detail: '正在拉取 DerGame 行情' })
      const market = await fetchLiveMarket(catalog, { fetchImpl, now, onProgress: progress })
      progress({ phase: 'calculating', detail: '正在重算购买方案' })
      const result = buildGuideFromMarket(catalog, market)
      progress({ phase: 'saving', detail: '正在保存更新' })
      const report = {
        ...result.report,
        startedAt,
        completedAt: now().toISOString(),
      }
      const stateText = JSON.stringify({ schemaVersion: 1, lastRefresh: report }, null, 2) + '\n'
      await replaceAtomically([
        [guidePath, JSON.stringify(result.rawGuide, null, 2) + '\n'],
        [statePath, stateText],
      ])
      guidePromise = Promise.resolve(result.compiledGuide)
      lastRefresh = report
      refreshStateLoaded = true
      return { ok: true, guide: result.compiledGuide, updating: false, progress: null, lastRefresh }
    } catch (error) {
      if (error instanceof LoadoutRefreshError) throw error
      throw new LoadoutRefreshError('refresh-failed', `更新失败：${error?.message || '未知错误'}。已保留原数据。`, error)
    } finally {
      active = null
    }
  }
  return { state, update }
}
