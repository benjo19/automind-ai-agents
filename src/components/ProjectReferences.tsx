import { ArrowRight, Barcode, CalendarDays, Check, ClipboardList, LayoutGrid, Sparkles, WashingMachine } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: "ski-rental", name: "Ski Rental & Servis", icon: Barcode,
    hr: { sector: "Najam i servis opreme", status: "Aplikacija po mjeri", summary: "Jedan sustav za izdavanje, povrat i servis skijaške opreme.", problem: "Ručna evidencija otežava pronalazak opreme i pregled aktivnih najmova.", solution: "Digitalna evidencija opreme, kupaca i najmova s barkodovima, ispisom naljepnica i kalendarom.", features: ["Skeniranje barkodova i naljepnice za ispis", "Pregled najmova, rezervacija i povrata", "Servisni nalozi i cjenici"] },
    en: { sector: "Equipment rental & service", status: "Custom application", summary: "One system for issuing, returning and servicing ski equipment.", problem: "Manual records make equipment lookup and rental tracking difficult.", solution: "Digital equipment, customer and rental records with barcodes, printable labels and a calendar.", features: ["Barcode scanning and printable labels", "Rental, reservation and return overview", "Service orders and price lists"] },
  },
  {
    id: "orderly", name: "Orderly", icon: ClipboardList,
    hr: { sector: "Ugostiteljstvo", status: "Vlastiti proizvod", summary: "Digitalna nabava i organizacija operativnih procesa u restoranima.", problem: "Zahtjevi za nabavu stižu iz više lokacija i kanala, a narudžbe se ručno objedinjuju.", solution: "Zahtjevi, odobrenja i narudžbe po dobavljaču povezani su s evidencijom robe i sigurnosti hrane.", features: ["Zahtjevi i odobravanje narudžbi", "Zbirni popisi i PDF narudžbenice", "HACCP i kontrolne liste kvalitete"] },
    en: { sector: "Hospitality", status: "In-house product", summary: "Digital procurement and operational workflows for restaurants.", problem: "Purchasing requests arrive from multiple locations and channels, and orders are consolidated manually.", solution: "Requests, approvals and supplier orders are connected with goods and food safety records.", features: ["Purchase requests and approvals", "Consolidated lists and PDF orders", "HACCP and quality checklists"] },
  },
  {
    id: "corte-di-fuma", name: "Corte di Fuma", icon: CalendarDays,
    hr: { sector: "Turizam i smještaj", status: "Web i rezervacije", summary: "Prezentacija smještaja i iskustava uz vlastiti sustav rezervacija.", problem: "Ponuda smještaja, dostupnost i komunikacija s gostima trebaju biti povezane.", solution: "Web s ponudom smještaja i paketa, pregledom termina te integracijom online naplate.", features: ["Prezentacija soba i posebnih iskustava", "Interni kalendar i dostupnost", "Rezervacijski tijek s online naplatom"] },
    en: { sector: "Travel & accommodation", status: "Website & booking", summary: "Accommodation and experiences presented alongside a custom booking system.", problem: "Accommodation offers, availability and guest communication need to stay connected.", solution: "A website for accommodation and packages, a calendar and an online payment integration.", features: ["Rooms and curated experiences", "Internal calendar and availability", "Booking flow with online payments"] },
  },
  {
    id: "frka", name: "FRKA", icon: LayoutGrid,
    hr: { sector: "Digitalni oglasnik", status: "Web platforma", summary: "Platforma za objavu i samostalno upravljanje oglasima.", problem: "Prodavatelji trebaju jednostavno upravljati svojim oglasima bez pristupa tuđim podacima.", solution: "Oglasnik s korisničkim računima, zasebnim ulogama, galerijama i administratorskim sučeljem.", features: ["Korisničke uloge i pristup vlastitim oglasima", "Galerije i pregled oglasa", "Integracija pretplatne naplate"] },
    en: { sector: "Digital classifieds", status: "Web platform", summary: "A platform for publishing and independently managing listings.", problem: "Sellers need to manage their own listings without accessing other users' data.", solution: "A classifieds platform with accounts, distinct roles, galleries and administration.", features: ["User roles and access to own listings", "Galleries and listing overview", "Subscription payment integration"] },
  },
  {
    id: "oprema-praonica-rublja", name: "Oprema praonica rublja", icon: WashingMachine,
    url: "https://opremapraonicerublja.com/hr/",
    hr: { sector: "B2B prodaja profesionalne opreme", status: "Redizajn webshopa", summary: "Modernizacija postojećeg webshopa i kataloga profesionalne opreme za praonice rublja.", problem: "Kupcima je potreban pregledan katalog s jasnim kategorijama i pouzdanim informacijama o strojevima.", solution: "Unaprijedili smo prikaz proizvoda, organizaciju kategorija i sadržaj kataloga na postojećoj PrestaShop platformi.", features: ["Redizajn i optimizacija prikaza proizvoda", "Uređivanje kategorija i tehničkih opisa", "Upravljanje katalogom putem PrestaShop API-ja"] },
    en: { sector: "B2B professional equipment sales", status: "Webshop redesign", summary: "Modernisation of an existing webshop and catalogue for professional laundry equipment.", problem: "Buyers need a clear catalogue with well-organised categories and reliable machine information.", solution: "We improved product presentation, category organisation and catalogue content on the existing PrestaShop platform.", features: ["Product presentation redesign and optimisation", "Category and technical description updates", "Catalogue management via the PrestaShop API"] },
  },
  {
    id: "laser-by-anita", name: "Laser by Anita", icon: Sparkles,
    url: "https://ladiesbeautylaser.com/",
    hr: { sector: "Beauty i wellness", status: "Web i rezervacije", summary: "Elegantna web stranica za lasersku depilaciju s online rezervacijama i internim sustavom upravljanja terminima.", problem: "Ručna komunikacija oko termina otežava pregled raspoloživosti i organizaciju rezervacija.", solution: "Izradili smo web s prezentacijom tretmana i cjenika, odabirom slobodnog termina te kalendarom i odobravanjem rezervacija za salon.", features: ["Mobilno prilagođen web i prezentacija tretmana", "Online rezervacije s prikazom slobodnih i zauzetih termina", "Kalendar salona i e-mail potvrde rezervacija"] },
    en: { sector: "Beauty & wellness", status: "Website & booking", summary: "An elegant laser hair removal website with online booking and internal appointment management.", problem: "Manual appointment communication makes availability and booking organisation difficult.", solution: "We built a website presenting treatments and pricing, with available appointment selection, a studio calendar and booking approval.", features: ["Mobile-friendly website and treatment presentation", "Online booking with available and occupied time slots", "Studio calendar and booking email confirmations"] },
  },
] as const;

