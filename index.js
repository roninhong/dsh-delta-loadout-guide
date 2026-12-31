/**
 * Host half of the Delta Force loadout guide.
 *
 * It exposes only the fixed manual-refresh operation: reading the public
 * DerGame table, recalculating under the bundled catalog, and returning the
 * new snapshot. No credentials, arbitrary URLs, tools or profile settings
 * are involved. The page itself never fetches unless its update button is
 * clicked.
 */
import { createLoadoutService, LoadoutRefreshError, ROUTE_PATH } from './lib/refresh.mjs'

function sendJson(response, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload)
  response.writeHead(status, {
    'cache-control': 'no-store',
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'x-content-type-options': 'nosniff',
    ...extraHeaders,
  })
  response.end(body)
}

export function trustedManualRefresh(request) {
  if (request.headers['x-dsh-loadout-guide-action'] !== 'refresh') return false
  if (request.headers['sec-fetch-site'] === 'cross-site') return false
  const origin = request.headers.origin
  if (origin === 'null') return false
  if (typeof origin === 'string' && origin !== '') {
    try {
      const host = request.headers.host
      if (typeof host === 'string' && host !== '' && new URL(origin).host.toLowerCase() !== host.toLowerCase()) return false
    } catch {
      return false
    }
  }
  return true
}

export function apply(ctx) {
  ctx.inject(['webServer'], hostCtx => {
    const service = createLoadoutService()
    hostCtx.effect(() => hostCtx.webServer.register({
      kind: 'exact',
      path: ROUTE_PATH,
      handler: async (request, response) => {
        if (request.method === 'GET') {
          try {
            sendJson(response, 200, await service.state())
          } catch (error) {
            sendJson(response, 500, { ok: false, code: 'state-unreadable', error: '读取当前购买图失败，请重新打开插件页面。' })
          }
          return
        }
        if (request.method !== 'POST') {
          response.writeHead(405, { allow: 'GET, POST', 'cache-control': 'no-store' })
          response.end()
          return
        }
        if (!trustedManualRefresh(request)) {
          sendJson(response, 403, { ok: false, code: 'forbidden', error: '这个更新请求不是来自购买图页面的按钮，已拒绝。' })
          return
        }
        request.resume()
        try {
          sendJson(response, 200, await service.update())
        } catch (error) {
          const known = error instanceof LoadoutRefreshError
          const status = known && error.code === 'busy' ? 409 : known && error.code === 'source-unreachable' ? 502 : 500
          sendJson(response, status, { ok: false, code: known ? error.code : 'refresh-failed', error: known ? error.userMessage : '更新失败，已保留原数据。' })
        }
      },
    }), 'loadout guide: manual refresh route')
  })
}
