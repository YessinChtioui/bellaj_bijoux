import 'dotenv/config'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@prisma/client'

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  await prisma.homepageSection.deleteMany()

  await prisma.homepageSection.create({
    data: {
      type: 'hero',
      sortOrder: 0,
      isVisible: true,
      content: {
        heading: 'Timeless Elegance',
        subheading: 'Discover the new bridal collection, handcrafted with 18k gold vermeil.',
        ctaText: 'Shop the Collection',
        ctaLink: '/collections/bridal-occasion',
        imageUrl: 'https://images.unsplash.com/photo-1599643478524-fb66f7ca066b?q=80&w=2000&auto=format&fit=crop'
      }
    }
  })

  await prisma.homepageSection.create({
    data: {
      type: 'featured-categories',
      sortOrder: 1,
      isVisible: true,
      content: {
        heading: 'Shop by Category',
        subheading: 'Find your perfect piece.'
      }
    }
  })

  await prisma.homepageSection.create({
    data: {
      type: 'brand-story',
      sortOrder: 2,
      isVisible: true,
      content: {
        heading: 'Our Story',
        text: 'Born in Paris, bellaj_bijoux brings you ethical, sustainable, and beautifully crafted jewelry for every day and every occasion.',
        imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2000&auto=format&fit=crop'
      }
    }
  })

  console.log('Homepage seeded.')
}

main().finally(() => prisma.$disconnect())