export default function ProjectReferences({ detailed = false }: { detailed?: boolean }) {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <section id="reference" aria-labelledby="reference-heading" className="relative scroll-mt-24 py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-7 max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-wider text-accent mb-3">{en ? "Selected work" : "Odabrani projekti"}</div>
          <h2 id="reference-heading" className="font-heading text-3xl md:text-4xl font-bold tracking-tight mb-3">
            {en ? "Real business problems. Custom solutions." : "Stvarni poslovni problemi. Rješenja po mjeri."}
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            {en ? "A selection of our own products and applications we are developing for real business workflows." : "Pogledajte kako razvijamo vlastite proizvode i aplikacije prilagođene stvarnim poslovnim procesima."}
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {projects.map(({ id, name, icon: Icon, ...content }) => {
            const item = en ? content.en : content.hr;
            return (
              <article key={id} id={detailed ? id : undefined} className="flex flex-col rounded-2xl border border-border bg-card p-5 md:p-6 scroll-mt-24 transition-colors hover:border-accent/40">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="shrink-0 rounded-xl bg-accent/10 p-3 text-accent"><Icon className="h-6 w-6" aria-hidden="true" /></div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">{item.sector}</p>
                      <h3 className="text-xl font-bold tracking-tight text-foreground">{name}</h3>
                    </div>
                  </div>
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground">{item.status}</span>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground md:text-base">{item.summary}</p>
                {detailed && (
                  <div className="mb-4 space-y-3">
                    <div><h4 className="text-sm font-semibold">{en ? "Challenge" : "Problem"}</h4><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.problem}</p></div>
                    <div><h4 className="text-sm font-semibold">{en ? "Solution" : "Rješenje"}</h4><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.solution}</p></div>
                  </div>
                )}
                <ul className="space-y-2 border-t border-border pt-4 mb-4">
                  {item.features.map(feature => (
                    <li key={feature} className="flex items-start gap-2 text-sm leading-relaxed">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{feature}
                    </li>
                  ))}
                </ul>
                {"url" in content && <a href={content.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{id === "oprema-praonica-rublja" ? (en ? "Visit webshop" : "Posjeti webshop") : (en ? "Visit website" : "Posjeti web stranicu")}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>}
              </article>
            );
          })}
        </div>
        {!detailed && <div className="mt-6"><Button asChild variant="outline"><Link to="/primjeri">{en ? "Explore our projects" : "Pogledaj detalje projekata"}<ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link></Button></div>}
      </div>
    </section>
  );
}
