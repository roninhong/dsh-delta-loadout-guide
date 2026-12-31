#!/usr/bin/env node
/**
 * Rebuild the bundled Client snapshot from data/guide.json.
 * Uses Node built-ins only and paths relative to the package root.
 */
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { Script } from 'node:vm'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dataPath = path.join(root, 'data', 'guide.json')
const clientPath = path.join(root, 'client.js')
const START = '// __DSH_GUIDE_DATA_START__'
const END = '// __DSH_GUIDE_DATA_END__'
const ID_PATTERN = /^[a-z0-9][a-z0-9_-]*$/
const ISO_TIMESTAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/

class GuideDataError extends Error {
  constructor(message) {
    super(message)
    this.name = 'GuideDataError'
  }
}

function fail(where, message) {
  throw new GuideDataError(where + ': ' + message)
}

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function expectKeys(value, allowed, required, where) {
  if (!isRecord(value)) fail(where, 'must be a JSON object')
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) fail(where + '.' + key, 'unknown field')
  }
  for (const key of required) {
    if (!Object.prototype.hasOwnProperty.call(value, key)) fail(where + '.' + key, 'is required')
  }
}

function expectArray(value, where) {
  if (!Array.isArray(value)) fail(where, 'must be an array')
  return value
}

function text(value, where) {
  if (typeof value !== 'string' || value.trim() === '') fail(where, 'must be a non-empty string')
  return value.trim()
}

function identifier(value, where) {
  const id = text(value, where)
  if (!ID_PATTERN.test(id)) fail(where, 'must use lowercase letters, digits, hyphens or underscores, starting with a letter or digit')
  return id
}

function price(value, where) {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0) {
    fail(where, 'must be a non-negative safe integer in the currency unit')
  }
  return value
}

function timestamp(value, where) {
  const time = text(value, where)
  if (!ISO_TIMESTAMP.test(time) || Number.isNaN(Date.parse(time))) {
    fail(where, 'must be an ISO 8601 timestamp with a timezone, for example 2026-12-25T15:30:00+08:00')
  }
  return time
}

function httpUrl(value, where) {
  const url = text(value, where)
  let parsed
  try {
    parsed = new URL(url)
  } catch (error) {
    fail(where, 'must be an absolute HTTP(S) URL')
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    fail(where, 'must use http:// or https://')
  }
  return url
}

