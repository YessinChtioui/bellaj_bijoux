# Master Build Prompt — bellaj_bijoux
### A production-grade luxury e-commerce platform, engineered for Google Antigravity

---

## 0. Mission

You are operating as an autonomous senior full-stack engineering team. Your mission is to design, build, verify, and deploy a complete, production-grade e-commerce website for **bellaj_bijoux**, a women's accessories and fine-jewelry brand that currently sells through Instagram and is moving to a standalone site.

This is not a demo or a prototype. Build it to the standard of a paid $1,000+ client engagement: every page finished, every interaction polished, every piece of content editable by a non-technical business owner after you hand it off. The client will never contact a developer again — if something can only be changed by editing code, treat that as a defect.

The brand's logo already exists at `public/logo.png` in this project. Use it as-is everywhere a mark is needed — header, favicon/app icons, footer, OpenGraph image, admin sidebar. Do not regenerate, redraw, or replace it, and do not ship a placeholder logo instead of it.

Work end-to-end without stopping to ask permission for routine decisions. Where this brief is silent on a specific content or copy detail, make the most premium, brand-consistent choice yourself and move on — see Section 16 for content voice and Section 17 for how to structure the work. Only pause and ask if you are genuinely blocked (e.g., a missing `DATABASE_URL` with no way to provision one).

## 1. How to Operate This Mission

This brief is long and exhaustive on purpose — it's meant to be executed with minimal follow-up input. Work it the way it's structured:

- **Plan first.** Before writing code, produce a plan that mirrors the phases in Section 17 and turn it into your working task list. Treat each phase as its own Task Group — finish and verify one before starting the next, rather than jumping ahead.
- **Persist the standards.** At the very start of Phase 0, save the block in Section 3.1 verbatim as both `AGENTS.md` and `GEMINI.md` at the project root. That's what keeps you — and any sub-agents you spawn along the way — consistent across a long, multi-phase build without needing this entire brief to stay in context forever.
- **Verify, don't assume.** After every phase: run `npm run build`, `npm run lint`, and `npx tsc --noEmit`. All three must be clean before you move on. Use your browser tool to actually open each new page and check it against Sections 2, 5, and 6 visually, and capture that as your verification artifact for the phase — don't just eyeball the code.
- **Commit as you go.** Initialize git in Phase 0 and commit at the end of every phase with a descriptive conventional-commit message (`feat:`, `fix:`, `chore:`). Push to GitHub as soon as the remote exists, and keep pushing after each phase.
- **No silent scope-cutting.** If a requirement here seems to conflict with another (e.g., a performance budget vs. a heavier animation), resolve it in favor of performance and accessibility, and say so in your final summary — don't just quietly drop something.

## 2. Brand & Art Direction

bellaj_bijoux sits in the same visual register as Aesop, Cartier, Dior, and Apple's product pages: restraint, not decoration. Every design decision should ask "does this feel expensive and calm, or busy?" — if busy, cut it.

- **Palette.** Sample an accent color from the logo; build the rest of the palette around it using warm neutrals — an ivory/bone background, near-black or deep espresso text, and a soft champagne/gold accent for CTAs and hover states. Avoid pure white (`#ffffff`) and pure black; both read as cheap against jewelry photography.
- **Typography.** Pair a refined serif display face (Fraunces, Cormorant, or Playfair Display) for headlines with a clean, low-contrast grotesk (Inter or General Sans) for body and UI text. Generous line-height, wide letter-spacing on all-caps labels (nav, eyebrow text), never more than two typefaces.
- **Spacing.** Err large. Section vertical padding of 96–160px on desktop, generous gutters, and never let more than one CTA compete for attention in the same viewport.
- **Motion.** Framer Motion for scroll-reveal fades/slides (8–16px translate, 400–600ms ease-out), staggered children on grids, and a subtle hover-scale (1.02–1.04) on product cards and images. Motion should feel like the page settling into place — never bouncy or gimmicky. Respect `prefers-reduced-motion`.
- **Glassmorphism.** Reserve it for the sticky header (once scrolled) and modal/drawer overlays only — a subtle backdrop-blur with a low-opacity fill. Never on product cards or body content.
- **Imagery.** Treat product photography as the hero of every layout: large, generously cropped, lots of negative space around it. Use `next/image` with `fill` inside aspect-ratio-locked containers everywhere.

