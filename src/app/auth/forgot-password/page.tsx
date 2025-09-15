'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'


const schema = z.object({
  email: z.string().email('Enter a valid email'),
  resetCode: z.string().optional(),
  newPassword: z.string().min(6, 'Password must be at least 6 chars').optional(),
})

type FormValues = z.infer<typeof schema>

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<'email' | 'reset'>('email')
  const router = useRouter()

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', resetCode: '', newPassword: '' },
  })

  async function onSubmit(values: FormValues) {
    try {
   
      if (step === 'email') {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API}/auth/forgotPasswords`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: values.email }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => null)
          throw new Error(err?.message || 'Failed to send reset code')
        }
        
        alert('Reset code sent to your email (check spam).')
        setStep('reset')
        return
      }

      
      if (step === 'reset') {
        if (!values.resetCode || !values.newPassword || !values.email) {
          alert('Please fill email, reset code and new password.')
          return
        }

       
        const verifyRes = await fetch(`${process.env.NEXT_PUBLIC_API}/auth/verifyResetCode`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ resetCode: values.resetCode }),
        })

        if (!verifyRes.ok) {
          const err = await verifyRes.json().catch(() => null)
          throw new Error(err?.message || 'Invalid reset code')
        }

        
        const resetRes = await fetch(`${process.env.NEXT_PUBLIC_API}/auth/resetPassword`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: values.email,
            newPassword: values.newPassword,
            resetCode: values.resetCode,
          }),
        })

        if (!resetRes.ok) {
          const err = await resetRes.json().catch(() => null)
          throw new Error(err?.message || 'Failed to reset password')
        }

        alert('Password reset successful. Please login with your new password.')
        router.push('/auth/login')
      }
    } catch (error: any) {
      console.error('Forgot/reset error:', error)
      alert(error?.message || 'Something went wrong. Try again.')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Forgot / Reset Password</h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            name="email"
            control={form.control}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="Your email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {step === 'email' && (
            <div>
              <p className="text-sm text-gray-600 mb-2">Enter your account email to receive a reset code.</p>
            </div>
          )}

          {step === 'reset' && (
            <>
              <FormField
                name="resetCode"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Reset Code</FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="Enter reset code" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                name="newPassword"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="New password (min 6 chars)" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </>
          )}

          <Button type="submit" className="w-full">
            {step === 'email' ? 'Send Reset Code' : 'Reset Password'}
          </Button>
        </form>
      </Form>

      
      <div className="mt-4 flex justify-between">
        {step === 'reset' && (
          <button
            className="text-sm text-gray-600 hover:underline"
            onClick={(e) => {
              e.preventDefault()
              setStep('email')
            }}
          >
            Back
          </button>
        )}
      </div>
    </div>
  )
}
