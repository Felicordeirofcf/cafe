-- =========================================================
--  CAFE ORIGEM - schema completo (rode no SQL Editor do Supabase)
-- =========================================================

create extension if not exists pgcrypto;

-- ---------------- PRODUTOS ----------------
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text,
  description text,
  price_cents int not null,
  compare_at_cents int,
  units int not null default 1,
  weight_grams int not null default 280,
  stock int not null default 0,
  free_shipping boolean not null default false,
  is_subscription boolean not null default false,
  badge text,
  active boolean not null default true,
  sort int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------- PERFIS ----------------
create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  phone text,
  cep text,
  address jsonb,
  role text not null default 'customer',
  created_at timestamptz not null default now()
);

create or replace function handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'phone')
  on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users for each row execute function handle_new_user();

-- ---------------- PEDIDOS ----------------
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  user_id uuid references auth.users on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  status text not null default 'pending',
  payment_status text not null default 'pending',
  payment_id text,
  payment_method text,
  subtotal_cents int not null,
  shipping_cents int not null default 0,
  discount_cents int not null default 0,
  total_cents int not null,
  shipping_method text,
  shipping_carrier text,
  shipping_days int,
  shipping_to_arrange boolean not null default false,
  tracking_code text,
  address jsonb,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_user_idx on orders(user_id);
create index if not exists orders_status_idx on orders(status);
create index if not exists orders_created_idx on orders(created_at desc);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders on delete cascade,
  product_id uuid references products on delete set null,
  slug text,
  name text not null,
  unit_price_cents int not null,
  quantity int not null,
  units int not null default 1,
  weight_grams int not null default 280
);
create index if not exists order_items_order_idx on order_items(order_id);

-- ---------------- EVENTOS DO PEDIDO (timeline) ----------------
create table if not exists order_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders on delete cascade,
  status text not null,
  message text,
  created_at timestamptz not null default now()
);

-- ---------------- TEMPLATES DE WHATSAPP ----------------
create table if not exists whatsapp_templates (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  title text not null,
  body text not null,
  sort int not null default 0
);

-- ---------------- LEADS / NEWSLETTER ----------------
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text,
  phone text,
  email text,
  source text,
  created_at timestamptz not null default now()
);

-- =========================================================
--  RLS
-- =========================================================
alter table products enable row level security;
alter table profiles enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table order_events enable row level security;
alter table leads enable row level security;
alter table whatsapp_templates enable row level security;

drop policy if exists "produtos publicos" on products;
create policy "produtos publicos" on products for select using (active = true);

drop policy if exists "perfil proprio" on profiles;
create policy "perfil proprio" on profiles for select using (auth.uid() = id);
drop policy if exists "perfil update proprio" on profiles;
create policy "perfil update proprio" on profiles for update using (auth.uid() = id);

drop policy if exists "pedidos proprios" on orders;
create policy "pedidos proprios" on orders for select using (auth.uid() = user_id);

drop policy if exists "itens proprios" on order_items;
create policy "itens proprios" on order_items for select
  using (exists (select 1 from orders o where o.id = order_id and o.user_id = auth.uid()));

drop policy if exists "eventos proprios" on order_events;
create policy "eventos proprios" on order_events for select
  using (exists (select 1 from orders o where o.id = order_id and o.user_id = auth.uid()));

drop policy if exists "leads insert" on leads;
create policy "leads insert" on leads for insert with check (true);

-- O painel admin usa a SERVICE ROLE KEY no servidor, que ignora RLS.

-- =========================================================
--  SEED - catalogo inicial (precos da estrategia)
-- =========================================================
insert into products (slug, name, tagline, description, price_cents, compare_at_cents, units, weight_grams, stock, free_shipping, is_subscription, badge, sort)
values
 ('pacote-250g','Pacote 250g','Torra fresca, moido na hora do pedido',
  'Cafe 100% arabica, torrado e moido. Embalagem com valvula desgaseificadora de 250g, com data de torra impressa. Rende cerca de 20 xicaras.',
  3300, null, 1, 280, 30, false, false, null, 1),
 ('dupla-500g','Dupla - 2x250g','Dois pacotes, R$ 32 cada',
  'Dois pacotes de 250g de cafe 100% arabica torrado e moido. Ideal para quem toma cafe todo dia e nao quer ficar sem.',
  6400, 6600, 2, 560, 15, false, false, 'ECONOMIA', 2),
 ('trio-750g','Trio - 3x250g','Tres pacotes, R$ 31 cada',
  'Tres pacotes de 250g. O formato mais pedido: cafe fresco por quase um mes inteiro, numa entrega so.',
  9300, 9900, 3, 840, 10, false, false, 'MAIS VENDIDO', 3),
 ('caixa-1kg','Caixa - 4x250g','Quatro pacotes, R$ 30 cada - o melhor preco',
  'Quatro pacotes de 250g, um quilo de cafe 100% arabica torrado e moido. O menor preco por pacote da loja.',
  12000, 13200, 4, 1120, 8, false, false, 'MELHOR PRECO', 4),
 ('assinatura-mensal','Assinatura Mensal - 4x250g','Seu cafe chega todo mes, sempre fresco',
  'Um quilo de cafe por mes, torrado poucos dias antes do envio. Frete gratis, cancele quando quiser.',
  12000, null, 4, 1120, 99, false, true, 'ASSINATURA', 5)
on conflict (slug) do nothing;

insert into whatsapp_templates (key, title, body, sort) values
 ('pedido_confirmado','Pedido confirmado','Oi {{nome}}! Aqui e o {{loja}}. Seu pedido {{codigo}} foi confirmado. Total de {{total}}. Ja estou separando seu cafe e te aviso quando sair para entrega.',1),
 ('pagamento_pendente','Pagamento pendente','Oi {{nome}}! Seu pedido {{codigo}} esta aguardando o pagamento. Qualquer duvida me chama por aqui que eu te ajudo.',2),
 ('pedido_enviado','Pedido enviado','Oi {{nome}}! Seu pedido {{codigo}} saiu para entrega. Codigo de rastreio: {{rastreio}}.',3),
 ('entrega_rio','Combinar entrega no Rio','Oi {{nome}}! Sobre o pedido {{codigo}}: faco a entrega em maos aqui no Rio. Qual o melhor dia e horario para voce?',4),
 ('recompra','Lembrete de recompra','Oi {{nome}}! Faz um mes que voce pediu o cafe. Ja esta acabando? Tenho torra nova saindo essa semana.',5),
 ('torra_nova','Avisar torra nova','Oi {{nome}}! Saiu torra nova hoje. Se quiser garantir o seu, me avisa que eu separo.',6)
on conflict (key) do nothing;
