import getSingleProduct from '@/apis/singleproduct.api'
import { ProductInterface } from '@/interfaces/product.interface'
import Image from 'next/image'
import React from 'react'
import ProductItemBtn from '../_components/ProductItemBtn'
import getProductInCat from '@/apis/getProductInCat.api'
import ProductItem from '@/app/_component/ProductItem'

export default async function page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params

    const data = await getSingleProduct(id[0]) as ProductInterface
    const catProducts: ProductInterface[] = await getProductInCat(id[1])

    if (!data || !catProducts)

        return <div>Product Not Found</div>


    return (
        <>
            <div className='flex flex-wrap md:flex-nowrap gap-4 items-center'>
                <div className='w-full md:w-1/3'>
                    <Image src={data.imageCover} width={300} height={300} className='object-cover w-full ' alt='' />
                </div>
                <div className='w-full md:w-2/3 p-4'>
                    <h3>{data.title}</h3>
                    <p className='text-gray-400 my-3'>{data.description}</p>
                    <p>{data.category.name}</p>
                    <div className='flex justify-between my-5 items-center'>
                        <span>{data.price}EGP</span>
                        <span>{data.ratingsAverage} <i className='fa-solid fa-star text-rating'></i></span>
                    </div>
                    <ProductItemBtn id={data._id}></ProductItemBtn>
                </div>

            </div>
            <h2 className='my-5'>Related Product</h2>
            <div className='flex flex-wrap'>

                {catProducts.map((prod: ProductInterface) => <ProductItem key={prod._id} prod={prod}></ProductItem>)}
            </div>
        </>
    )
}