## 3. Technical Stack & Conventions

- **Framework:** Next.js 15, App Router only. Server Components by default; Client Components only where interactivity, state, or browser APIs require it.
- **Language:** TypeScript, `strict: true`. No `any`, no `@ts-ignore`.
- **UI:** Tailwind CSS + shadcn/ui (Radix primitives) — button, input, select, dialog, sheet, dropdown-menu, tabs, form, table, badge, card, skeleton, sonner (toast), accordion.
- **Animation:** Framer Motion. **Icons:** lucide-react.
- **Database:** Neon PostgreSQL (serverless Postgres) via Prisma ORM.
- **Auth:** Auth.js (NextAuth v5), Credentials provider, JWT session strategy, `bcryptjs` for password hashing.
- **Mutations:** Server Actions exclusively for writes (`lib/actions/*.ts`) — no bespoke API routes for internal CRUD.
- **Validation:** Zod schemas shared between client forms and Server Actions.
- **Forms:** react-hook-form + `@hookform/resolvers/zod`.
- **Media storage:** Vercel Blob for every admin-uploaded image (product photos, homepage/media-library assets). Serverless functions have no persistent disk, so local file storage is not an option.
- **Dates:** date-fns.
- **Linting/formatting:** ESLint (`next/core-web-vitals` + TypeScript rules) and Prettier, both enforced before a phase is considered done.
- **Hosting:** Vercel. **Source control:** GitHub.

### 3.1 Save this verbatim as `AGENTS.md` and `GEMINI.md` at the project root before Phase 0

