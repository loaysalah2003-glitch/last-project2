import getProduct from '@/apis/product.api'
import { ProductInterface } from '@/interfaces/product.interface'
import React from 'react'
import ProductItem from './ProductItem'

export default async function FeaturedProduct() {

    const data:ProductInterface[] = await getProduct()

  return (
    <div className='flex flex-wrap'>
        
      {data.map((prod:ProductInterface)=><ProductItem key={prod._id} prod={prod}></ProductItem>)}
    </div>
  )
}
