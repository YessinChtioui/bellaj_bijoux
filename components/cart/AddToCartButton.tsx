'use client'

import { Button } from '@/components/ui/button'
import { useCartStore } from '@/lib/store'

type AddToCartProps = {
  product: {
    id: string
    name: string
    price: number
  }
}

export function AddToCartButton({ product }: AddToCartProps) {
  const { addItem } = useCartStore()

  return (
    <Button 
      size="lg" 
      className="w-full md:w-auto"
      onClick={() => addItem({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1
      })}
    >
      Add to Cart
    </Button>
  )
}
