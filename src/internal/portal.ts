import { createContext, useContext } from 'react'

// A host keeps portalled content inside a locally themed surface.
export const PortalHost = createContext<HTMLElement | null>(null)
export type PortalProps = { container?: HTMLElement }
export function usePortalHost(container?: HTMLElement) {
  const host = useContext(PortalHost)
  return container ?? host ?? undefined
}
