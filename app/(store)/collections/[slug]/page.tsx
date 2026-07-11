import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@prisma/client'

export default async function CollectionPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params
  const slug = params.slug
  
  const collection = await prisma.collection.findUnique({
    where: { slug },
    include: {
      products: {
        where: { isActive: true },
        orderBy: { createdAt: 'desc' }
      }
    }
  })

  if (!collection) notFound()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-heading font-bold text-foreground mb-4">{collection.name}</h1>
        {collection.description && (
          <p className="text-muted-foreground max-w-2xl mx-auto">{collection.description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {collection.products.map((product: Product) => (
          <Link key={product.id} href={`/products/${product.slug}`} className="group block">
            <div className="relative aspect-[4/5] bg-muted mb-4 overflow-hidden rounded-lg">
               <div className="absolute inset-0 bg-secondary group-hover:scale-105 transition-transform duration-500 flex items-center justify-center text-muted-foreground">
                 No Image
               </div>
            </div>
            <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">{product.name}</h3>
            <p className="text-muted-foreground">${Number(product.price).toFixed(2)}</p>
          </Link>
        ))}
      </div>
      
      {collection.products.length === 0 && (
        <div className="text-center py-24 text-muted-foreground">
          No products found in this collection.
        </div>
      )}
    </div>
  )
}
