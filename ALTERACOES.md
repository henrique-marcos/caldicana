# Caldicana 2.0 — redesign (WebSkale)

## Conceito
A página é o caldo de cana. O hero abre com o caldo a subir e a tornar-se o fundo claro do site, e uma
nuvem de pastéis emerge dele. Os pastéis flutuam, reagem ao rato (parallax) e, no computador, podem ser
arrastados (voltam ao sítio ao largar). No telemóvel respondem ao toque e não bloqueiam o scroll.
A entrada completa toca só na 1.ª visita da sessão e respeita `prefers-reduced-motion`.

## Onde mexer
- `components/home/hero.tsx` — animação do hero. Lista `ITEMS` no topo: aí trocas/adicionas pastéis (e o copo de caldo de cana), posições e tamanhos.
- `lib/copy.ts` — textos nos 4 idiomas (PT, PT-BR, EN, ES) e as 5 avaliações reais de clientes (`REVIEWS`, texto original).
- `components/home/voices.tsx` — carrossel de avaliações (scroll-snap, setas, pontos, avanço automático que pausa ao interagir).
- `lib/links.ts` — links externos. `ORDER_PLATFORMS` (Uber Eats + Bolt Food) alimenta o botão "Pedir online" (`components/order-button.tsx`).
- `components/mobile-menu.tsx` + bloco "Menu móvel" no fim de `app/globals.css` — animação do menu hambúrguer (tempos e easings estão no CSS).
- `lib/stores.ts` — moradas e horários das lojas (o "aberto agora" usa a hora de Portugal).
- `lib/menu-data.ts` — menu e preços (alinhado com o Uber Eats).
- `app/globals.css` — paleta (seiva, folha, caldo, bagaço, mel) e animações.
- `public/assets/cut/` — fotos recortadas dos produtos (geradas das originais).

## A confirmar com o cliente
1. Horário de Águeda (14:00–22:45 do Uber Eats): abre à segunda-feira?
2. Pastel de Camarão saiu do menu (não existe no Uber Eats). Tapiocas e Churros entraram.
3. Chocolate Branco não tem foto utilizável.
4. Textos da página Eventos (tipos de evento) são sugestão.

## Variáveis de ambiente (formulários, EmailJS)
NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

## Se `npm run dev` falhar no Windows
Se aparecer erro do SWC ou de módulos em falta, a pasta `node_modules` ficou corrompida: apaga `node_modules` e `.next` e corre `npm ci`.

## Removido
Páginas Galeria e Sobre (redirecionam para a home), modo escuro, `next/font/google` (fontes agora locais).
