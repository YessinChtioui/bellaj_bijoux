import { prisma } from '@/lib/prisma'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import Image from 'next/image'

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: {
      category: true,
      images: {
        take: 1
      }
    },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading">Products</h1>
          <p className="text-muted-foreground">Manage your jewelry products</p>
        </div>
        <Link href="/admin/products/new" className={buttonVariants()}>
          Add Product
        </Link>
      </div>

      <div className="bg-background rounded-lg border overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted text-muted-foreground uppercase">
            <tr>
              <th className="px-6 py-4 font-medium">Product</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium">Price</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Inventory</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.map((product: any) => (
              <tr key={product.id} className="hover:bg-muted/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded bg-muted relative overflow-hidden flex items-center justify-center shrink-0">
                      {product.images[0] ? (
                        <Image src={product.images[0].url} alt="" fill className="object-cover" />
                      ) : (
                        <span className="text-[10px] text-muted-foreground">No img</span>
                      )}
                    </div>
                    <span className="font-medium">{product.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-muted-foreground">{product.category?.name || '—'}</td>
                <td className="px-6 py-4">${Number(product.price).toFixed(2)}</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    product.isActive ? "bg-green-100 text-green-700" : "bg-zinc-100 text-zinc-700"
                  )}>
                    {product.isActive ? 'Active' : 'Draft'}
                  </span>
                </td>
                <td className="px-6 py-4">{product.inventoryCount} in stock</td>
                <td className="px-6 py-4 text-right">
                  <Link href={`/admin/products/${product.id}/edit`} className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                  No products found. Add your first product.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
