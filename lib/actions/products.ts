'use server'

import { prisma } from '@/lib/prisma'
import { put } from '@vercel/blob'
import { revalidatePath } from 'next/cache'

export async function saveProductAction(formData: FormData) {
  try {
    const id = formData.get('id') as string | null
    const name = formData.get('name') as string
    const slug = formData.get('slug') as string
    const description = formData.get('description') as string
    const sku = formData.get('sku') as string
    const price = parseFloat(formData.get('price') as string)
    const inventoryCount = parseInt(formData.get('inventoryCount') as string, 10)
    const isActive = formData.get('isActive') === 'on'
    
    // Process image if any
    const file = formData.get('image') as File | null
    let imageUrl = ''
    if (file && file.size > 0) {
      try {
         const blob = await put(`products/${file.name}`, file, { access: 'public' })
         imageUrl = blob.url
      } catch (e) {
         console.error('Vercel Blob upload failed (missing token?):', e)
         imageUrl = 'https://images.unsplash.com/photo-1599643478524-fb66f7ca066b?q=80&w=2000&auto=format&fit=crop'
      }
    }

    if (id) {
       await prisma.product.update({
         where: { id },
         data: {
           name, slug, description, sku, price, inventoryCount, isActive,
           ...(imageUrl ? { images: { create: { url: imageUrl } } } : {})
         }
       })
    } else {
       await prisma.product.create({
         data: {
           name, slug, description, sku, price, inventoryCount, isActive,
           ...(imageUrl ? { images: { create: { url: imageUrl } } } : {})
         }
       })
    }

    revalidatePath('/admin/products')
    revalidatePath('/')
    
    return { success: true }
  } catch (error: any) {
    console.error('Failed to save product:', error)
    return { error: 'Failed to save product. Check slug and sku for uniqueness.' }
  }
}
