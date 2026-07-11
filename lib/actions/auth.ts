'use server'

import { signIn } from '@/lib/auth'
import { AuthError } from 'next-auth'
import { loginSchema } from '@/lib/validations/auth'

export async function loginAction(prevState: string | undefined, formData: FormData) {
  const data = Object.fromEntries(formData.entries())
  const parsed = loginSchema.safeParse(data)

  if (!parsed.success) {
    return 'Invalid form data.'
  }

  try {
    await signIn('credentials', {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo: '/admin',
    })
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid email or password.'
        default:
          return 'Something went wrong.'
      }
    }
    throw error
  }
}
