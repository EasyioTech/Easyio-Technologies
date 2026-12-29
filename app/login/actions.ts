'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { checkPassword, createSessionToken, SESSION_COOKIE, SESSION_SECONDS } from '@/lib/auth';
import { rateLimit } from '@/lib/rate-limit';

export async function login(formData: FormData) {
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0] || 'unknown';
  const { success } = await rateLimit(`login-${ip}`, 5, 15 * 60 * 1000);
  if (!success) redirect('/login?error=limit');

  if (!checkPassword(String(formData.get('password') || ''))) redirect('/login?error=password');

  (await cookies()).set(SESSION_COOKIE, createSessionToken()!, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_SECONDS,
  });
  redirect('/dashboard');
}
