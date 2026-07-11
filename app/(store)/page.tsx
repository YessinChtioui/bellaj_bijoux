import { prisma } from '@/lib/prisma'
import Image from 'next/image'
import Link from 'next/link'
import { Button, buttonVariants } from '@/components/ui/button'

function HeroSection({ content }: { content: any }) {
  return (
    <section className="relative w-full h-[80vh] flex items-center justify-center">
      <Image 
        src={content.imageUrl} 
        alt={content.heading}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-4">{content.heading}</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">{content.subheading}</p>
        <Link href={content.ctaLink} className={buttonVariants({ size: 'lg', className: 'bg-white text-black hover:bg-white/90' })}>
          {content.ctaText}
        </Link>
      </div>
    </section>
  )
}

function FeaturedCategoriesSection({ content, categories }: { content: any, categories: any[] }) {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-4">{content.heading}</h2>
          <p className="text-muted-foreground">{content.subheading}</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.slug}`} className="group block">
              <div className="relative aspect-square overflow-hidden bg-muted rounded-lg mb-4">
                <div className="absolute inset-0 bg-secondary group-hover:scale-105 transition-transform duration-500 flex items-center justify-center text-muted-foreground font-medium text-xl">
                  {category.name}
                </div>
              </div>
              <h3 className="text-lg font-medium text-center text-foreground group-hover:text-primary transition-colors">{category.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function BrandStorySection({ content }: { content: any }) {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 relative aspect-[4/5] w-full max-w-md mx-auto rounded-lg overflow-hidden">
            <Image 
              src={content.imageUrl} 
              alt={content.heading}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-heading font-bold text-foreground mb-6">{content.heading}</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {content.text}
            </p>
            <Link href="/about" className={buttonVariants({ variant: 'outline' })}>
              Read More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default async function HomePage() {
  const sections = await prisma.homepageSection.findMany({
    where: { isVisible: true },
    orderBy: { sortOrder: 'asc' }
  })

  const hasCategoriesSection = sections.some(s => s.type === 'featured-categories')
  const categories = hasCategoriesSection 
    ? await prisma.category.findMany({ take: 6, orderBy: { sortOrder: 'asc' } })
    : []

  return (
    <div>
      {sections.map((section) => {
        switch (section.type) {
          case 'hero':
            return <HeroSection key={section.id} content={section.content} />
          case 'featured-categories':
            return <FeaturedCategoriesSection key={section.id} content={section.content} categories={categories} />
          case 'brand-story':
            return <BrandStorySection key={section.id} content={section.content} />
          default:
            return null
        }
      })}
    </div>
  )
}
