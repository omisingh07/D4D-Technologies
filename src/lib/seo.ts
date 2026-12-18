import { useEffect } from 'react'

interface PageMetaOptions {
  title: string
  description: string
}

function setMetaContent(selector: string, content: string) {
  const element = document.querySelector(selector)
  if (element) {
    element.setAttribute('content', content)
  }
}

export function usePageMeta({ title, description }: PageMetaOptions) {
  useEffect(() => {
    document.title = title
    setMetaContent('meta[name="description"]', description)
    setMetaContent('meta[property="og:title"]', title)
    setMetaContent('meta[property="og:description"]', description)
    setMetaContent('meta[name="twitter:title"]', title)
    setMetaContent('meta[name="twitter:description"]', description)
  }, [title, description])
}
