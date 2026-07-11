import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { AddToCartButton } from '@/components/cart/AddToCartButton'
import { Metadata } from 'next'

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params
  const product = await prisma.product.findUnique({ where: { slug: params.slug } })
  
  if (!product) {
    return { title: 'Product Not Found' }
  }

  return {
    title: product.seoTitle || `${product.name} | bellaj_bijoux`,
    description: product.seoDescription || product.description,
  }
}

export default async function ProductPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params
  const slug = params.slug

  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      variants: true
    }
  })

  if (!product || !product.isActive) notFound()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="flex-1">
          <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
             <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
               No Image
             </div>
          </div>
        </div>
        <div className="flex-1">
          <h1 className="text-4xl font-heading font-bold text-foreground mb-4">{product.name}</h1>
          <p className="text-2xl text-muted-foreground mb-6">${Number(product.price).toFixed(2)}</p>
          
          <div className="prose prose-sm text-muted-foreground mb-8">
            <p>{product.description}</p>
          </div>

          <AddToCartButton product={{ id: product.id, name: product.name, price: Number(product.price) }} />
        </div>
      </div>
    </div>
  )
}
