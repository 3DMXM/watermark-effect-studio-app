import type { SiteTranslations } from "../types";

export const pt: SiteTranslations = {
  nav: {
    features: "Recursos",
    effects: "Galeria",
    download: "Baixar",
    privacy: "Privacidade",
    faq: "FAQ",
    languageLabel: "Idioma",
    themeLabel: "Tema",
    themeLight: "Claro",
    themeDark: "Escuro",
    themeSystem: "Sistema",
    openMenu: "Abrir menu",
  },
  hero: {
    badge: "Edição de imagens offline · Gratuito e Código Aberto · iOS / Android",
    title: "Refrate cada marca d'água com brilho cristalino e textura de jade",
    subtitle:
      "O Estúdio Marca d'Água (Watermark Effect Studio) reúne 99 filtros ópticos e de proteção em tempo real. As imagens são processadas no seu aparelho via Canvas e WebGL2, sem conta nem envio das imagens a servidores.",
    ctaIos: "Baixar para iOS",
    ctaAndroid: "Baixar para Android",
    statEffects: "99 filtros ao vivo",
    statLocal: "Processamento de imagens 100% local",
    statLicense: "Código aberto MIT",
    previewTitle: "Interface real do aplicativo",
    previewSubtitle: "Estúdio móvel nativo com temas claro e escuro",
    previewScreens: [
      { id: "frost", label: "Geada Cristalina", caption: "Refração óptica em camada dupla · Painel de filtros" },
      { id: "enamel", label: "Esmalte Cloisonné", caption: "Coloração em relevo esmaltado · Edição multicamada" },
      { id: "antitheft", label: "Grade Diagonal", caption: "Malha antifurto · Exportação em lote" },
    ],
  },
  features: {
    eyebrow: "Recursos do Estúdio",
    title: "Experiência minimalista criada para ilustradores e fotógrafos",
    subtitle:
      "De um selo translúcido à malha antifurto em tela cheia, cada ferramenta prioriza nitidez e privacidade total.",
    items: [
      {
        id: "filters",
        badge: "99 Filtros",
        title: "99 filtros ópticos e marcas d'água",
        description:
          "Cinco séries completas: Geada Clássica, Relevo Acetinado, Adesivos Anime, Refração WebGL2 e Grade Antifurto em tempo real.",
      },
      {
        id: "coloring",
        badge: "Cores",
        title: "Gradientes multiponto e paletas de 6 cores",
        description:
          "Pinte livremente com pincel ou aplique gradientes com paletas curadas como Vidro Carmim, Celadon e Jade Sakura.",
      },
      {
        id: "layers",
        badge: "Camadas",
        title: "Agrupamento multicamadas e extração de line-art",
        description:
          "Empilhe filtros por camada, organize pastas, ajuste áreas com laço e extraia traços transparentes em um clique.",
      },
      {
        id: "antitheft",
        badge: "Lote e Escudo",
        title: "Grade antifurto e exportação em lote",
        description:
          "21 padrões diagonais adaptáveis, ajuste 1:1 ao formato original da imagem e exportação PNG sem perdas em lote.",
      },
      {
        id: "privacy",
        badge: "Zero Envio",
        title: "Processamento 100% local sem servidor",
        description:
          "Seus arquivos ficam na memória local do Canvas e WebGL2, com recuperação automática de rascunhos via IndexedDB.",
      },
      {
        id: "tauri",
        badge: "Nativo Móvel",
        title: "Motor leve Tauri v2 para iOS e Android",
        description:
          "Otimizado para áreas seguras de tela e salvamento direto em Arquivos, Fotos ou Downloads mesmo totalmente offline.",
      },
    ],
  },
  effects: {
    eyebrow: "Cinco séries exclusivas",
    title: "99 receitas visuais entre artesanato vítreo e shaders GPU",
    subtitle:
      "Clique nas abas abaixo para explorar o visual e os destaques técnicos de cada série.",
    previewLabel: "Palco de prévia ao vivo",
    tabs: [
      {
        key: "ancient",
        tabLabel: "Textura Clássica",
        countBadge: "Geada / Jade / Esmalte",
        headline: "Refração de cristais de gelo e brilho mineral de jade",
        description:
          "O algoritmo EDT de dupla camada simula facetas congeladas, aguadas de nanquim e relevos de esmalte cloisonné.",
        sampleText: "GEADA CRISTAL",
        sampleSubtext: "Refração EDT · Tom Jade",
        highlights: [
          "Geada Cristalina: dupla refração EDT de gota com reflexo azul glacial",
          "Orvalho de Nanquim: sombreado suave combinado a brilhos duplos 1.41",
          "Cloisonné e Jade Gelado: sulcos esmaltados e fissuras finas de gelo",
        ],
        presets: ["Geada Cristalina", "Orvalho Nanquim", "Cloisonné", "Jade Gelado", "Relevo Vítreo"],
      },
      {
        key: "sketch",
        tabLabel: "Relevo Acetinado",
        countBadge: "Para prévias",
        headline: "Brilho acetinado e reflexos líquidos para encomendas",
        description:
          "Feito para proteger prévias de comissões e portfólios com brilho em losango, modo duplo Cetim/Vidro e reflexo de água em 244 px.",
        sampleText: "ONDA ACETINADA",
        sampleSubtext: "Modo Cetim · Reflexo Líquido",
        highlights: [
          "Onda Sobreposta: contorno cristalino com brilho em losango e reflexo aquático",
          "Modo Duplo Cetim e Vidro: alterne entre brilho suave de seda e vidro translúcido",
          "Chanfro em relevo: leitura clara sobre artes claras ou escuras",
        ],
        presets: ["Onda Sobreposta", "Cetim Suave", "Vidro Duplo", "Bisel Fino", "Brilho Estelar"],
      },
      {
        key: "anime",
        tabLabel: "Adesivos Anime",
        countBadge: "31 Estilos",
        headline: "Borda tripla estilo vinil com branco puro anticinza",
        description:
          "31 bordas prontas com contorno fino escuro, anel duplo e vedação tripla para manter o branco vivo sobre qualquer ilustração.",
        sampleText: "ANEL DUPLO",
        sampleSubtext: "Branco Puro · Borda Tripla",
        highlights: [
          "Núcleo Branco A (borda escura fina) e B (adesivo de anel duplo)",
          "Terceiro anel externo garante destaque mesmo em fundos detalhados",
          "Proteção anticinza mantém recortes impecáveis ao exportar PNG transparente",
        ],
        presets: ["Borda Fina", "Anel Duplo", "Selo Triplo", "Brilho Doce", "Recorte Papel"],
      },
      {
        key: "refraction",
        tabLabel: "Prisma GPU e Alfa",
        countBadge: "Shaders WebGL2",
        headline: "Refração óptica WebGL2 e remoção instantânea de fundo branco",
        description:
          "Shaders WebGL2 renderizam prismas, lentes líquidas e dispersão cromática, além de remover fundos brancos sem halos.",
        sampleText: "PRISMA GPU",
        sampleSubtext: "WebGL2 · Sem Fundo Branco",
        highlights: [
          "Refração óptica WebGL2 em tempo real, lente de água e dispersão",
          "Cor Pura (Branco): remove fundos brancos sem bordas esbranquiçadas",
          "Cor Pura (Tons de cinza): extrai máscara alfa na resolução original",
        ],
        presets: ["Prisma Vidro", "Lente Onda", "Dispersão", "Remover Branco", "Máscara Alfa"],
      },
      {
        key: "antitheft",
        tabLabel: "Escudo Total",
        countBadge: "21 Grades Antifurto",
        headline: "Grades diagonais adaptáveis para proteger cada publicação",
        description:
          "21 padrões com ângulo, espaçamento e transparência ajustáveis para equilibrar visualização e proteção contra remoção.",
        sampleText: "ESCUDO TOTAL",
        sampleSubtext: "Matriz Diagonal · Ladrilho Adaptável",
        highlights: [
          "Grade diagonal ajustada automaticamente a formatos retrato, paisagem ou quadrado",
          "Combine selo central e grade discreta de fundo em grupos de camadas",
          "Aplique proteção uniforme em dezenas de artes na exportação em lote",
        ],
        presets: ["Rede Diagonal", "Selo Alternado", "Micro Grade", "Matriz Cantos", "Véu Suave"],
      },
    ],
  },
  download: {
    eyebrow: "Download",
    title: "Escolha sua plataforma móvel",
    subtitle:
      "Apps nativos leves em Tauri v2 para iOS e Android com processamento 100% offline no seu aparelho.",
    appIdLabel: "ID do App",
    cards: [
      {
        id: "ios",
        badge: "iOS 17.0+",
        title: "App para iPhone e iPad",
        subtitle: "Container nativo Tauri v2 ajustado para Dynamic Island e áreas seguras",
        meta: "Bundle ID: com.gloscai.watermark",
        bullets: [
          "Pipeline Canvas e WebGL2 acelerado por hardware",
          "Exportação direta de PNG transparente para Arquivos e Fotos",
          "Todos os 99 filtros funcionam integralmente offline",
        ],
        primaryLabel: "Baixar na App Store (Em análise)",
        primaryHref: "#",
      },
      {
        id: "android",
        badge: "Android 7.0+ (API 24+)",
        title: "Celular e Tablet Android",
        subtitle: "App nativo leve com salvamento direto em Downloads e galeria",
        meta: "Package ID: com.gloscai.watermark",
        bullets: [
          "Renderização por hardware estável para telas grandes e lotes",
          "Recuperação automática via IndexedDB local após interrupções",
          "Pode exibir um anúncio do Google AdMob ao abrir o app se houver conexão",
        ],
        primaryLabel: "Disponível no Google Play (Em análise)",
        primaryHref: "#",
      },
    ],
  },
  privacy: {
    eyebrow: "Privacidade e Código Aberto",
    title: "Suas criações nunca saem do seu dispositivo",
    subtitle:
      "O Estúdio Marca d'Água processa e exporta imagens no seu aparelho sem enviá-las. Os anúncios de abertura do app do Google AdMob são exclusivos do Android.",
    pillars: [
      {
        title: "Zero envio a servidores",
        description:
          "Decodificação de imagem, refração óptica, extração de linhas e codificação PNG acontecem na memória local via Canvas e WebGL2.",
      },
      {
        title: "Sem conta ou cobranças",
        description:
          "Todos os 99 efeitos e paletas de 6 cores são liberados gratuitamente desde o início.",
      },
      {
        title: "Backup local no IndexedDB",
        description:
          "Rascunhos ficam armazenados apenas no IndexedDB do próprio aparelho para restaurar camadas com um toque.",
      },
    ],
    antiScamTitle: "Gratuito e Código Aberto · Proibida a revenda",
    antiScamBody:
      "Distribuído gratuitamente sob licença MIT. É estritamente proibida a revenda desta ferramenta, de seus links ou do arquivo HTML offline em marketplaces ou canais pagos. Utilize sempre o repositório oficial no GitHub.",
    repoButton: "Ver repositório no GitHub",
  },
  faq: {
    eyebrow: "Perguntas frequentes",
    title: "Detalhes úteis antes de começar",
    subtitle: "Uso offline, privacidade, exportação transparente, lotes e licença.",
    items: [
      {
        id: "offline",
        question: "Posso editar e exportar imagens sem internet?",
        answer:
          "Sim. Os apps para iOS e Android e o arquivo independente index.html executam todos os 99 filtros e shaders WebGL2 sem conexão. No Android, os anúncios de abertura e as solicitações de privacidade dos anúncios precisam de internet.",
      },
      {
        id: "privacy",
        question: "Minhas ilustrações ou fotos são enviadas para algum servidor?",
        answer:
          "Nunca. Todo processamento ocorre na memória local do navegador ou WebView; não há nenhuma API de envio de imagens.",
      },
      {
        id: "export",
        question: "Há suporte para PNG transparente e remoção de fundo branco?",
        answer:
          "Sim. Você pode ajustar a tela em 1:1 ao tamanho da arte, exportar PNG transparente sem perda e remover fundos brancos ou cinzas em um clique.",
      },
      {
        id: "batch",
        question: "Posso aplicar marca d'água em lote e agrupar camadas?",
        answer:
          "Sim. O estúdio permite agrupar camadas em pastas, recolorir partes com laço e exportar várias imagens em lote com os mesmos parâmetros.",
      },
      {
        id: "mobile",
        question: "Quais permissões são necessárias para importar ou salvar imagens?",
        answer:
          "O app solicita acesso a fotos ou arquivos quando necessário para importar ou salvar imagens (iOS 17.0+ e Android 7.0+).",
      },
      {
        id: "license",
        question: "Qual é a licença e posso usar em trabalhos comerciais?",
        answer:
          "A licença é MIT e o uso é gratuito para sempre, inclusive para proteger encomendas comerciais — apenas a revenda do próprio software é proibida.",
      },
    ],
  },
  footer: {
    tagline: "Estúdio local open source de marcas d'água multicamadas e filtros ópticos",
    appIdLabel: "ID do App",
    licenseText: "Licença MIT · Gratuito",
    githubLabel: "Repositório GitHub",
    supportEmailLabel: "E-mail de suporte",
    languagesHeading: "Disponível em 10 idiomas",
    copyright: "© 2026 Estúdio Marca d'Água (Watermark Effect Studio). Todos os direitos reservados.",
  },
};
