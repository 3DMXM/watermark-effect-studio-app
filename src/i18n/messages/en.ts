import type { SiteTranslations } from "../types";

export const en: SiteTranslations = {
  nav: {
    features: "Features",
    effects: "Effect Gallery",
    download: "Download",
    privacy: "Privacy",
    faq: "FAQ",
    languageLabel: "Language",
    themeLabel: "Theme",
    themeLight: "Light",
    themeDark: "Dark",
    themeSystem: "System",
    openMenu: "Open menu",
    openStudio: "Launch Studio",
  },
  hero: {
    badge: "100% Local Offline · Free & Open Source · iOS / Android / Web",
    title: "Refract every watermark with crystal, frost, and jade craftsmanship",
    subtitle:
      "Watermark Effect Studio packs 99 real-time optical and anti-theft watermark filters into a minimalist workspace. Powered 100% locally by Canvas and WebGL2—no sign-up, no server uploads.",
    ctaIos: "Get for iOS",
    ctaAndroid: "Get for Android",
    ctaWeb: "Open Web / Offline Studio",
    statEffects: "99 Real-Time Filters",
    statLocal: "100% Local Processing",
    statLicense: "MIT Open Source",
    previewTitle: "Interactive Studio Preview",
    previewSubtitle: "Switch optical presets, canvas tone, and refraction intensity",
    previewPresetLabel: "Effect Series",
    previewIntensityLabel: "Refraction Sheen",
    previewBackdropLight: "Light Canvas",
    previewBackdropDark: "Dark Canvas",
    previewSampleMark: "WATERMARK STUDIO",
    previewSampleSub: "Optical Refraction · Local Shield",
    previewPresets: [
      { id: "ancient", label: "Ice Frost", tag: "Classical" },
      { id: "sketch", label: "Ripple Relief", tag: "Commission" },
      { id: "anime", label: "Double Ring", tag: "Anime" },
      { id: "refraction", label: "Prism Shader", tag: "WebGL2" },
      { id: "antitheft", label: "Diagonal Grid", tag: "Anti-Theft" },
    ],
  },
  features: {
    eyebrow: "Capabilities",
    title: "Minimalist studio engineering built for creators and illustrators",
    subtitle:
      "From single glass signatures to full-bleed anti-theft protection, every workflow runs fast and stays strictly on your device.",
    items: [
      {
        id: "filters",
        badge: "99 Filters",
        title: "99 Optical & Watermark Filters",
        description:
          "Five curated series spanning Classical Frost, Relief Craft, Anime Stickers, WebGL2 Refraction, and Fullscreen Anti-Theft—rendered live.",
      },
      {
        id: "coloring",
        badge: "Smart Color",
        title: "Multi-Stop Coloring & 6-Color Presets",
        description:
          "Paint freely with brushes or apply multi-stop gradients using curated 6-color palettes like Crimson Glass, Celadon Mist, and Sakura Jade.",
      },
      {
        id: "layers",
        badge: "Layer Tree",
        title: "Multi-Layer Grouping & Line-Art Extraction",
        description:
          "Stack per-layer filters, organize folders, edit regions with lasso selection, and extract crisp transparent line art in one click.",
      },
      {
        id: "antitheft",
        badge: "Batch & Guard",
        title: "Fullscreen Anti-Theft & Batch Export",
        description:
          "Deploy 21 diagonal tiling patterns, match arbitrary canvas aspect ratios 1:1, and batch-export lossless artwork effortlessly.",
      },
      {
        id: "privacy",
        badge: "Zero Upload",
        title: "100% Local Zero-Upload Privacy",
        description:
          "Images stay inside device memory via Canvas & WebGL2, backed by automatic local IndexedDB draft snapshots against accidental reloads.",
      },
      {
        id: "tauri",
        badge: "Native Mobile",
        title: "Tauri v2 Lightweight iOS & Android Engine",
        description:
          "Packaged natively with Tauri v2 for notch-safe mobile layouts and direct photo library or Downloads saving—even completely offline.",
      },
    ],
  },
  effects: {
    eyebrow: "5 Signature Series",
    title: "99 crafted visual recipes from crystalline frost to GPU prisms",
    subtitle:
      "Select any category tab below to inspect its optical character and technical highlights.",
    previewLabel: "Live Effect Stage",
    tabs: [
      {
        key: "ancient",
        tabLabel: "Classical Craft",
        countBadge: "Frost / Jade / Enamel",
        headline: "Refractive ice crystals and luminous jade textures",
        description:
          "Dual-layer EDT droplet refraction models shattered frost facets, ink-wash gradients, and cloisonné inner-carved enamel ridges.",
        sampleText: "CRYSTAL FROST",
        sampleSubtext: "Dual-Layer EDT · Jade Tint",
        highlights: [
          "Ice Frost: dual-layer EDT rounded droplet refraction with icy blue tint",
          "Ink Dew: expressive ink-wash shading paired with 1.41 dual-step speculars",
          "Cloisonné & Ice Jade: double-ridge enamel glaze and fine crackle veins",
        ],
        presets: ["Ice Frost", "Ink Dew", "Cloisonné", "Ice Jade", "Glaze Relief"],
      },
      {
        key: "sketch",
        tabLabel: "Commission Relief",
        countBadge: "Satin & Ripple",
        headline: "Silky satin speculars and liquid ripple reflections",
        description:
          "Tailored for commission previews and portfolio showcases with diamond highlights, PS-style satin glass, and 244px wave reflections.",
        sampleText: "RIPPLE SILK",
        sampleSubtext: "Satin Mode · Wave Reflection",
        highlights: [
          "Ripple Overlay: crystal outer contour with diamond shimmer and water reflection",
          "Satin & Glass Dual Mode: toggle between soft silk sheen and translucent glaze",
          "Bevel Emboss Highlight: crisp edge relief on both light and dark artworks",
        ],
        presets: ["Ripple Overlay", "Satin Relief", "Glass Dual", "Edge Emboss", "Starlight"],
      },
      {
        key: "anime",
        tabLabel: "Anime Stickers",
        countBadge: "31 Sticker Styles",
        headline: "Triple-bordered vinyl stickers with anti-gray white cores",
        description:
          "31 ready-to-use anime and journaling sticker borders featuring fine dark trims, double rings, and pure-white edge protection.",
        sampleText: "DOUBLE RING",
        sampleSubtext: "Pure White Edge · Triple Trim",
        highlights: [
          "White Core A (fine dark rim) & White Core B (popular double-ring sticker)",
          "Third outer sealing ring keeps silhouettes readable on busy illustrations",
          "Anti-gray white protection preserves crisp edges in transparent PNG exports",
        ],
        presets: ["Fine Dark Rim", "Double Ring", "Triple Seal", "Candy Pop", "Paper Cut"],
      },
      {
        key: "refraction",
        tabLabel: "GPU Prism & Alpha",
        countBadge: "WebGL2 Shaders",
        headline: "Real-time glass refraction plus instant white-background removal",
        description:
          "Hardware-accelerated WebGL2 shaders deliver prism ripples and chromatic dispersion—alongside one-click white/grayscale alpha extraction.",
        sampleText: "GPU PRISM",
        sampleSubtext: "WebGL2 Refraction · Alpha Extract",
        highlights: [
          "Real-time WebGL2 optical glass refraction, water ripples, and dispersion",
          "Pure Color (White): strips white paper backgrounds with zero halo fringes",
          "Pure Color (Grayscale): extracts clean alpha masks at full original resolution",
        ],
        presets: ["Glass Prism", "Wave Lens", "Dispersion", "Remove White BG", "Mask Extract"],
      },
      {
        key: "antitheft",
        tabLabel: "Fullscreen Guard",
        countBadge: "21 Grid Layouts",
        headline: "Adaptive diagonal tiling to protect every public post",
        description:
          "21 anti-theft grid layouts with adjustable rotation, spacing, and blend modes—balancing artwork readability with strong tamper resistance.",
        sampleText: "FULL GUARD",
        sampleSubtext: "Diagonal Matrix · Adaptive Tile",
        highlights: [
          "Diagonal anti-theft matrix adapts automatically to portrait, wide, or tall images",
          "Combine center signature seals with subtle full-frame background lattices",
          "Apply unified grid presets across dozens of images in a single batch export",
        ],
        presets: ["Diagonal Mesh", "Staggered Seal", "Micro Lattice", "Corner Array", "Sheer Tile"],
      },
    ],
  },
  download: {
    eyebrow: "Get the App",
    title: "Choose your preferred platform",
    subtitle:
      "Run natively on iOS and Android via Tauri v2, or launch the zero-install Web Studio and single-file offline edition.",
    appIdLabel: "App ID",
    cards: [
      {
        id: "ios",
        badge: "iOS 13.0+",
        title: "iPhone & iPad App",
        subtitle: "Native Tauri v2 shell tuned for Dynamic Island & safe areas",
        meta: "Bundle ID: com.gloscai.watermark",
        bullets: [
          "Hardware-accelerated Canvas & WebGL2 rendering pipeline",
          "Direct local export to iOS Files & Photos with crisp transparency",
          "Zero network dependency—all 99 effects work offline",
        ],
        primaryLabel: "Get via GitHub Releases",
        primaryHref: "https://github.com/anzhe7228/watermark-effect-studio/releases",
      },
      {
        id: "android",
        badge: "Android 7.0+ (API 24+)",
        title: "Android Phone & Tablet",
        subtitle: "Lightweight APK with direct Downloads & gallery saving",
        meta: "Package ID: com.gloscai.watermark",
        bullets: [
          "Hardware-accelerated WebView for smooth large-canvas editing",
          "Automatic local IndexedDB draft recovery after interruptions",
          "Zero ads, zero background services, minimal permissions",
        ],
        primaryLabel: "Download APK Release",
        primaryHref: "https://github.com/anzhe7228/watermark-effect-studio/releases",
      },
      {
        id: "web",
        badge: "No Install Needed",
        title: "Web Studio & Single-File HTML",
        subtitle: "Open instantly in any browser or save index.html forever",
        meta: "Single HTML · Works Offline · Always Accessible",
        bullets: [
          "Instant access across desktop, tablet, and mobile browsers",
          "Save one index.html file locally for permanent air-gapped use",
          "Full parity with all 99 filters, layer groups, and batch export",
        ],
        primaryLabel: "Open Web Studio",
        primaryHref: "https://anzhe7228.github.io/watermark-effect-studio/",
        secondaryLabel: "Download Offline HTML",
        secondaryHref: "https://github.com/anzhe7228/watermark-effect-studio/blob/main/index.html",
      },
    ],
  },
  privacy: {
    eyebrow: "Privacy & Open Source",
    title: "Your artwork never leaves your device",
    subtitle:
      "Watermark Effect Studio executes every shader and export purely client-side. There is no upload backend, no analytics tracker, and no account wall.",
    pillars: [
      {
        title: "Zero Server Uploads",
        description:
          "Image decoding, droplet refraction, line-art extraction, and PNG encoding all stay in local Canvas and WebGL2 memory—verifiable offline.",
      },
      {
        title: "No Accounts, Ads, or Paywalls",
        description:
          "Every single one of the 99 effects and 6-color presets is unlocked by default with zero subscriptions or intrusive prompts.",
      },
      {
        title: "Local IndexedDB Recovery",
        description:
          "Draft snapshots live strictly in your device's IndexedDB so you can restore all layers in one tap after an accidental refresh.",
      },
    ],
    antiScamTitle: "Free & Open Source · Anti-Resale Notice",
    antiScamBody:
      "Released under the MIT License. Reselling this free open-source tool, its links, or the offline HTML file on marketplaces or paid download channels is strictly prohibited. Always verify against the official GitHub repository.",
    repoButton: "View Source on GitHub",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Common questions answered",
    subtitle: "Offline reliability, privacy, export quality, batch processing, and licensing.",
    items: [
      {
        id: "offline",
        question: "Does Watermark Effect Studio work completely offline?",
        answer:
          "Yes. Both the iOS/Android native apps and the standalone single-file index.html run every filter, color preset, and WebGL2 shader locally without internet access.",
      },
      {
        id: "privacy",
        question: "Are my illustrations or photos ever uploaded to any server?",
        answer:
          "Never. All pixel processing occurs locally inside your device's Canvas and WebGL2 memory. You can turn off Wi-Fi or cellular data and everything works identically.",
      },
      {
        id: "export",
        question: "Does it support transparent PNG export and white-background removal?",
        answer:
          "Yes. You can match the canvas 1:1 to your image dimensions, export lossless transparent PNGs, and remove white or grayscale backgrounds in one click.",
      },
      {
        id: "batch",
        question: "Can I batch-watermark multiple images and group layers?",
        answer:
          "Yes. You can organize watermarks into multi-layer folders, apply lasso partial recoloring, and batch-export multiple artworks using consistent settings.",
      },
      {
        id: "mobile",
        question: "What permissions do the iOS and Android apps require?",
        answer:
          "Only standard photo/file access when you choose to import or save images (iOS 13.0+ and Android 7.0+ / API 24+). No location, contacts, or background tracking permissions are requested.",
      },
      {
        id: "license",
        question: "What license is used and can I use it for commercial commissions?",
        answer:
          "It is licensed under MIT and free forever. You are welcome to protect personal art or paid client commissions—only reselling the software itself is forbidden.",
      },
    ],
  },
  footer: {
    tagline: "Free & open-source local multi-layer watermark & optical shader studio",
    appIdLabel: "App ID",
    licenseText: "MIT License · Free & Ad-Free Forever",
    githubLabel: "GitHub Repository",
    webStudioLabel: "Web Studio",
    languagesHeading: "Available in 10 Languages",
    copyright: "© 2026 Watermark Effect Studio · anzhe7228",
  },
};
