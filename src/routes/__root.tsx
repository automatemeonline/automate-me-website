import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { Menu, X, ArrowRight, Mail, ShieldCheck, ChevronRight, ChevronDown } from "lucide-react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { ScrollProgress } from "@/components/ScrollProgress";

import appCss from "../styles.css?url";
import { reportVibeError } from "../lib/vibe-error-reporting";

const LOGO_URL =
  "https://vibe.filesafe.space/1796405430449183583/attachments/fdaa4848-8763-44ef-b8a7-407b6c802275.png";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center p-8 rounded-2xl border border-teal/20 bg-card shadow-xl">
        <h1 className="text-7xl font-bold font-serif text-teal">404</h1>
        <h2 className="mt-4 text-2xl font-serif text-foreground">Page Not Found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The requested page is unavailable. Please return to the AutomateMe executive overview.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-105"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportVibeError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center p-8 rounded-2xl border border-destructive/20 bg-card shadow-xl">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">System Advisory</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We encountered a temporary discrepancy. Refreshing will restore connectivity.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:brightness-105"
          >
            Retry Connection
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-muted"
          >
            Return Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "AutomateMe® | Enterprise Marketing, Technology & AI Automation" },
      {
        name: "description",
        content:
          "AutomateMe® scales established businesses by synthesizing marketing strategy, AI automation, CRM systems, and high-converting sales funnels.",
      },
      { name: "author", content: "AutomateMe®" },
      { property: "og:title", content: "AutomateMe® | Marketing, Technology & AI Automation" },
      {
        property: "og:description",
        content:
          "Combine strategy, modern technology, and AI to attract qualified leads, elevate conversion rates, and drive measurable growth.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Manrope:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-electric/20 selection:text-electric">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

type NavItem = { label: string; href: string };

/* Placeholder destinations — swap `href` values once final URLs are supplied. */
const SERVICE_LINKS: NavItem[] = [
  { label: "DFY Funnel Builds", href: "/dfy-funnel-builds" },
  { label: "1:1 Mentorship", href: "/mentorship" },
  { label: "Website Development", href: "/website-development" },
  { label: "Fractional CMO", href: "/fractional-cmo" },
  { label: "Paid Marketing", href: "/paid-marketing" },
];

const PROGRAM_LINKS: NavItem[] = [
  { label: "AutomateMe CRM", href: "/crm" },
  { label: "AutomateMe Nexus", href: "/nexus" },
];

const LOGIN_LINKS: NavItem[] = [
  { label: "Nexus Login", href: "#" },
  { label: "CRM Login", href: "#" },
];

function NavigationBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-xl border-b border-electric/15 shadow-lg shadow-midnight/30 py-3"
          : "bg-transparent shadow-none py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center group py-0.5" aria-label="AutomateMe® Homepage">
            <img
              src={LOGO_URL}
              alt="AutomateMe® Marketing, Technology & Automation"
              className="h-10 sm:h-11 lg:h-12 w-auto max-w-[260px] object-contain transition-all duration-300 group-hover:brightness-110 group-hover:drop-shadow-[0_4px_14px_rgba(72,117,120,0.35)]"
              loading="eager"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
            <NavLink to="/" exact>
              Home
            </NavLink>
            <NavDropdown label="Services" items={SERVICE_LINKS} to="/services" />
            <NavDropdown label="Programs" items={PROGRAM_LINKS} />
            <NavLink to="/about">About AutomateMe</NavLink>
            <NavDropdown label="Login" items={LOGIN_LINKS} align="right" />
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/contact"
              className="group relative inline-flex items-center gap-2.5 whitespace-nowrap overflow-hidden rounded-full bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-lg shadow-electric/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-electric/40"
            >
              <span className="font-bold">Book Demo</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg border border-border bg-card/70 text-foreground hover:border-electric/50 transition-colors"
              aria-label="Toggle Navigation"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5 text-electric" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden mt-3 p-5 rounded-2xl bg-card/95 backdrop-blur-2xl border border-electric/20 shadow-2xl">
            <nav className="flex flex-col gap-1">
              <MobileLink to="/" onClick={() => setMobileOpen(false)}>
                Home
              </MobileLink>
              <MobileGroup
                label="Services"
                items={SERVICE_LINKS}
                to="/services"
                onNavigate={() => setMobileOpen(false)}
              />
              <MobileGroup
                label="Programs"
                items={PROGRAM_LINKS}
                onNavigate={() => setMobileOpen(false)}
              />
              <MobileLink to="/about" onClick={() => setMobileOpen(false)}>
                About AutomateMe
              </MobileLink>
              <MobileGroup
                label="Login"
                items={LOGIN_LINKS}
                onNavigate={() => setMobileOpen(false)}
              />
              <div className="pt-3 border-t border-border/60 mt-2">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-md hover:brightness-105"
                >
                  <span className="font-bold">Book Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

function NavLink({ to, children, exact }: { to: string; children: ReactNode; exact?: true }) {
  return (
    <Link
      to={to}
      {...(exact ? { activeOptions: { exact: true } } : {})}
      activeProps={{ className: "text-electric font-bold" }}
      inactiveProps={{ className: "text-white hover:text-electric font-bold" }}
      className="text-[15px] whitespace-nowrap transition-colors py-1 relative"
    >
      {children}
    </Link>
  );
}

function NavDropdown({
  label,
  items,
  align = "left",
  to,
}: {
  label: string;
  items: NavItem[];
  align?: "left" | "right";
  /** When set, the label itself navigates to this route (the chevron opens the menu). */
  to?: "/services";
}) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenu = () => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(true);
  };
  const closeMenu = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 150);
  };

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  return (
    <div className="relative" onMouseEnter={openMenu} onMouseLeave={closeMenu}>
      <div
        className={`flex items-center gap-1.5 py-1 text-[15px] whitespace-nowrap font-bold transition-colors ${
          open ? "text-electric" : "text-white"
        }`}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        {to ? (
          <Link
            to={to}
            onClick={() => setOpen(false)}
            activeProps={{ className: "text-electric font-bold" }}
            inactiveProps={{ className: "text-white hover:text-electric" }}
            className="transition-colors"
          >
            {label}
          </Link>
        ) : (
          <button
            type="button"
            aria-expanded={open}
            aria-haspopup="true"
            onClick={() => setOpen((v) => !v)}
            className="transition-colors hover:text-electric"
          >
            {label}
          </button>
        )}
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          aria-label={`Toggle ${label} menu`}
          onClick={() => setOpen((v) => !v)}
          className="transition-colors hover:text-electric"
        >
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <div
        className={`absolute top-full pt-4 transition-all duration-200 ${
          align === "right" ? "right-0" : "left-0"
        } ${
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-1 pointer-events-none"
        }`}
      >
        <div className="relative w-64 rounded-2xl border border-electric/15 bg-midnight/95 p-2 shadow-2xl shadow-midnight/70 backdrop-blur-2xl">
          <span className="pointer-events-none absolute inset-x-8 -top-px h-px bg-linear-to-r from-transparent via-electric/70 to-transparent" />
          {items.map((item) =>
            item.href.startsWith("/") ? (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-platinum/90 transition-colors hover:bg-electric/10 hover:text-white"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-electric opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-platinum/90 transition-colors hover:bg-electric/10 hover:text-white"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-electric opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
              </a>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

function MobileLink({
  to,
  children,
  onClick,
}: {
  to: string;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="py-2.5 text-base font-semibold text-white hover:text-electric transition-colors flex items-center justify-between"
    >
      <span>{children}</span>
      <ChevronRight className="w-4 h-4 text-muted-foreground" />
    </Link>
  );
}

function MobileGroup({
  label,
  items,
  onNavigate,
  to,
}: {
  label: string;
  items: NavItem[];
  onNavigate: () => void;
  /** When set, the label itself navigates to this route. */
  to?: "/services";
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="flex w-full items-center justify-between py-2.5 text-base font-semibold text-white">
        {to ? (
          <Link
            to={to}
            onClick={onNavigate}
            activeProps={{ className: "text-electric font-bold" }}
            inactiveProps={{ className: "text-white hover:text-electric" }}
            className="transition-colors"
          >
            {label}
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="text-left hover:text-electric transition-colors"
          >
            {label}
          </button>
        )}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={`Toggle ${label} menu`}
          className="p-1 -mr-1"
        >
          <ChevronDown
            className={`w-4 h-4 text-electric transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
      {open && (
        <div className="mt-1 ml-1 space-y-0.5 border-l border-electric/25 pl-3">
          {items.map((item) =>
            item.href.startsWith("/") ? (
              <Link
                key={item.label}
                to={item.href}
                onClick={onNavigate}
                className="block py-1.5 text-sm text-muted-foreground hover:text-electric transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={onNavigate}
                className="block py-1.5 text-sm text-muted-foreground hover:text-electric transition-colors"
              >
                {item.label}
              </a>
            ),
          )}
        </div>
      )}
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer-surface relative overflow-hidden">
      {/* Soft blend out of the page canvas — no hard seam, no grid */}
      <div className="footer-top-fade" />
      {/* Subtle hairline matching the header's bottom border */}
      <div className="footer-top-border" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-electric/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block group" aria-label="AutomateMe® Homepage">
              <img
                src={LOGO_URL}
                alt="AutomateMe®"
                className="h-11 sm:h-12 w-auto max-w-[240px] object-contain transition-all duration-300 group-hover:brightness-110 group-hover:drop-shadow-[0_4px_16px_rgba(72,117,120,0.4)]"
                loading="lazy"
              />
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              AutomateMe® is a boutique marketing agency that combines strategic marketing, hands-on
              execution, and smarter technology to help established businesses attract better leads,
              generate more sales, and grow.
            </p>
            <div className="flex items-center gap-2 text-xs text-electric font-medium pt-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Marketing Strategy · Execution · Technology</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-foreground/90 font-mono">
              Our Services
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                { label: "Fractional CMO", to: "/fractional-cmo" as const },
                { label: "Marketing Strategy", to: "/services" as const },
                { label: "Digital Advertising", to: "/services" as const },
                { label: "Website Development", to: "/website-development" as const },
                { label: "Sales Funnels", to: "/dfy-funnel-builds" as const },
                { label: "Marketing Automation", to: "/services" as const },
              ].map((s) => (
                <li key={s.label}>
                  <Link to={s.to} className="hover:text-electric transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-foreground/90 font-mono">
              Our Platforms
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/crm" className="hover:text-electric transition-colors">
                  AutomateMe CRM
                </Link>
              </li>
              <li>
                <Link to="/nexus" className="hover:text-electric transition-colors">
                  AutomateMe Nexus
                </Link>
              </li>
              <li>
                <span className="text-muted-foreground/70">Client Login</span>
              </li>
              <li>
                <span className="text-muted-foreground/70">Support Center</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-foreground/90 font-mono">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/about" className="hover:text-electric transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/results" className="hover:text-electric transition-colors">
                  Client Reviews
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-electric transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="font-semibold text-electric hover:underline">
                  Book a Discovery Call
                </Link>
              </li>
            </ul>
            <div className="pt-3 space-y-2 text-xs">
              <a
                href="mailto:hello@automateme.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-electric transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-electric" />
                <span>hello@automateme.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} AutomateMe®. All rights reserved. Registered trademark.
          </p>
          <div className="flex items-center gap-6">
            <span>Confidentiality Guaranteed</span>
            <span>Enterprise SLA</span>
            <Link to="/contact" className="hover:text-electric transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  return (
    <QueryClientProvider client={queryClient}>
      <AmbientBackground />
      <ScrollProgress />
      <div className="flex min-h-screen flex-col text-foreground">
        <NavigationBar />
        {/* Pages run full-bleed to top: 0 beneath the transparent header */}
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <Toaster position="top-right" richColors />
      </div>
    </QueryClientProvider>
  );
}
