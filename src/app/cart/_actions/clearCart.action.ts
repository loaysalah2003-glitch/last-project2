'use server'
import { getTokenAuth } from "@/utilities/getTokenAuth"

export async function clearCart(productId: string) {
    const token= await getTokenAuth()
    if(!token)
        throw new Error('unauthorized!, Login First')
    const res = await fetch(`${process.env.API}/cart`, {
        cache:'no-store',
        method:'DELETE',
        headers: {
            'content-type': 'application/json',
            token
            }
            
    })
    const payload = await res.json()
    return payload
}