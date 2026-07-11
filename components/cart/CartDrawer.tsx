'use client'

import { useCartStore } from '@/lib/store'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button, buttonVariants } from '@/components/ui/button'
import { Minus, Plus, Trash2 } from 'lucide-react'
import Link from 'next/link'

export function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeItem } = useCartStore()

  const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0)

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="flex flex-col w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Your Cart ({items.length})</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-4">
              <p>Your cart is empty.</p>
              <Button variant="outline" onClick={() => setIsCartOpen(false)}>
                Continue Shopping
              </Button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={`${item.productId}-${item.variantId}`} className="flex gap-4 border-b pb-4">
                  <div className="w-20 h-20 bg-muted rounded-md shrink-0" />
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between">
                      <h4 className="font-medium text-sm">{item.name}</h4>
                      <button onClick={() => removeItem(item.productId, item.variantId)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-auto">${item.price.toFixed(2)}</p>
                    
                    <div className="flex items-center gap-3 mt-2">
                      <button 
                        disabled={item.quantity <= 1}
                        onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
                        className="p-1 rounded-md hover:bg-muted disabled:opacity-50"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
                        className="p-1 rounded-md hover:bg-muted"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="pt-6 border-t space-y-4">
            <div className="flex justify-between font-medium">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-muted-foreground text-center">Shipping and taxes calculated at checkout.</p>
            <Link href="/checkout" className={buttonVariants({ size: 'lg', className: 'w-full' })} onClick={() => setIsCartOpen(false)}>
              Checkout
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
