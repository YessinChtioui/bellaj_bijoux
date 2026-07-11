'use client'

import { useCartStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState, useTransition, useEffect } from 'react'
import { createOrderAction } from '@/lib/actions/checkout'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore()
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0)

  if (mounted && items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-heading font-bold mb-4">Your cart is empty</h1>
        <Button onClick={() => router.push('/')}>Return to Shop</Button>
      </div>
    )
  }

  function onSubmit(formData: FormData) {
    startTransition(async () => {
      setError(null)
      const data = {
        email: formData.get('email') as string,
        name: formData.get('name') as string,
        address: formData.get('address') as string,
        items: items.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price
        }))
      }
      
      const result = await createOrderAction(data)
      
      if (result.error) {
        setError(result.error)
      } else {
        clearCart()
        router.push(`/checkout/success?orderId=${result.orderId}`)
      }
    })
  }

  if (!mounted) return null

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-heading font-bold mb-8">Checkout</h1>
      
      <div className="flex flex-col md:flex-row gap-12">
        <div className="flex-1 order-2 md:order-1">
          <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
          <form action={onSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">Full Name</label>
              <Input id="name" name="name" type="text" required />
            </div>
            <div>
              <label htmlFor="address" className="block text-sm font-medium mb-1">Address</label>
              <Input id="address" name="address" type="text" required />
            </div>
            
            {error && <p className="text-sm text-destructive">{error}</p>}
            
            <Button size="lg" className="w-full mt-6" type="submit" disabled={isPending}>
              {isPending ? 'Processing...' : `Pay $${subtotal.toFixed(2)}`}
            </Button>
          </form>
        </div>
        
        <div className="w-full md:w-1/3 order-1 md:order-2 bg-muted/50 p-6 rounded-lg h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <ul className="space-y-4 mb-6 border-b pb-6">
            {items.map(item => (
              <li key={item.productId} className="flex justify-between text-sm">
                <span>{item.quantity}x {item.name}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between font-bold">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
