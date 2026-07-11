import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CartItem = {
  productId: string
  variantId?: string
  name: string
  price: number
  quantity: number
  imageUrl?: string
}

interface CartStore {
  items: CartItem[]
  isCartOpen: boolean
  addItem: (item: CartItem) => void
  removeItem: (productId: string, variantId?: string) => void
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void
  clearCart: () => void
  setIsCartOpen: (isOpen: boolean) => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      isCartOpen: false,
      addItem: (item) => set((state) => {
        const existing = state.items.find(i => i.productId === item.productId && i.variantId === item.variantId)
        if (existing) {
          return {
            items: state.items.map(i => 
              i.productId === item.productId && i.variantId === item.variantId 
                ? { ...i, quantity: i.quantity + item.quantity } 
                : i
            ),
            isCartOpen: true
          }
        }
        return { items: [...state.items, item], isCartOpen: true }
      }),
      removeItem: (productId, variantId) => set((state) => ({
        items: state.items.filter(i => !(i.productId === productId && i.variantId === variantId))
      })),
      updateQuantity: (productId, quantity, variantId) => set((state) => ({
        items: state.items.map(i => 
          i.productId === productId && i.variantId === variantId 
            ? { ...i, quantity } 
            : i
        )
      })),
      clearCart: () => set({ items: [] }),
      setIsCartOpen: (isOpen) => set({ isCartOpen: isOpen })
    }),
    {
      name: 'bellaj-cart-storage',
      partialize: (state) => ({ items: state.items })
    }
  )
)

interface WishlistStore {
  items: string[] // productIds
  toggleItem: (productId: string) => void
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set) => ({
      items: [],
      toggleItem: (productId) => set((state) => {
        if (state.items.includes(productId)) {
          return { items: state.items.filter(id => id !== productId) }
        }
        return { items: [...state.items, productId] }
      })
    }),
    {
      name: 'bellaj-wishlist-storage'
    }
  )
)
