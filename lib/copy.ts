import type { Locale } from "./i18n/translations";
import type { CategoryKey } from "./menu-data";

type Cats = Record<CategoryKey, string>;

export type Copy = {
  nav: { home: string; menu: string; stores: string; events: string; contact: string; order: string; menuLabel: string; close: string };
  hero: { tagline: string; order: string; stores: string; seo: string };
  best: { title: string; all: string };
  cane: { title: string; body: string; cta: string };
  stores: { title: string; open: string; closed: string; daily: string; directions: string; opensAt: string };
  trailer: { title: string; body: string; cta: string };
  voices: { title: string; rating: string; prev: string; next: string; page: string };
  insta: { title: string; cta: string };
  footer: { tagline: string; explore: string; hours: string; rights: string; built: string };
  menu: { title: string; subtitle: string; order: string; popular: string; categories: Cats; nav: string };
  locations: { title: string; subtitle: string; address: string; hours: string; call: string };
  events: {
    title: string; body: string; bringTitle: string; bring: string[]; formTitle: string;
    name: string; email: string; phone: string; date: string; place: string; guests: string; message: string;
    send: string; sending: string; success: string; error: string; required: string; invalidEmail: string; optional: string;
  };
  contact: { title: string; subtitle: string; channels: string };
};

const catsPT: Cats = {
  pasteis: "Pastéis", doces: "Pastéis doces", tapiocas: "Tapiocas", salgados: "Salgados",
  porcoes: "Porções", caldo: "Caldo de cana", bebidas: "Bebidas",
};

