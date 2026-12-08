// Visi įmonės duomenys vienoje vietoje.
// TODO: pakeiskite pažymėtas vietas (el. paštas, įm. kodas, patirties metai).

export const site = {
  name: "UAB „Farmveta“",
  brand: "FARMVETA",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://farmveta.vercel.app",
  phone: "+370 698 10615",
  phoneHref: "tel:+37069810615",
  email: "info@farmveta.lt", // TODO: tikslus el. pašto adresas
  companyCode: "000000000", // TODO: įmonės kodas
  experienceYears: 10, // TODO: tikslus patirties metų skaičius
  address: {
    street: "Statybininkų g. 4",
    city: "Gargždai",
    postalCode: "LT-96001", // TODO: patikslinti pašto kodą
    region: "Klaipėdos r.",
    country: "LT",
  },
  hours: "I–V 8:00–17:00",
  geo: { lat: 55.7128, lng: 21.4019 },
  mapsEmbed: "https://maps.google.com/maps?q=Statybinink%C5%B3%20g.%204%2C%20Garg%C5%BEdai&z=15&output=embed",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Statybinink%C5%B3+g.+4,+Garg%C5%BEdai",
  cities: ["Gargždai", "Klaipėda", "Kretinga", "Palanga", "Plungė"],
};

export const nav = [
  { label: "Paslaugos", href: "#paslaugos" },
  { label: "Kaip dirbame", href: "#kaip-dirbame" },
  { label: "Projektai", href: "#projektai" },
  { label: "Apie", href: "#apie" },
  { label: "Kontaktai", href: "#kontaktai" },
];

export type ServiceIcon = "roof" | "renovation" | "flashing" | "gutter";

export const services: { title: string; short: string; text: string; icon: ServiceIcon }[] = [
  {
    title: "Stogų dengimas",
    short: "Čerpės, skarda, bituminės dangos",
    text: "Naujų stogų dengimas čerpėmis, skarda ir bituminėmis dangomis – nuo konstrukcijos iki kraigo.",
    icon: "roof",
  },
  {
    title: "Stogų renovacija",
    short: "Dangos keitimas ir šiltinimas",
    text: "Senos dangos keitimas, šiltinimas ir konstrukcijų sutvirtinimas.",
    icon: "renovation",
  },
  {
    title: "Skardinimo darbai",
    short: "Kraigai, vėjalentės, parapetai",
    text: "Kraigų, vėjalenčių, parapetų ir palangių skardinimas pagal matmenis.",
    icon: "flashing",
  },
  {
    title: "Lietaus nuvedimo sistemos",
    short: "Latakai ir lietvamzdžiai",
    text: "Latakų ir lietvamzdžių montavimas, apsaugantis fasadą ir pamatus.",
    icon: "gutter",
  },
];

export const steps = [
  { title: "Užklausa", text: "Paskambinkite arba užpildykite formą – aptarsime objektą ir darbus." },
  { title: "Apžiūra ir sąmata", text: "Atvykstame į objektą, įvertiname būklę ir pateikiame aiškią sąmatą su terminais." },
  { title: "Darbai", text: "Dirbame su patikrintomis medžiagomis, laikomės terminų ir paliekame tvarką." },
  { title: "Garantija", text: "Atliktiems darbams suteikiame garantiją ir liekame pasiekiami po darbų." },
];

// Nuotraukos – /public/img (Unsplash licencija). Pakeiskite tikromis projektų nuotraukomis.
export const images = {
  hero: "/img/hero.jpg",
  about: "/img/apie.jpg",
  og: "/img/og.jpg",
};

export const projects = [
  {
    title: "Gyvenamojo namo stogas",
    location: "Gargždai",
    meta: "Gargždai · Skardinė danga",
    text: "Stačiasiūlė skardinė danga, skardinimo darbai ir lietaus nuvedimo sistema.",
    src: "/img/projektas-1.jpg",
  },
  {
    title: "Čerpių stogo renovacija",
    location: "Klaipėda",
    meta: "Klaipėda · Renovacija",
    text: "Senos dangos demontavimas, papildomas šiltinimas ir nauja keraminių čerpių danga.",
    src: "/img/projektas-2.jpg",
  },
  {
    title: "Šlaitinis kotedžo stogas",
    location: "Palanga",
    meta: "Palanga · Naujas stogas",
    text: "Sudėtingos formos stogas su stoglangiais ir frontonų skardinimu.",
    src: "/img/projektas-3.jpg",
  },
  {
    title: "Sodybos stogas",
    location: "Plungė",
    meta: "Plungė · Bituminė danga",
    text: "Bituminių čerpelių danga, kraigo ventiliacija ir vėjalenčių apdaila.",
    src: "/img/projektas-4.jpg",
  },
  {
    title: "Namo stogo dengimas",
    location: "Kretinga",
    meta: "Kretinga · Čerpių danga",
    text: "Molio čerpių danga, kaminų apskardinimas ir latakų sistema.",
    src: "/img/projektas-5.jpg",
  },
  {
    title: "Skardinis sodo namelio stogas",
    location: "Klaipėdos r.",
    meta: "Klaipėdos r. · Skardinimas",
    text: "Lengva skardinė danga su paslėptomis tvirtinimo detalėmis.",
    src: "/img/projektas-6.jpg",
  },
];
