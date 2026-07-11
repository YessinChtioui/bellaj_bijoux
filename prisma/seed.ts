import 'dotenv/config'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set')
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Seeding database...')

  // Clean up existing data (optional, but good for idempotent seeds in dev)
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.review.deleteMany()
  await prisma.productVariant.deleteMany()
  await prisma.productImage.deleteMany()
  await prisma.wishlistItem.deleteMany()
  await prisma.product.deleteMany()
  await prisma.collection.deleteMany()
  await prisma.category.deleteMany()
  await prisma.admin.deleteMany()
  await prisma.faqItem.deleteMany()

  // 1. Admin
  const passwordHash = await bcrypt.hash('bellajadmin123', 10)
  const superAdmin = await prisma.admin.create({
    data: {
      name: 'Super Admin',
      email: 'admin@bellajbijoux.com',
      passwordHash,
      role: 'SUPER_ADMIN',
    },
  })
  console.log(`Created admin: ${superAdmin.email}`)

  // 2. Categories
  const catNames = ['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Anklets', 'Hair Accessories']
  const categories = await Promise.all(
    catNames.map((name, i) =>
      prisma.category.create({
        data: {
          name,
          slug: name.toLowerCase().replace(' ', '-'),
          sortOrder: i,
        },
      })
    )
  )

  // 3. Collections
  const colNames = ['The Signature Line', 'Bridal & Occasion', 'Limited Drop']
  const collections = await Promise.all(
    colNames.map((name, i) =>
      prisma.collection.create({
        data: {
          name,
          slug: name.toLowerCase().replace(/ & /g, '-').replace(' ', '-'),
          isFeatured: i === 0,
          sortOrder: i,
        },
      })
    )
  )

  // 4. Products
  const products = []
  for (let i = 1; i <= 24; i++) {
    const category = categories[i % categories.length]
    const product = await prisma.product.create({
      data: {
        name: `Collier ${i} Aurore`,
        slug: `collier-${i}-aurore`,
        description: 'A beautiful handcrafted piece made with the finest materials.',
        sku: `SKU-BLLJ-${1000 + i}`,
        price: 150 + i * 10,
        isFeatured: i % 3 === 0,
        isBestSeller: i % 4 === 0,
        isNewArrival: i % 5 === 0,
        inventoryCount: 10,
        categoryId: category.id,
        collections: {
          connect: [{ id: collections[i % collections.length].id }],
        },
      },
    })
    products.push(product)
  }
  console.log(`Created ${products.length} products.`)

  // 5. FAQ
  const faqs = [
    { question: 'What is your shipping policy?', answer: 'We offer free shipping on all orders over $200. Standard shipping takes 3-5 business days.' },
    { question: 'Do you accept returns?', answer: 'Yes, we accept returns within 30 days of purchase, provided the item is in its original condition.' },
    { question: 'How do I care for my jewelry?', answer: 'Avoid contact with perfumes and lotions. Store in a cool, dry place.' },
    { question: 'What materials do you use?', answer: 'We use responsibly sourced 18k gold vermeil and sterling silver.' },
  ]
  await Promise.all(
    faqs.map((faq, i) =>
      prisma.faqItem.create({
        data: {
          question: faq.question,
          answer: faq.answer,
          sortOrder: i,
        },
      })
    )
  )

  console.log('Seeding finished.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
