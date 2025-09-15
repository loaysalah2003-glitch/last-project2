
'use client'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { loginSchema, loginSchemaForm } from '@/schema/login.schema'
import { signIn } from 'next-auth/react'
import Link from 'next/link'


export default function Login() {
    const form = useForm<loginSchemaForm>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: ''
        }
    })

    const firstError = Object.keys(form.formState.errors)[0]

    async function onSubmit(data: loginSchemaForm) {
        const res = await signIn('credentials', {
            email: data.email,
            password: data.password,
            redirect: false,
            callbackUrl: '/'
        })
        if (res?.ok)
            window.location.href = res?.url || ''
        else
            console.log(res?.error)
    }

    function handleGitHubSignIn() {
        signIn('github', {
            callbackUrl: '/'
        })
    }

    return (
        <>
            <h2 className='my-5'>Login Now:</h2>
            <Form {...form}>
                <form className='w-2/3 mx-auto' onSubmit={form.handleSubmit(onSubmit)}>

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
                    <div className="text-right">
                        <Link href="/auth/forgot-password" className="text-blue-600 text-sm hover:underline">
                            Forgot password?
                        </Link>
                    </div>

                    <Button className='bg-main text-white my-5 ml-auto block cursor-pointer hover:bg-main'>Login</Button>
                </form>
            </Form>
            <div className='text-center'>
                <Button onClick={handleGitHubSignIn} className=''>Login with GitHub <i className='fa-brands fa-github'></i></Button>
            </div>
        </>
    )
}