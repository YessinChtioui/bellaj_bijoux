'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { useState, useTransition } from 'react'
import { saveProductAction } from '@/lib/actions/products'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

type ProductFormProps = {
  initialData?: any
}

export function ProductForm({ initialData }: ProductFormProps) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  function onSubmit(formData: FormData) {
    startTransition(async () => {
      const result = await saveProductAction(formData)
      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success(initialData ? 'Product updated successfully' : 'Product created successfully')
        router.push('/admin/products')
      }
    })
  }

  return (
    <form action={onSubmit} className="space-y-8 max-w-2xl bg-background p-6 rounded-lg border">
      {initialData?.id && <input type="hidden" name="id" value={initialData.id} />}
      
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Product Name</Label>
          <Input id="name" name="name" required defaultValue={initialData?.name} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="slug">Slug (URL friendly)</Label>
          <Input id="slug" name="slug" required defaultValue={initialData?.slug} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" required rows={4} defaultValue={initialData?.description} />
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="sku">SKU</Label>
          <Input id="sku" name="sku" required defaultValue={initialData?.sku} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Price ($)</Label>
          <Input id="price" name="price" type="number" step="0.01" required defaultValue={initialData?.price} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="inventoryCount">Inventory Count</Label>
          <Input id="inventoryCount" name="inventoryCount" type="number" required defaultValue={initialData?.inventoryCount || 0} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="image">Product Image</Label>
        <Input id="image" name="image" type="file" accept="image/*" />
        <p className="text-xs text-muted-foreground">Upload a new image to add it to the product's gallery.</p>
      </div>

      <div className="flex items-center space-x-2">
        <Switch id="isActive" name="isActive" defaultChecked={initialData ? initialData.isActive : true} />
        <Label htmlFor="isActive">Active (visible on storefront)</Label>
      </div>

      <div className="flex justify-end pt-4 border-t">
        <Button type="button" variant="ghost" className="mr-4" onClick={() => router.back()}>Cancel</Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? 'Saving...' : 'Save Product'}
        </Button>
      </div>
    </form>
  )
}
