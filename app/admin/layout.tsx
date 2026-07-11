import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { ReactNode } from 'react'

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await auth()
  
  if (!session?.user) {
    redirect('/admin/login')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* 
        Placeholder shell for Phase 2.
        Full sidebar and navigation will be built in Phase 5.
      */}
      {children}
    </div>
  )
}
