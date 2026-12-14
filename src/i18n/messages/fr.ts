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
  },
  hero: {
    badge: "Retouche d’images hors ligne · Gratuit & Open Source · iOS / Android",
    title: "Sublimez chaque filigrane avec une réfraction cristalline et givrée",
    subtitle:
      "Atelier Filigrane (Watermark Effect Studio) réunit 99 effets optiques et filtres de protection en temps réel. Les images sont traitées localement via Canvas et WebGL2, sans compte ni envoi de fichiers.",
    ctaIos: "Version iOS",
    ctaAndroid: "Version Android",
    statEffects: "99 effets en direct",
    statLocal: "Traitement d’images 100 % local",
    statLicense: "Open source MIT",
    previewTitle: "Aperçu réel de l'application",
    previewSubtitle: "Interface mobile native en thème clair et sombre",
    previewScreens: [
      { id: "frost", label: "Givre Cristallin", caption: "Réfraction double couche · Panneau des filtres en direct" },
      { id: "enamel", label: "Émail Cloisonné", caption: "Coloration émaillée en relief · Calques multicouches" },
      { id: "antitheft", label: "Grille Antivol", caption: "Maillage diagonal · Export par lot sur plusieurs images" },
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
        title: "Traitement d’images 100 % local",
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
    title: "Choisissez votre application mobile",
    subtitle:
      "Applications natives légères Tauri v2 pour iOS et Android, avec retouche et export d’images hors ligne.",
    appIdLabel: "Identifiant App",
    cards: [
      {
        id: "ios",
        badge: "iOS 17.0+",
        title: "Application iPhone & iPad",
        subtitle: "Enveloppe native Tauri v2 optimisée pour les zones sûres iOS",
        meta: "Bundle ID : com.gloscai.watermark",
        bullets: [
          "Pipeline Canvas et WebGL2 accéléré par le GPU",
          "Export direct vers Fichiers et Photos en PNG transparent haute définition",
          "Fonctionne intégralement hors ligne avec les 99 filtres",
        ],
        primaryLabel: "Télécharger sur l'App Store (En validation)",
        primaryHref: "#",
      },
      {
        id: "android",
        badge: "Android 7.0+ (API 24+)",
        title: "Android Mobile & Tablette",
        subtitle: "Application native légère avec sauvegarde directe dans Téléchargements",
        meta: "Package ID : com.gloscai.watermark",
        bullets: [
          "Rendu matériel fluide sur grands canevas et exports par lot",
          "Sauvegarde locale automatique IndexedDB en cas d'interruption",
          "Une annonce Google AdMob peut s’afficher à l’ouverture de l’application si vous êtes en ligne",
        ],
        primaryLabel: "Disponible sur Google Play (En validation)",
        primaryHref: "#",
      },
    ],
  },
  privacy: {
    eyebrow: "Confidentialité & Open Source",
    title: "Vos créations ne quittent jamais votre appareil",
    subtitle:
      "Atelier Filigrane traite et exporte les images sur votre appareil sans les envoyer à un serveur. Les annonces Google AdMob à l’ouverture de l’application sont réservées à Android.",
    pillars: [
      {
        title: "Zéro envoi serveur",
        description:
          "Le décodage, la réfraction optique, l'extraction de traits et l'encodage PNG s'exécutent dans la mémoire locale Canvas/WebGL2.",
      },
      {
        title: "Sans compte ni paiement",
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
        question: "Puis-je retoucher et exporter des images hors ligne ?",
        answer:
          "Oui. Tous les filtres et shaders WebGL2 fonctionnent hors ligne dans les applications iOS et Android et dans le fichier autonome index.html. Sur Android, les annonces à l’ouverture et les demandes liées à la confidentialité publicitaire nécessitent une connexion.",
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
        question: "Quelles autorisations sont nécessaires pour importer ou enregistrer des images ?",
        answer:
          "L’application demande l’accès aux photos ou aux fichiers si nécessaire pour importer ou enregistrer des images (iOS 17.0+ et Android 7.0+).",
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
    licenseText: "Licence MIT · Gratuit",
    githubLabel: "Dépôt GitHub",
    supportEmailLabel: "E-mail d'assistance",
    languagesHeading: "Disponible en 10 langues",
    copyright: "© 2026 Atelier Filigrane (Watermark Effect Studio). Tous droits réservés.",
  },
};
