import { auth, signOut } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default async function AdminDashboard() {
  const session = await auth()
  
  if (!session?.user) {
    redirect('/admin/login')
  }

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-3xl font-bold font-heading text-primary">Dashboard</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Welcome, {session.user.name}</CardTitle>
          <CardDescription>
            Role: <span className="font-medium text-foreground">{session.user.role}</span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={async () => {
            'use server'
            await signOut({ redirectTo: '/admin/login' })
          }}>
            <Button variant="outline" type="submit">
              Sign Out
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
