'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { LogoMark } from '@/components/art/Logo';
import { maskPhone } from '@/lib/format';

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<'entrar' | 'criar'>('entrar');
  const [f, setF] = useState({ email: '', password: '', name: '', phone: '' });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setMsg('');
    try {
      const sb = supabaseBrowser();
      if (mode === 'entrar') {
        const { error } = await sb.auth.signInWithPassword({ email: f.email, password: f.password });
        if (error) throw error;
        router.push('/conta'); router.refresh();
      } else {
        const { error } = await sb.auth.signUp({
          email: f.email, password: f.password,
          options: { data: { full_name: f.name, phone: f.phone } },
        });
        if (error) throw error;
        setMsg('Conta criada. Se pedir confirmação, verifique seu e-mail.');
        setMode('entrar');
      }
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Não consegui autenticar.');
    }
    setLoading(false);
  }

  return (
    <div className="container-x flex max-w-md flex-col items-center py-20">
      <LogoMark className="h-12 w-12" />
      <h1 className="h-display mt-5 text-2xl">
        {mode === 'entrar' ? 'Entrar na sua conta' : 'Criar conta'}
      </h1>
      <p className="mt-1.5 text-center text-sm text-espresso/55">
        Para acompanhar seus pedidos e repetir a compra em um clique.
      </p>

      <form onSubmit={submit} className="card mt-8 w-full space-y-4 p-6">
        {mode === 'criar' && (
          <>
            <div>
              <label className="label">Nome</label>
              <input className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required />
            </div>
            <div>
              <label className="label">WhatsApp</label>
              <input className="input" value={f.phone} onChange={(e) => setF({ ...f, phone: maskPhone(e.target.value) })} />
            </div>
          </>
        )}
        <div>
          <label className="label">E-mail</label>
          <input className="input" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required />
        </div>
        <div>
          <label className="label">Senha</label>
          <input className="input" type="password" minLength={6} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required />
        </div>

        {msg && <p className="rounded-xl bg-cream-100 p-3 text-sm text-espresso/70">{msg}</p>}

        <button className="btn-primary w-full" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : mode === 'entrar' ? 'Entrar' : 'Criar conta'}
        </button>

        <button type="button" onClick={() => { setMode(mode === 'entrar' ? 'criar' : 'entrar'); setMsg(''); }}
          className="w-full text-center text-sm text-espresso/55 hover:text-espresso">
          {mode === 'entrar' ? 'Não tenho conta — criar agora' : 'Já tenho conta — entrar'}
        </button>
      </form>
    </div>
  );
}
