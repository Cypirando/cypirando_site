/**
 * Vercel Function: POST /api/contact
 *
 * Sends the contact form to your inbox through Resend (https://resend.com).
 * Environment variables (Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY      required
 *   CONTACT_TO_EMAIL    optional, defaults to the address below
 *   CONTACT_FROM_EMAIL  optional, defaults to Resend's test sender. That sender can only
 *                       deliver to the email of your Resend account; verify your own
 *                       domain in Resend to send from e.g. "Portfolio <contato@cypirando.com.br>".
 */

const DEFAULT_TO = 'fabiocypriano@gmail.com'
const DEFAULT_FROM = 'Portfolio <onboarding@resend.dev>'

const LIMITS = { name: 100, email: 254, message: 5000, minMessage: 10 } as const
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface ContactPayload {
  name: string
  email: string
  message: string
  /** Honeypot: hidden field that real visitors leave empty. */
  company?: string
}

function json(status: number, body: Record<string, unknown>): Response {
  return Response.json(body, { status })
}

function field(data: Record<string, unknown>, key: string): string {
  const value = data[key]
  return typeof value === 'string' ? value.trim() : ''
}

function parse(data: unknown): ContactPayload | null {
  if (!data || typeof data !== 'object') return null
  const record = data as Record<string, unknown>
  const payload: ContactPayload = {
    name: field(record, 'name'),
    email: field(record, 'email'),
    message: field(record, 'message'),
    company: field(record, 'company'),
  }
  const valid =
    payload.name.length > 0 &&
    payload.name.length <= LIMITS.name &&
    payload.email.length <= LIMITS.email &&
    EMAIL_RE.test(payload.email) &&
    payload.message.length >= LIMITS.minMessage &&
    payload.message.length <= LIMITS.message
  return valid ? payload : null
}

export async function POST(request: Request): Promise<Response> {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return json(400, { error: 'invalid_json' })
  }

  const payload = parse(body)
  if (!payload) return json(400, { error: 'invalid_fields' })

  // Bots fill every field. Pretend it worked and drop the message.
  if (payload.company) return json(200, { ok: true })

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('contact: RESEND_API_KEY is not set')
    return json(500, { error: 'not_configured' })
  }

  const name = payload.name.replace(/[\r\n]+/g, ' ')
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
      to: [process.env.CONTACT_TO_EMAIL || DEFAULT_TO],
      reply_to: payload.email,
      subject: `Portfolio contact from ${name}`,
      text: `Name: ${name}\nEmail: ${payload.email}\n\n${payload.message}`,
    }),
  })

  if (!res.ok) {
    console.error('contact: Resend responded', res.status, await res.text())
    return json(502, { error: 'send_failed' })
  }

  return json(200, { ok: true })
}
