import { auth, signOut } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { ReactNode } from 'react'
import Link from 'next/link'
import { LayoutDashboard, Package, ShoppingCart, FileText, Settings, LogOut } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await auth()
  
  if (!session?.user) {
    redirect('/admin/login')
  }

  return (
    <div className="flex min-h-screen bg-muted/20">
      {/* Sidebar */}
      <aside className="w-64 bg-background border-r flex flex-col">
        <div className="p-6 border-b h-16 flex items-center">
          <Link href="/admin" className="font-heading text-xl font-bold text-primary tracking-tight">
            Admin Panel
          </Link>
        </div>
        
        <nav className="flex-1 p-4 flex flex-col gap-2">
          <Link href="/admin" className={cn(buttonVariants({ variant: 'ghost' }), "justify-start gap-3")}>
            <LayoutDashboard className="w-4 h-4" /> Dashboard
          </Link>
          <Link href="/admin/products" className={cn(buttonVariants({ variant: 'ghost' }), "justify-start gap-3")}>
            <Package className="w-4 h-4" /> Products
          </Link>
          <Link href="/admin/orders" className={cn(buttonVariants({ variant: 'ghost' }), "justify-start gap-3")}>
            <ShoppingCart className="w-4 h-4" /> Orders
          </Link>
          <Link href="/admin/content" className={cn(buttonVariants({ variant: 'ghost' }), "justify-start gap-3")}>
            <FileText className="w-4 h-4" /> Content
          </Link>
          
          <div className="mt-auto pt-4 border-t flex flex-col gap-2">
            <Button variant="ghost" className="justify-start gap-3" disabled>
              <Settings className="w-4 h-4" /> Settings
            </Button>
            <form action={async () => {
              'use server'
              await signOut({ redirectTo: '/admin/login' })
            }}>
              <Button variant="ghost" type="submit" className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10">
                <LogOut className="w-4 h-4" /> Sign Out
              </Button>
            </form>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 bg-background border-b flex items-center px-8 justify-between shrink-0">
          <h2 className="font-semibold text-lg text-muted-foreground">bellaj_bijoux</h2>
          <div className="flex items-center gap-4">
            <div className="text-sm">
              <span className="text-muted-foreground">Logged in as </span>
              <span className="font-medium">{session.user.name}</span>
            </div>
            <div className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
              {session.user.role}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
