import { useLanguage } from "@/lib/i18n";
import varaderoLogo from "@/assets/varadero-bar-logo.jpg";

type Client = {
  name: string;
  image?: string;
  fit?: "contain" | "cover";
  position?: string;
  fallbackTop: string;
  fallbackBottom?: string;
};

const CLIENTS: Client[] = [
  {
    name: "Verona Due Pizzeria",
    fallbackTop: "VERONA DUE",
    fallbackBottom: "PIZZERIA",
  },
  {
    name: "Veranda Grill",
    fallbackTop: "VERANDA",
    fallbackBottom: "GRILL",
  },
  {
    name: "Varadero Bar",
    image: varaderoLogo,
    fit: "contain",
    fallbackTop: "VARADERO",
    fallbackBottom: "BAR",
  },
  {
    name: "Pierino Restaurant Rovinj",
    fallbackTop: "PIERINO",
    fallbackBottom: "ROVINJ",
  },
  {
    name: "Restoran Da Piero",
    fallbackTop: "DA PIERO",
    fallbackBottom: "RESTORAN",
  },
  {
    name: "Q Laundry",
    fallbackTop: "Q LAUNDRY",
    fallbackBottom: "SAMOPOSLUŽNE PRAONICE",
  },
];

const LogoTile = ({ client }: { client: Client }) => (
  <span className="group relative flex h-16 w-full min-w-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-card p-3 transition-colors hover:border-accent md:h-20">
    {client.image ? (
      <img
        src={client.image}
        alt={`${client.name} logo`}
        decoding="async"
        referrerPolicy="no-referrer"
        className={`h-[78%] w-[78%] transition-transform duration-300 group-hover:scale-[1.05] ${
          client.fit === "cover" ? "rounded-full object-cover" : "object-contain"
        }`}
        style={{ objectPosition: client.position ?? "center" }}
      />
    ) : (
      <span className="flex w-[82%] flex-col items-center text-center leading-none">
        <span className="text-sm font-extrabold text-foreground md:text-base">
          {client.fallbackTop}
        </span>
        <span className="mt-1.5 text-[7px] font-semibold text-muted-foreground md:text-[8px]">
          {client.fallbackBottom}
        </span>
      </span>
    )}
  </span>
);

const ClientLogos = () => {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <section
      aria-label={en ? "Our clients" : "Naši korisnici"}
      className="overflow-hidden border-b border-border/40 py-12 md:py-16"
    >
      <div className="container px-4 mb-8 text-center">
        <h2 className="font-semibold text-xl md:text-2xl tracking-tight text-foreground">
          {en ? "Our clients" : "Naši korisnici"}
        </h2>
        <p className="mt-1 text-sm md:text-base text-muted-foreground">
          {en ? "Businesses using our solutions" : "Tvrtke koje već koriste naša rješenja"}
        </p>
      </div>

      <div className="container px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CLIENTS.map(client => <LogoTile key={client.name} client={client} />)}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
