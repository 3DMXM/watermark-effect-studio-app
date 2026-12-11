import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Globe,
  Laptop,
  Menu,
  Moon,
  Sun,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  LANG_STORAGE_KEY,
  LOCALE_LIST,
  LOCALE_MAP,
  SITE_META,
  type LocaleCode,
  type SiteTranslations,
} from "@/i18n";
import type { ThemeMode } from "@/hooks/use-theme";

interface NavbarProps {
  locale: LocaleCode;
  t: SiteTranslations;
  theme: ThemeMode;
  resolvedDark: boolean;
  onThemeChange: (next: ThemeMode) => void;
}

export function Navbar({
  locale,
  t,
  theme,
  resolvedDark,
  onThemeChange,
}: NavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentMeta = LOCALE_MAP[locale];

  const handleLanguageChange = (nextLocale: LocaleCode) => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLocale);
    } catch {
      // ignore
    }
    const suffixMatch = location.pathname.match(/^\/[^/]+(\/(?:privacy|support))\/?$/);
    const subPath = suffixMatch ? suffixMatch[1] : "";
    const hash = subPath ? "" : window.location.hash || "";
    navigate(`/${nextLocale}${subPath}${hash}`);
    setMobileOpen(false);
  };

  const navLinks = [
    { href: `/${locale}#features`, label: t.nav.features },
    { href: `/${locale}#effects`, label: t.nav.effects },
    { href: `/${locale}#download`, label: t.nav.download },
    { href: `/${locale}#privacy`, label: t.nav.privacy },
    { href: `/${locale}#faq`, label: t.nav.faq },
  ];

  const ThemeIcon =
    theme === "system" ? Laptop : resolvedDark ? Moon : Sun;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-3">
        {/* Brand */}
        <Link
          to={`/${locale}`}
          className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <img
            src="/icon-192.png"
            alt={currentMeta.appName}
            width={34}
            height={34}
            className="h-8 w-8 shrink-0 rounded-lg border border-border/60 shadow-sm"
          />
          <span className="truncate text-base font-semibold tracking-tight">
            {currentMeta.appName}
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/70 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="h-10 sm:h-9 gap-1.5 px-2.5"
                aria-label={t.nav.languageLabel}
              >
                <Globe className="h-4 w-4 text-primary" />
                <span className="hidden sm:inline text-xs font-medium">
                  {currentMeta.shortLabel}
                </span>
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="max-h-80 overflow-y-auto w-48">
              <DropdownMenuLabel>{t.nav.languageLabel}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {LOCALE_LIST.map((item) => (
                <DropdownMenuCheckboxItem
                  key={item.code}
                  checked={item.code === locale}
                  onCheckedChange={() => handleLanguageChange(item.code)}
                >
                  <span className="flex w-full items-center justify-between gap-2">
                    <span>{item.nativeName}</span>
                    <span className="text-[11px] text-muted-foreground">
                      {item.shortLabel}
                    </span>
                  </span>
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 sm:h-9 sm:w-9"
                aria-label={t.nav.themeLabel}
              >
                <ThemeIcon className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuLabel>{t.nav.themeLabel}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={theme === "light"}
                onCheckedChange={() => onThemeChange("light")}
              >
                <Sun className="me-2 h-4 w-4" />
                {t.nav.themeLight}
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={theme === "dark"}
                onCheckedChange={() => onThemeChange("dark")}
              >
                <Moon className="me-2 h-4 w-4" />
                {t.nav.themeDark}
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={theme === "system"}
                onCheckedChange={() => onThemeChange("system")}
              >
                <Laptop className="me-2 h-4 w-4" />
                {t.nav.themeSystem}
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Desktop Studio CTA */}
          <Button asChild size="sm" className="hidden sm:inline-flex h-9">
            <a
              href={SITE_META.webStudioUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{t.nav.openStudio}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>

          {/* Mobile Drawer */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 lg:hidden"
                aria-label={t.nav.openMenu}
              >
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side={currentMeta.dir === "rtl" ? "left" : "right"}
              className="flex flex-col overflow-y-auto pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]"
            >
              <SheetHeader className="pb-4 border-b border-border/70">
                <SheetTitle className="flex items-center gap-2.5 pe-10">
                  <img
                    src="/icon-192.png"
                    alt={currentMeta.appName}
                    width={28}
                    height={28}
                    className="h-7 w-7 rounded-md border border-border/60"
                  />
                  <span className="truncate">{currentMeta.appName}</span>
                </SheetTitle>
              </SheetHeader>

              <nav className="mt-5 flex flex-col gap-1.5" aria-label="Mobile">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Mobile Theme Selector (>= 44px touch targets) */}
              <div className="mt-5 space-y-2 border-t border-border/70 pt-4">
                <p className="px-1 text-xs font-medium text-muted-foreground">
                  {t.nav.themeLabel}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { mode: "light", label: t.nav.themeLight, Icon: Sun },
                      { mode: "dark", label: t.nav.themeDark, Icon: Moon },
                      { mode: "system", label: t.nav.themeSystem, Icon: Laptop },
                    ] as const
                  ).map(({ mode, label, Icon }) => {
                    const active = theme === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => onThemeChange(mode)}
                        className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-2 text-xs font-medium transition-colors ${
                          active
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border/70 bg-background/70 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Language Selector (>= 44px touch targets) */}
              <div className="mt-5 space-y-2 border-t border-border/70 pt-4">
                <p className="px-1 text-xs font-medium text-muted-foreground">
                  {t.nav.languageLabel}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {LOCALE_LIST.map((item) => {
                    const active = item.code === locale;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => handleLanguageChange(item.code)}
                        className={`flex min-h-[44px] items-center justify-between rounded-xl border px-3 text-xs font-medium transition-colors ${
                          active
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border/70 bg-background/70 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <span className="truncate">{item.nativeName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-auto pt-5">
                <Button asChild className="min-h-[44px] w-full">
                  <a
                    href={SITE_META.webStudioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{t.nav.openStudio}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
