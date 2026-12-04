# Sem Rótulo — loja de café

Loja completa em Next.js 15 para venda de café 100% arábica torrado e moído:
catálogo, carrinho, checkout com frete calculado, área do cliente e painel
administrativo com WhatsApp.

## Stack

- **Next.js 15** (App Router) + TypeScript + Tailwind CSS
- **Supabase** — banco Postgres e autenticação
- **Mercado Pago** — Checkout Pro (Pix e cartão)
- **Melhor Envio** — cálculo de frete (Correios, Jadlog e outras)
- **Z-API** *(opcional)* — disparo automático de WhatsApp
- Deploy na **Vercel**

## O que já está pronto

| Área | Rota | O que faz |
|---|---|---|
| Home | `/` | Hero, diferenciais, kits, assinatura |
| Loja | `/loja` | Catálogo completo |
| Produto | `/produto/[slug]` | Detalhe, quantidade, adicionar ao carrinho |
| Assinatura | `/assinatura` | Plano mensal de 4×250g |
| O café | `/sobre` | Posicionamento e entrega |
| Carrinho | `/carrinho` | Itens, barra de frete grátis |
| Checkout | `/checkout` | CEP, endereço automático, frete, pagamento |
| Pedido | `/pedido/[code]` | Confirmação e status |
| Conta | `/conta` | Histórico e rastreio do cliente |
| Painel | `/admin` | Receita, ticket médio, estoque baixo |
| Pedidos | `/admin/pedidos` | Status, rastreio, WhatsApp por pedido |
| Produtos | `/admin/produtos` | Editar preço, estoque e visibilidade |
| Clientes | `/admin/clientes` | Base ordenada por gasto, botão de recompra |
| WhatsApp | `/admin/whatsapp` | Templates e disparo em massa |

A loja **roda sem nenhuma credencial**: sem Supabase ela usa um catálogo local,
e sem Melhor Envio usa uma tabela de frete embutida por região e peso.

## Rodando localmente

```bash
npm install
cp .env.example .env.local   # preencha o que tiver
npm run dev
```

## Configuração

### 1. Supabase

1. Crie um projeto em supabase.com
2. SQL Editor → cole o conteúdo de `supabase/schema.sql` → Run
3. Settings → API → copie `URL`, `anon key` e `service_role key` para o `.env.local`
4. Para virar admin: crie sua conta em `/login`, depois no SQL Editor rode
   `update profiles set role = 'admin' where id = (select id from auth.users where email = 'SEU@EMAIL');`

### 2. Mercado Pago

1. Crie a aplicação em mercadopago.com.br/developers
2. Copie o **Access Token** de produção para `MP_ACCESS_TOKEN`
3. Em Webhooks, aponte para `https://SEUDOMINIO/api/webhooks/mercadopago`

### 3. Melhor Envio

1. Conta em melhorenvio.com.br → Gerenciar → Tokens
2. Gere um token com os escopos `shipping-calculate`
3. `MELHOR_ENVIO_TOKEN=...` e `MELHOR_ENVIO_SANDBOX=false`
4. `ORIGIN_CEP` = o CEP de onde você posta

Sem token, a tabela fixa em `src/lib/shipping.ts` assume. Ajuste os valores lá
se os preços reais dos Correios forem diferentes.

### 4. Entrega no Rio

As faixas de CEP atendidas com entrega em mãos ficam em `RIO_RANGES`, em
`src/lib/shipping.ts`. A opção aparece como "a combinar" e o cliente é
direcionado ao WhatsApp.

### 5. WhatsApp automático (opcional)

Sem Z-API, todos os botões abrem o WhatsApp Web com a mensagem pronta.
Com `ZAPI_INSTANCE`, `ZAPI_TOKEN` e `ZAPI_CLIENT_TOKEN`, as mensagens de
pedido novo e pagamento aprovado saem sozinhas.

## Deploy na Vercel

1. vercel.com → New Project → importe este repositório
2. Cole as variáveis de ambiente do `.env.example`
3. Deploy
4. Domínio: aponte `cafesemrotulo.com.br` em Settings → Domains
   (no registro.br, mude os servidores DNS para os da Vercel)
5. Atualize `NEXT_PUBLIC_SITE_URL` para o domínio final

## Preços configurados

| Kit | Preço | Por pacote |
|---|---|---|
| 1×250g | R$ 39 | R$ 39,00 |
| 2×250g | R$ 75 | R$ 37,50 |
| 3×250g | R$ 105 | R$ 35,00 |
| 4×250g | R$ 132 | R$ 33,00 |
| Assinatura 4×250g | R$ 149/mês | R$ 37,25 · frete incluso |

Escada estritamente decrescente: cada pacote a mais baixa o preço unitário.
A assinatura custa mais por pacote que a Caixa, mas inclui o frete — entregue
sai mais barato (R$ 149 contra R$ 132 + frete).

Frete grátis a partir de R$ 180 (`SITE.freeShippingFromCents` em `src/lib/site.ts`).
