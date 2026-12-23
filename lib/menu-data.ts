export type CategoryKey =
  | "pasteis" | "doces" | "tapiocas" | "salgados" | "porcoes" | "caldo" | "bebidas";

export type Product = {
  name: string;
  price: string;
  description?: string;
  /** recorte transparente em /assets/cut */
  cut?: string;
  /** fotografia real (não recortada) */
  photo?: string;
  popular?: boolean;
};

const c = (f: string) => `/assets/cut/${f}.webp`;

// Preços e descrições alinhados com o Uber Eats (dez/2026).
export const CATEGORY_ORDER: CategoryKey[] = [
  "pasteis", "doces", "tapiocas", "salgados", "porcoes", "caldo", "bebidas",
];

export const PRODUCTS: Record<CategoryKey, Product[]> = {
  pasteis: [
    { name: "Pastel de Frango", price: "6,50 €", description: "Frango, queijo e tempero da casa.", cut: c("frango") },
    { name: "Pastel de Frango com Catupiry", price: "7,80 €", description: "Frango, catupiry e tempero da casa.", cut: c("frango-catupiry"), popular: true },
    { name: "Pastel de Frango da Casa", price: "8,45 €", description: "Frango, queijo, tomate, cebola, milho e tempero da casa.", cut: c("frango-da-casa") },
    { name: "Pastel de Carne", price: "7,80 €", description: "Carne, queijo e tempero da casa.", cut: c("carne") },
    { name: "Pastel de Carne da Casa", price: "8,00 €", description: "Carne, queijo, tomate, cebola, milho e tempero da casa.", cut: c("carne-da-casa"), popular: true },
    { name: "Pastel de Carne Seca", price: "8,50 €", description: "Carne seca, queijo, cebola roxa e tempero da casa.", cut: c("carne-seca"), popular: true },
    { name: "Pastel de Calabresa", price: "7,80 €", description: "Calabresa, queijo, cebola roxa e tempero da casa.", cut: c("calabresa"), popular: true },
    { name: "Pastel de Pizza", price: "5,85 €", description: "Queijo, fiambre, tomate, azeitona e orégãos.", cut: c("pizza") },
    { name: "Pastel de Queijo", price: "5,85 €", description: "Queijo, orégano e tempero da casa.", cut: c("queijo") },
  ],
  doces: [
    { name: "Romeu e Julieta", price: "6,50 €", description: "Queijo e goiabada cremosa.", cut: c("romeu-e-julieta") },
    { name: "Chocolate Preto", price: "5,20 €", description: "Pastel doce recheado com chocolate preto.", cut: c("chocolate-preto"), popular: true },
    { name: "Chocolate Branco", price: "5,20 €", description: "Massa e recheio de chocolate branco." },
    { name: "Morango com Nutella", price: "6,50 €", description: "Massa crocante, morangos e Nutella.", photo: "/assets/cut/photo-morango-nutella.webp", popular: true },
    { name: "Banana Real", price: "5,85 €", cut: c("banana-real") },
  ],
  tapiocas: [
    { name: "Tapioca de Frango", price: "7,80 €", description: "Frango, queijo e tempero da casa.", cut: c("tapioca-frango") },
    { name: "Tapioca de Frango com Catupiry", price: "8,60 €", description: "Frango, catupiry e tempero da casa.", cut: c("tapioca-frango-catupiry") },
    { name: "Tapioca de Frango da Casa", price: "8,90 €", description: "Frango, queijo, tomate, cebola, milho e tempero da casa.", cut: c("tapioca-frango-casa") },
    { name: "Tapioca de Carne", price: "8,40 €", description: "Carne, queijo mussarela e tempero da casa.", cut: c("tapioca-carne") },
    { name: "Tapioca de Carne da Casa", price: "8,90 €", description: "Carne, queijo, tomate, cebola, milho e tempero da casa.", cut: c("tapioca-carne-casa") },
    { name: "Tapioca de Carne Seca", price: "9,60 €", description: "Carne seca, queijo mussarela, cebola roxa e tempero da casa.", cut: c("tapioca-carne-seca") },
    { name: "Tapioca de Pizza", price: "6,90 €", description: "Queijo, fiambre, tomate, azeitona e orégano.", cut: c("tapioca-pizza")},
    { name: "Tapioca de Queijo", price: "6,90 €", description: "Queijo, orégano e tempero da casa.", cut: c("tapioca-queijo") },
    { name: "Tapioca de Chocolate", price: "6,50 €", description: "Chocolate preto, branco ou misto.", cut: c("tapioca-chocolate") },
    { name: "Tapioca de Morango com Nutella", price: "7,80 €", description: "Morangos e Nutella.", cut: c("tapioca-morango-nutella") },
  ],
  salgados: [
    { name: "Coxinha", price: "4,55 €", description: "Uma unidade crocante, com recheio à escolha.", cut: c("coxinha-tradicional"), popular: true },
    { name: "Coxinha com Catupiry", price: "4,55 €", description: "Uma unidade crocante." },
    { name: "Empada de Frango", price: "4,00 €", description: "Empada individual recheada com frango.", cut: c("empada-frango") },
    { name: "Kibe", price: "4,55 €", description: "Trigo bulgur e especiarias.", cut: c("kibe")},
  ],
  porcoes: [
    { name: "Mini Coxinhas (10 un.)", price: "7,67 €", description: "Para partilhar.", popular: true },
    { name: "Bolinhas de Queijo (10 un.)", price: "7,67 €", description: "Para partilhar." },
    { name: "Dadinhos de Tapioca (10 un.)", price: "7,99 €", description: "Cubos de tapioca crocantes.", cut: c("dadinhos-de-tapioca-10") },
    { name: "Mini Kibe (10 un.)", price: "7,67 €", description: "Trigo bulgur e especiarias." },
    { name: "Mini Churros (10 un.)", price: "7,67 €" },
    { name: "Batata Frita", price: "7,67 €", cut: c("batata-frita") },
    { name: "Batata Frita com Bacon e Cheddar", price: "9,48 €", description: "Bacon crocante e cheddar derretido.", cut: c("batata-bacon-cheddar") },
  ],
  caldo: [
    { name: "Caldo de Cana", price: "5,07 €", description: "Sumo de cana-de-açúcar obtido por prensagem.", cut: c("caldo-copo"), popular: true },
  ],
  bebidas: [
    { name: "Coca-Cola", price: "2,34 €", description: "Lata.", cut: c("coca-cola") },
    { name: "Coca-Cola Zero", price: "2,34 €", description: "Lata.", cut: c("coca-cola-zero") },
    { name: "Ice Tea Pêssego", price: "2,34 €", cut: c("ice-tea-pessego") },
    { name: "Ice Tea Limão", price: "2,34 €", cut: c("ice-tea-limao") },
    { name: "Água Mineral", price: "1,30 €", cut: c("agua-mineral") },
    { name: "Cerveja Mini", price: "2,34 €", cut: c("cerveja-mini") },
  ],
};

// Os mais pedidos (ordem do Uber Eats)
export const BEST_SELLERS: Product[] = [
  PRODUCTS.pasteis[6], // calabresa
  PRODUCTS.pasteis[5], // carne seca
  PRODUCTS.pasteis[1], // frango catupiry
  PRODUCTS.pasteis[4], // carne da casa
  PRODUCTS.salgados[0], // coxinha
];