export function compileGuide(raw) {
  expectKeys(raw, ['schemaVersion', 'currencyLabel', 'modes'], ['schemaVersion', 'currencyLabel', 'modes'], 'guide')
  if (raw.schemaVersion !== 1) fail('guide.schemaVersion', 'must be 1')

  const currencyLabel = text(raw.currencyLabel, 'guide.currencyLabel')
  const rawModes = expectArray(raw.modes, 'guide.modes')
  const modeIds = new Set()

  const modes = rawModes.map((mode, modeIndex) => {
    const modeWhere = 'guide.modes[' + modeIndex + ']'
    expectKeys(mode, ['id', 'name', 'plans'], ['id', 'name', 'plans'], modeWhere)
    const id = identifier(mode.id, modeWhere + '.id')
    if (modeIds.has(id)) fail(modeWhere + '.id', 'duplicate mode id "' + id + '"')
    modeIds.add(id)
    const name = text(mode.name, modeWhere + '.name')
    const rawPlans = expectArray(mode.plans, modeWhere + '.plans')
    const planIds = new Set()

    const plans = rawPlans.map((plan, planIndex) => {
      const planWhere = modeWhere + '.plans[' + planIndex + ']'
      expectKeys(
        plan,
        ['id', 'target', 'updatedAt', 'priceSources', 'items'],
        ['id', 'target', 'updatedAt', 'priceSources', 'items'],
        planWhere,
      )
      const planId = identifier(plan.id, planWhere + '.id')
      if (planIds.has(planId)) fail(planWhere + '.id', 'duplicate plan id "' + planId + '" in mode "' + id + '"')
      planIds.add(planId)

      const target = text(plan.target, planWhere + '.target')
      const updatedAt = timestamp(plan.updatedAt, planWhere + '.updatedAt')
      const rawSources = expectArray(plan.priceSources, planWhere + '.priceSources')
      if (rawSources.length === 0) fail(planWhere + '.priceSources', 'must contain at least one price source')

      const priceSources = rawSources.map((source, sourceIndex) => {
        const sourceWhere = planWhere + '.priceSources[' + sourceIndex + ']'
        expectKeys(source, ['label', 'url'], ['label'], sourceWhere)
        const label = text(source.label, sourceWhere + '.label')
        if (Object.prototype.hasOwnProperty.call(source, 'url')) {
          return { label, url: httpUrl(source.url, sourceWhere + '.url') }
        }
        return { label }
      })

      const rawItems = expectArray(plan.items, planWhere + '.items')
      if (rawItems.length === 0) fail(planWhere + '.items', 'must contain at least one purchase step')

      let total = 0
      let totalReadiness = 0
      const items = rawItems.map((item, itemIndex) => {
        const itemWhere = planWhere + '.items[' + itemIndex + ']'
        expectKeys(item, ['name', 'readiness', 'price'], ['name', 'readiness', 'price'], itemWhere)
        const itemName = text(item.name, itemWhere + '.name')
        const itemPrice = price(item.price, itemWhere + '.price')
        const itemReadiness = price(item.readiness, itemWhere + '.readiness')
        total += itemPrice
        totalReadiness += itemReadiness
        if (!Number.isSafeInteger(total)) fail(planWhere + '.items', 'the computed total exceeds the safe integer range')
        if (!Number.isSafeInteger(totalReadiness)) fail(planWhere + '.items', 'the computed readiness total exceeds the safe integer range')
        return { name: itemName, readiness: itemReadiness, price: itemPrice, difference: itemReadiness - itemPrice }
      })

      // Totals and per-row differences are derived, never accepted from the data file.
      return { id: planId, target, updatedAt, priceSources, items, total, totalReadiness, totalDifference: totalReadiness - total }
    })

    return { id, name, plans }
  })

  return { schemaVersion: 1, currencyLabel, modes }
}

export function renderClient(client, compiled) {
  const start = client.indexOf(START)
  const end = client.indexOf(END, start + START.length)
  if (start < 0 || end < 0) {
    throw new Error('client.js is missing the generated data markers; restore the package copy of client.js before building')
  }
  if (client.indexOf(START, start + 1) >= 0 || client.indexOf(END, end + 1) >= 0) {
    throw new Error('client.js contains more than one generated data block; restore the package copy of client.js before building')
  }

  const pretty = JSON.stringify(compiled, null, 2).split('\n').join('\n    ')
  const block = START + '\n    const GUIDE = ' + pretty + ';\n    ' + END
  return client.slice(0, start) + block + client.slice(end + END.length)
}

async function main() {
  const [dataText, client] = await Promise.all([
    readFile(dataPath, 'utf8'),
    readFile(clientPath, 'utf8'),
  ])

  let raw
  try {
    raw = JSON.parse(dataText)
  } catch (error) {
    throw new GuideDataError('data/guide.json: invalid JSON (' + error.message + ')')
  }

  const compiled = compileGuide(raw)
  const next = renderClient(client, compiled)

  // Compile only: no browser global is evaluated and no plugin code runs here.
  new Script(next, { filename: clientPath })

  await writeFile(clientPath, next, 'utf8')

  const plans = compiled.modes.flatMap(mode => mode.plans)
  const steps = plans.reduce((count, plan) => count + plan.items.length, 0)
  console.log('Built client.js: ' + compiled.modes.length + ' modes, ' + plans.length + ' plans, ' + steps + ' purchase steps.')
  for (const mode of compiled.modes) {
    console.log('  ' + mode.name + ' (' + mode.id + '): ' + mode.plans.length + ' plans')
  }
  console.log('Totals are computed from items[].price and items[].readiness by this build; difference = readiness - price; updatedAt is the timestamp from data/guide.json.')
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    await main()
  } catch (error) {
    console.error(error instanceof GuideDataError ? 'Guide data error: ' + error.message : 'Build failed: ' + (error && error.message ? error.message : error))
    process.exitCode = 1
  }
}
