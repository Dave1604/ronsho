/**
 * Typed client for the Ronsho API (server/ on :4000).
 *
 * This is the single place the front-end talks to the backend. Pages should
 * consume the `useApi` hook (hooks/useApi.ts) rather than calling fetch directly,
 * so loading/error/empty states are handled consistently.
 *
 * NOTE: intentionally dependency-free for now. When caching / pagination /
 * background refetch pain shows up, upgrade this layer to TanStack Query
 * (see PRODUCT_ROADMAP.md §4 Front-End).
 */
import type { Product, Tailor, Fabric } from '../types'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

/** Standard envelope the server wraps every response in. */
interface ApiEnvelope<T> {
  success: boolean
  data: T
  total?: number
  page?: number
  pageSize?: number
  message?: string
  error?: string
}

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function buildQuery(params?: object): string {
  if (!params) return ''
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '' && value !== null) {
      search.set(key, String(value))
    }
  }
  const qs = search.toString()
  return qs ? `?${qs}` : ''
}

async function request<T>(path: string, init?: RequestInit): Promise<ApiEnvelope<T>> {
  let res: Response
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...init,
    })
  } catch {
    // Network failure / server down — surface a friendly message.
    throw new ApiError('Could not reach the Ronsho server. Is it running?', 0)
  }

  let body: ApiEnvelope<T> | null = null
  try {
    body = (await res.json()) as ApiEnvelope<T>
  } catch {
    /* non-JSON response */
  }

  if (!res.ok || !body?.success) {
    throw new ApiError(body?.message || body?.error || `Request failed (${res.status})`, res.status)
  }
  return body
}

export interface ProductQuery {
  category?: string
  style?: string
  fabric?: string
  color?: string
  minPrice?: number
  maxPrice?: number
  sort?: string
  page?: number
  pageSize?: number
  q?: string
}

export interface TailorQuery {
  specialty?: string
  location?: string
  minRating?: number
  sort?: string
  page?: number
  pageSize?: number
  q?: string
}

export interface FabricQuery {
  material?: string
  gender?: string
  occasion?: string
  minPrice?: number
  maxPrice?: number
  sort?: string
  page?: number
  pageSize?: number
  q?: string
}

export interface CreateOrderInput {
  userId?: string
  items: { productId: string; quantity: number }[]
  deliveryMethod: string
  paymentMethod: string
  customer: {
    fullName: string
    phone: string
    email: string
    address: string
    city: string
    state: string
  }
}

export interface OrderSummary {
  reference: string
  status: string
  paymentStatus: string
  escrowStatus: string
  paymentMethod: string
  deliveryMethod: string
  subtotal: number
  deliveryFee: number
  total: number
  createdAt: string
  paidAt: string | null
  items: { name: string; imageUrl: string | null; unitPrice: number; quantity: number; lineTotal: number }[]
  /** Only present on create: 'paystack' redirects, 'simulated' settles immediately. */
  mode?: 'paystack' | 'simulated'
  checkoutUrl?: string
}

export const api = {
  products: {
    list: (params?: ProductQuery) =>
      request<Product[]>(`/api/products${buildQuery(params)}`),
    get: (id: string) => request<Product>(`/api/products/${id}`),
  },
  tailors: {
    list: (params?: TailorQuery) =>
      request<Tailor[]>(`/api/tailors${buildQuery(params)}`),
    get: (id: string) => request<Tailor>(`/api/tailors/${id}`),
  },
  fabrics: {
    list: (params?: FabricQuery) =>
      request<Fabric[]>(`/api/fabrics${buildQuery(params)}`),
    get: (id: string) => request<Fabric>(`/api/fabrics/${id}`),
  },
  search: {
    all: (q: string) => request<{ products: Product[]; tailors: Tailor[]; fabrics: Fabric[] }>(
      `/api/search${buildQuery({ q })}`
    ),
  },
  orders: {
    create: (input: CreateOrderInput) =>
      request<OrderSummary>('/api/orders', { method: 'POST', body: JSON.stringify(input) }),
    verify: (reference: string) => request<OrderSummary>(`/api/orders/verify/${reference}`),
  },
}
