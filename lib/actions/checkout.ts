'use server'

import { prisma } from '@/lib/prisma'

type CheckoutData = {
  email: string
  name: string
  address: string
  items: {
    productId: string
    quantity: number
    price: number
  }[]
}

export async function createOrderAction(data: CheckoutData) {
  try {
    if (!data.items || data.items.length === 0) {
      return { error: 'Cart is empty' }
    }

    const order = await prisma.$transaction(async (tx: any) => {
      const subtotal = data.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      
      const newOrder = await tx.order.create({
        data: {
          orderNumber: `ORD-${Date.now()}`,
          subtotal,
          total: subtotal, // Assuming no tax/shipping for fake checkout
          status: 'PENDING',
          customer: {
            connectOrCreate: {
              where: { email: data.email },
              create: {
                email: data.email,
                name: data.name
              }
            }
          },
          shippingAddress: data.address, // simple string stored as JSON per schema requirement for Json type
          items: {
            create: data.items.map(item => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.price
            }))
          }
        }
      })
      
      // Deduct inventory from Product model
      for (const item of data.items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { inventoryCount: { decrement: item.quantity } }
        })
      }

      return newOrder
    })

    return { orderId: order.orderNumber }
  } catch (error: any) {
    console.error('Checkout error:', error)
    return { error: 'Failed to process checkout. Please try again.' }
  }
}
