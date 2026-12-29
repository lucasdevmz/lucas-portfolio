export const translations = {
  pt: {
    nav: ['Plataforma', 'Funcionalidades', 'Tecnologia', 'Instalação', 'Aquisição'],
    eyebrow: 'FULL-STACK E-COMMERCE PLATFORM',
    headline: 'A infraestrutura tecnológica para construir o seu próximo projecto de e-commerce.',
    intro:
      'Uma plataforma de comércio electrónico desenvolvida de raiz, com loja pública, painel administrativo e API REST própria. Um ponto de partida técnico para developers, agências e equipas que pretendem acelerar o desenvolvimento de soluções de comércio digital.',
    explore: 'Explorar a plataforma',
    contact: 'Contactar para adquirir',
    status: 'Código-fonte disponível para aquisição',
    demoLabel: 'Ver demonstração online',
    demoNotice: 'Ambiente demonstrativo. Disponibilidade e dados podem variar.',
    overview: 'Uma plataforma. Três componentes integrados.',
    overviewText:
      'A experiência de compra, a gestão operacional da loja e os serviços de backend reunidos numa arquitectura própria.',
    storefront: 'Loja pública',
    storefrontText:
      'Experiência de compra com catálogo, páginas de produto, variantes, carrinho e checkout.',
    admin: 'Painel administrativo',
    adminText:
      'Gestão de produtos, categorias, variantes, inventário, encomendas e personalização da loja.',
    api: 'API REST',
    apiText:
      'Backend dedicado para autenticação, catálogo, operações comerciais, pagamentos e integração com serviços externos.',
    featuresTitle: 'Funcionalidades para acelerar o desenvolvimento.',
    featuresIntro:
      'Componentes e fluxos de negócio já implementados, que podem ser adaptados às necessidades de um novo projecto.',
    features: [
      ['Catálogo e variantes', 'Gestão de produtos, categorias, imagens, SKU e variantes.'],
      ['Gestão de inventário', 'Controlo de disponibilidade, stock e reservas temporárias.'],
      ['Carrinho e encomendas', 'Carrinho de compras, checkout e gestão do ciclo de encomendas.'],
      [
        'Autenticação e segurança',
        'Contas de utilizador, JWT, confirmação de e-mail e autenticação de dois factores.',
      ],
      [
        'Pagamentos',
        'Integrações PayPal, PaySuite e transferência bancária, dependentes da configuração dos fornecedores.',
      ],
      [
        'Multi-moeda',
        'Estrutura de suporte a MZN, USD, EUR e BRL, com regras específicas por método de pagamento.',
      ],
    ],
    technology: 'Uma stack moderna e familiar.',
    technologyText:
      'Tecnologias utilizadas na implementação do frontend, backend, persistência de dados e instalação.',
    gallery: 'Veja a plataforma em funcionamento.',
    galleryText:
      'Capturas reais da loja pública e do painel administrativo. As imagens representam a interface de demonstração.',
    installationKicker: '05 / INSTALLATION',
    installationTitle: 'Uma instalação documentada. Duas opções.',
    installationText:
      'O projecto inclui instruções para preparar o ambiente, configurar os serviços e executar a aplicação a partir do código-fonte.',
    dockerTitle: 'Instalação recomendada',
    dockerSubtitle: 'Docker Compose',
    dockerText:
      'O guia descreve a instalação da API e do PostgreSQL, a execução das migrações e a criação do administrador através de Docker Compose.',
    dockerSteps: [
      'Configurar .env e .env.docker',
      'Executar Docker Compose',
      'Criar a conta de administrador',
      'Verificar a disponibilidade da API',
    ],
    manualTitle: 'Instalação alternativa',
    manualSubtitle: 'Node.js + PostgreSQL',
    manualText:
      'A documentação também cobre a instalação manual da API, as dependências, as migrações Prisma, a compilação e o arranque do backend. Os dois frontends exigem configuração da ligação à API, compilação e alojamento no ambiente escolhido.',
    manualSteps: [
      'Node.js 24 ou superior',
      'Configurar PostgreSQL e variáveis de ambiente',
      'Instalar dependências e executar migrações',
      'Compilar e iniciar a API',
    ],
    installNote:
      'A documentação de instalação é mais detalhada para o backend/API. A configuração final, compilação e publicação da loja pública e do painel administrativo devem ser concluídas no ambiente do comprador. Alojamento, domínio e HTTPS não estão incluídos.',
    deliveryTitle: 'Entrega e apoio após a aquisição',
    deliveryText:
      'O processo de entrega e o âmbito do apoio inicial serão definidos no acordo de aquisição.',
    deliveryItems: [
      'Entrega do código-fonte por repositório Git privado ou ficheiro ZIP, conforme acordado.',
      'Apoio inicial limitado à resolução de erros de arranque reproduzíveis na versão entregue, dentro do prazo definido no contrato.',
      'Novas funcionalidades, alterações de layout, integração de gateways adicionais e instalação no servidor do comprador não estão incluídas; poderão ser orçamentadas separadamente.',
    ],
    contactKicker: 'VAMOS FALAR SOBRE O PROJECTO',
    included: 'O que recebe com a aquisição',
    deliverables: [
      'Código-fonte do frontend da loja pública',
      'Código-fonte do painel administrativo',
      'Código-fonte do backend e API REST',
      'Schema e migrações da base de dados',
      'Configuração Docker e Docker Compose',
      'Documentação de instalação, configuração e API',
    ],
    licenseTitle: 'Licença de utilização',
    licenseLabel: 'VALOR DE REFERÊNCIA',
    licensePrice: 'US$ 3.000',
    negotiable: 'Negociável',
    licenseText:
      'Licença de utilização limitada a um único projecto comercial, próprio ou de um cliente. Permite utilizar, personalizar e integrar o código nesse projecto. Não permite reutilização noutros projectos, revenda, sublicenciamento ou redistribuição do código-fonte.',
    licensePoints: [
      'Um único projecto comercial',
      'Personalização e integração nesse projecto',
      'Sem revenda, sublicenciamento ou redistribuição',
    ],
    exclusiveTitle: 'Aquisição exclusiva',
    exclusiveLabel: 'PROPOSTA PERSONALIZADA',
    exclusivePrice: 'Sob consulta',
    exclusiveText:
      'Para quem pretende negociar a aquisição exclusiva dos direitos acordados sobre a plataforma. O âmbito da transferência, os direitos de exploração e as restrições futuras serão definidos em contrato. A exclusividade não está incluída na licença de utilização.',
    exclusivePoints: [
      'Negociação de direitos exclusivos',
      'Âmbito de transferência definido em contrato',
      'Condições comerciais personalizadas',
    ],
    licenseCta: 'Negociar licença',
    exclusiveCta: 'Consultar aquisição exclusiva',
    conditions: 'Transparência antes da aquisição',
    conditionsText:
      'A Ecomba é um projecto de software disponível para aquisição. Não é um negócio operacional com clientes, receitas ou tráfego comercial comprovado.',
    caveats: [
      'A demonstração online serve para avaliação e não constitui um ambiente de produção incluído na aquisição.',
      'Alojamento, domínio, contas externas e serviços de terceiros não estão incluídos.',
      'O comprador configura a base de dados, variáveis de ambiente, segredos, SMTP e infraestrutura de produção.',
      'PaySuite está configurado para transacções em MZN; a disponibilidade depende da cobertura e elegibilidade do comerciante.',
      'PayPal suporta USD, EUR e BRL e requer credenciais de produção e configuração dos webhooks.',
      'A transferência bancária está implementada para MZN. Outros mercados podem exigir adaptações.',
      'A activação de pagamentos depende das contas e credenciais do comprador junto dos fornecedores.',
      'As imagens de demonstração são ilustrativas e não constituem conteúdo comercial transferível.',
      'As dependências de terceiros permanecem sujeitas às respectivas licenças.',
      'Os direitos de utilização ou exclusividade serão formalizados no acordo de aquisição.',
    ],
    contactTitle: 'Vamos conversar sobre o seu próximo projecto.',
    contactText:
      'Solicite mais informações técnicas, conheça os termos de aquisição ou discuta uma proposta para a transferência exclusiva da Ecomba.',
    email: 'Enviar pedido por email',
    footer: 'Desenvolvido por FullStack Forge',
    back: 'Voltar ao portefólio',
    galleryLabels: [
      'Vista geral da loja',
      'Destaques da página inicial',
      'Listagem de produtos',
      'Informação do produto',
      'Carrinho',
      'Finalização da compra',
      'Resumo administrativo',
      'Tabela de produtos',
      'Categorias da loja',
      'Personalização visual',
    ],
  },
  en: {
    nav: ['Platform', 'Features', 'Technology', 'Installation', 'Acquisition'],
    eyebrow: 'FULL-STACK E-COMMERCE PLATFORM',
    headline: 'The technical foundation for your next e-commerce project.',
    intro:
      'A custom-built e-commerce platform featuring a public storefront, admin dashboard and dedicated REST API. A technical starting point for developers, agencies and teams looking to accelerate digital commerce development.',
    explore: 'Explore the platform',
    contact: 'Enquire about acquisition',
    status: 'Source code available for acquisition',
    demoLabel: 'View online demo',
    demoNotice: 'Demonstration environment. Availability and data may vary.',
    overview: 'One platform. Three integrated components.',
    overviewText:
      'The shopping experience, store operations and backend services brought together in one dedicated architecture.',
    storefront: 'Public storefront',
    storefrontText:
      'Shopping experience with catalogue, product pages, variants, cart and checkout.',
    admin: 'Admin dashboard',
    adminText:
      'Management of products, categories, variants, inventory, orders and storefront customisation.',
    api: 'REST API',
    apiText:
      'Dedicated backend for authentication, catalogue, commerce operations, payments and external service integrations.',
    featuresTitle: 'Features that accelerate development.',
    featuresIntro:
      'Implemented components and business workflows that can be adapted to the needs of a new project.',
    features: [
      ['Catalogue and variants', 'Product, category, image, SKU and variant management.'],
      ['Inventory management', 'Availability, stock control and temporary reservations.'],
      ['Cart and orders', 'Shopping cart, checkout and order lifecycle management.'],
      [
        'Authentication and security',
        'User accounts, JWT, email verification and two-factor authentication.',
      ],
      [
        'Payments',
        'PayPal, PaySuite and bank transfer integrations, subject to provider configuration.',
      ],
      [
        'Multi-currency',
        'Support structure for MZN, USD, EUR and BRL, with payment-method-specific rules.',
      ],
    ],
    technology: 'A modern, familiar technology stack.',
    technologyText:
      'Technologies used across the frontend, backend, data persistence and installation workflow.',
    gallery: 'See the platform from the inside.',
    galleryText:
      'Real screenshots of the public storefront and admin dashboard. Images represent the demonstration interface.',
    installationKicker: '05 / INSTALLATION',
    installationTitle: 'Documented installation. Two options.',
    installationText:
      'The project includes instructions for preparing the environment, configuring services and running the application from source.',
    dockerTitle: 'Recommended installation',
    dockerSubtitle: 'Docker Compose',
    dockerText:
      'The guide describes API and PostgreSQL installation, database migrations and administrator creation using Docker Compose.',
    dockerSteps: [
      'Configure .env and .env.docker',
      'Run Docker Compose',
      'Create the administrator account',
      'Verify API readiness',
    ],
    manualTitle: 'Alternative installation',
    manualSubtitle: 'Node.js + PostgreSQL',
    manualText:
      'The documentation also covers manual API installation, dependencies, Prisma migrations, building and starting the backend. Both frontends require API connection configuration, a production build and hosting in the chosen environment.',
    manualSteps: [
      'Node.js 24 or later',
      'Configure PostgreSQL and environment variables',
      'Install dependencies and run migrations',
      'Build and start the API',
    ],
    installNote:
      'Installation documentation is more detailed for the backend/API. Final configuration, building and publishing the public storefront and admin dashboard must be completed in the buyer’s environment. Hosting, domain and HTTPS are not included.',
    deliveryTitle: 'Delivery and post-acquisition support',
    deliveryText:
      'The delivery process and scope of initial support will be defined in the acquisition agreement.',
    deliveryItems: [
      'Source code delivered through a private Git repository or ZIP archive, as agreed.',
      'Initial support limited to resolving reproducible startup defects in the delivered version, within the period defined in the agreement.',
      'New features, layout changes, additional payment gateway integrations and deployment to the buyer’s server are not included and may be quoted separately.',
    ],
    contactKicker: 'LET’S DISCUSS THE PROJECT',
    included: 'What is included in the acquisition',
    deliverables: [
      'Public storefront frontend source code',
      'Admin dashboard source code',
      'Backend and REST API source code',
      'Database schema and migrations',
      'Docker and Docker Compose configuration',
      'Installation, configuration and API documentation',
    ],
    licenseTitle: 'Usage licence',
    licenseLabel: 'REFERENCE PRICE',
    licensePrice: 'US$ 3,000',
    negotiable: 'Negotiable',
    licenseText:
      'A usage licence limited to one commercial project, owned by the buyer or developed for one client. It allows the code to be used, customised and integrated into that project. Reuse in other projects, resale, sublicensing and source-code redistribution are not permitted.',
    licensePoints: [
      'One commercial project only',
      'Customisation and integration within that project',
      'No resale, sublicensing or redistribution',
    ],
    exclusiveTitle: 'Exclusive acquisition',
    exclusiveLabel: 'CUSTOM PROPOSAL',
    exclusivePrice: 'Enquire',
    exclusiveText:
      'For buyers seeking to negotiate exclusive acquisition of the agreed rights over the platform. Transfer scope, exploitation rights and future restrictions will be defined by contract. Exclusivity is not included in the usage licence.',
    exclusivePoints: [
      'Negotiation of exclusive rights',
      'Transfer scope defined by contract',
      'Custom commercial terms',
    ],
    licenseCta: 'Discuss the licence',
    exclusiveCta: 'Enquire about exclusivity',
    conditions: 'Transparency before acquisition',
    conditionsText:
      'Ecomba is a software project available for acquisition. It is not an operating business with customers, revenue or proven commercial traffic.',
    caveats: [
      'The online demo is for evaluation and is not a production environment included in the acquisition.',
      'Hosting, domain, external accounts and third-party services are not included.',
      'The buyer configures the database, environment variables, secrets, SMTP and production infrastructure.',
      'PaySuite is configured for MZN transactions; availability depends on provider coverage and merchant eligibility.',
      'PayPal supports USD, EUR and BRL and requires production credentials and webhook configuration.',
      'Bank transfer is implemented for MZN. Other markets may require adaptations.',
      'Payment activation depends on the buyer’s provider accounts and credentials.',
      'Demonstration images are illustrative and are not transferable commercial content.',
      'Third-party dependencies remain subject to their respective licences.',
      'Usage or exclusive rights will be formalised in the acquisition agreement.',
    ],
    contactTitle: 'Let’s discuss your next project.',
    contactText:
      'Request technical information, discuss acquisition terms or make a proposal for the exclusive transfer of Ecomba.',
    email: 'Send an email enquiry',
    footer: 'Developed by FullStack Forge',
    back: 'Back to portfolio',
    galleryLabels: [
      'Store overview',
      'Homepage highlights',
      'Product listing',
      'Product information',
      'Shopping cart',
      'Checkout process',
      'Admin overview',
      'Product table',
      'Store categories',
      'Visual customisation',
    ],
  },
} as const
