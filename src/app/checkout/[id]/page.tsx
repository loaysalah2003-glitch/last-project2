import React from 'react'
import Checkout from '../_components/Checkout'

export default async function Page({ params }: { params: Promise< { id: string }> }) {
    const data = await params
    console.log(data?.id)
  return (
    <div>
      <Checkout cartId={data?.id}></Checkout>
    </div>
  )
}

