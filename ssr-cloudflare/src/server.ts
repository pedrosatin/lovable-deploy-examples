import serverEntry from '@tanstack/react-start/server-entry'

// Evita indexar os hosts públicos desta demo; ao copiar o exemplo, pode remover este bloco.
const NOINDEX_HOSTS = new Set([
  'demo-ssr-cf.pedrosatin.com',
  'demo-ssr-cf.satinp-dev.workers.dev',
])

export default {
  async fetch(request: Request): Promise<Response> {
    const response = await serverEntry.fetch(request)
    if (!NOINDEX_HOSTS.has(new URL(request.url).hostname)) {
      return response
    }
    const headers = new Headers(response.headers)
    headers.set('X-Robots-Tag', 'noindex')
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    })
  },
}
