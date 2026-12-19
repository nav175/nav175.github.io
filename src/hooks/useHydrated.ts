import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}
const client = () => true
const server = () => false

/** Match the static HTML on the first pass, then enable browser-dependent details. */
export function useHydrated() {
  return useSyncExternalStore(subscribe, client, server)
}
