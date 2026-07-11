import { prisma } from '@/lib/prisma'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import Link from 'next/link'

export default async function AdminContentPage() {
  const sections = await prisma.homepageSection.findMany({
    orderBy: { sortOrder: 'asc' }
  })

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading">Content Management</h1>
          <p className="text-muted-foreground">Manage homepage sections and content</p>
        </div>
        <Link href="/admin/content/new" className={buttonVariants()}>
          Add Section
        </Link>
      </div>

      <div className="bg-background rounded-lg border overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted text-muted-foreground uppercase">
            <tr>
              <th className="px-6 py-4 font-medium">Type</th>
              <th className="px-6 py-4 font-medium">Order</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {sections.map((section: any) => (
              <tr key={section.id} className="hover:bg-muted/50 transition-colors">
                <td className="px-6 py-4 font-medium capitalize">{section.type.replace('-', ' ')}</td>
                <td className="px-6 py-4">{section.sortOrder}</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    section.isVisible ? "bg-green-100 text-green-700" : "bg-zinc-100 text-zinc-700"
                  )}>
                    {section.isVisible ? 'Visible' : 'Hidden'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <Link href={`/admin/content/${section.id}/edit`} className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {sections.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                  No sections found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
