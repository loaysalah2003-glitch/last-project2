
import * as z from 'zod'


export const loginSchema = z.object({
    
    email:z.string().nonempty('this field is required').email('not valid email'),
    password:z.string().nonempty('this field is required')
}) 

export type loginSchemaForm=z.infer<typeof loginSchema>