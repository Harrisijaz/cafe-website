import { useEffect, useState } from 'react'
import type { MenuItem } from '../data/menu'

const storageKey = 'verdant-cup-custom-menu-items'

function readStoredItems(): MenuItem[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const storedItems = window.localStorage.getItem(storageKey)
    return storedItems ? (JSON.parse(storedItems) as MenuItem[]) : []
  } catch {
    return []
  }
}

export function useCustomMenuItems() {
  const [customItems, setCustomItems] = useState<MenuItem[]>(readStoredItems)

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(customItems))
  }, [customItems])

  function addCustomItem(item: Omit<MenuItem, 'id'>) {
    setCustomItems((currentItems) => [
      ...currentItems,
      {
        ...item,
        id: Date.now(),
      },
    ])
  }

  return { customItems, addCustomItem }
}
