import { useEffect } from "react";
import ProjectReferences from "@/components/ProjectReferences";
import PageShell, { PageHero, CtaBlock, RelatedLinks } from "@/components/PageShell";

const cases = [
  {
    industry: "Frizerski salon",
    title: "Instagram poruke pretvorene u termine",
    text: "Salon dobiva desetke Instagram poruka dnevno. AI odgovara odmah, predlaže slobodan termin i potvrđuje rezervaciju — osoblje ne prekida rad s klijentom zbog telefona.",
    outcome: "Upit dobiva odgovor i termin bez prekidanja rada u salonu.",
  },
  {
    industry: "Auto servis",
    title: "Pozivi izvan radnog vremena",
    text: "Servis gubi klijente koji zovu navečer i vikendom. Glasovni agent javlja se izvan radnog vremena, bilježi podatke o vozilu i kvaru te dogovara termin za prvi radni dan.",
    outcome: "Poziv izvan radnog vremena završava kao zabilježen upit s terminom.",
  },
  {
    industry: "Stomatološka ordinacija",
    title: "Podsjetnici na kontrole",
    text: "Pacijenti zaboravljaju termine kontrole. Agent šalje podsjetnik dan prije i nudi pomicanje termina, pa se slobodna mjesta popunjavaju umjesto da propadnu.",
    outcome: "Otkazani termin vraća se u ponudu umjesto da ostane prazan.",
  },
  {
    industry: "Praonica rublja",
    title: "Narudžbe preko WhatsAppa",
    text: "Praonica s dostavom prima narudžbe porukama. Agent preuzima narudžbu, provjeri opseg posla prema cjeniku i dogovori dostavu.",
    outcome: "Narudžbe se prikupljaju u jednoj evidenciji, bez večernjeg dopisivanja.",
  },
  {
    industry: "Kozmetički salon",
    title: "Priprema ponude za paket tretmana",
    text: "Iz upita za paket tretmana agent složi nacrt ponude prema cjeniku i pošalje ga klijentici na e-mail, odmah ili nakon vašeg odobrenja.",
    outcome: "Ponuda odlazi istog dana, bez ručnog prepisivanja cjenika.",
  },
  {
    industry: "Servis bijele tehnike",
    title: "Trijaža kvarova",
    text: "Agent kroz razgovor prepoznaje vrstu uređaja i opis kvara, predlaže termin majstora i priprema listu vjerojatno potrebnih dijelova.",
    outcome: "Majstor na teren ide s pripremljenim podacima o kvaru.",
  },
];

const PrimjeriKoristenja = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Reference i projekti - AutoMind AI",
    url: "https://myautomind.com/primjeri",
    description:
      "Odabrani projekti AutoMinda: Ski Rental, Orderly, Corte di Fuma, FRKA, Oprema praonica rublja i Laser by Anita.",
    isPartOf: { "@type": "WebSite", name: "Automind", url: "https://myautomind.com" },
  };

  return (
    <PageShell
      path="/primjeri"
      title="Reference i primjeri projekata - AutoMind AI"
      description="Reference AutoMinda: aplikacije za najam, nabavu, rezervacije, oglasnike i B2B webshopove."
      schema={schema}
    >
      <PageHero
        eyebrow="Reference i projekti"
        title="Reference i projekti"
        subtitle="Šest projekata iz različitih djelatnosti. Pogledajte što smo izradili i kako rješavamo poslovne probleme."
      />

      <ProjectReferences detailed />

      <section className="container px-4 max-w-5xl mx-auto py-8">
        <details className="rounded-2xl border border-border bg-card p-5 md:p-7">
        <summary className="cursor-pointer text-xl font-bold tracking-tight mb-4">Mogući scenariji po djelatnostima</summary>
        <p className="text-sm text-muted-foreground mb-6">Ilustrativni primjeri primjene, ne izjave klijenata ili izmjereni rezultati.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cases.map((c, i) => (
            <article key={i} className="p-7 rounded-2xl border border-foreground/10 bg-white/60 hover:border-accent/40 transition-colors">
              <div className="text-xs uppercase tracking-wider text-accent font-semibold mb-2">{c.industry}</div>
              <h3 className="text-xl font-bold tracking-tight mb-3">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{c.text}</p>
              <div className="text-sm font-semibold text-foreground border-t border-foreground/10 pt-3">{c.outcome}</div>
            </article>
          ))}
        </div>
        </details>
      </section>

      <RelatedLinks
        title="Povezane stranice"
        links={[
          { to: "/ai-recepcionar", label: "AI recepcionar", text: "Što sustav radi s dolaznim upitima." },
          { to: "/ai-automatizacija-poslovanja", label: "AI automatizacija poslovanja", text: "Kada treba posložiti cijeli proces." },
          { to: "/ai-agenti-hrvatska", label: "AI agenti u Hrvatskoj", text: "Vrste agenata i njihove granice." },
          { to: "/cijene", label: "Cijene", text: "Paketi i opseg svakog paketa." },
        ]}
      />

      <CtaBlock />
    </PageShell>
  );
};

export default PrimjeriKoristenja;
