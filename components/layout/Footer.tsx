import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="font-heading text-2xl font-bold text-foreground">
              bellaj_bijoux
            </Link>
            <p className="mt-4 text-sm">
              Crafting timeless elegance. Ethically sourced and beautifully designed jewelry for every occasion.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/collections/the-signature-line" className="hover:text-foreground">Signature Line</Link></li>
              <li><Link href="/categories/necklaces" className="hover:text-foreground">Necklaces</Link></li>
              <li><Link href="/categories/rings" className="hover:text-foreground">Rings</Link></li>
              <li><Link href="/categories/earrings" className="hover:text-foreground">Earrings</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/faq" className="hover:text-foreground">FAQ</Link></li>
              <li><Link href="/shipping" className="hover:text-foreground">Shipping Policy</Link></li>
              <li><Link href="/returns" className="hover:text-foreground">Returns & Exchanges</Link></li>
              <li><Link href="/contact" className="hover:text-foreground">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe for exclusive offers and new arrivals.</p>
            <form className="flex space-x-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
              <button 
                type="submit"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t text-center text-sm">
          <p>&copy; {new Date().getFullYear()} bellaj_bijoux. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
