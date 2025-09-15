'use client'
import React from 'react'
import { useWishlist } from '@/context/WishlistContext'
import { ProductInterface } from '@/interfaces/product.interface'

export default function HeartItem({ product }: { product: ProductInterface }) {
  const { toggleWishlist, isInWishlist } = useWishlist()
  const isLiked = isInWishlist(product._id)

  return (
    <i
      onClick={() => toggleWishlist(product)}
      className={`fa-solid fa-heart cursor-pointer ${isLiked ? 'text-red-500' : 'text-gray-300'}`}
    ></i>
  )
}