```md
# AGENTS.md — bellaj_bijoux

## Stack
Next.js 15 (App Router) · React · TypeScript strict · Tailwind + shadcn/ui ·
Prisma + Neon Postgres · Auth.js (Credentials, JWT) · Server Actions only for writes ·
Framer Motion · lucide-react · Vercel Blob for media.

## Rules
- Server Components by default. Add "use client" only for state/effects/browser APIs.
- No `any`, no `@ts-ignore`. Every exported function has an explicit return type.
- Components over ~150 lines get split into subcomponents.
- Every form is validated with the same Zod schema on client and server.
- All writes go through `lib/actions/*` Server Actions — never an inline fetch or
  a one-off API route for internal CRUD.
- Filenames: kebab-case. Components: PascalCase. Hooks: camelCase, prefixed `use`.
- No `console.log` in committed code.
- Every image uses `next/image`.
- Nothing user-facing is hardcoded if it belongs in the CMS — homepage copy, nav,
  footer, FAQ, and policy text are read from the database, not from JSX.
- Any admin mutation that changes public content calls `revalidatePath` /
  `revalidateTag` so the storefront updates immediately, with no redeploy needed.

## Before marking a phase done
`npm run build`, `npm run lint`, and `npx tsc --noEmit` must all pass clean.
```

## 4. Information Architecture

**Public routes**
- `/` — Home
- `/collections` — All collections
- `/collections/[slug]` — Single collection
- `/shop` — Full catalog with filters/sort
- `/product/[slug]` — Product detail
- `/about`
- `/contact`
- `/faq`
- `/shipping`
- `/returns`
- `/privacy-policy`
- `/terms`
- `/wishlist`
- `/search`
- `/cart`
- `/checkout`
- `/thank-you/[orderNumber]`
- `not-found.tsx` — custom 404

**Admin routes** (all under `/admin`, auth-guarded): `/admin` (dashboard), `/admin/orders`, `/admin/products`, `/admin/products/[id]`, `/admin/categories`, `/admin/collections`, `/admin/customers`, `/admin/reviews`, `/admin/discounts`, `/admin/homepage`, `/admin/media`, `/admin/navigation`, `/admin/footer`, `/admin/seo`, `/admin/faq`, `/admin/pages/[slug]`, `/admin/settings`, `/admin/users`, `/admin/login`.

## 5. Home Page Specification

Build these sections top to bottom, each animated in on scroll and each sourced from `HomepageSection` (Section 7) so the admin can reorder, hide, or edit any of them without your involvement:

1. **Hero** — full-bleed image (or looping muted video), logo mark, a short headline and subhead, one primary CTA. Subtle parallax/scale on scroll.
2. **Featured categories** — 3–5 large tappable tiles (e.g., Rings, Necklaces, Earrings) linking into `/shop?category=`.
3. **Featured collections** — editorial cards for 2–3 curated collections, each with its own hero image and CTA into `/collections/[slug]`.
4. **Best sellers / trending** — horizontally scrollable product carousel pulling `isBestSeller` / `isFeatured` products.
5. **Brand story** — split layout, image plus short narrative copy about the brand, linking to `/about`.
6. **Luxury CTA banner** — a full-width statement section (e.g., "Handcrafted in small batches") with a single CTA, used as a visual palate-cleanser between product-heavy sections.
7. **New arrivals** — carousel of `isNewArrival` products.
8. **Instagram feed** — an admin-managed grid of 6–8 tiles (image + caption + optional outbound link), populated via the Media Library and homepage content — not a live Instagram API integration, which needs app review and long-lived tokens that are out of scope for an autonomous build. It should look visually indistinguishable from a live feed.
9. **Testimonials** — rotating carousel of customer quotes and star ratings.
10. **Animated statistics** — 3–4 counters (e.g., "10,000+ pieces shipped") that animate when scrolled into view.
11. **Benefits / trust bar** — icon plus short label row: free-shipping threshold, secure checkout, handcrafted quality, easy returns.
12. **Newsletter** — email capture writing to `NewsletterSubscriber`, with inline success/error state and no page reload.
13. **Footer** — nav columns (Shop, Company, Help), social icons, a newsletter mini-form, payment-method icons, and copyright/legal links — all editable from `/admin/footer`.

## 6. E-Commerce & Product System

- **Products** belong to one `Category` and can belong to multiple `Collection`s. Each has a unique slug and SKU, a price, an optional compare-at price (for a strikethrough discount), an inventory count, and boolean flags (`isFeatured`, `isBestSeller`, `isNewArrival`, `isActive`).
- **Variants** are optional: color and/or size per product, each with its own SKU, its own inventory count, and an optional price delta from the base price. A single-size item skips variants entirely.
- **Gallery** — an ordered set of images per product; the product page shows a main image with a thumbnail rail, click/tap-to-zoom (lightbox on desktop, pinch-friendly on mobile), and a swipeable carousel on mobile.
- **Reviews** — submitted via a form on the product page (name, rating 1–5, comment). New reviews save as unapproved; only admin-approved reviews display publicly and count toward the average rating shown on product cards.
- **Related / recommended products** — 4 items from the same category on the product page (excluding the current product); 2–3 cross-sell items on cart/checkout from categories already in the cart.
- **Search** — `/search` and the header search query product name, description, and SKU (case-insensitive), debounced as the user types.
- **Filtering & sorting** — on `/shop` and `/collections/[slug]`: filter by category, price range, and (where present) color/size; sort by price ascending/descending, newest, and best-selling.
- **Wishlist** — an anonymous session cookie scopes `WishlistItem` rows, so a wishlist persists across visits without requiring an account. A heart icon toggles it on product cards and the product page.
- **Cart** — client-side state, persisted to `localStorage` so it survives a refresh; it does not need its own database table. It becomes durable at the moment of purchase, when checkout writes its contents into `Order` and `OrderItem` rows. Build it as a slide-out drawer reachable from a sticky header cart icon, plus a full `/cart` page for review before checkout.
- **Discounts** — a single manual code field in the cart/checkout, validated against `Discount` (percentage or fixed, with an optional date window and usage limit) and applied to the order total.
- **Checkout is intentionally mocked.** There is no real payment gateway in this build. Collect shipping details and a card-shaped form (no real card processing) through a `createOrder` Server Action, show an order summary, simulate a successful payment, write the `Order`/`OrderItem` rows, decrement inventory, and redirect to `/thank-you/[orderNumber]`. Structure `createOrder` so a real processor (e.g., Stripe) could later replace only the simulated-payment step, without touching cart, order, or UI logic.

## 7. Database Schema

Design the schema below (or a thoughtfully improved version of it) in `prisma/schema.prisma`. It intentionally keeps back-office `Admin` accounts separate from storefront `Customer` records — different security surfaces, different data — rather than a single generic "User" table.

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  SUPER_ADMIN
  EDITOR
}

enum OrderStatus {
  PENDING
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
}

enum DiscountType {
  PERCENTAGE
  FIXED
}

model Admin {
  id           String   @id @default(cuid())
  name         String
  email        String   @unique
  passwordHash String
  role         Role     @default(EDITOR)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}

model Category {
  id          String    @id @default(cuid())
  name        String
  slug        String    @unique
  description String?
  image       String?
  sortOrder   Int       @default(0)
  products    Product[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

model Collection {
  id          String    @id @default(cuid())
  name        String
  slug        String    @unique
  description String?
  heroImage   String?
  isFeatured  Boolean   @default(false)
  sortOrder   Int       @default(0)
  products    Product[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

model Product {
  id             String           @id @default(cuid())
  name           String
  slug           String           @unique
  description    String
  sku            String           @unique
  price          Decimal          @db.Decimal(10, 2)
  compareAtPrice Decimal?         @db.Decimal(10, 2)
  isFeatured     Boolean          @default(false)
  isBestSeller   Boolean          @default(false)
  isNewArrival   Boolean          @default(false)
  isActive       Boolean          @default(true)
  inventoryCount Int              @default(0)
  categoryId     String?
  category       Category?        @relation(fields: [categoryId], references: [id])
  collections    Collection[]
  images         ProductImage[]
  variants       ProductVariant[]
  reviews        Review[]
  wishlistedBy   WishlistItem[]
  orderItems     OrderItem[]
  seoTitle       String?
  seoDescription String?
  createdAt      DateTime         @default(now())
  updatedAt      DateTime         @updatedAt
}

model ProductImage {
  id        String  @id @default(cuid())
  productId String
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)
  url       String
  altText   String?
  sortOrder Int     @default(0)
}

model ProductVariant {
  id         String      @id @default(cuid())
  productId  String
  product    Product     @relation(fields: [productId], references: [id], onDelete: Cascade)
  color      String?
  size       String?
  sku        String      @unique
  priceDelta Decimal     @default(0) @db.Decimal(10, 2)
  inventory  Int         @default(0)
  orderItems OrderItem[]
}

model Review {
  id           String   @id @default(cuid())
  productId    String
  product      Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  customerName String
  rating       Int
  comment      String
  isApproved   Boolean  @default(false)
  createdAt    DateTime @default(now())
}

model Customer {
  id        String    @id @default(cuid())
  email     String    @unique
  name      String?
  phone     String?
  orders    Order[]
  addresses Address[]
  createdAt DateTime  @default(now())
}

model Address {
  id         String   @id @default(cuid())
  customerId String
  customer   Customer @relation(fields: [customerId], references: [id])
  line1      String
  line2      String?
  city       String
  state      String?
  postalCode String
  country    String
  isDefault  Boolean  @default(false)
}

model Order {
  id              String      @id @default(cuid())
  orderNumber     String      @unique
  customerId      String
  customer        Customer    @relation(fields: [customerId], references: [id])
  status          OrderStatus @default(PENDING)
  items           OrderItem[]
  subtotal        Decimal     @db.Decimal(10, 2)
  shippingCost    Decimal     @default(0) @db.Decimal(10, 2)
  discountTotal   Decimal     @default(0) @db.Decimal(10, 2)
  total           Decimal     @db.Decimal(10, 2)
  discountCode    String?
  shippingAddress Json
  createdAt       DateTime    @default(now())
  updatedAt       DateTime    @updatedAt
}

model OrderItem {
  id        String          @id @default(cuid())
  orderId   String
  order     Order           @relation(fields: [orderId], references: [id], onDelete: Cascade)
  productId String
  product   Product         @relation(fields: [productId], references: [id])
  variantId String?
  variant   ProductVariant? @relation(fields: [variantId], references: [id])
  quantity  Int
  price     Decimal         @db.Decimal(10, 2)
}

model Discount {
  id         String       @id @default(cuid())
  code       String       @unique
  type       DiscountType
  value      Decimal      @db.Decimal(10, 2)
  isActive   Boolean      @default(true)
  startsAt   DateTime?
  endsAt     DateTime?
  usageLimit Int?
  usedCount  Int          @default(0)
}

model WishlistItem {
  id        String   @id @default(cuid())
  sessionId String
  productId String
  product   Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())

  @@unique([sessionId, productId])
}

model NewsletterSubscriber {
  id           String   @id @default(cuid())
  email        String   @unique
  subscribedAt DateTime @default(now())
}

model HomepageSection {
  id        String   @id @default(cuid())
  type      String   // hero | featured-categories | featured-collections | best-sellers |
                      // brand-story | cta-banner | new-arrivals | instagram | testimonials |
                      // stats | benefits | newsletter
  isVisible Boolean  @default(true)
  sortOrder Int      @default(0)
  content   Json      // typed per-section payload, edited via its own admin form
}

model Page {
  id             String   @id @default(cuid())
  slug           String   @unique // about | shipping | returns | privacy-policy | terms
  title          String
  content        Json
  seoTitle       String?
  seoDescription String?
  updatedAt      DateTime @updatedAt
}

model FaqItem {
  id        String @id @default(cuid())
  question  String
  answer    String
  sortOrder Int    @default(0)
}

model MediaAsset {
  id        String   @id @default(cuid())
  url       String
  altText   String?
  createdAt DateTime @default(now())
}

model SiteConfig {
  id                String  @id @default(cuid())
  brandName         String  @default("bellaj_bijoux")
  logoUrl           String
  primaryColor      String?
  accentColor       String?
  contactEmail      String?
  contactPhone      String?
  instagramUrl      String?
  tiktokUrl         String?
  facebookUrl       String?
  freeShippingOver  Decimal? @db.Decimal(10, 2)
  shippingPolicy    String?
  returnPolicy      String?
  footerText        String?
}
```

## 8. Authentication & Access Control

- Admin-only authentication — there is no customer-facing login in this build; checkout is guest-first and captures a `Customer` record by email. Auth.js Credentials provider, JWT session strategy, `bcryptjs` for password hashing. Never store a plaintext password.
- `middleware.ts` protects every `/admin/*` route, redirecting unauthenticated requests to `/admin/login`.
- Two roles on `Admin`: `SUPER_ADMIN` (full access, including `/admin/users` and destructive settings) and `EDITOR` (everything except user management and database utilities). Gate role-restricted routes and actions server-side, not just by hiding UI.
- Rate-limit the login Server Action (a basic in-memory or DB-backed attempt counter is sufficient) to blunt brute-force attempts.
- Every Server Action that mutates data re-checks the session server-side — never trust a client-side "is admin" flag alone.

## 9. Admin Dashboard & CMS

Sidebar nav and what each screen must do:

- **Dashboard** — at-a-glance analytics: revenue this week/month, order count, low-stock products, reviews awaiting approval, newest customers.
- **Orders** — list with status filter/search; detail view to update status (`PENDING → PROCESSING → SHIPPED → DELIVERED`, or `CANCELLED`) and see line items and the shipping address.
- **Products** — full CRUD, including multi-image upload via Vercel Blob, variant management (add/edit/remove color-size rows with their own SKU/inventory), pricing, category/collection assignment, and the feature/best-seller/new-arrival toggles.
- **Categories** and **Collections** — CRUD with name, an auto-generated (editable) slug, description, hero image, and drag-to-reorder.
- **Customers** — read-only list with order history per customer.
- **Reviews** — an approve/reject queue plus a full list with delete.
- **Discounts** — CRUD for codes, type, value, active window, usage limit, and a live redemption count.
- **Homepage builder** — reorder (drag-and-drop), show/hide, and edit the content of every section in Section 5: hero image/copy/CTA, which collections are featured, which products appear in best-sellers/new-arrivals, testimonial entries, stat counters, Instagram tiles, and newsletter section copy.
- **Media library** — browse/upload/delete every image used across the site; anything uploaded here is selectable from product, homepage, and page editors instead of re-uploading.
- **Navigation editor** — add/remove/reorder header nav links and dropdown items.
- **Footer editor** — edit footer columns/links, social URLs, and legal text.
- **SEO** — per-page title/description overrides and a default OpenGraph image, editable for every route in Section 4.
- **FAQ editor** — CRUD for question/answer pairs with reorder.
- **Pages** (About, Shipping, Returns, Privacy Policy, Terms) — editable content blocks per page, each with its own SEO fields.
- **Settings** — brand colors (within the constraints of Section 2), contact email/phone, social links, shipping policy text, return policy text, and the free-shipping threshold.
- **Users** — `SUPER_ADMIN`-only: invite/create/deactivate admin accounts and assign roles.
- **Backup/export** — one-click export of products, orders, and customers as CSV/JSON for the client's own records.

Every one of these screens writes through a Server Action that calls `revalidatePath`/`revalidateTag` on the affected public routes — an edit in the dashboard must be visible on the live site immediately, with no rebuild or redeploy.

## 10. UI/UX, Motion & Accessibility

- Sticky header that condenses (height + subtle blur) on scroll; sticky "add to cart" bar on mobile product pages.
- Mobile nav as a full-height drawer (Sheet component) with the same hierarchy as desktop.
- Loading skeletons (shadcn `Skeleton`) for product grids, cart, and admin tables — never a blank flash or a spinner-only screen for content whose shape you already know.
- Hover states on every interactive element: product cards lift/zoom slightly, buttons shift shade, links underline from center outward.
- Keyboard navigation: every interactive element is reachable and operable via Tab/Enter/Space, with visible focus rings; modals and drawers trap focus and close on Escape.
- Color contrast meets WCAG AA at minimum across all text/background pairs, including on the champagne/gold accent.
- Every image has meaningful `alt` text sourced from the CMS, with a sane fallback to the product or section name.

## 11. Mobile Experience

- Design mobile-first: build every layout in this brief at a 375px viewport first, then progressively enhance up to desktop widths — not the other way around.
- Keep thumb-reachable primary actions (cart, nav, add-to-cart) in the bottom two-thirds of the screen where possible.
- Serve images at responsive sizes via `next/image`'s `sizes` prop — never ship a desktop-resolution image to a mobile viewport.
- Test and fix layout at 375px, 390px, 428px, 768px, 1024px, and 1440px+ before calling a phase complete.

## 12. Performance Budget

- Lighthouse (mobile, throttled): Performance, Accessibility, Best Practices, and SEO all ≥ 95.
- Core Web Vitals targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
- Server Components by default so client JS stays minimal; `dynamic()`-import any heavy client-only widget (carousels, admin dashboard charts).
- Every image goes through `next/image` with correct `sizes`/`priority` attributes (priority only on the hero image) — no unoptimized `<img>` tags.
- Cache read-heavy queries (product listings, homepage content) with Next.js's data cache / `unstable_cache`, invalidated by the `revalidatePath` calls described in Section 9.

## 13. SEO & Structured Data

- Every route exports `generateMetadata` with a unique title/description (falling back to the admin-editable defaults from `/admin/seo` when no page-specific override is set), a canonical URL, and OpenGraph + Twitter card data using the logo or the relevant product/collection image.
- JSON-LD structured data: `Organization` on the homepage, `Product` (price, availability, rating) on product pages, `BreadcrumbList` on category and product pages.
- `app/sitemap.ts` generating a full XML sitemap from live products, categories, collections, and pages; `app/robots.ts` pointing to it.
- Human-readable slugs everywhere (`/product/gold-hoop-earrings`, never a raw ID in a URL).

## 14. Code Quality & Project Structure

```
app/
  (storefront)/
    page.tsx                       # Home
    collections/page.tsx
    collections/[slug]/page.tsx
    shop/page.tsx
    product/[slug]/page.tsx
    about/page.tsx
    contact/page.tsx
    faq/page.tsx
    shipping/page.tsx
    returns/page.tsx
    privacy-policy/page.tsx
    terms/page.tsx
    wishlist/page.tsx
    search/page.tsx
    cart/page.tsx
    checkout/page.tsx
    thank-you/[orderNumber]/page.tsx
  admin/
    login/page.tsx
    layout.tsx                     # auth-guarded shell
    page.tsx                       # dashboard
    products/... categories/... collections/... orders/...
    customers/... reviews/... discounts/... homepage/...
    media/... navigation/... footer/... seo/... faq/...
    pages/[slug]/... settings/... users/...
  api/auth/[...nextauth]/route.ts
  layout.tsx
  sitemap.ts
  robots.ts
  not-found.tsx
components/
  ui/            # shadcn primitives
  storefront/
  admin/
  shared/
lib/
  actions/       # Server Actions grouped by domain: products.ts, orders.ts, homepage.ts, etc.
  auth.ts
  prisma.ts
  validations/   # Zod schemas, shared by forms and Server Actions
  utils.ts
prisma/
  schema.prisma
  seed.ts
public/
  logo.png
```

- Reusable UI lives in `components/ui` (shadcn primitives) and `components/shared`; storefront-only components in `components/storefront`; admin-only in `components/admin`.
- Server Actions are grouped by domain in `lib/actions/` — one file per domain, never one giant `actions.ts`.
- Shared Zod schemas live in `lib/validations/` and are reused by both the client form and the Server Action that receives it.
- No copy-pasted logic: if the same five-plus lines appear twice, extract it.
- Comment the "why," not the "what" — skip comments that just restate the code.

## 15. Deployment & Environment

- `git init` in Phase 0; commit after every phase (Section 1); create the GitHub repository and push once the remote is set up.
- Provision a Neon Postgres database and put its connection string in `DATABASE_URL`.
- Write `prisma/schema.prisma` to match Section 7; run `prisma migrate dev` locally and `prisma migrate deploy` for production.
- `.env.example` listing every variable the app needs (`DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `BLOB_READ_WRITE_TOKEN`, etc.) with placeholder values and a one-line comment on each — never a real secret.
- Confirm the project builds and deploys cleanly on Vercel, and document in the README exactly which environment variables must be set in the Vercel dashboard before the first deploy.
- `README.md` covering: prerequisites, local setup, environment variables, running migrations, seeding the database, running the dev server, and deploying — written so that a future developer (if the client ever hires one) can start cold.

## 16. Content Voice & Seed Data

- Voice: warm, confident, concise — closer to a Cartier product description than an Instagram caption. Avoid exclamation points and hard-sell language ("BUY NOW!!"); let the product and photography carry the persuasion.
- Seed at least 6 categories (e.g., Rings, Necklaces, Earrings, Bracelets, Anklets, Hair Accessories), 3–4 collections (e.g., a signature/everyday line, an occasion or bridal line, a limited drop), and 24–30 products spread across them with realistic names, prices, and short descriptions. Given the brand's French-derived name ("bijoux"), French-inflected product names (e.g., "Collier Aurore," "Bague Étoile") are a nice optional authenticity touch — the site's own UI copy should still default to English unless told otherwise.
- Seed 4–6 approved testimonials, 3–4 stat counters, 6–8 Instagram tiles, and a full FAQ (8–10 entries covering shipping, returns, sizing, and materials/care).
- Seed one `SUPER_ADMIN` account and print its credentials in the README with an explicit instruction to change the password immediately after first login.

## 17. Phased Execution Plan

Work these as sequential Task Groups; each phase ends with the verification step from Section 1.

- **Phase 0 — Foundation.** Init the Next.js 15 + TypeScript project, install the stack from Section 3, configure Tailwind/shadcn/ESLint/Prettier, set up Prisma with the Neon connection, write `AGENTS.md`/`GEMINI.md` (Section 3.1), place `logo.png`, build the base layout and design tokens (Section 2), init git, make the first commit, create and push the GitHub repo.
- **Phase 1 — Data layer.** Write the full `schema.prisma` (Section 7), run the first migration, write `prisma/seed.ts` with the content described in Section 16, confirm `npx prisma studio` shows populated data.
- **Phase 2 — Auth.** Auth.js Credentials provider, admin login page, `middleware.ts` route protection, role checks, seeded `SUPER_ADMIN`.
- **Phase 3 — Storefront core.** Home, Collections, Shop, Product page, About, Contact, FAQ, Shipping, Returns, Privacy Policy, Terms, Search, and 404 — fully built against Sections 4–6, reading from the database, not hardcoded.
- **Phase 4 — Cart, wishlist, checkout.** Cart drawer and page, wishlist, discount codes, mock checkout, order creation, Thank You page (Section 6).
- **Phase 5 — Admin dashboard.** Every screen in Section 9, each wired to real Server Actions with `revalidatePath`/`revalidateTag` on the matching public route.
- **Phase 6 — SEO & performance pass.** Metadata API on every route, JSON-LD, sitemap/robots, an image and caching pass, and a Lighthouse run against the budget in Section 12 — fix until it's met.
- **Phase 7 — QA pass.** A full responsive sweep across Section 11's breakpoints, a keyboard-navigation pass, `build`/`lint`/`tsc` clean, and click every link and button on every page.
- **Phase 8 — Deploy.** Final push to GitHub, connect and deploy on Vercel, set production environment variables, run `prisma migrate deploy` against the production database, smoke-test the live URL, and finish the README.

## 18. Definition of Done

- [ ] All 17 public routes in Section 4 are built, linked, and functional.
- [ ] Every home page section in Section 5 exists, is animated, and is sourced from the database via the homepage builder.
- [ ] The admin can edit 100% of homepage, page, nav, footer, FAQ, and settings content without touching code.
- [ ] `schema.prisma` matches (or thoughtfully improves on) Section 7, and migrations run cleanly against Neon.
- [ ] Admin login, route protection, and role checks all work; no plaintext passwords anywhere.
- [ ] Cart, wishlist, discount codes, mock checkout, and order creation work end-to-end and are reflected in `/admin/orders`.
- [ ] Lighthouse (mobile): Performance/Accessibility/Best Practices/SEO all ≥ 95.
- [ ] `npm run build`, `npm run lint`, and `npx tsc --noEmit` all pass with zero errors.
- [ ] The repository is on GitHub with a real, phase-by-phase commit history.
- [ ] `README.md` and `.env.example` are complete; no secret is committed anywhere in the repo.
- [ ] The seed script produces a realistic, fully populated storefront on a fresh database.
- [ ] The site is fully responsive from 375px to 1920px+ with no broken layouts.
- [ ] The site is live on a Vercel URL, and the admin panel is reachable and functional on that live URL.
