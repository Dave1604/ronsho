import crypto from 'crypto'

/**
 * Paystack (card + bank transfer, NGN). The secret key lives here on the server
 * only — it must never reach the client bundle.
 *
 * Without a key configured the checkout falls back to simulated mode so the
 * demo still runs end to end; see routes/orders.ts.
 */

const SECRET_KEY = process.env.PAYSTACK_SECRET_KEY || ''
const BASE_URL = 'https://api.paystack.co'

export const paystackEnabled = Boolean(SECRET_KEY)

interface InitializeResult {
  authorizationUrl: string
  accessCode: string
  reference: string
}

export interface VerifyResult {
  status: string
  amount: number
  paidAt: string | null
  channel: string | null
}

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${SECRET_KEY}`,
      'Content-Type': 'application/json',
    },
  })

  const body = (await res.json().catch(() => null)) as { status?: boolean; message?: string; data?: T } | null
  if (!res.ok || !body?.status) {
    throw new Error(body?.message || `Paystack request failed (${res.status})`)
  }
  return body.data as T
}

export async function initializeTransaction(params: {
  email: string
  amount: number
  reference: string
  callbackUrl: string
  metadata?: Record<string, unknown>
}): Promise<InitializeResult> {
  const data = await call<{ authorization_url: string; access_code: string; reference: string }>(
    '/transaction/initialize',
    {
      method: 'POST',
      body: JSON.stringify({
        email: params.email,
        // Paystack takes the smallest currency unit.
        amount: params.amount * 100,
        currency: 'NGN',
        reference: params.reference,
        callback_url: params.callbackUrl,
        metadata: params.metadata,
      }),
    }
  )

  return {
    authorizationUrl: data.authorization_url,
    accessCode: data.access_code,
    reference: data.reference,
  }
}

export async function verifyTransaction(reference: string): Promise<VerifyResult> {
  const data = await call<{ status: string; amount: number; paid_at: string | null; channel: string | null }>(
    `/transaction/verify/${encodeURIComponent(reference)}`
  )
  return {
    status: data.status,
    amount: Math.round(data.amount / 100),
    paidAt: data.paid_at,
    channel: data.channel,
  }
}

/** Paystack signs webhooks with HMAC SHA512 over the raw request body. */
export function isValidWebhookSignature(rawBody: Buffer, signature?: string): boolean {
  if (!SECRET_KEY || !signature) return false
  const expected = crypto.createHmac('sha512', SECRET_KEY).update(rawBody).digest('hex')
  if (expected.length !== signature.length) return false
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
}
