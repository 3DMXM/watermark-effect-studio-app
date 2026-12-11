import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LegalDocumentView } from "@/components/LegalDocumentView";
import { useTheme } from "@/hooks/use-theme";
import { useLocaleHead } from "@/hooks/use-locale-head";
import { TRANSLATIONS, type LocaleCode } from "@/i18n";

export function PrivacyPolicyPage({ locale }: { locale: LocaleCode }) {
  const { theme, resolvedDark, setTheme } = useTheme();
  useLocaleHead(locale, "privacy");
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
        <LegalDocumentView locale={locale} kind="privacy" />
      </main>
      <Footer locale={locale} t={t} />
    </div>
  );
}
