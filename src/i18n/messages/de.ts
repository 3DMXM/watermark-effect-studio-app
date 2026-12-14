import type { SiteTranslations } from "../types";

export const de: SiteTranslations = {
  nav: {
    features: "Funktionen",
    effects: "Effekt-Galerie",
    download: "Download",
    privacy: "Datenschutz",
    faq: "FAQ",
    languageLabel: "Sprache",
    themeLabel: "Design",
    themeLight: "Hell",
    themeDark: "Dunkel",
    themeSystem: "System",
    openMenu: "Menü öffnen",
  },
  hero: {
    badge: "Offline-Bildbearbeitung · Kostenlos & Open Source · iOS / Android",
    title: "Verleihen Sie jedem Wasserzeichen kristalline Lichtbrechung und Jadeglanz",
    subtitle:
      "Wasserzeichen-Studio (Watermark Effect Studio) vereint 99 optische Echtzeit- und Schutzfilter in einem schlanken Arbeitsbereich. 100 % lokale Berechnung via Canvas und WebGL2 – ohne Anmeldung und ohne Server-Upload.",
    ctaIos: "Für iOS laden",
    ctaAndroid: "Für Android laden",
    statEffects: "99 Echtzeit-Filter",
    statLocal: "100 % lokale Bildverarbeitung",
    statLicense: "MIT Open Source",
    previewTitle: "Echte App-Oberfläche",
    previewSubtitle: "Native helle und dunkle mobile Ansicht",
    previewScreens: [
      { id: "frost", label: "Eisreif", caption: "Zweischichtige Tropfenbrechung · Echtzeit-Filterleiste" },
      { id: "enamel", label: "Cloisonné", caption: "Emaille-Farbverläufe · Mehrschicht-Ebenenbearbeitung" },
      { id: "antitheft", label: "Vollbildschutz", caption: "Diagonales Schutzraster · Stapel-Export für Serien" },
    ],
  },
  features: {
    eyebrow: "Funktionsumfang",
    title: "Minimalistisches Studio-Design für Illustratoren und Fotografen",
    subtitle:
      "Vom dezenten Glassiegel bis zum vollflächigen Schutzraster bleibt jedes Detail gestochen scharf und streng lokal.",
    items: [
      {
        id: "filters",
        badge: "99 Filter",
        title: "99 optische & Wasserzeichen-Filter",
        description:
          "Fünf kuratierte Serien aus Klassik-Eisreif, Relief-Glanz, Anime-Stickern, WebGL2-Brechung und Vollbild-Schutz in Echtzeit.",
      },
      {
        id: "coloring",
        badge: "Farbmix",
        title: "Mehrpunkt-Verläufe & 6-Farben-Presets",
        description:
          "Freies Malen per Pinsel oder feine Mehrpunkt-Verläufe mit abgestimmten 6-Farben-Paletten wie Karmin-Glas, Seladon und Sakura-Jade.",
      },
      {
        id: "layers",
        badge: "Ebenen",
        title: "Ebenengruppen & Ein-Klick-Lineart-Extraktion",
        description:
          "Filter pro Ebene stapeln, in Ordnern gruppieren, per Lasso partiell umfärben und sauberes Lineart sofort freistellen.",
      },
      {
        id: "antitheft",
        badge: "Stapel-Export",
        title: "Vollbild-Kopierschutz & Stapel-Export",
        description:
          "21 diagonale Schutzmuster, exakte 1:1-Leinwandanpassung an jedes Bildformat und verlustfreier Stapel-Export.",
      },
      {
        id: "privacy",
        badge: "Kein Upload",
        title: "100 % lokale Bildverarbeitung ohne Upload",
        description:
          "Bilder werden lokal mit Canvas und WebGL2 verarbeitet. Entwürfe werden automatisch in IndexedDB auf Ihrem Gerät gesichert.",
      },
      {
        id: "tauri",
        badge: "Nativ Mobil",
        title: "Leichtgewichtige Tauri-v2-Engine für iOS & Android",
        description:
          "Optimiert für Safe Areas und direktes Speichern in Dateien, Fotos oder Downloads – jederzeit auch komplett offline.",
      },
    ],
  },
  effects: {
    eyebrow: "Fünf Signatur-Serien",
    title: "99 fein abgestimmte Rezepte von Eisglas bis GPU-Prisma",
    subtitle:
      "Wählen Sie unten einen Tab, um den visuellen Charakter und die Highlights jeder Serie zu prüfen.",
    previewLabel: "Live-Effektbühne",
    tabs: [
      {
        key: "ancient",
        tabLabel: "Klassik-Texturen",
        countBadge: "Eis / Jade / Emaille",
        headline: "Eiskristall-Brechung und leuchtende Jade-Oberflächen",
        description:
          "Zweistufige EDT-Tropfenbrechung simuliert gefrorene Kristallfacetten, Tuscheverläufe und feine Cloisonné-Emaille.",
        sampleText: "EISKRISTALL",
        sampleSubtext: "EDT-Brechung · Jadeton",
        highlights: [
          "Eisreif: zweistufige EDT-Tropfenbrechung mit kühlem Blau-Schimmer",
          "Tusche-Tau: weiche Tuscheübergänge mit 1.41-Doppelreflexen",
          "Cloisonné & Eisjade: erhabene Emaille-Stege und zarte Eisrisse",
        ],
        presets: ["Eisreif", "Tusche-Tau", "Cloisonné", "Eisjade", "Glasrelief"],
      },
      {
        key: "sketch",
        tabLabel: "Satin-Relief",
        countBadge: "Für Werkvorschauen",
        headline: "Seidige Glanzlichter und sanfte Wasserwellen-Reflexion",
        description:
          "Ideal für Auftragsillustrationen und Portfolios: Rauten-Glanz, Satin-/Glas-Doppelmodus und 244px-Wellenreflexion.",
        sampleText: "WELLEN-SATIN",
        sampleSubtext: "Satin-Modus · Wasserreflex",
        highlights: [
          "Wellen-Overlay: kristalline Kontur mit Rautenfunkeln und Wasserspiegelung",
          "Satin & Glas Dual-Modus: schneller Wechsel zwischen Seidenglanz und Kristall",
          "Präge-Kantenlicht: klare Lesbarkeit auf hellen wie dunklen Motiven",
        ],
        presets: ["Wellen-Overlay", "Satin-Glanz", "Glas-Dual", "Kantenrelief", "Sternenlicht"],
      },
      {
        key: "anime",
        tabLabel: "Anime-Sticker",
        countBadge: "31 Sticker-Stile",
        headline: "Dreifach-Konturen mit reinweißem Anti-Grau-Schutz",
        description:
          "31 beliebte Sticker-Rahmen mit feiner dunkler Kontur, Doppelring und dreifachem Schutzrand für brillante PNG-Sticker.",
        sampleText: "DOPPELRING",
        sampleSubtext: "Reinweiß · Dreifach-Rand",
        highlights: [
          "Weißkern A (feine dunkle Linie) und Weißkern B (beliebter Doppelring)",
          "Dritter Außenring bewahrt klare Konturen auf detailreichen Hintergründen",
          "Anti-Grau-Schutz garantiert strahlend weiße Ränder im transparenten PNG",
        ],
        presets: ["Feiner Rand", "Doppelring", "Dreifach-Siegel", "Candy-Glanz", "Scherenschnitt"],
      },
      {
        key: "refraction",
        tabLabel: "GPU-Prisma & Alpha",
        countBadge: "WebGL2-Shader",
        headline: "Echtzeit-Glasbrechung und sofortiges Entfernen weißer Hintergründe",
        description:
          "WebGL2-Shader erzeugen optische Linsenbrechung und Dispersion; zusätzlich entfernt Pure Color weiße Hintergründe ohne Saum.",
        sampleText: "GPU-PRISMA",
        sampleSubtext: "WebGL2 · Weißentfernung",
        highlights: [
          "Echtzeit-WebGL2-Glasbrechung, Wasserwellen-Linse und Farbsaum-Effekt",
          "Pure Color (Weiß): entfernt weiße Hintergründe sauber ohne helle Ränder",
          "Pure Color (Graustufen): extrahiert präzise Alphamasken in Originalauflösung",
        ],
        presets: ["Glasprisma", "Wellenlinse", "Dispersion", "Weiß entfernen", "Alpha-Maske"],
      },
      {
        key: "antitheft",
        tabLabel: "Vollbild-Schutz",
        countBadge: "21 Schutzraster",
        headline: "Adaptive Diagonalgitter für jede öffentliche Veröffentlichung",
        description:
          "21 Vollbild-Schutzmuster mit frei einstellbarem Winkel, Abstand und Deckkraft schützen Werke zuverlässig vor unbefugter Übernahme.",
        sampleText: "VOLLSCHUTZ",
        sampleSubtext: "Diagonal-Matrix · Adaptiv",
        highlights: [
          "Diagonale Schutzmatrix passt sich automatisch an Hoch-, Quer- und Quadratformate an",
          "Kombiniert zentrale Signatursiegel mit dezenten Hintergrundgittern",
          "Einheitliche Rasterparameter auf ganze Bildserien im Stapel anwenden",
        ],
        presets: ["Diagonalnetz", "Versetztes Siegel", "Mikro-Gitter", "Eck-Array", "Zarter Schleier"],
      },
    ],
  },
  download: {
    eyebrow: "Download",
    title: "Mobile App herunterladen",
    subtitle:
      "Native Tauri-v2-Apps für iOS und Android mit Bildbearbeitung und Export ohne Internetverbindung.",
    appIdLabel: "App-ID",
    cards: [
      {
        id: "ios",
        badge: "iOS 17.0+",
        title: "iPhone- & iPad-App",
        subtitle: "Nativer Tauri-v2-Container · Optimiert für Dynamic Island & Safe Area",
        meta: "Bundle-ID: com.gloscai.watermark",
        bullets: [
          "Hardwarebeschleunigte Canvas- & WebGL2-Renderpipeline",
          "Direkter Export transparenter PNGs in Dateien & Fotos",
          "Alle 99 Filter funktionieren vollständig ohne Internet",
        ],
        primaryLabel: "Im App Store laden (In Prüfung)",
        primaryHref: "#",
      },
      {
        id: "android",
        badge: "Android 7.0+ (API 24+)",
        title: "Android-Smartphone & -Tablet",
        subtitle: "Schlanke native App mit direktem Speichern in Downloads & Galerie",
        meta: "Paket-ID: com.gloscai.watermark",
        bullets: [
          "Hardwarebeschleunigte Darstellung für große Leinwände",
          "Automatische lokale IndexedDB-Wiederherstellung bei Neustarts",
          "Bei bestehender Internetverbindung kann beim App-Start eine Anzeige von Google AdMob erscheinen",
        ],
        primaryLabel: "Bei Google Play laden (In Prüfung)",
        primaryHref: "#",
      },
    ],
  },
  privacy: {
    eyebrow: "Datenschutz & Open Source",
    title: "Ihre Werke verlassen niemals Ihr Gerät",
    subtitle:
      "Wasserzeichen-Studio verarbeitet und exportiert Bilder lokal auf Ihrem Gerät, ohne sie hochzuladen. Anzeigen von Google AdMob beim App-Start gibt es nur auf Android.",
    pillars: [
      {
        title: "Null Server-Uploads",
        description:
          "Bilddekodierung, Tropfenbrechung, Lineart-Extraktion und PNG-Export erfolgen ausschließlich im lokalen Speicher via Canvas und WebGL2.",
      },
      {
        title: "Ohne Konto oder Abo",
        description:
          "Alle 99 Effekte und 6-Farben-Paletten sind von Anfang an vollständig freigeschaltet – dauerhaft kostenfrei.",
      },
      {
        title: "Lokale IndexedDB-Sicherung",
        description:
          "Entwürfe liegen ausschließlich in der lokalen IndexedDB Ihres Geräts, sodass Ebenen nach einem Neuladen sofort wiederhergestellt werden.",
      },
    ],
    antiScamTitle: "Dauerhaft kostenlos & Open Source · Weiterverkauf untersagt",
    antiScamBody:
      "Unter der MIT-Lizenz veröffentlicht. Der kostenpflichtige Weiterverkauf dieses Tools, seiner Links oder der Offline-HTML-Datei über Plattformen ist streng untersagt. Nutzen Sie ausschließlich das offizielle GitHub-Repository.",
    repoButton: "GitHub-Repository ansehen",
  },
  faq: {
    eyebrow: "Häufige Fragen",
    title: "Wichtige Details vor dem Start",
    subtitle: "Offline-Betrieb, Datenschutz, PNG-Qualität, Stapelverarbeitung und Lizenz.",
    items: [
      {
        id: "offline",
        question: "Kann ich Bilder ohne Internet bearbeiten und exportieren?",
        answer:
          "Ja. Die iOS- und Android-Apps sowie die einzelne index.html-Datei führen alle 99 Filter und WebGL2-Shader offline aus. Anzeigen beim App-Start und Abfragen zum Werbedatenschutz benötigen auf Android eine Internetverbindung.",
      },
      {
        id: "privacy",
        question: "Werden meine Illustrationen oder Fotos jemals hochgeladen?",
        answer:
          "Nein. Die gesamte Verarbeitung geschieht im Arbeitsspeicher Ihres Browsers oder WebViews; es existiert keinerlei Upload-Endpunkt.",
      },
      {
        id: "export",
        question: "Werden transparente PNGs und das Entfernen weißer Hintergründe unterstützt?",
        answer:
          "Ja. Sie können die Leinwand 1:1 an das Originalbild anpassen, verlustfreie transparente PNGs exportieren und weiße Hintergründe per Klick entfernen.",
      },
      {
        id: "batch",
        question: "Kann ich mehrere Bilder im Stapel mit Wasserzeichen versehen?",
        answer:
          "Ja. Ebenengruppen, partielle Lasso-Umfärbung und der Stapel-Export mit einheitlichen Einstellungen werden vollständig unterstützt.",
      },
      {
        id: "mobile",
        question: "Welche Berechtigungen sind für den Bildimport und -export nötig?",
        answer:
          "Beim Importieren oder Speichern fragt die App bei Bedarf nach Zugriff auf Fotos oder Dateien (iOS 17.0+ / Android 7.0+).",
      },
      {
        id: "license",
        question: "Welche Lizenz gilt und ist die kommerzielle Nutzung erlaubt?",
        answer:
          "Das Projekt steht unter der MIT-Lizenz und bleibt dauerhaft kostenlos. Sie dürfen es frei für private und kommerzielle Werke nutzen; nur der Weiterverkauf der Software selbst ist untersagt.",
      },
    ],
  },
  footer: {
    tagline: "Kostenloses Open-Source-Studio für lokale Mehrschicht-Wasserzeichen & optische Shader",
    appIdLabel: "App-ID",
    licenseText: "MIT-Lizenz · Dauerhaft kostenlos",
    githubLabel: "GitHub-Repository",
    supportEmailLabel: "Support-E-Mail",
    languagesHeading: "In 10 Sprachen verfügbar",
    copyright: "© 2026 Wasserzeichen-Studio (Watermark Effect Studio). Alle Rechte vorbehalten.",
  },
};
