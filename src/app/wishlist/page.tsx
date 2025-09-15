'use client'

import { useWishlist } from '@/context/WishlistContext'
import ProductItem from '../_component/ProductItem'

export default function WishlistPage() {
  const { wishlist } = useWishlist()

  if (wishlist.length === 0) {
    return <h2 className="text-center text-gray-500 mt-10"><i className='fa-solid fa-heart-broken text-green-500 text-9xl'></i></h2>
  }

  return (
    <div className="flex md:flex-col w-full  object-cover">
      {wishlist.map((product) => (
        <ProductItem  key={product._id} prod={product} />
      ))}
    </div>
  )
}

