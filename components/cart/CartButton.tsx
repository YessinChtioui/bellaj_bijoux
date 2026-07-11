'use client'

import { ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/lib/store'
import { useEffect, useState } from 'react'

export function CartButton() {
  const [mounted, setMounted] = useState(false)
  const { items, setIsCartOpen } = useCartStore()

  useEffect(() => setMounted(true), [])

  const itemCount = items.reduce((total, item) => total + item.quantity, 0)

  return (
    <Button variant="ghost" size="icon" className="relative" onClick={() => setIsCartOpen(true)}>
      <ShoppingBag className="h-5 w-5" />
      {mounted && itemCount > 0 && (
        <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center">
          {itemCount}
        </span>
      )}
    </Button>
  )
}
