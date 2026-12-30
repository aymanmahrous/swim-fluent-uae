import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useLocation,
  useRouter,
} from "@tanstack/react-router";
import {
  ChevronDown,
  Languages,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Settings2,
  Waves,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import {
  AnalyticsConsentBridge,
  openAnalyticsConsentSettings,
} from "../components/analytics-consent-bridge";
import { ConsentBanner } from "../components/consent-banner";
import { Toaster } from "../components/ui/sonner";
import { LangProvider, useLang, type Lang } from "../lib/i18n";
import { reportLovableError } from "../lib/lovable-error-reporting";
import {
  BOOKING_WHATSAPP_DISPLAY,
  BOOKING_WHATSAPP_INTERNATIONAL_DISPLAY,
  MANAGEMENT_WHATSAPP_DISPLAY,
  MANAGEMENT_WHATSAPP_E164,
  MANAGEMENT_WHATSAPP_INTERNATIONAL_DISPLAY,
  operationalWhatsAppUrl,
} from "../platform/public-business-config";
import appCss from "../styles.css?url";

const PWA_ENABLED = true;
const PWA_CACHE_PREFIX = "relax-fix-pwa-";

function localizedPublicLanguage(pathname: string): Lang {
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/swimming-lessons-abu-dhabi") return "en";
  return "ar";
}

function localizedPublicHome(language: Lang): "/" | "/en" {
  return language === "en" ? "/en" : "/";
}

function localizedLanguageSwitchTarget(pathname: string): string | null {
  if (pathname.startsWith("/locations/")) return `/en${pathname}`;
  if (pathname.startsWith("/en/locations/")) return pathname.slice(3);
  if (pathname === "/") return "/en";
  if (pathname === "/en") return "/";
  if (pathname === "/privacy") return "/en/privacy";
  if (pathname === "/en/privacy") return "/privacy";
  if (pathname === "/contact") return "/en/contact";
  if (pathname === "/en/contact") return "/contact";
  if (pathname === "/winter-swimming-al-mushrif") return "/en/winter-swimming-al-mushrif";
  if (pathname === "/en/winter-swimming-al-mushrif") return "/winter-swimming-al-mushrif";
  return programLanguageSwitchTargets[pathname] ?? null;
}

const programLanguageSwitchTargets: Record<string, string> = {
  "/kids-swimming-al-mushrif": "/en/kids-swimming-al-mushrif",
  "/en/kids-swimming-al-mushrif": "/kids-swimming-al-mushrif",
  "/adults-swimming-abu-dhabi": "/en/adults-swimming-abu-dhabi",
  "/en/adults-swimming-abu-dhabi": "/adults-swimming-abu-dhabi",
  "/people-of-determination-swimming": "/en/people-of-determination-swimming",
  "/en/people-of-determination-swimming": "/people-of-determination-swimming",
  "/private-swimming-al-mushrif": "/en/private-swimming-al-mushrif",
  "/en/private-swimming-al-mushrif": "/private-swimming-al-mushrif",
  "/parent-swim-guide-abu-dhabi": "/en/parent-swim-guide-abu-dhabi",
  "/en/parent-swim-guide-abu-dhabi": "/parent-swim-guide-abu-dhabi",
  "/al-mushrif-heated-pool": "/en/al-mushrif-heated-pool",
  "/en/al-mushrif-heated-pool": "/al-mushrif-heated-pool",
};

const PROGRAM_LINKS = [
  {
    ar: "/kids-swimming-al-mushrif",
    en: "/en/kids-swimming-al-mushrif",
    label: "kidsNav",
  },
  {
    ar: "/adults-swimming-abu-dhabi",
    en: "/en/adults-swimming-abu-dhabi",
    label: "adultsNav",
  },
  {
    ar: "/people-of-determination-swimming",
    en: "/en/people-of-determination-swimming",
    label: "podNav",
  },
  {
    ar: "/private-swimming-al-mushrif",
    en: "/en/private-swimming-al-mushrif",
    label: "privateNav",
  },
  {
    ar: "/parent-swim-guide-abu-dhabi",
    en: "/en/parent-swim-guide-abu-dhabi",
    label: "parentGuideNav",
  },
  {
    ar: "/winter-swimming-al-mushrif",
    en: "/en/winter-swimming-al-mushrif",
    label: "winterNav",
  },
  {
    ar: "/al-mushrif-heated-pool",
    en: "/en/al-mushrif-heated-pool",
    label: "heatedPoolNav",
  },
] as const;

function NotFoundComponent() {
  const { lang, tr } = useLang();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="text-center">
        <div className="text-7xl font-black text-deep">404</div>
        <Link
          to={localizedPublicHome(lang)}
          className="mt-6 inline-flex rounded-xl bg-deep px-5 py-3 text-sm font-black text-white"
        >
          {tr("home")}
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  const router = useRouter();
  useEffect(() => reportLovableError(error, { boundary: "root" }), [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-black">Something went wrong</h1>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-4 rounded-xl bg-deep px-5 py-3 text-sm font-black text-white"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Relax Fix Swimming Academy — Swimming & Water Confidence Coaching Abu Dhabi" },
      {
        name: "description",
        content:
          "Relax Fix Swimming Academy provides swimming and water-confidence coaching in Abu Dhabi with Coach Ayman at a warm indoor pool with lane ropes in Al Mushrif, Al Danah and Al Falah.",
      },
      { property: "og:title", content: "Relax Fix Swimming Academy — Abu Dhabi" },
      {
        property: "og:description",
        content:
          "Swimming and water-confidence coaching in Abu Dhabi with Coach Ayman in Al Mushrif, Al Danah and Al Falah.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "Relax Fix Swimming Academy" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const pageLang = localizedPublicLanguage(pathname);

  return (
    <html lang={pageLang} dir={pageLang === "ar" ? "rtl" : "ltr"}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function Nav() {
  const { lang, setLang, tr } = useLang();
  const location = useLocation();
  const pathname = location.pathname;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isPublicHome = pathname === "/" || pathname === "/en";
  const publicHome = localizedPublicHome(lang);
  const programLinks = PROGRAM_LINKS.map((link) => ({
    href: lang === "ar" ? link.ar : link.en,
    label: tr(link.label),
  }));
  const languageSwitchTarget = localizedLanguageSwitchTarget(pathname);
  const locationHash = location.hash
    ? location.hash.startsWith("#")
      ? location.hash
      : `#${location.hash}`
    : "";
  const languageSwitchHref = languageSwitchTarget
    ? `${languageSwitchTarget}${location.searchStr}${locationHash}`
    : null;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
        <Link
          to={publicHome}
          aria-label={tr("brand")}
          className="group flex min-w-0 flex-1 items-center gap-2 sm:gap-3"
        >
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl gradient-aqua shadow-glow transition group-hover:scale-105 sm:h-10 sm:w-10">
            <Waves className="h-4 w-4 text-white sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="truncate text-xs font-black sm:text-base">
              <span className="lg:hidden">{tr("brandShort")}</span>
              <span className="hidden lg:inline">{tr("brand")}</span>
            </div>
            <div className="truncate text-[10px] text-muted-foreground sm:text-xs">
              <span className="lg:hidden">{tr("brandDescriptor")}</span>
              <span className="hidden lg:inline">{tr("brandLocation")}</span>
            </div>
          </div>
        </Link>

        <nav className="flex shrink-0 items-center gap-1 sm:gap-2">
          <details className="group relative hidden lg:block">
            <summary className="flex cursor-pointer list-none items-center gap-1 rounded-xl px-3 py-2 text-sm font-bold transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 [&::-webkit-details-marker]:hidden">
              {tr("programsNav")}
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </summary>
            <div className="absolute end-0 top-full z-50 mt-2 w-72 rounded-2xl border border-border bg-card p-2 shadow-elegant">
              <nav aria-label={tr("footerPrograms")} className="grid gap-1">
                {programLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="rounded-xl px-3 py-2 text-sm font-bold transition hover:bg-muted"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </details>
          <a
            href={isPublicHome ? "#programs" : `${publicHome}#programs`}
            className="hidden rounded-xl px-3 py-2 text-sm font-bold transition hover:bg-muted lg:inline-flex"
          >
            {tr("viewPrograms")}
          </a>
          <a
            href={isPublicHome ? "#faq" : `${publicHome}#faq`}
            className="hidden rounded-xl px-3 py-2 text-sm font-bold transition hover:bg-muted lg:inline-flex"
          >
            {tr("viewPricing")}
          </a>
          <a
            href={isPublicHome ? "#book" : `${publicHome}#book`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-deep px-2.5 py-2 text-xs font-black text-white transition hover:-translate-y-0.5 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <Waves className="h-4 w-4" /> <span>{tr("bookNow")}</span>
          </a>
          {languageSwitchHref ? (
            <a
              href={languageSwitchHref}
              className="flex items-center gap-1.5 rounded-xl border border-border px-2.5 py-2 transition hover:border-primary hover:bg-primary/5 sm:px-3 sm:py-2.5"
              aria-label={lang === "ar" ? "View English version" : "عرض النسخة العربية"}
            >
              <Languages className="h-4 w-4" />
              <span className="text-xs font-black">{lang === "ar" ? "English" : "العربية"}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              className="flex items-center gap-1.5 rounded-xl border border-border px-2.5 py-2 transition hover:border-primary hover:bg-primary/5 sm:px-3 sm:py-2.5"
              aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
            >
              <Languages className="h-4 w-4" />
              <span className="text-xs font-black">{lang === "ar" ? "English" : "العربية"}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((current) => !current)}
            aria-expanded={mobileMenuOpen}
            aria-controls="public-mobile-menu"
            aria-label={mobileMenuOpen ? tr("closeMenu") : tr("menu")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border transition hover:border-primary hover:bg-primary/5 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>
      {mobileMenuOpen && (
        <div
          id="public-mobile-menu"
          className="border-t border-border/70 bg-background/97 backdrop-blur-xl lg:hidden"
        >
          <nav
            aria-label={tr("programsNav")}
            className="mx-auto grid max-w-7xl gap-1 px-3 py-4 sm:px-6"
          >
            <a
              href={publicHome}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-black transition hover:bg-muted"
            >
              {tr("home")}
            </a>
            {programLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-bold transition hover:bg-muted"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`${publicHome}#faq`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-bold transition hover:bg-muted"
            >
              {tr("viewPricing")}
            </a>
            <a
              href={`${publicHome}#book`}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 rounded-xl bg-deep px-3 py-2.5 text-sm font-black text-white"
            >
              {tr("bookNow")}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const { lang, tr } = useLang();
  const programLinks = PROGRAM_LINKS.map((link) => ({
    href: lang === "ar" ? link.ar : link.en,
    label: tr(link.label),
  }));

  return (
    <footer className="bg-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 pb-40 pt-12 md:grid-cols-[1fr_auto] md:items-end md:pb-28">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl gradient-aqua">
              <Waves className="h-5 w-5" />
            </div>
            <div>
              <div className="font-black">{tr("brand")}</div>
              <div className="text-xs text-white/60">{tr("coachTitle")}</div>
            </div>
          </div>
          <p className="mt-5 max-w-xl font-bold text-white/80">{tr("slogan")}</p>
          <p className="mt-3 flex items-center gap-2 text-sm font-bold text-white/70">
            <MapPin className="h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
            {tr("brandLocation")}
          </p>
          <p className="mt-1 text-sm text-white/55">{tr("brandPool")}</p>
          <nav
            aria-label={tr("footerPrograms")}
            className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm font-bold text-white/70"
          >
            {programLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-bold text-white/65">
            <a
              href={lang === "ar" ? "/privacy" : "/en/privacy"}
              className="transition hover:text-white"
            >
              {tr("privacy")}
            </a>
            <button
              type="button"
              onClick={openAnalyticsConsentSettings}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Settings2 className="h-4 w-4" aria-hidden="true" />
              {tr("measurementSettings")}
            </button>
          </div>
          <p className="mt-3 text-xs text-white/45">{tr("footer")}</p>
        </div>

        <div className="grid gap-3 md:justify-items-end">
          <a
            href={operationalWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-3 transition hover:bg-white/15"
          >
            <MessageCircle className="h-5 w-5 shrink-0 text-aqua" aria-hidden="true" />
            <span className="flex flex-col items-start gap-0.5">
              <span className="text-xs font-bold text-white/60">{tr("bookingWhatsapp")}</span>
              <span className="flex flex-wrap items-center gap-x-2 font-black" dir="ltr">
                <span>{BOOKING_WHATSAPP_DISPLAY}</span>
                <span className="text-xs font-semibold text-white/55">
                  {BOOKING_WHATSAPP_INTERNATIONAL_DISPLAY}
                </span>
              </span>
            </span>
          </a>
          <a
            href={`tel:${MANAGEMENT_WHATSAPP_E164}`}
            className="flex items-center gap-3 rounded-2xl border border-white/15 px-5 py-3 transition hover:bg-white/10"
          >
            <Phone className="h-5 w-5 shrink-0 text-aqua" aria-hidden="true" />
            <span className="flex flex-col items-start gap-0.5">
              <span className="text-xs font-bold text-white/60">{tr("managementPhone")}</span>
              <span className="flex flex-wrap items-center gap-x-2 font-black" dir="ltr">
                <span>{MANAGEMENT_WHATSAPP_DISPLAY}</span>
                <span className="text-xs font-semibold text-white/55">
                  {MANAGEMENT_WHATSAPP_INTERNATIONAL_DISPLAY}
                </span>
              </span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useLocation({ select: (location) => location.pathname });
  const publicLang = localizedPublicLanguage(pathname);
  const isLocalizedPublicPage = localizedLanguageSwitchTarget(pathname) !== null;

  useEffect(() => {
    const configurePwa = async () => {
      if (!("serviceWorker" in navigator)) return;

      if (!PWA_ENABLED) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(
          registrations
            .filter((registration) => registration.scope === `${window.location.origin}/`)
            .map((registration) => registration.unregister()),
        );

        if ("caches" in window) {
          const cacheKeys = await caches.keys();
          await Promise.all(
            cacheKeys
              .filter((key) => key.startsWith(PWA_CACHE_PREFIX))
              .map((key) => caches.delete(key)),
          );
        }
        return;
      }

      await navigator.serviceWorker.register("/service-worker.js", {
        scope: "/",
        updateViaCache: "none",
      });
    };

    const run = () => void configurePwa().catch(() => undefined);
    if (document.readyState === "complete") {
      run();
      return;
    }

    window.addEventListener("load", run, { once: true });
    return () => window.removeEventListener("load", run);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <LangProvider initialLang={publicLang} persistPreference={!isLocalizedPublicPage}>
        <div className="flex min-h-screen flex-col">
          <Nav />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
          <AnalyticsConsentBridge />
          <ConsentBanner />
          <Toaster richColors position="top-center" />
        </div>
      </LangProvider>
    </QueryClientProvider>
  );
}
