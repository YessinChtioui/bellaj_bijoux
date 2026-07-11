import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'

export default async function CheckoutSuccessPage(props: { searchParams: Promise<{ orderId?: string }> }) {
  const searchParams = await props.searchParams
  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <h1 className="text-4xl font-heading font-bold text-primary mb-4">Order Confirmed!</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Thank you for your purchase. Your order #{searchParams.orderId} is being processed.
      </p>
      <Link href="/" className={buttonVariants({ size: 'lg' })}>
        Continue Shopping
      </Link>
    </div>
  )
}
