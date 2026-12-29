import { useState } from 'react';
import { request } from '../api.js';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function AuthForm({ onLogin }) {
  const [isNew, setIsNew] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { token } = await request(`/auth/${isNew ? 'register' : 'login'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      onLogin(token);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  const field = 'mt-1 w-full rounded-full border border-slate-200 bg-white px-5 py-3 focus:outline-2 focus:outline-[#15212f]';

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <form onSubmit={submit} className="w-full max-w-sm rounded-3xl bg-white p-8">
          <h1 className="text-3xl font-bold tracking-tighter">{isNew ? 'Create your account' : 'Welcome back'}</h1>
          <label className="mt-6 block text-sm">
            Email
            <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
          </label>
          <label className="mt-4 block text-sm">
            Password (8 characters or more)
            <input type="password" autoComplete={isNew ? 'new-password' : 'current-password'} required minLength={8} maxLength={72}
              value={password} onChange={(e) => setPassword(e.target.value)} className={field} />
          </label>
          {error && <p role="alert" className="mt-3 text-red-700">{error}</p>}
          <button disabled={busy} className="mt-6 w-full rounded-full bg-[#15212f] py-3 font-medium text-white disabled:opacity-50">
            {busy ? 'Please wait...' : isNew ? 'Sign up' : 'Log in'}
          </button>
          <button type="button" onClick={() => { setIsNew(!isNew); setError(''); }} className="mt-4 w-full text-sm underline">
            {isNew ? 'I already have an account' : 'Create an account'}
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
