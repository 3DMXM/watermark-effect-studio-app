import type { SiteTranslations } from "../types";

export const fr: SiteTranslations = {
  nav: {
    features: "Fonctionnalités",
    effects: "Galerie d'effets",
    download: "Télécharger",
    privacy: "Confidentialité",
    faq: "FAQ",
    languageLabel: "Langue",
    themeLabel: "Thème",
    themeLight: "Clair",
    themeDark: "Sombre",
    themeSystem: "Système",
    openMenu: "Ouvrir le menu",
    openStudio: "Ouvrir le Studio",
  },
  hero: {
    badge: "100 % Local Hors Ligne · Gratuit & Open Source · iOS / Android / Web",
    title: "Sublimez chaque filigrane avec une réfraction cristalline et givrée",
    subtitle:
      "Atelier Filigrane (Watermark Effect Studio) réunit 99 effets optiques et filtres de protection en temps réel. Tout est calculé localement via Canvas et WebGL2, sans compte ni envoi de fichiers.",
    ctaIos: "Version iOS",
    ctaAndroid: "Version Android",
    ctaWeb: "Studio Web / Hors ligne",
    statEffects: "99 effets en direct",
    statLocal: "100 % local et hors ligne",
    statLicense: "Open source MIT",
    previewTitle: "Aperçu optique interactif",
    previewSubtitle: "Changez de série, de fond et d'intensité de réfraction",
    previewPresetLabel: "Série d'effets",
    previewIntensityLabel: "Éclat de réfraction",
    previewBackdropLight: "Toile claire",
    previewBackdropDark: "Toile sombre",
    previewSampleMark: "ATELIER FILIGRANE",
    previewSampleSub: "Réfraction optique · Protection locale",
    previewPresets: [
      { id: "ancient", label: "Givre Cristallin", tag: "Classique" },
      { id: "sketch", label: "Reflet Ondulé", tag: "Relief" },
      { id: "anime", label: "Double Anneau", tag: "Anime" },
      { id: "refraction", label: "Prisme GPU", tag: "WebGL2" },
      { id: "antitheft", label: "Grille Antivol", tag: "Plein écran" },
    ],
  },
  features: {
    eyebrow: "Architecture du studio",
    title: "Une ergonomie minimaliste conçue pour les illustrateurs et photographes",
    subtitle:
      "Du sceau vitré discret au maillage antivol plein écran, chaque outil privilégie la netteté et la confidentialité absolue.",
    items: [
      {
        id: "filters",
        badge: "99 Filtres",
        title: "99 filtres optiques et filigranes",
        description:
          "Cinq gammes complètes : givre classique, relief satiné, stickers anime, réfraction WebGL2 et protection plein écran en temps réel.",
      },
      {
        id: "coloring",
        badge: "Colorisation",
        title: "Dégradés multi-étapes et palettes 6 couleurs",
        description:
          "Peignez librement au pinceau ou appliquez des harmonies 6 tons soigneusement calibrées comme Verre Carmin, Céladon et Jade Sakura.",
      },
      {
        id: "layers",
        badge: "Calques",
        title: "Groupes multicouches et extraction de line-art",
        description:
          "Superposez des filtres par calque, organisez en dossiers, retouchez au lasso et extrayez un tracé transparent en un clic.",
      },
      {
        id: "antitheft",
        badge: "Export Lot",
        title: "Protection plein écran et export par lot",
        description:
          "21 grilles diagonales adaptatives, calage exact 1:1 sur la taille de l'image source et export PNG haute fidélité sans perte.",
      },
      {
        id: "privacy",
        badge: "Zéro Envoi",
        title: "Traitement 100 % local sans aucun serveur",
        description:
          "Vos œuvres restent dans la mémoire Canvas et WebGL2 de l'appareil, avec sauvegarde automatique locale IndexedDB contre les fermetures.",
      },
      {
        id: "tauri",
        badge: "Natif Mobile",
        title: "Moteur natif léger Tauri v2 sur iOS et Android",
        description:
          "Adapté aux encoches et zones sûres mobiles avec enregistrement direct dans Fichiers, Photos ou Téléchargements, même hors connexion.",
      },
    ],
  },
  effects: {
    eyebrow: "Cinq séries emblématiques",
    title: "99 recettes optiques entre émail artisanal et shaders GPU",
    subtitle:
      "Parcourez les onglets ci-dessous pour découvrir chaque famille d'effets et ses points forts.",
    previewLabel: "Scène d'aperçu en direct",
    tabs: [
      {
        key: "ancient",
        tabLabel: "Textures Classiques",
        countBadge: "Givre / Jade / Émail",
        headline: "Réfraction de glace pure et éclat minéral de jade",
        description:
          "L'algorithme EDT à double couche simule facettes givrées, dégradés d'encre et crêtes d'émail cloisonné haute précision.",
        sampleText: "GIVRE CRISTAL",
        sampleSubtext: "Réfraction EDT · Nuance Jade",
        highlights: [
          "Givre Cristallin : double réfraction de gouttelette EDT et reflets bleutés",
          "Rosée d'Encre : lavis subtil combiné à des spéculaires doubles 1.41",
          "Émail Cloisonné & Jade Glacé : doubles nervures vitrifiées et craquelures fines",
        ],
        presets: ["Givre Cristallin", "Rosée d'Encre", "Émail Cloisonné", "Jade Glacé", "Relief Vitré"],
      },
      {
        key: "sketch",
        tabLabel: "Relief Satiné",
        countBadge: "Spécial Aperçus",
        headline: "Reflets satinés et ondulations liquides pour vos commandes",
        description:
          "Pensé pour protéger vos aperçus de commission : reflets losanges, double mode Satin/Verre et miroir d'eau ondulé sur 244 px.",
        sampleText: "ONDE SATINÉE",
        sampleSubtext: "Mode Satin · Reflet d'eau",
        highlights: [
          "Onde Superposée : contour cristal, éclats losanges et reflet aquatique",
          "Mode Dual Satin & Verre : bascule instantanée entre soie douce et vitrail",
          "Biseau en relief : lisibilité nette sur fonds clairs comme sur fonds sombres",
        ],
        presets: ["Onde Superposée", "Satin Doux", "Verre Dual", "Biseau Fin", "Éclat Stellaire"],
      },
      {
        key: "anime",
        tabLabel: "Stickers Anime",
        countBadge: "31 Styles",
        headline: "Stickers à triple contour avec blanc pur anti-grisaillement",
        description:
          "31 bordures prêtes à l'emploi incluant doubles anneaux et liserés fins, avec protection du blanc pur sur les fonds chargés.",
        sampleText: "DOUBLE ANNEAU",
        sampleSubtext: "Blanc Pur · Triple Liseré",
        highlights: [
          "Noyau Blanc A (contour fin sombre) et B (sticker double anneau populaire)",
          "Troisième anneau de scellement gardant la silhouette nette sur tout décor",
          "Protection anti-grisaillement pour des exports PNG transparents impeccables",
        ],
        presets: ["Liseré Fin", "Double Anneau", "Triple Sceau", "Sucre Pop", "Découpe Papier"],
      },
      {
        key: "refraction",
        tabLabel: "Prisme GPU & Alpha",
        countBadge: "Shaders WebGL2",
        headline: "Réfraction vitreuse WebGL2 et suppression instantanée du fond blanc",
        description:
          "Les shaders GPU produisent prismes, ondes et dispersion chromatique, tout en permettant de détourer un fond blanc sans halo.",
        sampleText: "PRISME GPU",
        sampleSubtext: "WebGL2 · Fond Blanc Supprimé",
        highlights: [
          "Réfraction optique WebGL2 en temps réel, lentille liquide et dispersion",
          "Couleur Pure (Blanc) : retire le fond blanc sans aucune frange résiduelle",
          "Couleur Pure (Niveaux de gris) : extrait un masque alpha en pleine résolution",
        ],
        presets: ["Prisme Verre", "Lentille Onde", "Dispersion", "Sans Fond Blanc", "Masque Alpha"],
      },
      {
        key: "antitheft",
        tabLabel: "Protection Totale",
        countBadge: "21 Grilles Antivol",
        headline: "Maillages diagonaux adaptatifs pour sécuriser chaque publication",
        description:
          "21 trames antivol ajustables en angle, espacement et opacité afin de préserver la lecture visuelle tout en bloquant le recadrage.",
        sampleText: "BOUCLIER TOTAL",
        sampleSubtext: "Matrice Diagonale · Tuile Adaptative",
        highlights: [
          "Grille diagonale ajustée automatiquement aux formats portrait, large ou carré",
          "Association fluide entre sceau central et trame discrète en arrière-plan",
          "Application uniforme et export par lot sur plusieurs illustrations d'un coup",
        ],
        presets: ["Grille Diagonale", "Sceau Quinconce", "Micro Trame", "Matrice Angles", "Voile Léger"],
      },
    ],
  },
  download: {
    eyebrow: "Téléchargement",
    title: "Choisissez votre plateforme",
    subtitle:
      "Applications natives légères Tauri v2 pour iOS et Android, ou accès immédiat au Studio Web et au fichier HTML autonome.",
    appIdLabel: "Identifiant App",
    cards: [
      {
        id: "ios",
        badge: "iOS 13.0+",
        title: "Application iPhone & iPad",
        subtitle: "Enveloppe native Tauri v2 optimisée pour les zones sûres iOS",
        meta: "Bundle ID : com.gloscai.watermark",
        bullets: [
          "Pipeline Canvas et WebGL2 accéléré par le GPU",
          "Export direct vers Fichiers et Photos en PNG transparent haute définition",
          "Fonctionne intégralement hors ligne avec les 99 filtres",
        ],
        primaryLabel: "Obtenir sur GitHub Releases",
        primaryHref: "https://github.com/anzhe7228/watermark-effect-studio/releases",
      },
      {
        id: "android",
        badge: "Android 7.0+ (API 24+)",
        title: "Android Mobile & Tablette",
        subtitle: "APK léger avec sauvegarde directe dans Téléchargements",
        meta: "Package ID : com.gloscai.watermark",
        bullets: [
          "Rendu matériel fluide sur grands canevas et exports par lot",
          "Sauvegarde locale automatique IndexedDB en cas d'interruption",
          "Sans publicité, sans service caché, permissions strictement minimales",
        ],
        primaryLabel: "Télécharger l'APK",
        primaryHref: "https://github.com/anzhe7228/watermark-effect-studio/releases",
      },
      {
        id: "web",
        badge: "Sans Installation",
        title: "Studio Web & Fichier HTML Unique",
        subtitle: "Ouvrez dans le navigateur ou conservez un unique fichier index.html",
        meta: "Fichier HTML unique · Utilisable hors réseau à vie",
        bullets: [
          "Lancement immédiat sur ordinateur, tablette ou smartphone",
          "Un seul fichier index.html enregistré localement suffit sans Internet",
          "Parité complète : 99 filtres, groupes de calques et export par lot",
        ],
        primaryLabel: "Lancer le Studio Web",
        primaryHref: "https://anzhe7228.github.io/watermark-effect-studio/",
        secondaryLabel: "Télécharger le HTML hors ligne",
        secondaryHref: "https://github.com/anzhe7228/watermark-effect-studio/blob/main/index.html",
      },
    ],
  },
  privacy: {
    eyebrow: "Confidentialité & Open Source",
    title: "Vos créations ne quittent jamais votre appareil",
    subtitle:
      "Atelier Filigrane fonctionne exclusivement côté client. Aucun serveur ne reçoit vos images et aucune télémétrie n'est collectée.",
    pillars: [
      {
        title: "Zéro envoi serveur",
        description:
          "Le décodage, la réfraction optique, l'extraction de traits et l'encodage PNG s'exécutent dans la mémoire locale Canvas/WebGL2.",
      },
      {
        title: "Sans compte, ni publicité, ni paiement",
        description:
          "Les 99 filtres et palettes 6 couleurs sont accessibles gratuitement sans abonnement ni mur payant.",
      },
      {
        title: "Reprise locale IndexedDB",
        description:
          "Vos brouillons sont conservés uniquement dans le stockage local IndexedDB de votre appareil pour restaurer vos calques en un clic.",
      },
    ],
    antiScamTitle: "Gratuit & Open Source · Interdiction de revente",
    antiScamBody:
      "Ce projet est publié gratuitement sous licence MIT. Il est strictement interdit de revendre cet outil, ses liens ou son fichier HTML hors ligne sur des places de marché ou chaînes payantes. Référez-vous toujours au dépôt GitHub officiel.",
    repoButton: "Voir le dépôt GitHub",
  },
  faq: {
    eyebrow: "Questions fréquentes",
    title: "Réponses aux questions courantes",
    subtitle: "Mode hors ligne, confidentialité, export transparent, traitement par lot et licence.",
    items: [
      {
        id: "offline",
        question: "Puis-je utiliser Atelier Filigrane totalement hors ligne ?",
        answer:
          "Oui. Les applications iOS/Android comme le fichier autonome index.html embarquent tous les filtres et shaders WebGL2 en local sans aucune connexion requise.",
      },
      {
        id: "privacy",
        question: "Mes illustrations ou photos sont-elles envoyées vers un serveur ?",
        answer:
          "Jamais. Tous les calculs s'effectuent dans la mémoire locale de votre navigateur ou WebView ; aucune API d'envoi d'image n'existe dans le code.",
      },
      {
        id: "export",
        question: "L'export PNG transparent et la suppression du fond blanc sont-ils pris en charge ?",
        answer:
          "Oui. Vous pouvez ajuster le canevas au ratio 1:1 exact de l'image, exporter en PNG transparent sans perte et retirer un fond blanc ou gris en un clic.",
      },
      {
        id: "batch",
        question: "Peut-on filigraner plusieurs images par lot et grouper des calques ?",
        answer:
          "Oui. Le studio gère les dossiers de calques, la retouche locale au lasso, l'export par lot et la récupération automatique via IndexedDB.",
      },
      {
        id: "mobile",
        question: "Quelles autorisations demandent les versions iOS et Android ?",
        answer:
          "Uniquement l'accès aux photos ou fichiers lorsque vous importez ou enregistrez une image (iOS 13.0+ et Android 7.0+). Aucune géolocalisation ni accès aux contacts.",
      },
      {
        id: "license",
        question: "Quelle est la licence et puis-je protéger des œuvres commerciales ?",
        answer:
          "Le projet est sous licence MIT, gratuit à vie. Vous pouvez l'utiliser librement pour des œuvres personnelles ou des commandes commerciales ; seule la revente du logiciel est interdite.",
      },
    ],
  },
  footer: {
    tagline: "Studio local open source de filigranes multicouches et filtres optiques",
    appIdLabel: "Identifiant App",
    licenseText: "Licence MIT · Gratuit et sans publicité",
    githubLabel: "Dépôt GitHub",
    webStudioLabel: "Studio Web",
    languagesHeading: "Disponible en 10 langues",
    copyright: "© 2026 Atelier Filigrane (Watermark Effect Studio) · anzhe7228",
  },
};
