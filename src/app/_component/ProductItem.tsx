import { ProductInterface } from '@/interfaces/product.interface'
import Image from 'next/image'
import React from 'react'
import Link from 'next/link'
import ProductItemBtn from '../products/_components/ProductItemBtn'
import HeartItem from './HeartItem'

export default function ProductItem({ prod }: { prod: ProductInterface }) {
    return (
        <div className='w-full sm:w-1/2 md:w-1/3 lg:w-1/6'>
            <div className='p-4'>
                
            
                <Link href={`/products/${prod._id}/${prod.category._id}`}>
                    <Image width={300} height={300} src={prod.imageCover} className='w-full' alt="" />
                    <span className='text-main'>{prod.category.name}</span>
                    <p className='line-clamp-1'>{prod.title}</p>

                    <div className='flex justify-between my-5 items-center'>
                        <div>
                            <div className={prod?.priceAfterDiscount ? 'line-through' : undefined}>
                                {prod.price} EGP
                            </div>
                            {prod.priceAfterDiscount && <span>{prod.priceAfterDiscount}EGP</span>}
                        </div>
                        <HeartItem product={prod}></HeartItem>
                        <span>{prod.ratingsAverage} <i className='fa-solid fa-star text-rating'></i></span>
                    </div>
                </Link>
                <ProductItemBtn id={prod._id}></ProductItemBtn>
            </div>
        </div>
    )
}
