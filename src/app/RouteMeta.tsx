import { useEffect } from 'react'

export function RouteMeta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} — Техновежа`
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [description, title])
  return null
}
