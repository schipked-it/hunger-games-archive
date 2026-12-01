import { createContext, useContext } from 'react'

export interface DrawerApi {
  open: (tributeId: string) => void
}

export const DrawerContext = createContext<DrawerApi>({ open: () => {} })

export function useTributeDrawer(): DrawerApi {
  return useContext(DrawerContext)
}
