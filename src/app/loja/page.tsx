import { getProducts } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { BeanScatter } from '@/components/art/CoffeeBean';

export const metadata = { title: 'Loja' };

export default async function Loja() {
  const products = await getProducts();
  return (
    <>
      <section className="grain relative overflow-hidden border-b border-espresso/8 bg-cream-100">
        <BeanScatter />
        <div className="container-x relative py-14">
          <span className="eyebrow">Catálogo</span>
          <h1 className="h-display mt-2 text-4xl sm:text-5xl">Todos os kits</h1>
          <p className="mt-4 max-w-xl leading-relaxed text-espresso/60">
            Mesmo café em todos: 100% arábica, torrado e moído. Muda só a quantidade —
            e cada pacote a mais derruba o preço: de R$ 33 até R$ 30.
          </p>
        </div>
      </section>

      <section className="container-x py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} p={p} featured={p.badge === 'MAIS VENDIDO'} />
          ))}
        </div>
      </section>
    </>
  );
}
