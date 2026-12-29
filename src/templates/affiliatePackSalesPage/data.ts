export interface IncludedAsset {
  id: string
  tag: string
  title: string
  description: string
  standaloneValueUsd?: string
  previewImage?: string
  previewAlt?: string
}

export interface ServiceOptionPreview {
  id: string
  name: string
  badge?: string
  summary: string
  checkoutNote: string
}

export interface AudienceSectionData {
  forWhoTitle: string
  forWhoItems: string[]
  notForWhoTitle: string
  notForWhoItems: string[]
}

export interface FaqItem {
  question: string
  answer: string
}

export interface WelcomeSectionData {
  badge: string
  title: string
  paragraphs: string[]
  highlightQuote: string
}

export interface ProductVisualPreviewData {
  badge: string
  title: string
  subtitle: string
  mainMockupUrl: string
  mainMockupAlt: string
  captions: {
    label: string
    detail: string
  }[]
  midPageCta: string
}

export interface AuthorSectionData {
  badge: string
  name: string
  role: string
  avatarUrl?: string
  bio: string[]
  credentials: string[]
}

export interface GuaranteeSectionData {
  badge: string
  days: number
  title: string
  description: string
  platformSeal: string
}

export interface AffiliatePackSalesPageData {
  brandName: string
  platformName: string
  canonicalUrl: string
  seoTitle: string
  seoDescription: string
  ogImage?: string
  checkoutUrl: string
  whatsappNumber: string
  pricing: {
    anchorValueUsd: string
    currentPriceUsd: string
    billingLabel: string
    valueBreakdownNote: string
    checkoutSelectionNote: string
    primaryCheckoutCta: string
  }
  hero: {
    eyebrow: string
    title: string
    highlight: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
  }
  trustStrip: string[]
  welcomeStory: WelcomeSectionData
  productPreview: ProductVisualPreviewData
  audience: AudienceSectionData
  mainDeliverables: IncludedAsset[]
  bonuses: IncludedAsset[]
  author: AuthorSectionData
  guarantee: GuaranteeSectionData
  serviceOptions: ServiceOptionPreview[]
  clarity: {
    isTitle: string
    isItems: string[]
    isNotTitle: string
    isNotItems: string[]
  }
  faq: FaqItem[]
  closingCta: {
    title: string
    subtitle: string
    buttonText: string
  }
  footerNote: string
}

