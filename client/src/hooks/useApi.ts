import { useEffect, useState, useCallback, DependencyList } from 'react'
import { ApiError } from '../lib/api'

interface UseApiState<T> {
  data: T | null
  loading: boolean
  error: string | null
  refetch: () => void
}

/**
 * Generic data-fetching hook. Pass a fetcher that returns the API envelope
 * (e.g. `() => api.tailors.list({ q })`) and the deps that should re-run it.
 *
 * Handles loading/error state and is race-safe: if deps change (or the
 * component unmounts) before a request resolves, the stale result is ignored.
 */
export function useApi<T>(
  fetcher: () => Promise<{ data: T }>,
  deps: DependencyList
): UseApiState<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [nonce, setNonce] = useState(0)

  const refetch = useCallback(() => setNonce((n) => n + 1), [])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    fetcher()
      .then((res) => {
        if (!active) return
        setData(res.data)
      })
      .catch((err: unknown) => {
        if (!active) return
        const message =
          err instanceof ApiError
            ? err.message
            : 'Something went wrong loading this page.'
        setError(message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, nonce])

  return { data, loading, error, refetch }
}
