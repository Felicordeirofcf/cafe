import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Wind, CalendarClock, Truck, MapPin } from 'lucide-react';
import { getProduct, getProducts } from '@/lib/products';
import { PouchScene } from '@/components/art/PackShot';
import { AddToCart } from '@/components/AddToCart';
import { ProductCard } from '@/components/ProductCard';
import { brl } from '@/lib/format';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  return { title: p?.name ?? 'Produto' };
}

export default async function ProdutoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();

  const all = await getProducts();
  const outros = all.filter((x) => x.slug !== p.slug).slice(0, 3);
  const perUnit = Math.round(p.price_cents / p.units);

  return (
    <>
      <div className="container-x py-10">
        <nav className="mb-8 text-sm text-espresso/45">
          <Link href="/" className="hover:text-espresso">Início</Link>
          <span className="mx-2">/</span>
          <Link href="/loja" className="hover:text-espresso">Loja</Link>
          <span className="mx-2">/</span>
          <span className="text-espresso/70">{p.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="relative h-[480px] overflow-hidden rounded-xl2 bg-espresso">
            <PouchScene units={p.units} idx={p.units} className="h-full w-full" />
            {p.badge && <span className="badge absolute left-5 top-5 bg-espresso text-cream">{p.badge}</span>}
          </div>

          <div>
            <h1 className="h-display text-4xl">{p.name}</h1>
            {p.tagline && <p className="mt-2 text-lg text-espresso/55">{p.tagline}</p>}

            <div className="mt-6 flex items-end gap-3">
              <span className="font-display text-4xl font-semibold">{brl(p.price_cents)}</span>
              {p.compare_at_cents && (
                <span className="pb-1.5 text-lg text-espresso/35 line-through">{brl(p.compare_at_cents)}</span>
              )}
              {p.is_subscription && <span className="pb-2 text-espresso/50">/mês</span>}
            </div>
            <p className="mt-1 text-sm text-espresso/50">
              {brl(perUnit)} por pacote de 250g · {p.units} {p.units > 1 ? 'pacotes' : 'pacote'}
            </p>

            <p className="mt-6 leading-relaxed text-espresso/70">{p.description}</p>

            <AddToCart product={p} />

            <dl className="mt-8 grid gap-4 border-t border-espresso/10 pt-6 sm:grid-cols-2">
              {[
                { icon: Wind, t: 'Válvula desgaseificadora', d: 'O gás da torra sai, o oxigênio não entra.' },
                { icon: CalendarClock, t: 'Torra recente', d: 'Separado da torra mais nova disponível.' },
                { icon: MapPin, t: 'Entrega no Rio', d: 'Em mãos, valor combinado no WhatsApp.' },
                { icon: Truck, t: 'Correios', d: p.free_shipping ? 'Frete grátis neste kit.' : 'Frete calculado no checkout.' },
              ].map(({ icon: Icon, t, d }) => (
                <div key={t} className="flex gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-caramel-dark" strokeWidth={1.6} />
                  <div>
                    <dt className="text-sm font-semibold text-espresso">{t}</dt>
                    <dd className="text-sm text-espresso/55">{d}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <section className="container-x py-16">
        <h2 className="h-display mb-8 text-2xl">Leve mais e pague menos por pacote</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {outros.map((o) => <ProductCard key={o.slug} p={o} />)}
        </div>
      </section>
    </>
  );
}
