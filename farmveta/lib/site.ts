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

export const services: { title: string; short: string; icon: ServiceIcon }[] = [
  { title: "Stogų dengimas", short: "Čerpės, skarda, bituminė danga.", icon: "roof" },
  { title: "Stogų renovacija", short: "Dangos keitimas ir šiltinimas.", icon: "renovation" },
  { title: "Skardinimo darbai", short: "Kraigai, vėjalentės, parapetai.", icon: "flashing" },
  { title: "Lietaus nuvedimo sistemos", short: "Latakai ir lietvamzdžiai.", icon: "gutter" },
];

export const steps = [
  { title: "Skambutis", text: "Aptariame stogą telefonu." },
  { title: "Apžiūra", text: "Išmatuojame ir pateikiame sąmatą." },
  { title: "Darbai", text: "Dirba mūsų komanda, sutartu laiku." },
  { title: "Garantija", text: "Atsakome ir po darbų." },
];

export const reasons = [
  { title: "Sava komanda", text: "Be subrangovų." },
  { title: "Aiški sąmata", text: "Kaina ir terminai iš anksto." },
  { title: "Garantija", text: "Atsakome ir po darbų." },
  { title: "Vietiniai", text: "Gargždai ir visa Vakarų Lietuva." },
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
    text: "Stačiasiūlė skarda ir latakai.",
    src: "/img/projektas-1.jpg",
  },
  {
    title: "Čerpių stogo renovacija",
    location: "Klaipėda",
    meta: "Klaipėda · Renovacija",
    text: "Nauja keraminių čerpių danga.",
    src: "/img/projektas-2.jpg",
  },
  {
    title: "Šlaitinis kotedžo stogas",
    location: "Palanga",
    meta: "Palanga · Naujas stogas",
    text: "Sudėtingas stogas su stoglangiais.",
    src: "/img/projektas-3.jpg",
  },
  {
    title: "Sodybos stogas",
    location: "Plungė",
    meta: "Plungė · Bituminė danga",
    text: "Bituminės čerpelės ir vėjalentės.",
    src: "/img/projektas-4.jpg",
  },
  {
    title: "Namo stogo dengimas",
    location: "Kretinga",
    meta: "Kretinga · Čerpių danga",
    text: "Molio čerpės ir kaminų skarda.",
    src: "/img/projektas-5.jpg",
  },
  {
    title: "Skardinis sodo namelio stogas",
    location: "Klaipėdos r.",
    meta: "Klaipėdos r. · Skardinimas",
    text: "Skardinė danga, paslėptas tvirtinimas.",
    src: "/img/projektas-6.jpg",
  },
];
