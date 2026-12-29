import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

export const SESSION_COOKIE = 'easyio_admin';
export const SESSION_SECONDS = 60 * 60 * 12;

// Fails closed: with no ADMIN_PASSWORD set, nobody can sign in.
function secret(): string | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  return `${process.env.AUTH_SECRET || ''}:${password}`;
}

const sign = (value: string, key: string) => createHmac('sha256', key).update(value).digest('hex');

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function checkPassword(input: string) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  return safeEqual(sign(input, 'password'), sign(password, 'password'));
}

export function createSessionToken() {
  const key = secret();
  if (!key) return null;
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  return `${expires}.${sign(expires, key)}`;
}

export function isValidSession(token: string | undefined) {
  const key = secret();
  if (!key || !token) return false;
  const [expires, signature] = token.split('.');
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  return safeEqual(signature, sign(expires, key));
}

export async function isAdmin() {
  return isValidSession((await cookies()).get(SESSION_COOKIE)?.value);
}

/** Call at the top of every admin server action: actions can be POSTed to any URL. */
export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error('Not authorised');
}
