'use client'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { registerSchema, registerSchemaForm } from '@/schema/register.schema'

export default function Register() {
    const form = useForm<registerSchemaForm>({
        resolver:zodResolver(registerSchema),
        defaultValues:{
            name:'',
            email:'',
            password:'',
            rePassword:'',
            phone:''
        }
    })
    function onSubmit(data:registerSchemaForm){

    }
    return (
        <>
            <h2 className='my-5'>Register Now:</h2>
            <Form {...form}>
                <form className='w-2/3 mx-auto' onSubmit={form.handleSubmit(onSubmit)}>
                    <FormField
                        name='name'
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='my-5'>
                                <FormLabel>name</FormLabel>
                                <FormControl>
                                    <div>
                                        <Input {...field} />
                                        <p>{field.value}</p>
                                    </div>
                                </FormControl>
                                <FormMessage></FormMessage>
                            </FormItem>
                        )}
                    />
                    <FormField
                        name='email'
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='my-5'>
                                <FormLabel>Email</FormLabel>
                                <FormControl>

                                    <Input type='email' {...field} />

                                </FormControl>
                                <FormMessage></FormMessage>
                            </FormItem>
                        )}
                    />
                    <FormField
                        name='password'
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='my-5'>
                                <FormLabel>Password</FormLabel>
                                <FormControl>

                                    <Input type='password' autoComplete='off' {...field} />

                                </FormControl>
                                <FormMessage></FormMessage>
                            </FormItem>
                        )}
                    />
                     <FormField
                        name='rePassword'
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='my-5'>
                                <FormLabel>RePassword</FormLabel>
                                <FormControl>

                                    <Input type='password' autoComplete='off' {...field} />

                                </FormControl>
                                <FormMessage></FormMessage>
                            </FormItem>
                        )}
                    />
                     <FormField
                        name='phone'
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='my-5'>
                                <FormLabel>Phone</FormLabel>
                                <FormControl>

                                    <Input type='phone' {...field} />

                                </FormControl>
                                <FormMessage></FormMessage>
                            </FormItem>
                        )}
                    />
                     <Button className='bg-main text-white my-5 ml-auto block cursor-pointer hover:bg-green-800'>Register</Button>
                </form>
            </Form>
        </>
    )
}
