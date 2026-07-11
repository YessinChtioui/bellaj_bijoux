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
