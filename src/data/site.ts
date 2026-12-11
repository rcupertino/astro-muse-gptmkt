export const site = {
  name: "GPT Marketing Digital",
  title: "GPT Marketing Digital | Agência em Belo Horizonte",
  description:
    "GPT Marketing Digital em Belo Horizonte. Perfil da Empresa no Google, fotos 360 com tour virtual, sites, tráfego pago, identidade visual e design para redes sociais.",
  city: "Belo Horizonte",
  domain: "gptmarketingdigital.com.br",
  url: "https://gptmarketingdigital.com.br",
  phoneDisplay: "(31) 98271-6894",
  whatsappNumber: "5531982716894",
};

export function assetPath(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  return `${base}${path.replace(/^\//, "")}`;
}

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export interface Service {
  id: string;
  number: string;
  category: string;
  overviewTitle: string;
  overviewBefore: string;
  overviewStrong: string;
  overviewAfter: string;
  icon: string;
  detailTitle: string;
  detailIntro: string;
  bullets: string[];
  ctaLabel: string;
  ctaMessage: string;
  buttonClass: "btn-orange" | "btn-cyan";
  image: string;
  imageAlt: string;
  flip?: boolean;
  panorama?: boolean;
}

export const services: Service[] = [
  {
    id: "detalhe-google",
    number: "01",
    category: "Google Meu Negócio",
    overviewTitle: "Seu negócio no topo do Google",
    overviewBefore: "Coloque sua empresa na frente de quem procura pelo que você vende, com a ",
    overviewStrong: "otimização completa do Perfil da Empresa no Google",
    overviewAfter: ".",
    icon: '<svg viewBox="0 0 24 24" fill="none"><text x="12" y="17" text-anchor="middle" font-family="Sora,sans-serif" font-weight="800" font-size="14" fill="#25c7e8">G</text></svg>',
    detailTitle: "Seu negócio no topo do Google",
    detailIntro:
      "A GPT organiza e otimiza o Perfil da Empresa no Google para que a sua empresa apareça bem posicionada quando clientes de Belo Horizonte procuram pelos seus produtos e serviços.",
    bullets: [
      "Cadastro e correção de endereço, telefone, horários e categorias",
      "Descrição da empresa escrita para atrair quem está buscando",
      "Publicações e respostas às avaliações dos clientes",
      "Acompanhamento da visibilidade do perfil ao longo do tempo",
    ],
    ctaLabel: "Quero otimizar meu perfil",
    ctaMessage:
      "Olá! Tenho interesse no serviço de otimização do Perfil da Empresa no Google para a minha empresa.",
    buttonClass: "btn-orange",
    image: "/assets/google-perfil.jpg",
    imageAlt: "Mão segurando um celular com pin de localização no mapa em frente a uma loja",
  },
  {
    id: "detalhe-tour",
    number: "02",
    category: "Fotos 360° e tour virtual",
    overviewTitle: "Fotos 360° com tour virtual",
    overviewBefore: "Mostre o interior do seu negócio antes da visita, com ",
    overviewStrong: "fotos em 360 graus publicadas no Google",
    overviewAfter: " que geram confiança logo no primeiro olhar.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#ff8a1e" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/></svg>',
    detailTitle: "Seu espaço por dentro, antes da visita",
    detailIntro:
      "Com as fotos em 360 graus, o cliente passeia pelo seu negócio direto do Google e chega até você já conhecendo o ambiente. É uma forma simples de passar confiança e se diferenciar dos concorrentes da região.",
    bullets: [
      "Captação das fotos em 360 graus no seu endereço",
      "Publicação do tour no Google Street View e no perfil da empresa",
      "Fotos tradicionais do espaço para completar a galeria do perfil",
    ],
    ctaLabel: "Quero um tour virtual",
    ctaMessage:
      "Olá! Tenho interesse nas fotos em 360 graus com tour virtual para o meu negócio.",
    buttonClass: "btn-cyan",
    image: "/assets/tour-reserva.webp",
    imageAlt:
      "Interior amplo e iluminado de um restaurante com mesas, balcão e luminárias, como aparece em um tour virtual",
    flip: true,
    panorama: true,
  },
  {
    id: "detalhe-sites",
    number: "03",
    category: "Sites e landing pages",
    overviewTitle: "Sites e landing pages",
    overviewBefore: "Tenha um ",
    overviewStrong: "site rápido e bem apresentado",
    overviewAfter: ", feito para transformar visitas em pedidos, ligações e mensagens no WhatsApp.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#25c7e8" stroke-width="2"><rect x="3" y="5" width="18" height="13" rx="2"/><path d="M8 21h8"/></svg>',
    detailTitle: "Um site que apresenta e vende por você",
    detailIntro:
      "A GPT cria sites e páginas de campanha rápidos, bonitos no celular e escritos para o cliente agir: ligar, chamar no WhatsApp ou pedir uma rota até a sua empresa.",
    bullets: [
      "Páginas pensadas primeiro para o celular",
      "Textos claros sobre serviços, diferenciais e formas de contato",
      "Botões de WhatsApp e ligação em pontos estratégicos da página",
      "Estrutura preparada para ser encontrada nas buscas do Google",
    ],
    ctaLabel: "Quero um site para minha empresa",
    ctaMessage:
      "Olá! Tenho interesse na criação de um site ou landing page para a minha empresa.",
    buttonClass: "btn-orange",
    image: "/assets/sites.webp",
    imageAlt: "Profissional desenhando no laptop a estrutura das páginas de um site",
  },
  {
    id: "detalhe-trafego",
    number: "04",
    category: "Tráfego pago",
    overviewTitle: "Campanhas de tráfego pago",
    overviewBefore: "Atraia ",
    overviewStrong: "clientes prontos para comprar",
    overviewAfter: " com anúncios no Google e nas redes sociais, direcionados para a sua região de atendimento.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#ff8a1e" stroke-width="2"><path d="M4 19V9M10 19V5M16 19v-8M21 19H3"/></svg>',
    detailTitle: "Anúncios para quem já quer comprar",
    detailIntro:
      "As campanhas da GPT colocam a sua empresa na frente de pessoas que estão buscando agora pelo que você oferece, com segmentação por região e acompanhamento dos resultados.",
    bullets: [
      "Campanhas no Google Ads para buscas com intenção de compra",
      "Anúncios no Instagram e no Facebook para gerar demanda na sua região",
      "Direcionamento para WhatsApp, site ou perfil no Google",
      "Relatórios simples para você acompanhar o retorno",
    ],
    ctaLabel: "Quero anunciar minha empresa",
    ctaMessage:
      "Olá! Tenho interesse em campanhas de tráfego pago para atrair mais clientes.",
    buttonClass: "btn-cyan",
    image: "/assets/trafego-pago.jpg",
    imageAlt: "Equipe reunida em escritório analisando gráficos de resultados em telas e relatórios",
    flip: true,
  },
  {
    id: "detalhe-identidade",
    number: "05",
    category: "Identidade visual",
    overviewTitle: "Criação de identidade visual",
    overviewBefore: "Construa uma marca ",
    overviewStrong: "reconhecível em todos os canais",
    overviewAfter: ", da fachada ao perfil no Instagram, com logo e materiais pensados para o seu público.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#25c7e8" stroke-width="2"><path d="M12 3l2.5 5.5L20 9l-4 4 1 5.8L12 16l-5 2.8L8 13 4 9l5.5-.5z"/></svg>',
    detailTitle: "Uma marca que o cliente reconhece",
    detailIntro:
      "Identidade visual é o conjunto de logo, cores e materiais que faz a sua empresa ser lembrada. A GPT cria esse conjunto a partir do seu público e do posicionamento que você quer ocupar no mercado.",
    bullets: [
      "Criação ou atualização de logotipo",
      "Definição de cores e fontes oficiais da marca",
      "Materiais de apoio, como cartão, fachada e embalagens",
      "Arquivos organizados para uso em todos os canais",
    ],
    ctaLabel: "Quero uma identidade visual",
    ctaMessage:
      "Olá! Tenho interesse na criação da identidade visual da minha empresa.",
    buttonClass: "btn-orange",
    image: "/assets/identidade-visual.jpg",
    imageAlt:
      "Mesa de design com estudos de logotipo, paletas de cores e tablet com painel de referências da marca",
  },
  {
    id: "detalhe-social",
    number: "06",
    category: "Redes sociais",
    overviewTitle: "Design para redes sociais",
    overviewBefore: "Publique com constância e boa apresentação, com ",
    overviewStrong: "peças visuais criadas para o seu negócio",
    overviewAfter: " e alinhadas à sua identidade.",
    icon: '<svg viewBox="0 0 24 24" fill="#ff8a1e"><path d="M12 20s-7-4.3-9.3-9A5.4 5.4 0 0 1 12 6.4 5.4 5.4 0 0 1 21.3 11C19 15.7 12 20 12 20z"/></svg>',
    detailTitle: "Design que mantém seu perfil ativo",
    detailIntro:
      "Perfil parado passa a impressão de empresa fechada. A GPT cria as peças visuais das suas redes sociais com a identidade da sua marca, para você publicar com constância e boa apresentação.",
    bullets: [
      "Artes para publicações e stories no Instagram e no Facebook",
      "Modelos alinhados à identidade visual da empresa",
      "Peças para campanhas, novidades e datas importantes do comércio",
    ],
    ctaLabel: "Quero artes para minhas redes",
    ctaMessage:
      "Olá! Tenho interesse no design para as redes sociais da minha empresa.",
    buttonClass: "btn-cyan",
    image: "/assets/redes-sociais.webp",
    imageAlt:
      "Empreendedora fotografando os produtos da sua loja com o celular para publicar nas redes sociais",
    flip: true,
  },
];

