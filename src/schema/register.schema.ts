

import * as z from 'zod'
import { refine } from 'zod/v4-mini'

export const registerSchema = z.object({
    name:z.string().nonempty('this field is required').min(2,'min is 2 char').max(10,'max 10 char'),
    email:z.string().nonempty('this field is required').email('not valid email'),
    password:z.string().nonempty('this field is required'),
    rePassword:z.string().nonempty('this field is required'),
    phone:z.string().nonempty('this field is required').regex(/^(002)?(01)[0-25]\d{8}$/)

}) 
.refine((data)=>data.password===data.rePassword,{
    path:['rePassword'],
    message:'not match'
})

export type registerSchemaForm=z.infer<typeof registerSchema>