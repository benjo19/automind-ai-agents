import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import FAQ, { homepageFaqIndices } from "@/components/FAQ";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList, FileText, PhoneCall } from "lucide-react";
import DemoForm from "@/components/DemoForm";
import ClientLogos from "@/components/ClientLogos";
import ProjectReferences from "@/components/ProjectReferences";
import { useLanguage } from "@/lib/i18n";


const Home = () => {
  const { t, language } = useLanguage();
  const en = language === "en";
  const faqPageSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://myautomind.com/#faq",
    isPartOf: { "@id": "https://myautomind.com/#webpage" },
    mainEntity: homepageFaqIndices[language].map((index) => t.faq.items[index]).map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
  <>
    <Helmet>
      <title>AI automatizacija poslovanja i aplikacije | AutoMind</title>
      <meta
        name="description"
        content="Propustite manje upita i trošite manje vremena na prepisivanje. AI recepcionar, automatizacija ponuda i aplikacije po mjeri. Zatražite besplatnu procjenu."
      />
      <link rel="canonical" href="https://myautomind.com/" />
      <meta property="og:url" content="https://myautomind.com/" />
      <meta property="og:title" content="AutoMind AI — automatizacije i aplikacije po mjeri" />
      <meta property="og:description" content="Sustavi koji automatiziraju upite, rezervacije, prodaju, narudžbe i administraciju — prema stvarnom procesu vašeg poslovanja." />
      <script type="application/ld+json">{JSON.stringify(faqPageSchema)}</script>
    </Helmet>

    <Navbar />
    <main className="home-refresh">
    <Hero />
    <section id="proizvodi" aria-labelledby="products-heading" className="scroll-mt-24 border-y border-border bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 id="products-heading" className="font-heading text-3xl md:text-4xl font-bold mb-2">{en ? "Our products" : "Naši proizvodi"}</h2>
        <p className="text-muted-foreground mb-6">{en ? "Ready-to-use solutions for everyday business." : "Gotova rješenja za svakodnevne poslovne procese."}</p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article id="orderly" className="scroll-mt-24 min-w-0 rounded-2xl border border-border bg-card p-5 flex flex-col gap-3">
            <div className="flex items-center gap-3"><ClipboardList className="h-6 w-6 text-primary shrink-0" aria-hidden="true" /><h3 className="font-heading text-xl font-bold">Orderly</h3></div>
            <p className="text-sm text-muted-foreground">{en ? "Procurement, supplier orders, HACCP and quality control for hospitality." : "Nabava, narudžbenice, HACCP i kontrola kvalitete za ugostiteljstvo."}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-auto">
              <Link to="/orderly" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline">{en ? "Discover Orderly" : "Otkrij Orderly"}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <a href="https://automindorderly.com/auth" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:underline">{en ? "Sign in or register" : "Prijava ili registracija"}</a>
            </div>
          </article>
          <article id="automatske-ponude" className="scroll-mt-24 min-w-0 rounded-2xl border border-border bg-card p-5 flex flex-col gap-3">
            <div className="flex items-center gap-3"><FileText className="h-6 w-6 text-primary shrink-0" aria-hidden="true" /><h3 className="font-heading text-xl font-bold">{en ? "Automated quotes" : "Automatske ponude"}</h3></div>
            <p className="text-sm text-muted-foreground">{en ? "Turn website enquiries into PDF quote drafts without retyping the details. Review each quote and track who needs a follow-up in one place." : "Od web upita do PDF ponude, bez ponovnog upisivanja podataka. Pregledajte nacrt i pratite kome se trebate javiti, sve na jednom mjestu."}</p>
            <a href="#demo" className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline">{en ? "Request a demo" : "Zatraži demo"}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          </article>
          <article className="min-w-0 rounded-2xl border border-border bg-card p-5 flex flex-col gap-3">
            <div className="flex items-center gap-3"><PhoneCall className="h-6 w-6 text-primary shrink-0" aria-hidden="true" /><h3 className="font-heading text-xl font-bold">AI Voice Agent</h3></div>
            <p className="text-sm text-muted-foreground">{en ? "A phone assistant for calls, enquiries and appointment booking." : "Telefonski asistent za pozive, upite i rezervacije termina."}</p>
            <Link to="/proizvodi/orderflow" className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline">{en ? "Explore AI Voice Agent" : "Otkrij AI Voice Agent"}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </article>
        </div>
      </div>
    </section>
    <Services />
    <ProjectReferences />
    <ClientLogos />
    <HowItWorks />
    <FAQ compact />
    <div className="container mx-auto px-4 py-4 text-center"><a className="text-sm font-semibold text-primary hover:underline" href="/ai-vodic.html">{en ? "Practical AI automation guide (Croatian)" : "Praktični vodič za AI automatizaciju poslovanja"}</a></div>
    <DemoForm />
    </main>
    <Footer />
  </>
  );
};


export default Home;