export const faqs = [
  {
    question: "O diagnóstico do perfil no Google é realmente gratuito?",
    answer:
      "Sim. Você chama a GPT no WhatsApp, informa o nome da empresa e o bairro em Belo Horizonte, e recebe uma análise do que o seu Perfil da Empresa no Google já tem de bom e do que precisa melhorar. Sem compromisso de contratação.",
  },
  {
    question: "Vocês atendem empresas de quais bairros e cidades?",
    answer:
      "A GPT atende empresas de Belo Horizonte e da região metropolitana. Os serviços de perfil no Google, sites, tráfego pago e design podem ser conduzidos de forma remota, e as fotos em 360 graus são captadas no endereço da sua empresa.",
  },
  {
    question: "Eu ainda não tenho perfil no Google. Vocês criam do zero?",
    answer:
      "Criam. A GPT faz o cadastro completo do Perfil da Empresa, com endereço, horários, categorias, fotos e descrição, e já deixa o perfil otimizado desde o primeiro dia.",
  },
  {
    question: "Preciso contratar todos os serviços de uma vez?",
    answer:
      "Não. O diagnóstico indica o que é essencial agora para a sua empresa e o que pode ficar para um segundo momento. Você contrata apenas o que faz sentido para o seu momento.",
  },
  {
    question: "Como recebo os valores dos serviços?",
    answer:
      "Os valores são apresentados na conversa pelo WhatsApp, depois que a GPT entende o tamanho e a necessidade da sua empresa. Assim, você recebe uma proposta feita para o seu caso, e não um pacote genérico.",
  },
  {
    question: "Em quanto tempo vejo resultado no Google?",
    answer:
      "As correções no perfil começam a aparecer para os clientes assim que são publicadas. O ganho de posição nas buscas é gradual e depende da concorrência do seu segmento na região, por isso a GPT acompanha a evolução do perfil com você.",
  },
];
