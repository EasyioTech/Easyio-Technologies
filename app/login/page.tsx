import type { Metadata } from 'next';
import { login } from './actions';

export const metadata: Metadata = {
  title: 'Admin sign in | Easyio Technologies',
  robots: { index: false, follow: false },
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;

  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-zinc-950 text-zinc-50">
      <form action={login} className="w-full max-w-sm space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8">
        <h1 className="text-2xl font-bold">Admin sign in</h1>
        <label htmlFor="password" className="block text-sm text-zinc-400">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3"
        />
        {error && (
          <p role="alert" className="text-sm text-rose-400">
            {error === 'limit' ? 'Too many attempts. Try again in 15 minutes.' : 'Wrong password.'}
          </p>
        )}
        <button type="submit" className="w-full rounded-xl bg-white px-4 py-3 font-bold text-zinc-950">Sign in</button>
      </form>
    </main>
  );
}