export const copy: Record<Locale, Copy> = {
  "pt-PT": {
    nav: { home: "Início", menu: "Menu", stores: "Lojas", events: "Eventos", contact: "Contacto", order: "Pedir", menuLabel: "Abrir menu", close: "Fechar menu" },
    hero: { tagline: "Pastéis fritos na hora. Caldo de cana a sério.", order: "Pedir online", stores: "Ver lojas", seo: "Pastéis, mini salgados e caldo de cana em Águeda e Aveiro" },
    best: { title: "Os mais pedidos", all: "Ver menu completo" },
    cane: { title: "Caldo de cana", body: "Sumo de cana-de-açúcar obtido por prensagem. É daqui que vem o nome.", cta: "Ver bebidas" },
    stores: { title: "Duas lojas, uma só fome", open: "Aberto agora", closed: "Fechado", daily: "Todos os dias", directions: "Como chegar", opensAt: "Abre às" },
    trailer: { title: "O trailer vai ter contigo.", body: "Pastéis e caldo de cana no teu evento. Conta-nos a data e o local.", cta: "Pedir orçamento" },
    voices: { title: "Quem já provou", rating: "4,7 no Uber Eats", prev: "Avaliações anteriores", next: "Mais avaliações", page: "Ir para a avaliação" },
    insta: { title: "Segue o dia a dia", cta: "@caldicana.pt" },
    footer: { tagline: "Pastéis, mini salgados e caldo de cana.", explore: "Explorar", hours: "Horários", rights: "Todos os direitos reservados.", built: "Desenvolvido pela" },
    menu: { title: "Menu", subtitle: "Feito e frito na hora. Preços iguais aos do Uber Eats.", order: "Pedir online", popular: "Favorito", categories: catsPT, nav: "Categorias do menu" },
    locations: { title: "Lojas", subtitle: "Águeda e Aveiro. Passa por cá.", address: "Morada", hours: "Horário", call: "Ligar" },
    events: {
      title: "Eventos com o trailer", body: "Levamos a Caldicana até ti. Diz-nos o que estás a planear e respondemos com uma proposta.",
      bringTitle: "Ideal para", bring: ["Aniversários e festas privadas", "Casamentos e batizados", "Empresas e inaugurações", "Feiras e festivais"],
      formTitle: "Pedir orçamento", name: "Nome", email: "E-mail", phone: "Telefone", date: "Data do evento", place: "Local", guests: "Nº de convidados", message: "Mais detalhes",
      send: "Enviar pedido", sending: "A enviar…", success: "Pedido enviado. Respondemos em breve.", error: "Não foi possível enviar. Tenta de novo ou fala connosco por WhatsApp.", required: "Campo obrigatório", invalidEmail: "E-mail inválido", optional: "opcional",
    },
    contact: { title: "Contacto", subtitle: "Fala connosco pelo canal que preferires.", channels: "Canais" },
  },
  "pt-BR": {
    nav: { home: "Início", menu: "Cardápio", stores: "Lojas", events: "Eventos", contact: "Contato", order: "Pedir", menuLabel: "Abrir menu", close: "Fechar menu" },
    hero: { tagline: "Pastel fritinho na hora. Caldo de cana de verdade.", order: "Pedir online", stores: "Ver lojas", seo: "Pastéis, mini salgados e caldo de cana em Águeda e Aveiro" },
    best: { title: "Os mais pedidos", all: "Ver cardápio completo" },
    cane: { title: "Caldo de cana", body: "Suco de cana-de-açúcar tirado na prensa. É daqui que vem o nome.", cta: "Ver bebidas" },
    stores: { title: "Duas lojas, uma só fome", open: "Aberto agora", closed: "Fechado", daily: "Todos os dias", directions: "Como chegar", opensAt: "Abre às" },
    trailer: { title: "O trailer vai até você.", body: "Pastéis e caldo de cana no seu evento. Conte a data e o local.", cta: "Pedir orçamento" },
    voices: { title: "Quem já provou", rating: "4,7 no Uber Eats", prev: "Avaliações anteriores", next: "Mais avaliações", page: "Ir para a avaliação" },
    insta: { title: "Acompanhe o dia a dia", cta: "@caldicana.pt" },
    footer: { tagline: "Pastéis, mini salgados e caldo de cana.", explore: "Explorar", hours: "Horários", rights: "Todos os direitos reservados.", built: "Desenvolvido pela" },
    menu: { title: "Cardápio", subtitle: "Feito e frito na hora. Preços iguais aos do Uber Eats.", order: "Pedir online", popular: "Favorito", categories: catsPT, nav: "Categorias do cardápio" },
    locations: { title: "Lojas", subtitle: "Águeda e Aveiro. Passe por aqui.", address: "Endereço", hours: "Horário", call: "Ligar" },
    events: {
      title: "Eventos com o trailer", body: "A gente leva a Caldicana até você. Conte o que está planejando e respondemos com uma proposta.",
      bringTitle: "Ideal para", bring: ["Aniversários e festas privadas", "Casamentos e batizados", "Empresas e inaugurações", "Feiras e festivais"],
      formTitle: "Pedir orçamento", name: "Nome", email: "E-mail", phone: "Telefone", date: "Data do evento", place: "Local", guests: "Nº de convidados", message: "Mais detalhes",
      send: "Enviar pedido", sending: "Enviando…", success: "Pedido enviado. Respondemos em breve.", error: "Não foi possível enviar. Tente de novo ou fale com a gente no WhatsApp.", required: "Campo obrigatório", invalidEmail: "E-mail inválido", optional: "opcional",
    },
    contact: { title: "Contato", subtitle: "Fale com a gente pelo canal que preferir.", channels: "Canais" },
  },
  en: {
    nav: { home: "Home", menu: "Menu", stores: "Stores", events: "Events", contact: "Contact", order: "Order", menuLabel: "Open menu", close: "Close menu" },
    hero: { tagline: "Pastéis fried to order. Real sugarcane juice.", order: "Order online", stores: "Find a store", seo: "Brazilian pastéis, mini snacks and sugarcane juice in Águeda and Aveiro" },
    best: { title: "Most ordered", all: "See full menu" },
    cane: { title: "Sugarcane juice", body: "Juice pressed straight from sugarcane. It is where our name comes from.", cta: "See drinks" },
    stores: { title: "Two stores, one appetite", open: "Open now", closed: "Closed", daily: "Every day", directions: "Get directions", opensAt: "Opens at" },
    trailer: { title: "The trailer comes to you.", body: "Pastéis and sugarcane juice at your event. Tell us the date and place.", cta: "Request a quote" },
    voices: { title: "From people who tried it", rating: "4.7 on Uber Eats", prev: "Previous reviews", next: "More reviews", page: "Go to review" },
    insta: { title: "Follow along", cta: "@caldicana.pt" },
    footer: { tagline: "Pastéis, mini snacks and sugarcane juice.", explore: "Explore", hours: "Opening hours", rights: "All rights reserved.", built: "Developed by" },
    menu: { title: "Menu", subtitle: "Made and fried to order. Same prices as Uber Eats.", order: "Order online", popular: "Favourite", categories: { pasteis: "Pastéis", doces: "Sweet pastéis", tapiocas: "Tapiocas", salgados: "Savoury snacks", porcoes: "Sharing portions", caldo: "Sugarcane juice", bebidas: "Drinks" }, nav: "Menu categories" },
    locations: { title: "Stores", subtitle: "Águeda and Aveiro. Come say hi.", address: "Address", hours: "Opening hours", call: "Call" },
    events: {
      title: "Events with the trailer", body: "We bring Caldicana to you. Tell us what you are planning and we will reply with a proposal.",
      bringTitle: "Great for", bring: ["Birthdays and private parties", "Weddings and christenings", "Companies and openings", "Fairs and festivals"],
      formTitle: "Request a quote", name: "Name", email: "Email", phone: "Phone", date: "Event date", place: "Location", guests: "Number of guests", message: "More details",
      send: "Send request", sending: "Sending…", success: "Request sent. We will reply soon.", error: "Could not send. Try again or message us on WhatsApp.", required: "Required field", invalidEmail: "Invalid email", optional: "optional",
    },
    contact: { title: "Contact", subtitle: "Reach us on whichever channel suits you.", channels: "Channels" },
  },
  es: {
    nav: { home: "Inicio", menu: "Carta", stores: "Tiendas", events: "Eventos", contact: "Contacto", order: "Pedir", menuLabel: "Abrir menú", close: "Cerrar menú" },
    hero: { tagline: "Pasteles fritos al momento. Caldo de caña de verdad.", order: "Pedir online", stores: "Ver tiendas", seo: "Pasteles, mini salgados y caldo de caña en Águeda y Aveiro" },
    best: { title: "Los más pedidos", all: "Ver la carta completa" },
    cane: { title: "Caldo de caña", body: "Jugo de caña de azúcar obtenido por prensado. De ahí viene el nombre.", cta: "Ver bebidas" },
    stores: { title: "Dos tiendas, un solo hambre", open: "Abierto ahora", closed: "Cerrado", daily: "Todos los días", directions: "Cómo llegar", opensAt: "Abre a las" },
    trailer: { title: "El trailer va hasta ti.", body: "Pasteles y caldo de caña en tu evento. Cuéntanos la fecha y el lugar.", cta: "Pedir presupuesto" },
    voices: { title: "Quienes ya lo probaron", rating: "4,7 en Uber Eats", prev: "Reseñas anteriores", next: "Más reseñas", page: "Ir a la reseña" },
    insta: { title: "Síguenos", cta: "@caldicana.pt" },
    footer: { tagline: "Pasteles, mini salgados y caldo de caña.", explore: "Explorar", hours: "Horarios", rights: "Todos los derechos reservados.", built: "Desarrollado por" },
    menu: { title: "Carta", subtitle: "Hecho y frito al momento. Mismos precios que en Uber Eats.", order: "Pedir online", popular: "Favorito", categories: { pasteis: "Pasteles", doces: "Pasteles dulces", tapiocas: "Tapiocas", salgados: "Salgados", porcoes: "Raciones", caldo: "Caldo de caña", bebidas: "Bebidas" }, nav: "Categorías de la carta" },
    locations: { title: "Tiendas", subtitle: "Águeda y Aveiro. Pásate por aquí.", address: "Dirección", hours: "Horario", call: "Llamar" },
    events: {
      title: "Eventos con el trailer", body: "Llevamos Caldicana hasta ti. Cuéntanos qué planeas y te respondemos con una propuesta.",
      bringTitle: "Ideal para", bring: ["Cumpleaños y fiestas privadas", "Bodas y bautizos", "Empresas e inauguraciones", "Ferias y festivales"],
      formTitle: "Pedir presupuesto", name: "Nombre", email: "Correo", phone: "Teléfono", date: "Fecha del evento", place: "Lugar", guests: "Nº de invitados", message: "Más detalles",
      send: "Enviar solicitud", sending: "Enviando…", success: "Solicitud enviada. Respondemos pronto.", error: "No se pudo enviar. Inténtalo de nuevo o escríbenos por WhatsApp.", required: "Campo obligatorio", invalidEmail: "Correo no válido", optional: "opcional",
    },
    contact: { title: "Contacto", subtitle: "Habla con nosotros por el canal que prefieras.", channels: "Canales" },
  },
};

// Avaliações reais de clientes (texto original, sem tradução).
export const REVIEWS = [
  { quote: "Acabámos de conhecer a loja de Aveiro e fomos super bem atendidos. Os pastéis muito saborosos e bem recheados, o sumo de cana delicioso e bem fresco. Tudo 5 estrelas!", author: "Carla Falcão", place: "Aveiro" },
  { quote: "Um pedaço de casa. Muito bom! Sumo de cana delicioso e pastel saboroso. Ambiente tranquilo e atendimento excelente. Sucesso!!!!", author: "Letícia Bernado", place: "Aveiro" },
  { quote: "Experiência maravilhosa 😃, pastel frito na hora, com um sabor mesmo tradicional. E um sumo de cana que estava maravilhoso.", author: "Debora Grigolin", place: "Aveiro" },
  { quote: "Atendimento muito bom e de excelente qualidade, sumo de cana muito bom e feito mesmo com cana-de-açúcar verdadeira.", author: "Guilherme Ribeiro", place: "Aveiro" },
  { quote: "Tudo maravilhoso: comida, ambiente e atendimento. Já conheci as duas lojas, Águeda e Aveiro, e adorei 🥰", author: "Tereza Lima", place: "Aveiro" },
];
