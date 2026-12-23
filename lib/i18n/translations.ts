export type Locale = "pt-PT" | "pt-BR" | "en" | "es";

export const locales: { code: Locale; label: string; flag: string; name: string }[] = [
  { code: "pt-PT", label: "PT", flag: "🇵🇹", name: "Português (PT)" },
  { code: "pt-BR", label: "BR", flag: "🇧🇷", name: "Português (BR)" },
  { code: "en", label: "EN", flag: "🇬🇧", name: "English" },
  { code: "es", label: "ES", flag: "🇪🇸", name: "Español" },
];

export type Translations = typeof translations.en;

export const translations = {
  "pt-PT": {
    nav: {
      home: "Início",
      about: "Sobre Nós",
      menu: "Menu",
      locations: "Localizações",
      gallery: "Galeria",
      contact: "Contacto",
      orderNow: "Encomendar",
    },
    home: {
      hero: {
        eyebrow: "Pastéis Artesanais & Caldo de Cana",
        headline: "Pastéis frescos\n& Sumo natural de cana.",
        subtitle:
          "Pastéis artesanais feitos com amor, com mais de 40 sabores diferentes e o melhor sumo natural de cana-de-açúcar de Portugal.",
        exploreMenu: "Ver Menu",
        visitUs: "Visitar-nos",
      },
      features: {
        items: [
          { label: "Ingredientes Frescos" },
          { label: "Mais de 40 Sabores" },
          { label: "Sumo Natural de Cana" },
        ],
      },
      aboutPreview: {
        tag: "A Nossa História",
        title: "Uma paixão que se transformou em tradição.",
        body: "Nascemos de um amor profundo pela gastronomia brasileira. Cada pastel é feito à mão, com ingredientes selecionados e receitas aperfeiçoadas ao longo dos anos.",
        cta: "Conhecer a Nossa História",
      },
      popularTitle: "Os Mais Pedidos",
      popularSubtitle: "Os favoritos dos nossos clientes, dia após dia.",
      locationPreview: {
        tag: "Onde Estamos",
        title: "Encontra-nos perto de ti.",
        body: "Estamos presentes em Aveiro, prontos para te servir com o melhor sabor artesanal.",
        cta: "Ver Localizações",
      },
      galleryPreview: {
        tag: "Galeria",
        title: "Momentos que ficam.",
        cta: "Ver Galeria Completa",
      },
      testimonials: {
        tag: "Clientes",
        title: "O que dizem de nós.",
        items: [
          {
            quote:
              "Acabámos de conhecer a loja de Aveiro e fomos super bem atendidos. Os pastéis muito saborosos e bem recheados, o sumo de cana delicioso e bem fresco. Tudo 5 estrelas!",
            author: "Carla Falcão",
            location: "Aveiro",
          },
          {
            quote:
              "Um pedaço de casa. Muito bom! Sumo de cana delicioso e pastel saboroso. Ambiente tranquilo e atendimento excelente. Sucesso!!!!",
            author: "Letícia Bernado",
            location: "Aveiro",
          },
          {
            quote:
              "Experiência maravilhosa 😃, pastel frito na hora, com um sabor mesmo tradicional. E um sumo de cana que estava maravilhoso.",
            author: "Debora Grigolin",
            location: "Aveiro",
          },
          {
            quote:
              "Atendimento muito bom e de excelente qualidade, sumo de cana muito bom e feito mesmo com cana-de-açúcar verdadeira.",
            author: "Guilherme Ribeiro",
            location: "Aveiro",
          },
          {
            quote:
              "Tudo maravilhoso: comida, ambiente e atendimento. Já conheci as duas lojas, Águeda e Aveiro, e adorei 🥰",
            author: "Tereza Lima",
            location: "Aveiro",
          },
        ],
      },
      cta: {
        title: "Pronto para experimentar?",
        subtitle: "Visita-nos hoje e descobre o sabor que toda a gente fala.",
        button: "Ver o Menu Completo",
      },
    },
    about: {
      meta: "Sobre Nós",
      hero: {
        tag: "Sobre Nós",
        title: "Uma história feita\nde sabor e paixão.",
        subtitle:
          "Conheça a Caldicana — a nossa origem, missão e os valores que nos guiam todos os dias.",
      },
      story: {
        tag: "A Nossa História",
        title: "Começámos com uma receita e muito amor.",
        body1:
          "A Caldicana nasceu em 2024 de uma paixão pela gastronomia brasileira e pelo sabor único da cana-de-açúcar. O que começou como um sonho de família tornou-se rapidamente numa referência em pastéis artesanais.",
        body2:
          "Cada pastel que sai das nossas mãos carrega a dedicação de quem os faz — com ingredientes frescos, receitas tradicionais e um carinho que se sente em cada travessa.",
        since: "Desde 2024",
      },
      mission: {
        tag: "Missão",
        title: "Qualidade que se sente,\nsabor que fica.",
        body: "A nossa missão é simples: servir os melhores pastéis artesanais e o mais fresco sumo de cana-de-açúcar de Portugal, com respeito pelos ingredientes, pelas tradições e pelas pessoas.",
      },
      values: {
        tag: "Os Nossos Valores",
        title: "O que nos define.",
        items: [
          {
            title: "Qualidade",
            description:
              "Nunca comprometemos a qualidade. Cada ingrediente é selecionado com cuidado e cada receita é executada com precisão.",
          },
          {
            title: "Tradição",
            description:
              "As nossas receitas são um tributo à gastronomia brasileira, aperfeiçoadas ao longo de gerações.",
          },
          {
            title: "Frescura",
            description:
              "Trabalhamos com produtos frescos diariamente. Do campo à nossa cozinha, garantimos o melhor para os nossos clientes.",
          },
          {
            title: "Pessoas",
            description:
              "O nosso maior orgulho é ver os nossos clientes sorrir. Cada visita é tratada com o mesmo acolhimento caloroso.",
          },
        ],
      },
      freshness: {
        tag: "Ingredientes",
        title: "Do campo à mesa,\nsempre fresco.",
        body: "Trabalhamos apenas com ingredientes frescos e de qualidade. Os nossos fornecedores são selecionados com cuidado para garantir que cada pastel que preparamos é uma experiência de sabor única.",
        highlights: [
          "Ingredientes locais e sazonais",
          "Sem conservantes adicionados",
          "Sumo de cana extraído na hora",
          "Pastéis feitos diariamente",
        ],
      },
    },
    menu: {
      meta: "Menu",
      hero: {
        tag: "Menu Digital",
        title: "Sabores para\ntodos os gostos.",
        subtitle:
          "Mais de 40 sabores de pastéis artesanais e o melhor caldo de cana natural de Portugal.",
      },
      categories: {
        pasteis: "Pastéis",
        caldo: "Caldo de Cana",
        drinks: "Bebidas",
        snacks: "Snacks",
      },
      noPrice: "Preço a definir",
      comingSoon: "Em breve",
      flavours: {
        cheese: { name: "Queijo", description: "Recheio cremoso de queijo fundido artesanal." },
        hamCheese: { name: "Fiambre & Queijo", description: "A combinação clássica e infalível." },
        chicken: { name: "Frango", description: "Frango estufado com especiarias aromáticas." },
        chickenCheese: { name: "Frango & Queijo", description: "O favorito da casa — frango e queijo derretido." },
        pizza: { name: "Pizza", description: "Molho de tomate, queijo e orégãos frescos." },
        bacon: { name: "Bacon", description: "Bacon crocante com um toque defumado." },
        baconCheese: { name: "Bacon & Queijo", description: "Bacon crocante com queijo cremoso." },
        sausage: { name: "Chouriço", description: "Chouriço português de sabor intenso." },
        calabresa: { name: "Calabresa", description: "Calabresa temperada com pimentão e alho." },
        tuna: { name: "Atum", description: "Atum com tomate, azeite e ervas frescas." },
        vegetarian: { name: "Vegetariano", description: "Legumes salteados com especiarias da estação." },
        spicy: { name: "Picante", description: "Para os apreciadores de sabores mais intensos." },
        mushroom: { name: "Cogumelos", description: "Cogumelos salteados com alho e salsa." },
        shrimp: { name: "Camarão", description: "Camarão fresco com molho de limão e ervas." },
        bbq: { name: "BBQ", description: "Molho BBQ artesanal com cebola caramelizada." },
        spinach: { name: "Espinafres & Queijo", description: "Espinafres frescos com queijo cremoso." },
      },
      caneItems: [
        { name: "Caldo de Cana Natural", description: "Extraído na hora, puro e refrescante." },
        { name: "Caldo de Cana com Limão", description: "Um toque cítrico no nosso clássico." },
        { name: "Caldo de Cana com Gengibre", description: "Com toque picante e refrescante." },
        { name: "Caldo de Cana com Hortelã", description: "Frescura de hortelã num copo." },
      ],
      drinkItems: [
        { name: "Água", description: "Água mineral natural ou com gás." },
        { name: "Refrigerantes", description: "Seleção de refrigerantes nacionais e internacionais." },
        { name: "Sumos Naturais", description: "Sumos frescos de fruta da época." },
        { name: "Café", description: "Café torrado artesanalmente." },
      ],
      snackItems: [
        { name: "Bifanas", description: "Bifanas suculentas com molho da casa." },
        { name: "Sandes Mistas", description: "Sandes com presunto, queijo e alface." },
        { name: "Rissóis", description: "Rissóis de camarão ou carne fritos na hora." },
        { name: "Coxinhas", description: "Coxinhas de frango crocantes e suculentas." },
      ],
    },
    gallery: {
      meta: "Galeria",
      hero: {
        tag: "Galeria",
        title: "Momentos\nCaldicana.",
        subtitle: "Cada imagem conta a história do nosso sabor, dedicação e paixão pela gastronomia brasileira.",
      },
    },
    locations: {
      meta: "Localizações",
      hero: {
        tag: "Onde Estamos",
        title: "Visita-nos nas\nnossas lojas.",
        subtitle: "Duas lojas no coração de Portugal, prontas para te receber.",
      },
      openInMaps: "Abrir no Google Maps",
      hoursLabel: "Horário",
      daysLabel: "Dias",
      addressLabel: "Morada",
      list: [
        // {
        //   name: "Águeda",
        //   address: "Centro da Cidade, Águeda",
        //   hours: "14:00 – 23:00",
        //   days: "Segunda a Domingo",
        //   note: "Loja principal no coração de Águeda.",
        //   mapsUrl: "https://maps.google.com/?q=Águeda,+Portugal",
        // },
        {
          name: "Aveiro",
          address: "Centro Comercial OITA, 2.º Piso, Aveiro",
          hours: "11:00 – 21:00",
          days: "Segunda a Domingo",
          note: "No segundo piso do CC OITA em Aveiro.",
          mapsUrl: "https://maps.google.com/?q=CC+OITA,+Aveiro,+Portugal",
        },
      ],
    },
    contact: {
      meta: "Contacto",
      hero: {
        tag: "Contacto",
        title: "Fala\nconnosco.",
        subtitle:
          "Estamos sempre disponíveis para responder às tuas questões. Contacta-nos pelos nossos canais.",
      },
      channels: {
        title: "Os nossos canais",
        instagram: { label: "Instagram", handle: "@caldicana.pt", url: "https://instagram.com/caldicana.pt" },
        whatsapp: { label: "WhatsApp", handle: "+351 926 981 049", url: "https://wa.me/351926981049" },
        phone: { label: "Telefone", handle: "+351 926 981 049", url: "tel:+351926981049" },
        maps: { label: "Google Maps", handle: "Ver Loja", url: "https://www.google.com/maps/dir//Caldicana+-+Aveiro,+Av.+Dr.+Louren%C3%A7o+Peixinho+146+segundo+andar+loja+406,+3800-160+Aveiro/@40.5582402,-8.451328,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0xd230b4f116afb69:0xb156dda12305962!2m2!1d-8.6471325!2d40.6426954?entry=ttu&g_ep=EgoyMDI2MDgyNi4wIKXMDSoASAFQAw%3D%3D" },
      },
      hours: {
        title: "Horários de Funcionamento",
        // agueida: { name: "Águeda", hours: "14:00 – 23:00", days: "Segunda a Domingo" },
        aveiro: { name: "Aveiro — CC OITA", hours: "11:00 – 21:00", days: "Segunda a Domingo" },
      },
      form: {
        title: "Envia-nos uma mensagem",
        name: "Nome",
        namePlaceholder: "O teu nome",
        email: "E-mail",
        emailPlaceholder: "teu@email.com",
        phone: "Telefone (opcional)",
        phonePlaceholder: "+351 000 000 000",
        message: "Mensagem",
        messagePlaceholder: "Como podemos ajudar-te?",
        send: "Enviar Mensagem",
        sending: "A enviar...",
        success: "Mensagem enviada! Responderemos brevemente.",
        error: "Não foi possível enviar a mensagem. Tenta novamente ou contacta-nos diretamente.",
        requiredField: "Este campo é obrigatório",
        invalidEmail: "E-mail inválido",
      },
    },
    footer: {
      tagline: "Pastéis artesanais & sumo de cana natural.",
      quickLinks: "Links Rápidos",
      hours: "Horários",
      follow: "Redes Sociais",
      rights: "Todos os direitos reservados.",
      madeWith: "Feito com",
      love: "amor",
      inPortugal: "em Portugal.",
    },
    notFound: {
      title: "Página não encontrada.",
      subtitle: "A página que procuras não existe ou foi movida.",
      back: "Voltar ao Início",
    },
  },

  "pt-BR": {
    nav: {
      home: "Início",
      about: "Sobre Nós",
      menu: "Cardápio",
      locations: "Localizações",
      gallery: "Galeria",
      contact: "Contato",
      orderNow: "Pedir Agora",
    },
    home: {
      hero: {
        eyebrow: "Pastéis Artesanais & Caldo de Cana",
        headline: "Pastéis frescos\n& Caldo de cana natural.",
        subtitle:
          "Pastéis artesanais feitos com amor, com mais de 40 sabores e o melhor caldo de cana natural de Portugal.",
        exploreMenu: "Ver Cardápio",
        visitUs: "Visitar-nos",
      },
      features: {
        items: [
          { label: "Ingredientes Frescos" },
          { label: "Mais de 40 Sabores" },
          { label: "Caldo de Cana Natural" },
          // { label: "Duas Lojas" },
        ],
      },
      aboutPreview: {
        tag: "Nossa História",
        title: "Uma paixão que se transformou em tradição.",
        body: "Nascemos de um amor pela gastronomia brasileira. Cada pastel é feito à mão, com ingredientes selecionados e receitas aperfeiçoadas ao longo dos anos.",
        cta: "Conhecer Nossa História",
      },
      popularTitle: "Os Mais Pedidos",
      popularSubtitle: "Os favoritos dos nossos clientes, dia após dia.",
      locationPreview: {
        tag: "Onde Estamos",
        title: "Encontre-nos perto de você.",
        body: "Estamos presentes em Aveiro, prontos para servir com o melhor sabor artesanal.",
        cta: "Ver Localizações",
      },
      galleryPreview: {
        tag: "Galeria",
        title: "Momentos que ficam.",
        cta: "Ver Galeria Completa",
      },
      testimonials: {
        tag: "Clientes",
        title: "O que dizem de nós.",
        items: [
          {
            quote:
              "Acabei de conhecer a loja de Aveiro, e fomos super bem atendidos. Os pastéis muito saborosos e bem recheados, o caldo de cana gostoso e bem gelado. Tudo 5 estrelas!",
            author: "Carla Falcão",
            location: "Aveiro",
          },
          {
            quote:
              "Um pedaço de casa. Muito bom! Caldo de cana delicioso e pastel gostoso. Ambiente tranquilo e atendimento excelente. Sucessso!!!!",
            author: "Letícia Bernado",
            location: "Aveiro",
          },
          {
            quote:
              "Experiência maravilhosa 😃, pastel frito na hora, e estava mesmo parecido com pastel de feira. um caldo de cana que estava maravilhoso.",
            author: "Debora Grigolin",
            location: "Aveiro",
          },
          {
            quote:
              "Muito bom atendimento e de excelente qualidade, caldo de cana muito bom e o bom que é cana de açúcar mesmo",
            author: "Guilherme Ribeiro",
            location: "Aveiro",
          },
          {
            quote:
              "Tudo maravilhoso, comidas, ambiente e o atendimento, ja conheci dos dois lados agueda e aveiro e ameii 🥰",
            author: "Tereza Lima",
            location: "Aveiro",
          },
        ],
      },
      cta: {
        title: "Pronto para experimentar?",
        subtitle: "Visite-nos hoje e descubra o sabor de que todo mundo fala.",
        button: "Ver o Cardápio Completo",
      },
    },
    about: {
      meta: "Sobre Nós",
      hero: {
        tag: "Sobre Nós",
        title: "Uma história feita\nde sabor e paixão.",
        subtitle:
          "Conheça a Caldicana — nossa origem, missão e os valores que nos guiam todos os dias.",
      },
      story: {
        tag: "Nossa História",
        title: "Começamos com uma receita e muito amor.",
        body1:
          "A Caldicana nasceu em 2024 de uma paixão pela gastronomia brasileira e pelo sabor único da cana-de-açúcar. O que começou como um sonho de família rapidamente se tornou uma referência em pastéis artesanais.",
        body2:
          "Cada pastel que sai das nossas mãos carrega a dedicação de quem os faz — com ingredientes frescos, receitas tradicionais e um carinho que se sente em cada garfada.",
        since: "Desde 2024",
      },
      mission: {
        tag: "Missão",
        title: "Qualidade que se sente,\nsabor que fica.",
        body: "Nossa missão é simples: servir os melhores pastéis artesanais e o mais fresco caldo de cana de Portugal, com respeito pelos ingredientes, pelas tradições e pelas pessoas.",
      },
      values: {
        tag: "Nossos Valores",
        title: "O que nos define.",
        items: [
          {
            title: "Qualidade",
            description:
              "Nunca comprometemos a qualidade. Cada ingrediente é selecionado com cuidado e cada receita é executada com precisão.",
          },
          {
            title: "Tradição",
            description:
              "Nossas receitas são uma homenagem à gastronomia brasileira, aperfeiçoadas ao longo de gerações.",
          },
          {
            title: "Frescura",
            description:
              "Trabalhamos com produtos frescos diariamente. Do campo à nossa cozinha, garantimos o melhor.",
          },
          {
            title: "Pessoas",
            description:
              "Nosso maior orgulho é ver os clientes sorrir. Cada visita é tratada com o mesmo acolhimento caloroso.",
          },
        ],
      },
      freshness: {
        tag: "Ingredientes",
        title: "Do campo à mesa,\nsempre fresco.",
        body: "Trabalhamos apenas com ingredientes frescos e de qualidade. Nossos fornecedores são selecionados com cuidado para garantir que cada pastel seja uma experiência única.",
        highlights: [
          "Ingredientes locais e sazonais",
          "Sem conservantes adicionados",
          "Caldo de cana extraído na hora",
          "Pastéis feitos diariamente",
        ],
      },
    },
    menu: {
      meta: "Cardápio",
      hero: {
        tag: "Cardápio Digital",
        title: "Sabores para\ntodos os gostos.",
        subtitle:
          "Mais de 40 sabores de pastéis artesanais e o melhor caldo de cana natural de Portugal.",
      },
      categories: {
        pasteis: "Pastéis",
        caldo: "Caldo de Cana",
        drinks: "Bebidas",
        snacks: "Snacks",
      },
      noPrice: "Preço a definir",
      comingSoon: "Em breve",
      flavours: {
        cheese: { name: "Queijo", description: "Recheio cremoso de queijo fundido artesanal." },
        hamCheese: { name: "Presunto & Queijo", description: "A combinação clássica e infalível." },
        chicken: { name: "Frango", description: "Frango cozido com temperos aromáticos." },
        chickenCheese: { name: "Frango & Queijo", description: "O favorito da casa — frango com queijo derretido." },
        pizza: { name: "Pizza", description: "Molho de tomate, queijo e orégano fresco." },
        bacon: { name: "Bacon", description: "Bacon crocante com toque defumado." },
        baconCheese: { name: "Bacon & Queijo", description: "Bacon crocante com queijo cremoso." },
        sausage: { name: "Linguiça", description: "Linguiça portuguesa de sabor intenso." },
        calabresa: { name: "Calabresa", description: "Calabresa temperada com pimentão e alho." },
        tuna: { name: "Atum", description: "Atum com tomate, azeite e ervas frescas." },
        vegetarian: { name: "Vegetariano", description: "Legumes salteados com temperos da estação." },
        spicy: { name: "Picante", description: "Para os que apreciam sabores mais intensos." },
        mushroom: { name: "Cogumelos", description: "Cogumelos salteados com alho e salsinha." },
        shrimp: { name: "Camarão", description: "Camarão fresco com molho de limão e ervas." },
        bbq: { name: "BBQ", description: "Molho BBQ artesanal com cebola caramelizada." },
        spinach: { name: "Espinafre & Queijo", description: "Espinafre fresco com queijo cremoso." },
      },
      caneItems: [
        { name: "Caldo de Cana Natural", description: "Extraído na hora, puro e refrescante." },
        { name: "Caldo de Cana com Limão", description: "Um toque cítrico no nosso clássico." },
        { name: "Caldo de Cana com Gengibre", description: "Com toque picante e refrescante." },
        { name: "Caldo de Cana com Hortelã", description: "Frescura de hortelã num copo." },
      ],
      drinkItems: [
        { name: "Água", description: "Água mineral natural ou com gás." },
        { name: "Refrigerantes", description: "Seleção de refrigerantes nacionais e internacionais." },
        { name: "Sucos Naturais", description: "Sucos frescos de frutas da época." },
        { name: "Café", description: "Café torrado artesanalmente." },
      ],
      snackItems: [
        { name: "Bifanas", description: "Bifanas suculentas com molho da casa." },
        { name: "Sanduíches Mistos", description: "Sanduíche com presunto, queijo e alface." },
        { name: "Rissoles", description: "Rissoles de camarão ou carne fritos na hora." },
        { name: "Coxinhas", description: "Coxinhas de frango crocantes e suculentas." },
      ],
    },
    gallery: {
      meta: "Galeria",
      hero: {
        tag: "Galeria",
        title: "Momentos\nCaldicana.",
        subtitle: "Cada imagem conta a história do nosso sabor, dedicação e paixão pela gastronomia brasileira.",
      },
    },
    locations: {
      meta: "Localizações",
      hero: {
        tag: "Onde Estamos",
        title: "Visite-nos na\nnossa loja.",
        subtitle: "Loja no coração de Portugal, prontas para recebê-lo.",
      },
      openInMaps: "Abrir no Google Maps",
      hoursLabel: "Horário",
      daysLabel: "Dias",
      addressLabel: "Endereço",
      list: [
        // {
        //   name: "Águeda",
        //   address: "Centro da Cidade, Águeda",
        //   hours: "14:00 – 23:00",
        //   days: "Segunda a Domingo",
        //   note: "Loja principal no coração de Águeda.",
        //   mapsUrl: "https://maps.google.com/?q=Águeda,+Portugal",
        // },
        {
          name: "Aveiro",
          address: "Centro Comercial OITA, 2.º Andar, Aveiro",
          hours: "11:00 – 21:00",
          days: "Segunda a Domingo",
          note: "No segundo andar do CC OITA em Aveiro.",
          mapsUrl: "https://maps.google.com/?q=CC+OITA,+Aveiro,+Portugal",
        },
      ],
    },
    contact: {
      meta: "Contato",
      hero: {
        tag: "Contato",
        title: "Fale\nconosco.",
        subtitle:
          "Estamos sempre disponíveis para responder suas dúvidas. Entre em contato pelos nossos canais.",
      },
      channels: {
        title: "Nossos canais",
        instagram: { label: "Instagram", handle: "@caldicana.pt", url: "https://instagram.com/caldicana.pt" },
        whatsapp: { label: "WhatsApp", handle: "+351 926 981 049", url: "https://wa.me/351926981049" },
        phone: { label: "Telefone", handle: "+351 926 981 049", url: "tel:+351926981049" },
        maps: { label: "Google Maps", handle: "Ver Loja", url: "https://www.google.com/maps/dir//Caldicana+-+Aveiro,+Av.+Dr.+Louren%C3%A7o+Peixinho+146+segundo+andar+loja+406,+3800-160+Aveiro/@40.5582402,-8.451328,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0xd230b4f116afb69:0xb156dda12305962!2m2!1d-8.6471325!2d40.6426954?entry=ttu&g_ep=EgoyMDI2MDgyNi4wIKXMDSoASAFQAw%3D%3D" },
      },
      hours: {
        title: "Horários de Funcionamento",
        // agueida: { name: "Águeda", hours: "14:00 – 23:00", days: "Segunda a Domingo" },
        aveiro: { name: "Aveiro — CC OITA", hours: "11:00 – 21:00", days: "Segunda a Domingo" },
      },
      form: {
        title: "Envie-nos uma mensagem",
        name: "Nome",
        namePlaceholder: "Seu nome",
        email: "E-mail",
        emailPlaceholder: "seu@email.com",
        phone: "Telefone (opcional)",
        phonePlaceholder: "+55 00 00000-0000",
        message: "Mensagem",
        messagePlaceholder: "Como podemos ajudar você?",
        send: "Enviar Mensagem",
        sending: "Enviando...",
        success: "Mensagem enviada! Responderemos em breve.",
        error: "Não foi possível enviar a mensagem. Tente novamente ou entre em contato diretamente.",
        requiredField: "Este campo é obrigatório",
        invalidEmail: "E-mail inválido",
      },
    },
    footer: {
      tagline: "Pastéis artesanais & caldo de cana natural.",
      quickLinks: "Links Rápidos",
      hours: "Horários",
      follow: "Redes Sociais",
      rights: "Todos os direitos reservados.",
      madeWith: "Feito com",
      love: "amor",
      inPortugal: "em Portugal.",
    },
    notFound: {
      title: "Página não encontrada.",
      subtitle: "A página que você procura não existe ou foi movida.",
      back: "Voltar ao Início",
    },
  },

  en: {
    nav: {
      home: "Home",
      about: "About",
      menu: "Menu",
      locations: "Locations",
      gallery: "Gallery",
      contact: "Contact",
      orderNow: "Order Now",
    },
    home: {
      hero: {
        eyebrow: "Artisanal Pastries & Natural Sugarcane Juice",
        headline: "Fresh pastries\n& Natural sugarcane juice.",
        subtitle:
          "Handmade pastries crafted with love, with over 40 flavours and the finest natural sugarcane juice in Portugal.",
        exploreMenu: "Explore Menu",
        visitUs: "Visit Us",
      },
      features: {
        items: [
          { label: "Fresh Ingredients" },
          { label: "Over 40 Flavours" },
          { label: "Natural Sugarcane Juice" },
          // { label: "Two Locations" },
        ],
      },
      aboutPreview: {
        tag: "Our Story",
        title: "A passion transformed into tradition.",
        body: "Born from a deep love of brazilian gastronomy. Every pastry is handmade with selected ingredients and recipes perfected over the years.",
        cta: "Learn Our Story",
      },
      popularTitle: "Most Popular",
      popularSubtitle: "Our customers' favourites, day after day.",
      locationPreview: {
        tag: "Find Us",
        title: "Find us near you.",
        body: "We are present in Aveiro, ready to serve you with the best artisanal flavour.",
        cta: "View Locations",
      },
      galleryPreview: {
        tag: "Gallery",
        title: "Moments that last.",
        cta: "View Full Gallery",
      },
      testimonials: {
        tag: "Customers",
        title: "What people say about us.",
        items: [
          {
            quote:
              "We just discovered the Aveiro store and were treated wonderfully. The pastéis were tasty and generously filled, the sugarcane juice delicious and ice-cold. Five stars all around!",
            author: "Carla Falcão",
            location: "Aveiro",
          },
          {
            quote:
              "A little piece of home. Really good! Delicious sugarcane juice and a tasty pastel. Relaxed atmosphere and excellent service. A real success!",
            author: "Letícia Bernado",
            location: "Aveiro",
          },
          {
            quote:
              "A wonderful experience 😃, pastel fried fresh to order, tasting truly authentic. And the sugarcane juice was amazing.",
            author: "Debora Grigolin",
            location: "Aveiro",
          },
          {
            quote:
              "Very good, high-quality service, great sugarcane juice — and the best part is it's real sugarcane.",
            author: "Guilherme Ribeiro",
            location: "Aveiro",
          },
          {
            quote:
              "Everything wonderful: the food, the atmosphere, the service. I've been to both locations, Águeda and Aveiro, and loved them 🥰",
            author: "Tereza Lima",
            location: "Aveiro",
          },
        ],
      },
      cta: {
        title: "Ready to taste it?",
        subtitle: "Visit us today and discover the flavour everyone is talking about.",
        button: "View Full Menu",
      },
    },
    about: {
      meta: "About Us",
      hero: {
        tag: "About Us",
        title: "A story made\nof flavour and passion.",
        subtitle:
          "Get to know Caldicana — our origins, mission and the values that guide us every day.",
      },
      story: {
        tag: "Our Story",
        title: "We started with a recipe and a lot of love.",
        body1:
          "Caldicana was born in 2024 from a passion for brazilian gastronomy and the unique flavour of sugarcane. What started as a family dream quickly became a reference for artisanal pastries.",
        body2:
          "Every pastry that leaves our hands carries the dedication of those who make them — with fresh ingredients, traditional recipes and a care that is felt in every bite.",
        since: "Since 2024",
      },
      mission: {
        tag: "Mission",
        title: "Quality you feel,\nflavour that lasts.",
        body: "Our mission is simple: to serve the finest artisanal pastries and freshest sugarcane juice in Portugal, with respect for ingredients, traditions and people.",
      },
      values: {
        tag: "Our Values",
        title: "What defines us.",
        items: [
          {
            title: "Quality",
            description:
              "We never compromise on quality. Every ingredient is carefully selected and every recipe executed with precision.",
          },
          {
            title: "Tradition",
            description:
              "Our recipes are a tribute to brazilian gastronomy, perfected over generations.",
          },
          {
            title: "Freshness",
            description:
              "We work with fresh products daily. From farm to kitchen, we guarantee the best for our customers.",
          },
          {
            title: "People",
            description:
              "Our greatest pride is seeing our customers smile. Every visit is treated with the same warm welcome.",
          },
        ],
      },
      freshness: {
        tag: "Ingredients",
        title: "From field to table,\nalways fresh.",
        body: "We work exclusively with fresh, quality ingredients. Our suppliers are carefully selected to ensure every pastry we prepare is a unique flavour experience.",
        highlights: [
          "Local and seasonal ingredients",
          "No added preservatives",
          "Freshly pressed sugarcane juice",
          "Pastries made daily",
        ],
      },
    },
    menu: {
      meta: "Menu",
      hero: {
        tag: "Digital Menu",
        title: "Flavours for\nevery taste.",
        subtitle:
          "Over 40 artisanal pastry flavours and the finest natural sugarcane juice in Portugal.",
      },
      categories: {
        pasteis: "Pastéis",
        caldo: "Sugarcane Juice",
        drinks: "Drinks",
        snacks: "Snacks",
      },
      noPrice: "Price TBD",
      comingSoon: "Coming soon",
      flavours: {
        cheese: { name: "Cheese", description: "Creamy artisan melted cheese filling." },
        hamCheese: { name: "Ham & Cheese", description: "The classic, infallible combination." },
        chicken: { name: "Chicken", description: "Braised chicken with aromatic spices." },
        chickenCheese: { name: "Chicken & Cheese", description: "House favourite — chicken with melted cheese." },
        pizza: { name: "Pizza", description: "Tomato sauce, cheese and fresh oregano." },
        bacon: { name: "Bacon", description: "Crispy bacon with a smoky touch." },
        baconCheese: { name: "Bacon & Cheese", description: "Crispy bacon with creamy cheese." },
        sausage: { name: "Portuguese Sausage", description: "Intense Portuguese chorizo flavour." },
        calabresa: { name: "Calabresa", description: "Calabresa seasoned with pepper and garlic." },
        tuna: { name: "Tuna", description: "Tuna with tomato, olive oil and fresh herbs." },
        vegetarian: { name: "Vegetarian", description: "Sautéed seasonal vegetables with spices." },
        spicy: { name: "Spicy", description: "For those who appreciate bolder flavours." },
        mushroom: { name: "Mushroom", description: "Sautéed mushrooms with garlic and parsley." },
        shrimp: { name: "Shrimp", description: "Fresh shrimp with lemon sauce and herbs." },
        bbq: { name: "BBQ", description: "Artisan BBQ sauce with caramelised onion." },
        spinach: { name: "Spinach & Cheese", description: "Fresh spinach with creamy cheese." },
      },
      caneItems: [
        { name: "Natural Sugarcane Juice", description: "Freshly pressed, pure and refreshing." },
        { name: "Sugarcane Juice with Lemon", description: "A citrus twist on our classic." },
        { name: "Sugarcane Juice with Ginger", description: "A spicy, refreshing kick." },
        { name: "Sugarcane Juice with Mint", description: "Cool mint freshness in a glass." },
      ],
      drinkItems: [
        { name: "Water", description: "Still or sparkling mineral water." },
        { name: "Soft Drinks", description: "Selection of national and international beverages." },
        { name: "Natural Juices", description: "Fresh seasonal fruit juices." },
        { name: "Coffee", description: "Artisanally roasted coffee." },
      ],
      snackItems: [
        { name: "Bifanas", description: "Juicy pork sandwiches with house sauce." },
        { name: "Mixed Sandwiches", description: "Sandwich with ham, cheese and lettuce." },
        { name: "Rissoles", description: "Freshly fried prawn or meat rissoles." },
        { name: "Coxinhas", description: "Crispy and juicy chicken coxinhas." },
      ],
    },
    gallery: {
      meta: "Gallery",
      hero: {
        tag: "Gallery",
        title: "Caldicana\nMoments.",
        subtitle: "Every image tells the story of our flavour, dedication and passion for brazilian gastronomy.",
      },
    },
    locations: {
      meta: "Locations",
      hero: {
        tag: "Find Us",
        title: "Visit us at our\nlocations.",
        subtitle: "Store in the heart of Portugal, ready to welcome you.",
      },
      openInMaps: "Open in Google Maps",
      hoursLabel: "Opening Hours",
      daysLabel: "Days",
      addressLabel: "Address",
      list: [
        {
          name: "Aveiro",
          address: "OITA Shopping Centre, 2nd Floor, Aveiro",
          hours: "11:00 AM – 9:00 PM",
          days: "Monday to Sunday",
          note: "On the second floor of CC OITA in Aveiro.",
          mapsUrl: "https://maps.google.com/?q=CC+OITA,+Aveiro,+Portugal",
        },
      ],
    },
    contact: {
      meta: "Contact",
      hero: {
        tag: "Contact",
        title: "Get\nin touch.",
        subtitle:
          "We are always available to answer your questions. Reach us through our channels.",
      },
      channels: {
        title: "Our channels",
        instagram: { label: "Instagram", handle: "@caldicana.pt", url: "https://instagram.com/caldicana.pt" },
        whatsapp: { label: "WhatsApp", handle: "+351 926 981 049", url: "https://wa.me/351926981049" },
        phone: { label: "Phone", handle: "+351 926 981 049", url: "tel:+351926981049" },
        maps: { label: "Google Maps", handle: "View Location", url: "https://www.google.com/maps/dir//Caldicana+-+Aveiro,+Av.+Dr.+Louren%C3%A7o+Peixinho+146+segundo+andar+loja+406,+3800-160+Aveiro/@40.5582402,-8.451328,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0xd230b4f116afb69:0xb156dda12305962!2m2!1d-8.6471325!2d40.6426954?entry=ttu&g_ep=EgoyMDI2MDgyNi4wIKXMDSoASAFQAw%3D%3D" },
      },
      hours: {
        title: "Opening Hours",
        // agueida: { name: "Águeda", hours: "2:00 PM – 11:00 PM", days: "Monday to Sunday" },
        aveiro: { name: "Aveiro — CC OITA", hours: "11:00 AM – 9:00 PM", days: "Monday to Sunday" },
      },
      form: {
        title: "Send us a message",
        name: "Name",
        namePlaceholder: "Your name",
        email: "Email",
        emailPlaceholder: "you@email.com",
        phone: "Phone (optional)",
        phonePlaceholder: "+351 000 000 000",
        message: "Message",
        messagePlaceholder: "How can we help you?",
        send: "Send Message",
        sending: "Sending...",
        success: "Message sent! We will get back to you shortly.",
        error: "Could not send the message. Please try again or contact us directly.",
        requiredField: "This field is required",
        invalidEmail: "Invalid email",
      },
    },
    footer: {
      tagline: "Artisanal pastries & natural sugarcane juice.",
      quickLinks: "Quick Links",
      hours: "Opening Hours",
      follow: "Social Media",
      rights: "All rights reserved.",
      madeWith: "Made with",
      love: "love",
      inPortugal: "in Portugal.",
    },
    notFound: {
      title: "Page not found.",
      subtitle: "The page you are looking for does not exist or has been moved.",
      back: "Back to Home",
    },
  },

  es: {
    nav: {
      home: "Inicio",
      about: "Sobre Nosotros",
      menu: "Menú",
      locations: "Ubicaciones",
      gallery: "Galería",
      contact: "Contacto",
      orderNow: "Pedir Ahora",
    },
    home: {
      hero: {
        eyebrow: "Pasteles Artesanales & Jugo de Caña",
        headline: "Pasteles frescos\n& Jugo natural de caña.",
        subtitle:
          "Pasteles artesanales hechos con amor, con más de 40 sabores diferentes y el mejor jugo natural de caña de azúcar de Portugal.",
        exploreMenu: "Ver Menú",
        visitUs: "Visítanos",
      },
      features: {
        items: [
          { label: "Ingredientes Frescos" },
          { label: "Más de 40 Sabores" },
          { label: "Jugo Natural de Caña" },
          // { label: "Dos Tiendas" },
        ],
      },
      aboutPreview: {
        tag: "Nuestra Historia",
        title: "Una pasión que se transformó en tradición.",
        body: "Nacimos de un amor profundo por la gastronomía brasileña. Cada pastel se hace a mano, con ingredientes seleccionados y recetas perfeccionadas a lo largo de los años.",
        cta: "Conocer Nuestra Historia",
      },
      popularTitle: "Los Más Pedidos",
      popularSubtitle: "Los favoritos de nuestros clientes, día tras día.",
      locationPreview: {
        tag: "Dónde Estamos",
        title: "Encuéntranos cerca de ti.",
        body: "Estamos presentes en Aveiro, listos para servirte con el mejor sabor artesanal.",
        cta: "Ver Ubicaciones",
      },
      galleryPreview: {
        tag: "Galería",
        title: "Momentos que quedan.",
        cta: "Ver Galería Completa",
      },
      testimonials: {
        tag: "Clientes",
        title: "Lo que dicen de nosotros.",
        items: [
          {
            quote:
              "Acabamos de conocer la tienda de Aveiro y nos atendieron muy bien. Los pastéis muy sabrosos y bien rellenos, el jugo de caña delicioso y bien frío. ¡Todo 5 estrellas!",
            author: "Carla Falcão",
            location: "Aveiro",
          },
          {
            quote:
              "Un pedacito de casa. ¡Muy bueno! Jugo de caña delicioso y pastel sabroso. Ambiente tranquilo y atención excelente. ¡Un éxito!",
            author: "Letícia Bernado",
            location: "Aveiro",
          },
          {
            quote:
              "Una experiencia maravillosa 😃, pastel frito al momento, con un sabor muy tradicional. Y un jugo de caña que estaba delicioso.",
            author: "Debora Grigolin",
            location: "Aveiro",
          },
          {
            quote:
              "Muy buena atención y de excelente calidad, jugo de caña muy bueno y hecho con caña de azúcar de verdad.",
            author: "Guilherme Ribeiro",
            location: "Aveiro",
          },
          {
            quote:
              "Todo maravilloso: la comida, el ambiente y la atención. Ya conocí las dos tiendas, Águeda y Aveiro, ¡y me encantaron! 🥰",
            author: "Tereza Lima",
            location: "Aveiro",
          },
        ],
      },
      cta: {
        title: "¿Listo para probarlo?",
        subtitle: "Visítanos hoy y descubre el sabor del que todos hablan.",
        button: "Ver el Menú Completo",
      },
    },
    about: {
      meta: "Sobre Nosotros",
      hero: {
        tag: "Sobre Nosotros",
        title: "Una historia hecha\nde sabor y pasión.",
        subtitle:
          "Conoce Caldicana — nuestro origen, misión y los valores que nos guían todos los días.",
      },
      story: {
        tag: "Nuestra Historia",
        title: "Empezamos con una receta y mucho amor.",
        body1:
          "Caldicana nació en 2018 de una pasión por la gastronomía brasileña y el sabor único de la caña de azúcar. Lo que comenzó como un sueño familiar rápidamente se convirtió en una referencia en pasteles artesanales.",
        body2:
          "Cada pastel que sale de nuestras manos lleva la dedicación de quienes los hacen — con ingredientes frescos, recetas tradicionales y un cariño que se siente en cada bocado.",
        since: "Desde 2018",
      },
      mission: {
        tag: "Misión",
        title: "Calidad que se siente,\nsabor que permanece.",
        body: "Nuestra misión es simple: servir los mejores pasteles artesanales y el jugo de caña más fresco de Portugal, con respeto por los ingredientes, las tradiciones y las personas.",
      },
      values: {
        tag: "Nuestros Valores",
        title: "Lo que nos define.",
        items: [
          {
            title: "Calidad",
            description:
              "Nunca comprometemos la calidad. Cada ingrediente se selecciona con cuidado y cada receta se ejecuta con precisión.",
          },
          {
            title: "Tradición",
            description:
              "Nuestras recetas son un tributo a la gastronomía brasileña, perfeccionadas a lo largo de generaciones.",
          },
          {
            title: "Frescura",
            description:
              "Trabajamos con productos frescos a diario. Del campo a nuestra cocina, garantizamos lo mejor para nuestros clientes.",
          },
          {
            title: "Personas",
            description:
              "Nuestro mayor orgullo es ver sonreír a nuestros clientes. Cada visita se trata con la misma calidez.",
          },
        ],
      },
      freshness: {
        tag: "Ingredientes",
        title: "Del campo a la mesa,\nsiempre fresco.",
        body: "Trabajamos exclusivamente con ingredientes frescos y de calidad. Nuestros proveedores se seleccionan con cuidado para garantizar que cada pastel sea una experiencia de sabor única.",
        highlights: [
          "Ingredientes locales y de temporada",
          "Sin conservantes añadidos",
          "Jugo de caña recién extraído",
          "Pasteles hechos a diario",
        ],
      },
    },
    menu: {
      meta: "Menú",
      hero: {
        tag: "Menú Digital",
        title: "Sabores para\ntodos los gustos.",
        subtitle:
          "Más de 40 sabores de pasteles artesanales y el mejor jugo de caña natural de Portugal.",
      },
      categories: {
        pasteis: "Pasteles",
        caldo: "Jugo de Caña",
        drinks: "Bebidas",
        snacks: "Snacks",
      },
      noPrice: "Precio por definir",
      comingSoon: "Próximamente",
      flavours: {
        cheese: { name: "Queso", description: "Relleno cremoso de queso fundido artesanal." },
        hamCheese: { name: "Jamón & Queso", description: "La combinación clásica e infalible." },
        chicken: { name: "Pollo", description: "Pollo guisado con especias aromáticas." },
        chickenCheese: { name: "Pollo & Queso", description: "El favorito de la casa — pollo con queso fundido." },
        pizza: { name: "Pizza", description: "Salsa de tomate, queso y orégano fresco." },
        bacon: { name: "Bacon", description: "Bacon crujiente con un toque ahumado." },
        baconCheese: { name: "Bacon & Queso", description: "Bacon crujiente con queso cremoso." },
        sausage: { name: "Chorizo", description: "Chorizo portugués de sabor intenso." },
        calabresa: { name: "Calabresa", description: "Calabresa sazonada con pimentón y ajo." },
        tuna: { name: "Atún", description: "Atún con tomate, aceite de oliva y hierbas frescas." },
        vegetarian: { name: "Vegetariano", description: "Verduras salteadas con especias de temporada." },
        spicy: { name: "Picante", description: "Para quienes disfrutan de sabores más intensos." },
        mushroom: { name: "Champiñones", description: "Champiñones salteados con ajo y perejil." },
        shrimp: { name: "Camarón", description: "Camarón fresco con salsa de limón y hierbas." },
        bbq: { name: "BBQ", description: "Salsa BBQ artesanal con cebolla caramelizada." },
        spinach: { name: "Espinaca & Queso", description: "Espinaca fresca con queso cremoso." },
      },
      caneItems: [
        { name: "Jugo de Caña Natural", description: "Recién extraído, puro y refrescante." },
        { name: "Jugo de Caña con Limón", description: "Un toque cítrico en nuestro clásico." },
        { name: "Jugo de Caña con Jengibre", description: "Con un toque picante y refrescante." },
        { name: "Jugo de Caña con Menta", description: "Frescura de menta en un vaso." },
      ],
      drinkItems: [
        { name: "Agua", description: "Agua mineral natural o con gas." },
        { name: "Refrescos", description: "Selección de refrescos nacionales e internacionales." },
        { name: "Jugos Naturales", description: "Jugos frescos de frutas de temporada." },
        { name: "Café", description: "Café tostado artesanalmente." },
      ],
      snackItems: [
        { name: "Bifanas", description: "Sándwiches de cerdo jugosos con salsa de la casa." },
        { name: "Sándwiches Mixtos", description: "Sándwich con jamón, queso y lechuga." },
        { name: "Rissóis", description: "Rissóis de camarón o carne recién fritos." },
        { name: "Coxinhas", description: "Coxinhas de pollo crujientes y jugosas." },
      ],
    },
    gallery: {
      meta: "Galería",
      hero: {
        tag: "Galería",
        title: "Momentos\nCaldicana.",
        subtitle: "Cada imagen cuenta la historia de nuestro sabor, dedicación y pasión por la gastronomía brasileña.",
      },
    },
    locations: {
      meta: "Ubicaciones",
      hero: {
        tag: "Dónde Estamos",
        title: "Visítanos en\nnuestras tiendas.",
        subtitle: "Dos tiendas en el corazón de Portugal, listas para recibirte.",
      },
      openInMaps: "Abrir en Google Maps",
      hoursLabel: "Horario",
      daysLabel: "Días",
      addressLabel: "Dirección",
      list: [
        {
          name: "Aveiro",
          address: "Centro Comercial OITA, 2.º Piso, Aveiro",
          hours: "11:00 – 21:00",
          days: "Lunes a Domingo",
          note: "En el segundo piso del CC OITA en Aveiro.",
          mapsUrl: "https://maps.google.com/?q=CC+OITA,+Aveiro,+Portugal",
        },
      ],
    },
    contact: {
      meta: "Contacto",
      hero: {
        tag: "Contacto",
        title: "Habla\ncon nosotros.",
        subtitle:
          "Siempre estamos disponibles para responder tus preguntas. Contáctanos a través de nuestros canales.",
      },
      channels: {
        title: "Nuestros canales",
        instagram: { label: "Instagram", handle: "@caldicana.pt", url: "https://instagram.com/caldicana.pt" },
        whatsapp: { label: "WhatsApp", handle: "+351 926 981 049", url: "https://wa.me/351926981049" },
        phone: { label: "Teléfono", handle: "+351 926 981 049", url: "tel:+351926981049" },
        maps: { label: "Google Maps", handle: "Ver Ubicaciones", url: "https://www.google.com/maps/dir//Caldicana+-+Aveiro,+Av.+Dr.+Louren%C3%A7o+Peixinho+146+segundo+andar+loja+406,+3800-160+Aveiro/@40.5582402,-8.451328,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0xd230b4f116afb69:0xb156dda12305962!2m2!1d-8.6471325!2d40.6426954?entry=ttu&g_ep=EgoyMDI2MDgyNi4wIKXMDSoASAFQAw%3D%3D" },
      },
      hours: {
        title: "Horario de Atención",
        // agueida: { name: "Águeda", hours: "14:00 – 23:00", days: "Lunes a Domingo" },
        aveiro: { name: "Aveiro — CC OITA", hours: "11:00 – 21:00", days: "Lunes a Domingo" },
      },
      form: {
        title: "Envíanos un mensaje",
        name: "Nombre",
        namePlaceholder: "Tu nombre",
        email: "Correo electrónico",
        emailPlaceholder: "tu@email.com",
        phone: "Teléfono (opcional)",
        phonePlaceholder: "+34 000 000 000",
        message: "Mensaje",
        messagePlaceholder: "¿Cómo podemos ayudarte?",
        send: "Enviar Mensaje",
        sending: "Enviando...",
        success: "¡Mensaje enviado! Te responderemos pronto.",
        error: "No se pudo enviar el mensaje. Inténtalo de nuevo o contáctanos directamente.",
        requiredField: "Este campo es obligatorio",
        invalidEmail: "Correo electrónico inválido",
      },
    },
    footer: {
      tagline: "Pasteles artesanales & jugo de caña natural.",
      quickLinks: "Enlaces Rápidos",
      hours: "Horario",
      follow: "Redes Sociales",
      rights: "Todos los derechos reservados.",
      madeWith: "Hecho con",
      love: "amor",
      inPortugal: "en Portugal.",
    },
    notFound: {
      title: "Página no encontrada.",
      subtitle: "La página que buscas no existe o ha sido movida.",
      back: "Volver al Inicio",
    },
  },
} as const;