export const affiliatePackData: AffiliatePackSalesPageData = {
  brandName: 'Pack Conversão Pro',
  platformName: 'Checkout Seguro na Hotmart',
  canonicalUrl: 'https://lucasalface.com/pack-afiliados-produtores',
  seoTitle: 'Pack Conversão Pro | Páginas de Vendas Rápidas Sem Mensalidade',
  seoDescription:
    'Coloque páginas de vendas com e sem vídeo no ar em minutos. Código limpo em React + TypeScript, sem mensalidade de plataformas e compra segura na Hotmart.',
  ogImage: 'https://lucasalface.com/images/pack-afiliados-og.jpg',
  checkoutUrl: 'https://pay.hotmart.com/D109097840B?checkoutMode=10',
  whatsappNumber: '258875397902',
  pricing: {
    anchorValueUsd: '$147',
    currentPriceUsd: '$29.99',
    billingLabel: 'Pagamento único • Acesso vitalício ao código',
    valueBreakdownNote: 'Valor somado do pack + bônus: $147 → Hoje por apenas $29.99 USD, 76%OFF',
    checkoutSelectionNote:
      'A seleção de pacotes e serviços adicionais (deploy e personalização) é feita diretamente no checkout da Hotmart.',
    primaryCheckoutCta: 'Garantir meu acesso por $29.99',
  },
  hero: {
    eyebrow: 'Para Afiliados & Produtores • Acesso Imediato via Hotmart',
    title: 'Coloque suas páginas de vendas no ar em minutos,',
    highlight: 'com carregamento instantâneo e zero mensalidade',
    subtitle:
      'Pare de perder cliques por páginas lentas ou pagar caro todo mês em construtores travados. Receba 4 estruturas prontas para converter no celular e no desktop — ou peça tudo personalizado direto no checkout.',
    primaryCta: 'Quero minhas páginas prontas agora',
    secondaryCta: 'Ver páginas por dentro',
  },
  trustStrip: [
    'Garantia incondicional de 7 dias via Hotmart',
    'Código ultrarrápido em React + TypeScript + CSS',
    'Edição simples centralizada em 1 único arquivo',
    'Opção de entrega pronta (Personalização + Deploy)',
  ],
  welcomeStory: {
    badge: 'O gargalo oculto das campanhas',
    title: 'Você até acerta o criativo, mas a página derruba o seu lucro antes da oferta',
    paragraphs: [
      'Quem roda tráfego pago ou lança produtos digitais conhece o roteiro: você passa dias montando anúncios, paga caro pelo clique, mas quando o visitante chega na página pelo celular, ela demora a carregar, quebra no mobile ou esconde o botão de compra.',
      'Na outra ponta, assinar ferramentas de páginas custa caro em dólar todos os meses — pesando no caixa antes mesmo da campanha validar.',
      'O Pack Conversão Pro nasceu para eliminar esse atrito: você ganha uma base profissional, leve e já organizada na sequência psicológica de conversão para testar ofertas rápido e ficar com 100% do código nas suas mãos.',
    ],
    highlightQuote:
      'Menos tempo brigando com layout. Mais velocidade para testar ofertas e escalar o que dá retorno.',
  },
  productPreview: {
    badge: 'Visão geral do pacote',
    title: 'Veja por dentro as 4 páginas que você recebe hoje',
    subtitle:
      'Layouts responsivos pensados para leitura fluida no celular, carregamento leve e foco total no clique para o checkout.',
    mainMockupUrl: '/images/pcmocup.jpg',
    mainMockupAlt:
      'Mockup exibindo as versões desktop e mobile das páginas de VSL, Oferta Direta, Captura e Link na Bio do Pack Conversão Pro',
    captions: [
      {
        label: 'Mobile-First Real',
        detail: 'Botões com área de toque confortável e leitura limpa em qualquer tela.',
      },
      {
        label: 'Sem Distrações',
        detail: 'Sem menus externos ou links de fuga para manter o visitante na oferta.',
      },
      {
        label: 'Edição Descomplicada',
        detail: 'Altere títulos, preços, imagens e links em um único arquivo organizado.',
      },
    ],
    midPageCta: 'Quero usar essas estruturas nas minhas ofertas',
  },
  audience: {
    forWhoTitle: 'Para quem é este produto?',
    forWhoItems: [
      'Afiliados que rodam tráfego pago ou orgânico e precisam testar ofertas com rapidez sem pagar mensalidade.',
      'Produtores digitais que querem VSL e página de oferta direta prontas para vender sem montar do zero.',
      'Creators e gestores que valorizam código modular (data.ts + TSX + CSS) para trocar campanhas em minutos.',
      'Co-produtores e lançadores que precisam subir páginas de captura, VSL e oferta direta sem depender de agência lenta.',
      'Freelancers e devs frontend que querem reaproveitar uma base React + TS + CSS validada para entregar projetos mais rápido.',
    ],
    notForWhoTitle: 'Para quem NÃO é este produto?',
    notForWhoItems: [
      'Quem busca um construtor visual arrasta-e-solta e não quer nem tocar em código nem contratar o opcional de deploy.',
      'Quem espera tráfego pago, gestão de anúncios ou copywriting completo escrito do zero.',
      'Quem precisa de sistema com banco de dados, área de membros própria ou ERP interno.',
      'Quem busca lucro garantido sem validar oferta — a página melhora velocidade e conversão, mas não substitui produto bom.',
      'Quem exige manutenção contínua vitalícia no preço base — ajustes sob demanda entram como serviços opcionais no checkout.',
    ],
  },
  mainDeliverables: [
    {
      id: 'vsl',
      tag: 'Principal 01',
      title: 'Página de Vendas com Vídeo (VSL)',
      description:
        'Prende a atenção no seu vídeo de vendas sem menus de fuga, liberando o botão de compra no momento exato da oferta para maximizar a retenção.',
      previewImage: '/images/video.jpg',
      previewAlt: 'Preview da Página de Vendas com Vídeo VSL',
    },
    {
      id: 'no-video',
      tag: 'Principal 02',
      title: 'Página de Vendas sem Vídeo (Oferta Direta)',
      description:
        'Converte visitantes que preferem escanear no celular: headline forte, blocos de benefícios, clareza ("o que é / não é") e CTAs estratégicos.',
      previewImage: '/images/pcmocup.jpg',
      previewAlt: 'Preview da Página de Vendas de Oferta Direta',
    },
  ],
  bonuses: [
    {
      id: 'bonus-capture',
      tag: 'Bônus 01 • Grátis no pack',
      standaloneValueUsd: '$39',
      title: 'Página de Captura (E-mail + WhatsApp)',
      description:
        'Transforme cliques frios em leads qualificados para lançamentos ou iscas digitais com formulário direto e rápido no mobile.',
      previewImage: '/images/captura.jpg',
      previewAlt: 'Preview da Página de Captura de Leads',
    },
    {
      id: 'bonus-bio',
      tag: 'Bônus 02 • Grátis no pack',
      standaloneValueUsd: '$29',
      title: 'Página de Link na Bio',
      description:
        'Substitua agregadores genéricos por uma vitrine própria de alta velocidade para destacar sua oferta principal e canais oficiais.',
      previewImage: '/images/bio.jpg',
      previewAlt: 'Preview da Página de Link na Bio',
    },
  ],
  author: {
    badge: 'Quem desenvolveu',
    name: 'Lucas Manuel',
    role: 'Desenvolvedor Full Stack • Especialista em Interfaces Web & Conversão',
    avatarUrl: '/images/1000036212.png',
    bio: [
      'Desenvolvedor Full Stack focado em transformar necessidades comerciais em aplicações web rápidas, limpas e fáceis de manter.',
      'Criei o Pack Conversão Pro aplicando engenharia de frontend moderna (React, TypeScript e arquitetura modular) às regras práticas de resposta direta — para que afiliados, produtores e devs tenham páginas leves, sem código inchado e prontas para escalar.',
    ],
    credentials: [
      'Arquitetura modular (React + TypeScript)',
      'Foco em performance Mobile-First',
      'Entrega e suporte verificados via Hotmart',
    ],
  },
  guarantee: {
    badge: 'Risco Zero para você',
    days: 7,
    title: 'Garantia Incondicional de 7 Dias',
    description:
      'Acesse o código, explore as 4 páginas e teste os arquivos no seu computador. Se dentro de 7 dias você achar que o pack não encaixa no seu fluxo de trabalho, basta solicitar o reembolso direto na Hotmart e devolvemos 100% do seu investimento, sem perguntas.',
    platformSeal: 'Compra protegida e processada oficialmente pela Hotmart',
  },
  serviceOptions: [
    {
      id: 'deploy-only',
      name: 'Apenas Deploy',
      summary:
        'Você edita os textos no data.ts e nós colocamos o site no ar (Vercel/Netlify ou domínio).',
      checkoutNote: 'Disponível como complemento no checkout',
    },
    {
      id: 'custom-only',
      name: 'Apenas Personalização',
      summary:
        'Ajuste de textos, cores, imagens e links de afiliado/checkout entregue pronto para subir.',
      checkoutNote: 'Disponível como complemento no checkout',
    },
    {
      id: 'custom-and-deploy',
      name: 'Personalização + Deploy',
      badge: 'Mais procurado',
      summary:
        'Configuração visual completa + publicação no ar para você começar a anunciar sem tocar em código.',
      checkoutNote: 'Disponível como complemento no checkout',
    },
    {
      id: 'full-restructure',
      name: 'Personalização Completa (Nova Estrutura)',
      summary:
        'Reorganização ou criação de novas seções sob medida para a necessidade do seu produto.',
      checkoutNote: 'Selecionado no checkout ou alinhado após compra',
    },
  ],
  clarity: {
    isTitle: 'O que este pacote É',
    isItems: [
      'Um pacote completo de 4 templates React + TS + CSS prontos para edição rápida',
      'Compra intermediada pela Hotmart com entrega automática, recibo e garantia de 7 dias',
      'Bônus de captura e link na bio incluídos no valor da oferta ($29.99 USD único)',
    ],
    isNotTitle: 'O que este pacote NÃO é',
    isNotItems: [
      'Não está conectado a banco de dados ou painel administrativo complexo',
      'Não inclui domínio pago, hospedagem premium ou gestão de tráfego pago',
      'Não inclui redação de copywriting do zero (nos serviços, você envia os textos e links do produto)',
    ],
  },
  faq: [
    {
      question: 'Onde eu escolho o pacote com deploy ou personalização?',
      answer:
        'Na própria página de checkout da Hotmart, logo antes de finalizar o pagamento. Esta página apresenta a base ($29 USD) e o escopo; os complementos ficam disponíveis para marcar lá.',
    },
    {
      question: 'Preciso saber programar em React ou TypeScript para usar o pack?',
      answer:
        'Não obrigatoriamente. Os textos, links e imagens ficam concentrados em um único arquivo (data.ts) com tutorial passo a passo na Hotmart. Se preferir não tocar em código, basta selecionar a opção de Personalização e Deploy no checkout.',
    },
    {
      question: 'Como sei que vou receber o código mesmo sem te conhecer pessoalmente?',
      answer:
        'A compra é processada oficialmente pela Hotmart, com recibo, acesso imediato liberado na área de membros (com aulas ensinando a baixar e rodar) e garantia incondicional de 7 dias pela própria plataforma.',
    },
    {
      question: 'Vou ter de pagar mensalidade de hospedagem ou domínio depois?',
      answer:
        'Não é obrigatório. Você pode hospedar gratuitamente em plataformas como Vercel ou Netlify (usando subdomínio grátis deles) e só investir em domínio próprio quando quiser personalizar a URL.',
    },
    {
      question: 'Isso substitui copywriting, tráfego pago ou garante vendas?',
      answer:
        'Não. Nenhuma estrutura converte sozinha sem oferta válida e tráfego qualificado. O pack elimina o gargalo técnico e de lentidão para você colocar campanhas no ar muito mais rápido.',
    },
    {
      question: 'Posso usar estas páginas para mais de um produto ou campanha?',
      answer:
        'Sim! Você pode duplicar o projeto e usar as estruturas em quantas campanhas próprias (como afiliado ou produtor) desejar, sem pagar licenças extras.',
    },
    {
      question: 'E se eu comprar e perceber que não encaixa no meu fluxo?',
      answer:
        'Você tem 7 dias de garantia incondicional pela Hotmart para pedir 100% do reembolso. Se tiver alguma dúvida técnica antes da compra, também pode chamar no WhatsApp.',
    },
    {
      question:
        'Consigo instalar meu Pixel (Facebook/Google/TikTok) e usar links de outras plataformas?',
      answer:
        'Sim. Como o código-fonte é 100% seu, você pode adicionar scripts de rastreamento (Meta Pixel, Google Tag Manager, TikTok Pixel) diretamente no ficheiro principal e apontar os botões para qualquer checkout (Hotmart, Kiwify, Monetizze, Braip) ou para o seu WhatsApp.',
    },
    {
      question: 'Posso usar este pacote em mais de um produto ou oferta?',
      answer:
        'Sim! A sua licença é vitalícia e permite duplicar o projeto para criar quantas páginas de vendas, páginas de captura e links da bio você quiser para os seus próprios produtos ou campanhas como afiliado. Apenas não é permitida a revenda ou distribuição do código-fonte original.',
    },
    {
      question: 'As páginas funcionam bem no telemóvel (mobile)?',
      answer:
        'Sim. Todo o pacote foi desenvolvido com foco total em dispositivos móveis, garantindo leitura confortável, carregamento ultrarrápido no 3G/4G e botões de compra bem posicionados para quem clica nos seus anúncios pelo telemóvel.',
    },
    {
      question: 'E se eu tiver alguma dúvida durante a instalação ou não gostar do material?',
      answer:
        'Você conta com suporte direto da nossa equipa pelo e-mail equipeecomba@gmail.com, além das aulas passo a passo dentro da Hotmart. E, para sua total segurança, você tem 7 dias de garantia incondicional: se por qualquer motivo achar que não é para você, basta solicitar o reembolso total na própria plataforma.',
    },
  ],
  closingCta: {
    title: 'Pronto para colocar sua próxima oferta no ar sem mensalidades?',
    subtitle:
      'Garanta agora o acesso completo às 4 páginas + tutoriais passo a passo com risco zero pela Hotmart.',
    buttonText: 'Garantir o Pack Conversão Pro agora',
  },
  footerNote: '© 2026 Lucas Manuel • Pack Conversão Pro. Todos os direitos reservados.',
}
