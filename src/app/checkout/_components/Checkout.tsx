"use client"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { addressSchema, addressSchemaForm } from "@/schema/address.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { checkoutOnline } from "../_actions/checkout.actions"

export default function Checkout({cartId}:{cartId:string}) {
    const form = useForm<addressSchemaForm>({
        resolver:zodResolver(addressSchema),
        defaultValues: {
            details: '',
            city: '',
            phone: ''
        }
    })

   async function onSubmit(data:addressSchemaForm){
        const shippingAddress=data
        const res =await checkoutOnline(cartId,'',shippingAddress)


        if(res?.status==='success')
            window.location.href= res?.session?.url
    }
    return (
        <>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="w-2/3 mx-auto my-5">
                    <FormField
                        control={form.control}
                        name="details"
                        render={({ field }) => (
                            <FormItem className="my-3">
                                <FormLabel>details</FormLabel>
                                <FormControl>
                                    <Input  {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                            <FormItem className="my-3">
                                <FormLabel>city</FormLabel>
                                <FormControl>
                                    <Input  {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem className="my-3">
                                <FormLabel>phone</FormLabel>
                                <FormControl>
                                    <Input type="tel" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit">Submit</Button>
                </form>
            </Form>
        </>

    )
}
