import { DurableObject } from 'cloudflare:workers'

/**
 * Lo único que este sitio necesita que no sea un fichero estático: recoger la
 * dirección de quien quiere comprar y todavía no puede, y contar las descargas de
 * la prueba.
 *
 * Todo lo demás lo sirve el binding de assets. `run_worker_first` en la
 * configuración es lo que hace que estas dos rutas lleguen hasta aquí.
 */

/** La descarga de la web. Las actualizaciones de la app bajan de /releases/, que no
 *  pasa por aquí, así que no se cuentan. */
const TRIAL_PATH = '/SuperMissionControl.dmg'

/** Un correo plausible. No se valida de verdad —eso solo lo hace enviarlo— pero
 *  para de golpe la basura y los envíos vacíos. */
const LOOKS_LIKE_EMAIL = /^[^@\s]+@[^@\s.]+\.[^@\s]{2,}$/

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)

    if (url.pathname === TRIAL_PATH) {
      const response = await env.ASSETS.fetch(request)
      // Contar va aparte y sin esperar: si falla, la descarga sale igual.
      if (response.status === 200 && isPersonDownloading(request)) {
        ctx.waitUntil(countDownload(env).catch((e) => console.error('downloads', e)))
      }
      return response
    }

    if (url.pathname !== '/api/notify') {
      return env.ASSETS.fetch(request)
    }
    if (request.method !== 'POST') {
      return json({ error: 'Use POST.' }, 405)
    }

    let email
    try {
      email = String((await request.json()).email || '').trim().toLowerCase()
    } catch {
      return json({ error: 'Send JSON with an email field.' }, 400)
    }

    // El límite corta una dirección absurda antes de guardarla; el formato corta
    // los envíos en blanco, que es lo que más llega cuando alguien pulsa dos veces.
    if (email.length > 254 || !LOOKS_LIKE_EMAIL.test(email)) {
      return json({ error: 'That does not look like an email address.' }, 400)
    }

    // La dirección **es** la clave, así que apuntarse dos veces no crea dos
    // entradas ni hace falta comprobar antes si ya estaba. El valor guarda cuándo
    // fue, que es lo único que hará falta el día que haya que escribirles.
    await env.NOTIFY.put(email, JSON.stringify({ at: new Date().toISOString() }))

    return json({ ok: true })
  },
}

/** Solo navegadores: fuera las comprobaciones con HEAD, los scripts y los robots que
 *  se identifican como tales. */
function isPersonDownloading(request) {
  const agent = request.headers.get('user-agent') || ''
  return (
    request.method === 'GET' &&
    agent.startsWith('Mozilla/') &&
    !/bot|crawl|spider|headless|preview/i.test(agent)
  )
}

async function countDownload(env) {
  const day = new Date().toISOString().slice(0, 10)
  const total = await env.DOWNLOADS.getByName('trial').add(day)
  // La copia en KV es para leerla: en el panel se ve como una lista de días.
  await env.NOTIFY.put(`downloads:${day}`, String(total))
}

/** El recuento de verdad. En KV a secas, dos descargas a la vez sumarían una. */
export class DownloadCounter extends DurableObject {
  async add(day) {
    const total = ((await this.ctx.storage.get(day)) ?? 0) + 1
    await this.ctx.storage.put(day, total)
    return total
  }
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  })
}
