import { useEffect, useState } from 'react'

export const resourcesUrl = import.meta.env.VITE_API_URL + '/api/resources'

export function useFetch(url) {
  const [result, setResult] = useState(null)
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error('Request failed (' + response.status + ')')
        const data = await response.json()
        if (!controller.signal.aborted) setResult({ url, data, error: null })
      } catch (error) {
        if (!controller.signal.aborted) setResult({ url, data: null, error: error.message })
      }
    }
    load()
    return () => controller.abort()
  }, [url])
  if (result?.url !== url) return { loading: true, data: null, error: null }
  return { ...result, loading: false }
}
