import Link from 'next/link';
import { PouchScene } from '@/components/art/PackShot';
import { BeanScatter } from '@/components/art/CoffeeBean';
import { SITE, waLink } from '@/lib/site';

export const metadata = { title: 'O café' };

export default function Sobre() {
  return (
    <>
      <section className="grain relative overflow-hidden bg-cream-100">
        <BeanScatter />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2">
          <div>
            <span className="eyebrow">O café</span>
            <h1 className="h-display mt-2 text-4xl sm:text-5xl">
              O rótulo não faz o café
            </h1>
            <p className="mt-5 leading-relaxed text-espresso/65">
              Boa parte do que se paga numa prateleira de supermercado é embalagem,
              distribuição e propaganda. Aqui o pacote é preto, liso, com válvula —
              e todo o resto do valor está no grão.
            </p>
          </div>
          <div className="mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] shadow-lift">
            <PouchScene units={1} idx={6} className="h-full w-full" />
          </div>
        </div>
      </section>

      <section className="container-x grid gap-10 py-16 md:grid-cols-3">
        {[
          { t: '100% arábica', d: 'Sem robusta, sem mistura. Arábica de Minas Gerais, a região que produz os cafés mais premiados do país — corpo equilibrado, acidez limpa e doçura natural.' },
          { t: 'Torrado e moído', d: 'Torra média, que preserva a doçura sem queimar o grão, e moagem adequada para coador de papel, pano e prensa. Chega pronto pra usar.' },
          { t: 'Válvula desgaseificadora', d: 'Café recém-torrado libera CO₂ por dias. A válvula deixa esse gás sair sem deixar o oxigênio entrar — é o que impede o café de envelhecer no pacote.' },
        ].map(({ t, d }) => (
          <div key={t}>
            <h2 className="h-display text-xl">{t}</h2>
            <p className="mt-3 text-sm leading-relaxed text-espresso/60">{d}</p>
          </div>
        ))}
      </section>

      <section className="border-y border-espresso/8 bg-white py-16">
        <div className="container-x">
          <h2 className="h-display text-3xl">Por que o pacote não tem rótulo</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <p className="leading-relaxed text-espresso/65">
              Um rótulo bonito custa dinheiro, e esse dinheiro sai de algum lugar: ou do seu
              bolso, ou da qualidade do que está dentro. A escolha aqui foi manter o pacote
              simples e colocar a diferença no café.
            </p>
            <p className="leading-relaxed text-espresso/65">
              A embalagem é a mesma usada por torrefações para seus cafés especiais: pacote
              stand-up com barreira contra luz e oxigênio e válvula unidirecional. Muda só
              o que está impresso por fora — que é nada.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <h2 className="h-display text-3xl">Entrega</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <h3 className="font-semibold">No Rio de Janeiro</h3>
            <p className="mt-2 text-sm leading-relaxed text-espresso/60">
              Entrego em mãos na capital e na Grande Rio. No checkout você escolhe
              &quot;entrega em mãos&quot; e a gente combina dia, horário e valor pelo WhatsApp.
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold">Resto do Brasil</h3>
            <p className="mt-2 text-sm leading-relaxed text-espresso/60">
              Envio pelos Correios com cálculo de frete automático no checkout.
              Frete grátis em pedidos acima de R$ 144.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/loja" className="btn-primary">Ver os kits</Link>
          <a href={waLink(SITE.whatsapp, 'Oi! Tenho uma dúvida sobre o café.')} target="_blank" rel="noreferrer" className="btn-ghost">
            Tirar dúvida no WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
