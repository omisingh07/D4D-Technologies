import { createContext, useContext } from 'react'

export interface RouterContextValue {
  pathname: string
  navigate: (to: string) => void
}

export const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
})

export function normalizePathname(rawPath: string): string {
  const [pathOnly] = rawPath.split('#')
  const trimmed = pathOnly.replace(/\/+$/, '')
  return trimmed || '/'
}

export function useRouter() {
  return useContext(RouterContext)
}
