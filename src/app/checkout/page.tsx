'use client';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Loader2, MapPin, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import { useCart, cartTotals } from '@/lib/cart';
import { brl, maskCep, maskPhone, onlyDigits } from '@/lib/format';
import type { ShippingOption } from '@/lib/types';

export default function Checkout() {
  const router = useRouter();
  const { lines, clear } = useCart();
  const totals = useMemo(() => cartTotals(lines), [lines]);

  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', cep: '', street: '', number: '',
    complement: '', district: '', city: '', state: '', notes: '',
  });
  const [options, setOptions] = useState<ShippingOption[]>([]);
  const [chosen, setChosen] = useState<ShippingOption | null>(null);
  const [loadingCep, setLoadingCep] = useState(false);
  const [loadingFrete, setLoadingFrete] = useState(false);
  const [sending, setSending] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => setMounted(true), []);

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  // CEP -> endereco (ViaCEP) + cotacao de frete
  useEffect(() => {
    const cep = onlyDigits(form.cep);
    if (cep.length !== 8) { setOptions([]); setChosen(null); return; }

    let cancel = false;
    (async () => {
      setLoadingCep(true);
      try {
        const r = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const d = await r.json();
        if (!cancel && !d.erro) {
          setForm((f) => ({
            ...f,
            street: f.street || d.logradouro || '',
            district: f.district || d.bairro || '',
            city: d.localidade || '',
            state: d.uf || '',
          }));
        }
      } catch { /* segue sem autopreencher */ }
      setLoadingCep(false);

      setLoadingFrete(true);
      try {
        const r = await fetch('/api/frete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cep,
            weightGrams: totals.weightGrams,
            units: totals.units,
            subtotalCents: totals.subtotalCents,
            hasFreeShippingItem: totals.hasFreeShippingItem,
          }),
        });
        const d = await r.json();
        if (!cancel) {
          setOptions(d.options || []);
          setChosen((d.options || [])[0] ?? null);
        }
      } catch {
        if (!cancel) setOptions([]);
      }
      setLoadingFrete(false);
    })();

    return () => { cancel = true; };
  }, [form.cep, totals.weightGrams, totals.units, totals.subtotalCents, totals.hasFreeShippingItem]);

  const shippingCents = chosen?.priceCents ?? 0;
  const total = totals.subtotalCents + shippingCents;

  const valido =
    form.name.trim().length > 2 &&
    /\S+@\S+\.\S+/.test(form.email) &&
    onlyDigits(form.phone).length >= 10 &&
    onlyDigits(form.cep).length === 8 &&
    form.street && form.number && form.city && form.state && chosen;

  async function finalizar() {
    if (!valido || sending) return;
    setSending(true); setErro('');
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lines,
          name: form.name, email: form.email, phone: form.phone,
          notes: form.notes,
          shippingCents,
          shippingName: chosen?.name,
          shippingCarrier: chosen?.carrier,
          shippingDays: chosen?.days,
          shippingToArrange: chosen?.toArrange ?? false,
          address: {
            cep: onlyDigits(form.cep), street: form.street, number: form.number,
            complement: form.complement, district: form.district,
            city: form.city, state: form.state,
          },
        }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error || 'Erro');
      clear();
      if (d.checkoutUrl) window.location.href = d.checkoutUrl;
      else router.push(`/pedido/${d.code}`);
    } catch {
      setErro('Não consegui finalizar o pedido. Tente de novo ou chame no WhatsApp.');
      setSending(false);
    }
  }

  if (!mounted) return <div className="container-x py-24" />;
  if (!lines.length) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="h-display text-2xl">Seu carrinho está vazio</h1>
        <Link href="/loja" className="btn-primary mt-6">Ver os kits</Link>
      </div>
    );
  }

  return (
    <div className="container-x py-12">
      <h1 className="h-display text-3xl">Finalizar pedido</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          {/* dados */}
          <section className="card p-6">
            <h2 className="h-display text-lg">Seus dados</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label">Nome completo</label>
                <input className="input" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Como está no documento" />
              </div>
              <div>
                <label className="label">E-mail</label>
                <input className="input" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="voce@email.com" />
              </div>
              <div>
                <label className="label">WhatsApp</label>
                <input className="input" value={form.phone} onChange={(e) => set('phone', maskPhone(e.target.value))} placeholder="(21) 99999-9999" />
              </div>
            </div>
          </section>

          {/* endereco */}
          <section className="card p-6">
            <h2 className="h-display flex items-center gap-2 text-lg">
              <MapPin className="h-4 w-4 text-caramel-dark" /> Endereço de entrega
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-6">
              <div className="sm:col-span-2">
                <label className="label">CEP</label>
                <div className="relative">
                  <input className="input" value={form.cep} onChange={(e) => set('cep', maskCep(e.target.value))} placeholder="00000-000" inputMode="numeric" />
                  {loadingCep && <Loader2 className="absolute right-3 top-3.5 h-4 w-4 animate-spin text-espresso/40" />}
                </div>
              </div>
              <div className="sm:col-span-4">
                <label className="label">Rua</label>
                <input className="input" value={form.street} onChange={(e) => set('street', e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Número</label>
                <input className="input" value={form.number} onChange={(e) => set('number', e.target.value)} />
              </div>
              <div className="sm:col-span-4">
                <label className="label">Complemento</label>
                <input className="input" value={form.complement} onChange={(e) => set('complement', e.target.value)} placeholder="Apto, bloco, referência" />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Bairro</label>
                <input className="input" value={form.district} onChange={(e) => set('district', e.target.value)} />
              </div>
              <div className="sm:col-span-3">
                <label className="label">Cidade</label>
                <input className="input" value={form.city} onChange={(e) => set('city', e.target.value)} />
              </div>
              <div className="sm:col-span-1">
                <label className="label">UF</label>
                <input className="input" value={form.state} onChange={(e) => set('state', e.target.value.toUpperCase().slice(0, 2))} />
              </div>
            </div>
          </section>

          {/* frete */}
          <section className="card p-6">
            <h2 className="h-display flex items-center gap-2 text-lg">
              <Truck className="h-4 w-4 text-caramel-dark" /> Entrega
            </h2>

            {onlyDigits(form.cep).length !== 8 && (
              <p className="mt-3 text-sm text-espresso/50">Informe o CEP para ver as opções.</p>
            )}
            {loadingFrete && (
              <p className="mt-3 flex items-center gap-2 text-sm text-espresso/50">
                <Loader2 className="h-4 w-4 animate-spin" /> Calculando o frete…
              </p>
            )}

            <div className="mt-4 space-y-2.5">
              {options.map((o) => (
                <label key={o.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                    chosen?.id === o.id ? 'border-caramel bg-caramel/5 ring-2 ring-caramel/20' : 'border-espresso/12 hover:border-espresso/25'
                  }`}>
                  <input type="radio" name="frete" checked={chosen?.id === o.id} onChange={() => setChosen(o)} className="accent-caramel" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-espresso">{o.name}</p>
                    <p className="text-xs text-espresso/50">
                      {o.toArrange ? 'Valor e horário combinados por WhatsApp'
                        : o.days ? `${o.carrier} · até ${o.days} dias úteis` : o.carrier}
                    </p>
                    {o.note && <p className="mt-0.5 text-xs text-caramel-dark">{o.note}</p>}
                  </div>
                  <span className="font-display text-base font-semibold">
                    {o.toArrange ? 'a combinar' : o.priceCents === 0 ? 'grátis' : brl(o.priceCents)}
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-5">
              <label className="label">Observação (opcional)</label>
              <textarea className="input min-h-20" value={form.notes} onChange={(e) => set('notes', e.target.value)}
                placeholder="Ex: entregar depois das 18h, deixar na portaria…" />
            </div>
          </section>
        </div>

        {/* resumo */}
        <aside className="card h-fit p-6 lg:sticky lg:top-24">
          <h2 className="h-display text-lg">Resumo</h2>

          <ul className="mt-4 space-y-2 text-sm">
            {lines.map((l) => (
              <li key={l.slug} className="flex justify-between gap-3">
                <span className="text-espresso/65">{l.quantity}× {l.name}</span>
                <span className="font-medium">{brl(l.priceCents * l.quantity)}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-t border-espresso/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-espresso/60">Subtotal</dt><dd>{brl(totals.subtotalCents)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-espresso/60">Frete</dt>
              <dd>{chosen?.toArrange ? 'a combinar' : shippingCents === 0 ? 'grátis' : brl(shippingCents)}</dd>
            </div>
          </dl>

          <div className="mt-4 flex items-end justify-between border-t border-espresso/10 pt-4">
            <span className="font-semibold">Total</span>
            <span className="font-display text-2xl font-semibold">{brl(total)}</span>
          </div>

          {erro && <p className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{erro}</p>}

          <button onClick={finalizar} disabled={!valido || sending} className="btn-primary mt-5 w-full">
            {sending ? <><Loader2 className="h-4 w-4 animate-spin" /> Processando…</> : <>Pagar {brl(total)} <ArrowRight className="h-4 w-4" /></>}
          </button>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-espresso/45">
            <ShieldCheck className="h-3.5 w-3.5" /> Pagamento por Pix ou cartão via Mercado Pago
          </p>
        </aside>
      </div>
    </div>
  );
}
