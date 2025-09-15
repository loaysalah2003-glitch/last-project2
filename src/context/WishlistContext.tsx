'use client'
import { createContext, useContext, useEffect, useState } from "react"
import { ProductInterface } from "@/interfaces/product.interface"

type WishlistContextType = {
  wishlist: ProductInterface[]
  toggleWishlist: (product: ProductInterface) => void
  isInWishlist: (id: string) => boolean
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export const WishlistProvider = ({ children }: { children: React.ReactNode }) => {
  const [wishlist, setWishlist] = useState<ProductInterface[]>([])

  useEffect(() => {
    const stored = localStorage.getItem("wishlist")
    if (stored) {
      setWishlist(JSON.parse(stored))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist))
  }, [wishlist])

  const toggleWishlist = (product: ProductInterface) => {
    setWishlist(prev =>
      prev.find(p => p._id === product._id)
        ? prev.filter(p => p._id !== product._id)
        : [...prev, product]
    )
  }

  const isInWishlist = (id: string) => {
    return wishlist.some(p => p._id === id)
  }

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return context
}


