import Link from 'next/link';
import { ArrowRight, Wind, MapPin, Truck, CalendarClock, MessageCircle } from 'lucide-react';
import { getProducts } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { PouchScene } from '@/components/art/PackShot';
import { BeanScatter } from '@/components/art/CoffeeBean';
import { SITE, waLink } from '@/lib/site';

export default async function Home() {
  const products = await getProducts();
  const shop = products.filter((p) => !p.is_subscription);

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="grain relative overflow-hidden bg-gradient-to-b from-cream-100 via-cream to-cream">
        <BeanScatter />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="rise">
            <span className="eyebrow">Minas Gerais · torra da semana</span>
            <h1 className="h-display mt-4 text-[2.6rem] leading-[1.05] sm:text-6xl">
              Sem rótulo.<br />
              <span className="text-caramel-dark">Só qualidade.</span>
            </h1>
            <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-espresso/65">
              100% arábica de Minas, torrado e moído na medida certa, em embalagem
              com válvula desgaseificadora. O que a gente cortou foi o rótulo e a
              propaganda — nunca o grão.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink(SITE.whatsapp, 'Oi! Quero pedir café. Me manda os combos?')}
                target="_blank" rel="noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" /> Pedir no WhatsApp
              </a>
              <Link href="/loja" className="btn-ghost">
                Ver os combos <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-espresso/10 pt-6">
              {[
                ['250g', 'por pacote'],
                ['100%', 'arábica'],
                ['R$ 30', 'a partir de'],
              ].map(([a, b]) => (
                <div key={a}>
                  <dt className="font-display text-2xl font-semibold text-espresso">{a}</dt>
                  <dd className="text-xs uppercase tracking-wider text-espresso/45">{b}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rise rise-2 relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-lift">
            <PouchScene units={1} idx={9} className="h-full w-full" />
          </div>
        </div>
      </section>

      {/* ---------------- DIFERENCIAIS ---------------- */}
      <section className="border-y border-espresso/8 bg-white">
        <div className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Wind, t: 'Válvula desgaseificadora', d: 'Deixa o gás da torra sair sem deixar o oxigênio entrar. É o que mantém o café vivo.' },
            { icon: CalendarClock, t: 'Torra da semana', d: 'Café de prateleira tem meses de torrado. O nosso sai com dias.' },
            { icon: MapPin, t: 'Entrega em mãos', d: 'Levo pessoalmente aqui na região. Combinamos dia e horário.' },
            { icon: MessageCircle, t: 'Atendimento direto', d: 'Você fala comigo, não com um robô. Pedido e entrega pelo WhatsApp.' },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t}>
              <Icon className="h-6 w-6 text-caramel-dark" strokeWidth={1.6} />
              <h3 className="mt-3 font-semibold text-espresso">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-espresso/55">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- PRODUTOS ---------------- */}
      <section id="kits" className="container-x py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Escolha o seu</span>
            <h2 className="h-display mt-2 text-3xl sm:text-4xl">Quanto maior o kit, mais barato o pacote</h2>
          </div>
          <Link href="/loja" className="text-sm font-semibold text-caramel-dark hover:underline">
            Ver tudo →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {shop.map((p) => (
            <ProductCard key={p.slug} p={p} featured={p.badge === 'MAIS VENDIDO'} />
          ))}
        </div>
      </section>

      {/* ---------------- ASSINATURA ---------------- */}
      <section className="relative overflow-hidden bg-espresso py-20 text-cream">
        <BeanScatter className="opacity-40" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-caramel-light">
              Assinatura mensal
            </span>
            <h2 className="h-display mt-3 text-3xl text-cream sm:text-4xl">
              Um quilo por mês, sempre da torra nova
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-cream/65">
              Quatro pacotes de 250g entregues todo mês, torrados poucos dias antes do envio.
              Frete grátis, sem fidelidade, cancela quando quiser.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-cream/75">
              {['4 pacotes de 250g por mês', 'Frete grátis para todo o Brasil', 'Prioridade na torra da semana', 'Cancelamento a qualquer momento'].map((i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-caramel" />{i}
                </li>
              ))}
            </ul>
            <Link href="/assinatura" className="btn-accent mt-8">
              Assinar por R$ 120/mês <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative mx-auto aspect-[5/4] w-full max-w-lg overflow-hidden rounded-[2rem] shadow-lift">
            <PouchScene units={4} idx={8} className="h-full w-full" />
          </div>
        </div>
      </section>

      {/* ---------------- COMO FUNCIONA ---------------- */}
      <section className="container-x py-20">
        <span className="eyebrow">Como funciona</span>
        <h2 className="h-display mt-2 text-3xl sm:text-4xl">Do pedido à xícara</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {[
            ['Escolhe o combo', 'Quanto mais pacotes, menor o preço por unidade.'],
            ['Clica e fala comigo', 'Cai direto no meu WhatsApp, com o pedido já escrito.'],
            ['A gente combina tudo', 'Dia, horário, forma de pagamento. Sem cadastro e sem carrinho.'],
            ['Separo da torra nova', 'Entrego em mãos e você toma café fresco no mesmo dia.'],
          ].map(([t, d], i) => (
            <li key={t} className="card p-6">
              <span className="font-display text-4xl font-semibold text-caramel/40">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 font-semibold text-espresso">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-espresso/55">{d}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
