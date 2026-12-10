import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { EffectShowcase } from "@/components/EffectShowcase";
import { DownloadSection } from "@/components/DownloadSection";
import { PrivacySection } from "@/components/PrivacySection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/use-theme";
import { useLocaleHead } from "@/hooks/use-locale-head";
import {
  TRANSLATIONS,
  detectPreferredLocale,
  isLocaleCode,
  type LocaleCode,
} from "@/i18n";

function RootRedirect() {
  const target = detectPreferredLocale();
  return <Navigate to={`/${target}`} replace />;
}

function LocalePage({ locale }: { locale: LocaleCode }) {
  const { theme, resolvedDark, setTheme } = useTheme();
  useLocaleHead(locale);
  const t = TRANSLATIONS[locale];

  return (
    <div className="prism-backdrop min-h-screen flex flex-col">
      <Navbar
        locale={locale}
        t={t}
        theme={theme}
        resolvedDark={resolvedDark}
        onThemeChange={setTheme}
      />
      <main className="flex-1">
        <Hero locale={locale} t={t} resolvedDark={resolvedDark} />
        <Features t={t} />
        <EffectShowcase t={t} />
        <DownloadSection t={t} />
        <PrivacySection t={t} />
        <FaqSection t={t} />
      </main>
      <Footer locale={locale} t={t} />
    </div>
  );
}

function LocaleRouteGuard() {
  const { lang } = useParams<{ lang: string }>();
  if (!isLocaleCode(lang)) {
    return <Navigate to={`/${detectPreferredLocale()}`} replace />;
  }
  return <LocalePage locale={lang} />;
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/:lang" element={<LocaleRouteGuard />} />
        <Route path="*" element={<RootRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
