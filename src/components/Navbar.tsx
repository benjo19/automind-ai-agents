import { useEffect, useState } from "react";
import { Menu, ChevronDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import fullLogo from "@/assets/automindai-full-logo.jpg.asset.json";
import { useLanguage, type Language } from "@/lib/i18n";

const industries = [
  { to: "/ai-recepcionar", hr: "AI recepcionar", en: "AI receptionist" },
  { to: "/ai-automatizacija-poslovanja", hr: "AI automatizacija poslovanja", en: "Business automation" },
  { to: "/ai-agenti-hrvatska", hr: "AI agenti u Hrvatskoj", en: "AI agents in Croatia" },
  { to: "/ai-za-salone", hr: "AI za salone", en: "AI for salons" },
  { to: "/ai-za-ordinacije", hr: "AI za ordinacije", en: "AI for clinics" },
  { to: "/ai-za-auto-servise", hr: "AI za auto servise", en: "AI for car services" },
  { to: "/ai-za-praonice", hr: "AI za praonice", en: "AI for laundries" },
];
const products = [
  { to: "/orderly", label: "Orderly" },
  { to: "/proizvodi/orderflow", label: "AI Voice Agent" },
];
const moreLinks = [
  { to: "/faq", hr: "Česta pitanja", en: "FAQ" },
  { to: "/blog", hr: "Blog", en: "Blog" },
  ...industries,
];

const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const en = language === "en";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const mainLinks = [
    { to: "/#services", label: en ? "Services" : "Usluge" },
    { to: "/primjeri", label: en ? "References" : "Reference" },
    { to: "/cijene", label: en ? "Pricing" : "Cijene" },
  ];

  const goToSection = (id: string) => {
    setOpen(false);
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate("/#" + id);
    }
  };

  const LanguageSwitch = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={`inline-flex rounded-full border border-foreground/10 bg-foreground/5 p-1 ${mobile ? "w-full" : ""}`} aria-label={t.nav.languageLabel}>
      {(["hr", "en"] as Language[]).map((lng) => (
        <button
          key={lng}
          type="button"
          aria-pressed={language === lng}
          onClick={() => { setLanguage(lng); setOpen(false); }}
          className={`rounded-full min-h-8 px-3 text-xs font-semibold transition-colors ${mobile ? "flex-1" : ""} ${language === lng ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`}
        >
          {lng.toUpperCase()}
        </button>
      ))}
    </div>
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/" || !["#services", "#demo", "#orderly", "#proizvodi", "#how-it-works", "#reference", "#faq"].includes(location.hash)) return;
    const timeout = window.setTimeout(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
    return () => window.clearTimeout(timeout);
  }, [location.pathname, location.hash]);

  const isActive = (to: string) => location.pathname === to;
  const closeMenu = () => setOpen(false);
  const navClass = "inline-flex min-h-11 items-center gap-1 rounded-lg px-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors";
  const mobileClass = "flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-foreground/5";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 border-b border-foreground/10 bg-background/95 backdrop-blur-xl transition-shadow ${scrolled ? "shadow-sm" : ""}`}>
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="shrink-0 flex items-center px-2 py-1 rounded-xl bg-white/90 border border-foreground/5 shadow-sm" aria-label={t.nav.logoLabel}>
          <img src={fullLogo.url} alt="AutomindAI — Automation for a brighter tomorrow" className="h-9 md:h-10 w-auto max-w-[170px] md:max-w-[210px] object-contain" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label={en ? "Main navigation" : "Glavna navigacija"}>
          <button type="button" className={navClass} onClick={() => goToSection("services")}>{mainLinks[0].label}</button>
          <DropdownMenu>
            <DropdownMenuTrigger className={navClass}>{en ? "Products" : "Proizvodi"}<ChevronDown className="h-3.5 w-3.5" aria-hidden="true" /></DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              {products.map(p => <DropdownMenuItem key={p.to} asChild><Link to={p.to}>{p.label}</Link></DropdownMenuItem>)}
            </DropdownMenuContent>
          </DropdownMenu>
          {mainLinks.slice(1).map(l => <Link key={l.to} to={l.to} aria-current={isActive(l.to) ? "page" : undefined} className={`${navClass} ${isActive(l.to) ? "bg-secondary text-foreground" : ""}`}>{l.label}</Link>)}
          <DropdownMenu>
            <DropdownMenuTrigger className={navClass}>{en ? "More" : "Više"}<ChevronDown className="h-3.5 w-3.5" aria-hidden="true" /></DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 max-h-[70vh] overflow-y-auto">
              {moreLinks.map(l => <DropdownMenuItem key={l.to} asChild><Link to={l.to}>{en ? l.en : l.hr}</Link></DropdownMenuItem>)}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <LanguageSwitch />
          <Button variant="hero" size="sm" onClick={() => goToSection("demo")}>{t.nav.cta}</Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden text-foreground min-w-11 min-h-11" aria-label={t.nav.openMenu}><Menu className="h-6 w-6" /></Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(92vw,360px)] bg-background/95 backdrop-blur-xl border-l border-foreground/10 overflow-y-auto">
            <SheetTitle className="text-lg font-heading text-foreground">{en ? "Menu" : "Izbornik"}</SheetTitle>
            <nav className="flex flex-col gap-1 mt-6" aria-label={en ? "Main navigation" : "Glavna navigacija"}>
              <Link to="/" onClick={() => { closeMenu(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={mobileClass}>{en ? "Home" : "Početna"}</Link>
              <button type="button" onClick={() => goToSection("services")} className={mobileClass}>{mainLinks[0].label}</button>
              <details className="rounded-lg border border-border">
                <summary className="flex min-h-11 cursor-pointer items-center justify-between px-3 py-2 text-sm font-medium list-none">{en ? "Products" : "Proizvodi"}<ChevronDown className="h-4 w-4" aria-hidden="true" /></summary>
                <div className="px-2 pb-2">{products.map(p => <Link key={p.to} to={p.to} onClick={closeMenu} className={mobileClass}>{p.label}</Link>)}</div>
              </details>
              {mainLinks.slice(1).map(l => <Link key={l.to} to={l.to} onClick={closeMenu} className={mobileClass} aria-current={isActive(l.to) ? "page" : undefined}>{l.label}</Link>)}
              <details className="rounded-lg border border-border">
                <summary className="flex min-h-11 cursor-pointer items-center justify-between px-3 py-2 text-sm font-medium list-none">{en ? "More" : "Više"}<ChevronDown className="h-4 w-4" aria-hidden="true" /></summary>
                <div className="px-2 pb-2">{moreLinks.map(l => <Link key={l.to} to={l.to} onClick={closeMenu} className={mobileClass}>{en ? l.en : l.hr}</Link>)}</div>
              </details>
            </nav>
            <div className="mt-6 space-y-4">
              <Button variant="hero" size="lg" className="w-full" onClick={() => goToSection("demo")}>{t.nav.cta}</Button>
              <LanguageSwitch mobile />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
export default Navbar;
