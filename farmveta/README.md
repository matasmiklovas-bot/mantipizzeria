# Farmveta – one-page svetainė

Next.js 14 (App Router) + Tailwind CSS + framer-motion. Paruošta Vercel deploy.
Dizainas pagal astoga.lt stilių ir struktūrą (tekstai, logotipas ir nuotraukos – savi).

## Paleidimas

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy į Vercel

Vercel projektas: `farmveta`. **Root Directory** turi būti `farmveta` (Settings → Build and Deployment). Produkcijos šaka: `claude/farmveta`.


1. Įkelkite projektą į GitHub repozitoriją.
2. Vercel → **Add New Project** → pasirinkite repozitoriją (nustatymai pagal nutylėjimą).
3. Environment Variables (neprivaloma):
   - `NEXT_PUBLIC_SITE_URL` – pvz. `https://farmveta.lt` (canonical, OG, JSON-LD, sitemap)
   - `NEXT_PUBLIC_FORMSPREE_ID` – Formspree formos ID. Be jo forma atidaro el. pašto programą (mailto).

## Ką pakeisti prieš paleidžiant

Visi duomenys – `lib/site.ts`:

- `email` – el. paštas (dabar placeholder `info@farmveta.lt`)
- `companyCode` – įmonės kodas (dabar `000000000`)
- `experienceYears` – patirties metai (dabar `10`)
- `address.postalCode` – pašto kodas
- `projects` – projektų pavadinimai, vietos ir aprašymai yra pavyzdiniai

## Nuotraukos

`public/img/` – atrinktos Unsplash nuotraukos (Unsplash licencija leidžia naudoti komerciškai, be atributo).
Kai turėsite tikrų objektų nuotraukų – tiesiog pakeiskite failus tais pačiais vardais.

| Failas | Kur naudojama | Unsplash ID |
|---|---|---|
| hero.jpg | Hero fonas | photo-1542718610-a1d656d1884c |
| apie.jpg | „Apie įmonę“ | photo-1635424710928-0544e8512eae |
| projektas-1.jpg | Projektai | photo-1576941089067-2de3c901e126 |
| projektas-2.jpg | Projektai | photo-1430285561322-7808604715df |
| projektas-3.jpg | Projektai | photo-1568605114967-8130f3a36994 |
| projektas-4.jpg | Projektai | photo-1449844908441-8829872d2607 |
| projektas-5.jpg | Projektai | photo-1475855581690-80accde3ae2b |
| projektas-6.jpg | Projektai | photo-1518780664697-55e3ad937233 |
| og.jpg | Socialinių tinklų peržiūra (1200×630) | photo-1542718610-a1d656d1884c |

## Struktūra

```
app/            layout (šriftai Inter + Inter Tight, SEO, JSON-LD), page, robots, sitemap, icon
app/globals.css dizaino sistema: spalvos, nukirsti kampai, mygtukai, sekcijos, animacijos
components/     Header, Hero, Services, Stats (Apie), Process, Projects, CTA, Contact(+Form), Footer
                + Reveal (atsiradimas slenkant), CountUp, MotionProvider, Logo, Icons
lib/site.ts     įmonės duomenys, paslaugos, žingsniai, projektai
```

## Spalvos

Viršuje `app/globals.css` (`:root`) ir `tailwind.config.ts`: `--orange #f48120`, `--amber #fcb813`,
`--ink #1f1b17`, `--bg-alt #f7f4ef`. Akcentą galima pakeisti vienoje vietoje (pvz. į varinę `#c8622a`).
