import type { SiteTranslations } from "../types";

export const es: SiteTranslations = {
  nav: {
    features: "Funciones",
    effects: "Galería",
    download: "Descargar",
    privacy: "Privacidad",
    faq: "Preguntas",
    languageLabel: "Idioma",
    themeLabel: "Tema",
    themeLight: "Claro",
    themeDark: "Oscuro",
    themeSystem: "Sistema",
    openMenu: "Abrir menú",
    openStudio: "Abrir Estudio",
  },
  hero: {
    badge: "100 % Local Sin Conexión · Gratis y Código Abierto · iOS / Android / Web",
    title: "Refracta cada marca de agua con acabado cristalino y textura de jade",
    subtitle:
      "Estudio Marca de Agua (Watermark Effect Studio) reúne 99 filtros ópticos y de protección en tiempo real. Procesamiento 100 % local mediante Canvas y WebGL2, sin registro ni subidas a servidores.",
    ctaIos: "Obtener para iOS",
    ctaAndroid: "Obtener para Android",
    ctaWeb: "Abrir Web / Sin conexión",
    statEffects: "99 filtros en vivo",
    statLocal: "100 % cálculo local",
    statLicense: "Código abierto MIT",
    previewTitle: "Vista previa óptica en vivo",
    previewSubtitle: "Cambia serie visual, tono del lienzo e intensidad de refracción",
    previewPresetLabel: "Serie visual",
    previewIntensityLabel: "Brillo de refracción",
    previewBackdropLight: "Lienzo claro",
    previewBackdropDark: "Lienzo oscuro",
    previewSampleMark: "ESTUDIO MARCA DE AGUA",
    previewSampleSub: "Refracción óptica · Escudo local",
    previewPresets: [
      { id: "ancient", label: "Escarcha Pura", tag: "Clásico" },
      { id: "sketch", label: "Relieve Ondulado", tag: "Encargos" },
      { id: "anime", label: "Doble Aro", tag: "Anime" },
      { id: "refraction", label: "Prisma GPU", tag: "WebGL2" },
      { id: "antitheft", label: "Malla Diagonal", tag: "Antirrobo" },
    ],
  },
  features: {
    eyebrow: "Capacidades",
    title: "Diseño minimalista pensado para ilustradores, fotógrafos y creadores",
    subtitle:
      "Desde un sello translúcido hasta mallas antirrobo a pantalla completa, cada herramienta prioriza nitidez y privacidad total.",
    items: [
      {
        id: "filters",
        badge: "99 Filtros",
        title: "99 filtros ópticos y marcas de agua",
        description:
          "Cinco series completas: Escarcha Clásica, Relieve Satinado, Stickers Anime, Refracción WebGL2 y Protección Total en tiempo real.",
      },
      {
        id: "coloring",
        badge: "Color Inteligente",
        title: "Degradados multipunto y paletas de 6 tonos",
        description:
          "Pinta libremente con pincel o aplica degradados armonizados con paletas curadas como Vidrio Carmesí, Celadón y Jade Sakura.",
      },
      {
        id: "layers",
        badge: "Capas",
        title: "Grupos multicapa y extracción de line-art",
        description:
          "Apila filtros independientes por capa, organiza carpetas, recolorea zonas con lazo y extrae líneas limpias en un clic.",
      },
      {
        id: "antitheft",
        badge: "Lotes y Escudo",
        title: "Malla antirrobo y exportación por lotes",
        description:
          "21 patrones diagonales adaptativos, ajuste 1:1 exacto al formato de tu lienzo y exportación PNG sin pérdida en lote.",
      },
      {
        id: "privacy",
        badge: "Cero Subidas",
        title: "Privacidad 100 % local sin servidores",
        description:
          "Todo permanece en la memoria local de Canvas y WebGL2, con respaldo automático en IndexedDB ante recargas accidentales.",
      },
      {
        id: "tauri",
        badge: "Nativo Móvil",
        title: "Motor ligero Tauri v2 para iOS y Android",
        description:
          "Adaptado a zonas seguras y Dynamic Island con guardado directo en Archivos, Fotos o Descargas incluso sin Internet.",
      },
    ],
  },
  effects: {
    eyebrow: "Cinco series icónicas",
    title: "99 recetas visuales entre esmalte artesanal y shaders GPU",
    subtitle:
      "Selecciona cualquier pestaña inferior para explorar sus acabados y ventajas técnicas.",
    previewLabel: "Escenario de vista previa",
    tabs: [
      {
        key: "ancient",
        tabLabel: "Textura Clásica",
        countBadge: "Escarcha / Jade / Esmalte",
        headline: "Refracción de hielo cristalino y matices minerales de jade",
        description:
          "El algoritmo EDT de doble capa simula facetas heladas, aguadas de tinta y esmalte cloisonné con relieve luminoso.",
        sampleText: "ESCARCHA PURA",
        sampleSubtext: "Refracción EDT · Tono Jade",
        highlights: [
          "Escarcha Pura: doble refracción de gota EDT con destello azul glaciar",
          "Rocío de Tinta: sombreado de tinta china con brillos dobles 1.41",
          "Cloisonné y Jade Helado: nervaduras esmaltadas y finas grietas cristalinas",
        ],
        presets: ["Escarcha Pura", "Rocío de Tinta", "Cloisonné", "Jade Helado", "Relieve Vítreo"],
      },
      {
        key: "sketch",
        tabLabel: "Relieve Satinado",
        countBadge: "Ideal para muestras",
        headline: "Reflejos sedosos y ondas líquidas para tus encargos",
        description:
          "Diseñado para proteger muestras de comisiones y portafolios: destellos romboidales, modo dual Satén/Vidrio y reflejo ondulado de 244 px.",
        sampleText: "ONDA SATINADA",
        sampleSubtext: "Modo Satén · Reflejo de Agua",
        highlights: [
          "Onda Superpuesta: contorno cristalino con destellos y espejo líquido",
          "Modo Dual Satén y Vidrio: alterna entre brillo sedoso y vidrio translúcido",
          "Bisel en relieve: lectura impecable tanto en fondos claros como oscuros",
        ],
        presets: ["Onda Superpuesta", "Satén Suave", "Vidrio Dual", "Bisel Fino", "Luz Estelar"],
      },
      {
        key: "anime",
        tabLabel: "Stickers Anime",
        countBadge: "31 Estilos",
        headline: "Triple borde tipo vinilo con protección de blanco puro",
        description:
          "31 marcos listos para usar con trazos oscuros finos, doble aro y triple sellado que evita el agrisado sobre fondos complejos.",
        sampleText: "DOBLE ARO",
        sampleSubtext: "Blanco Puro · Triple Sello",
        highlights: [
          "Núcleo Blanco A (borde fino oscuro) y B (doble aro popular)",
          "Tercer aro exterior de sellado para destacar sobre cualquier ilustración",
          "Protección anti-gris para exportar PNG transparentes de bordes nítidos",
        ],
        presets: ["Borde Fino", "Doble Aro", "Triple Sello", "Brillo Dulce", "Papel Recortado"],
      },
      {
        key: "refraction",
        tabLabel: "Prisma GPU y Alfa",
        countBadge: "Shaders WebGL2",
        headline: "Refracción óptica WebGL2 y eliminación instantánea de fondo blanco",
        description:
          "Aceleración por GPU para lentes de agua, prismas y dispersión cromática, además de limpieza automática de fondos blancos.",
        sampleText: "PRISMA GPU",
        sampleSubtext: "WebGL2 · Sin Fondo Blanco",
        highlights: [
          "Refracción WebGL2 en tiempo real, lente líquida y dispersión sutil",
          "Color Puro (Blanco): elimina fondos blancos sin halos residuales",
          "Color Puro (Escala de grises): extrae máscaras alfa a resolución completa",
        ],
        presets: ["Prisma Vidrio", "Lente Onda", "Dispersión", "Quitar Blanco", "Máscara Alfa"],
      },
      {
        key: "antitheft",
        tabLabel: "Escudo Total",
        countBadge: "21 Mallas Antirrobo",
        headline: "Mallas diagonales adaptativas para cada publicación",
        description:
          "21 rejillas antirrobo con ángulo, espaciado y opacidad ajustables para resguardar tus obras sin arruinar su estética.",
        sampleText: "ESCUDO TOTAL",
        sampleSubtext: "Matriz Diagonal · Mosaico Adaptativo",
        highlights: [
          "Matriz diagonal adaptada automáticamente a lienzos verticales, panorámicos o cuadrados",
          "Combina sello central y malla de fondo en grupos de capas independientes",
          "Aplica la misma protección en bloque al exportar decenas de imágenes",
        ],
        presets: ["Red Diagonal", "Sello Alterno", "Micro Trama", "Matriz Esquinas", "Velo Ligero"],
      },
    ],
  },
  download: {
    eyebrow: "Descargas",
    title: "Elige tu plataforma preferida",
    subtitle:
      "Aplicaciones nativas ligeras con Tauri v2 para iOS y Android, además de versión Web instantánea y HTML único sin conexión.",
    appIdLabel: "ID de App",
    cards: [
      {
        id: "ios",
        badge: "iOS 17.0+",
        title: "App para iPhone y iPad",
        subtitle: "Contenedor nativo Tauri v2 adaptado a Dynamic Island y áreas seguras",
        meta: "Bundle ID: com.gloscai.watermark",
        bullets: [
          "Canalización Canvas y WebGL2 acelerada por hardware",
          "Guardado directo de PNG transparentes en Archivos y Fotos",
          "Los 99 filtros funcionan completamente sin Internet",
        ],
        primaryLabel: "Ver en GitHub Releases",
        primaryHref: "https://github.com/anzhe7228/watermark-effect-studio/releases",
      },
      {
        id: "android",
        badge: "Android 7.0+ (API 24+)",
        title: "Móvil y Tablet Android",
        subtitle: "APK ligero con guardado directo en Descargas y galería",
        meta: "Package ID: com.gloscai.watermark",
        bullets: [
          "Renderizado por hardware fluido en lienzos grandes y lotes",
          "Recuperación automática local en IndexedDB ante cierres",
          "Sin anuncios, sin procesos ocultos y permisos mínimos",
        ],
        primaryLabel: "Descargar APK",
        primaryHref: "https://github.com/anzhe7228/watermark-effect-studio/releases",
      },
      {
        id: "web",
        badge: "Sin Instalación",
        title: "Estudio Web / Archivo HTML Único",
        subtitle: "Ábrelo al instante en el navegador o guarda un único index.html",
        meta: "HTML único · Funciona sin red para siempre",
        bullets: [
          "Acceso inmediato desde ordenador, tablet o móvil",
          "Guarda un solo archivo index.html para usarlo totalmente offline",
          "Incluye los 99 filtros, grupos de capas y exportación por lotes",
        ],
        primaryLabel: "Abrir Estudio Web",
        primaryHref: "https://anzhe7228.github.io/watermark-effect-studio/",
        secondaryLabel: "Descargar HTML offline",
        secondaryHref: "https://github.com/anzhe7228/watermark-effect-studio/blob/main/index.html",
      },
    ],
  },
  privacy: {
    eyebrow: "Privacidad y Código Abierto",
    title: "Tus obras nunca salen de tu dispositivo",
    subtitle:
      "Estudio Marca de Agua se ejecuta íntegramente en tu navegador o dispositivo. No existe servidor receptor ni telemetría.",
    pillars: [
      {
        title: "Cero subidas a servidores",
        description:
          "La lectura de imagen, refracción óptica, extracción de líneas y exportación PNG ocurren en la memoria local de Canvas y WebGL2.",
      },
      {
        title: "Sin cuentas, anuncios ni pagos",
        description:
          "Los 99 efectos y paletas de 6 colores están disponibles desde el primer segundo sin suscripciones ni muros de pago.",
      },
      {
        title: "Respaldo local en IndexedDB",
        description:
          "Los borradores se guardan únicamente en el almacenamiento IndexedDB del propio dispositivo para recuperar tus capas en un toque.",
      },
    ],
    antiScamTitle: "Gratis y Código Abierto · Prohibida la reventa",
    antiScamBody:
      "Publicado gratuitamente bajo licencia MIT. Queda estrictamente prohibido revender esta herramienta, sus enlaces o el archivo HTML offline en tiendas o redes. Verifica siempre el repositorio oficial en GitHub.",
    repoButton: "Ver repositorio en GitHub",
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Dudas habituales antes de empezar",
    subtitle: "Uso sin conexión, privacidad, exportación transparente, lotes y licencia.",
    items: [
      {
        id: "offline",
        question: "¿Funciona Estudio Marca de Agua completamente sin conexión?",
        answer:
          "Sí. Tanto las apps nativas de iOS/Android como el archivo único index.html ejecutan los 99 filtros y shaders WebGL2 localmente sin necesitar Internet.",
      },
      {
        id: "privacy",
        question: "¿Se suben mis ilustraciones o fotos a algún servidor?",
        answer:
          "Nunca. Todo el procesamiento ocurre dentro de la memoria local del navegador o WebView; puedes comprobarlo desactivando el Wi-Fi.",
      },
      {
        id: "export",
        question: "¿Admite exportación PNG transparente y eliminación de fondo blanco?",
        answer:
          "Sí. Puedes igualar el lienzo 1:1 al tamaño original, exportar PNG transparentes sin pérdida y quitar fondos blancos o grises en un clic.",
      },
      {
        id: "batch",
        question: "¿Puedo aplicar marcas de agua por lotes y agrupar capas?",
        answer:
          "Sí. Permite agrupar capas en carpetas, recolorear áreas con lazo y exportar varias imágenes en lote manteniendo el mismo estilo.",
      },
      {
        id: "mobile",
        question: "¿Qué permisos solicitan las apps de iOS y Android?",
        answer:
          "Solo acceso a fotos y archivos al importar o guardar imágenes (iOS 17.0+ y Android 7.0+). No solicita ubicación, contactos ni permisos en segundo plano.",
      },
      {
        id: "license",
        question: "¿Qué licencia usa y puedo emplearlo en encargos comerciales?",
        answer:
          "Usa licencia MIT y es gratuito para siempre. Puedes proteger obras personales o trabajos comerciales sin límite; únicamente está prohibido revender el software.",
      },
    ],
  },
  footer: {
    tagline: "Estudio local y gratuito de marcas de agua multicapa y filtros ópticos",
    appIdLabel: "ID de App",
    licenseText: "Licencia MIT · Gratis y sin anuncios",
    githubLabel: "Repositorio GitHub",
    webStudioLabel: "Estudio Web",
    languagesHeading: "Disponible en 10 idiomas",
    copyright: "© 2026 Estudio Marca de Agua (Watermark Effect Studio) · anzhe7228",
  },
};
