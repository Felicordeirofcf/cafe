import Link from 'next/link';
import { Check } from 'lucide-react';
import { getProducts } from '@/lib/products';
import { AddToCart } from '@/components/AddToCart';
import { PouchScene } from '@/components/art/PackShot';
import { BeanScatter } from '@/components/art/CoffeeBean';
import { brl } from '@/lib/format';

export const metadata = { title: 'Assinatura' };

export default async function Assinatura() {
  const products = await getProducts();
  const plano = products.find((p) => p.is_subscription);

  return (
    <section className="relative overflow-hidden bg-espresso py-16 text-cream">
      <BeanScatter className="opacity-40" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
        <div>
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-caramel-light">
            Assinatura mensal
          </span>
          <h1 className="h-display mt-3 text-4xl text-cream sm:text-5xl">
            Nunca mais fique sem café bom
          </h1>
          <p className="mt-5 max-w-md leading-relaxed text-cream/65">
            Um quilo por mês — quatro pacotes de 250g — torrados poucos dias antes
            de sair para a entrega. Dividir em pacotes menores é o que mantém o
            frescor até o último café do mês.
          </p>

          <ul className="mt-8 space-y-3">
            {[
              '4 pacotes de 250g todo mês',
              'Frete grátis para todo o Brasil',
              'Prioridade na torra da semana',
              'Sem fidelidade — cancele quando quiser',
              'Aviso no WhatsApp antes de cada envio',
            ].map((i) => (
              <li key={i} className="flex gap-3 text-sm text-cream/80">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-caramel-light" />{i}
              </li>
            ))}
          </ul>

          {plano && (
            <div className="mt-8 rounded-xl2 border border-cream/15 bg-cream/5 p-6">
              <div className="flex items-end gap-2">
                <span className="font-display text-4xl font-semibold text-cream">{brl(plano.price_cents)}</span>
                <span className="pb-2 text-cream/55">/mês</span>
              </div>
              <p className="mt-1 text-sm text-cream/55">
                {brl(Math.round(plano.price_cents / plano.units))} por pacote · frete incluso
              </p>
              <div className="mt-4 [&_.btn-primary]:bg-caramel [&_.btn-primary]:text-white hover:[&_.btn-primary]:bg-caramel-dark">
                <AddToCart product={plano} />
              </div>
            </div>
          )}

          <p className="mt-6 text-xs text-cream/40">
            A primeira entrega sai em até 3 dias úteis. As seguintes, sempre na mesma semana do mês.
            <Link href="/sobre" className="ml-1 underline hover:text-cream/70">Saiba mais sobre o café</Link>.
          </p>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-lift">
          <PouchScene units={4} idx={7} className="h-full w-full" />
        </div>
      </div>
    </section>
  );
}
