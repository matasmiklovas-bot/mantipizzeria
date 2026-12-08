import type { ServiceIcon } from "@/lib/site";

type P = { className?: string };
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const PhoneIcon = ({ className }: P) => (
  <svg {...base} className={className} width="16" height="16">
    <path d="M21 16.4v3a1.8 1.8 0 0 1-2 1.8 17.8 17.8 0 0 1-7.8-2.8 17.5 17.5 0 0 1-5.4-5.4A17.8 17.8 0 0 1 3 5.1 1.8 1.8 0 0 1 4.8 3.2h3a1.8 1.8 0 0 1 1.8 1.5c.1.9.4 1.8.7 2.6a1.8 1.8 0 0 1-.4 1.9L8.6 10.5a14.4 14.4 0 0 0 5.4 5.4l1.3-1.3a1.8 1.8 0 0 1 1.9-.4c.8.3 1.7.6 2.6.7a1.8 1.8 0 0 1 1.5 1.8Z" />
  </svg>
);
export const MobileIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="6.5" y="2.5" width="11" height="19" rx="2" />
    <path d="M10.5 18h3" />
  </svg>
);
export const MailIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="3" y="5" width="18" height="14" rx="1.5" />
    <path d="m3.5 6 8.5 7 8.5-7" />
  </svg>
);
export const PinIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M19 10c0 5.5-7 11-7 11s-7-5.5-7-11a7 7 0 0 1 14 0Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const ClockIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const CaretIcon = ({ className = "caret" }: P) => (
  <svg {...base} className={className} width="12" height="12" strokeWidth={2}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const serviceIcons: Record<ServiceIcon, JSX.Element> = {
  // Šlaitinis stogas su kaminu
  roof: (
    <>
      <path d="M2.5 12 12 4.5l9.5 7.5" />
      <path d="M16 7.6V4.5h2.6v5.2" />
      <path d="M5 10.2V20h14v-9.8" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  // Stogas su atnaujinimo rodyklėmis
  renovation: (
    <>
      <path d="M2.5 11.5 12 4l9.5 7.5" />
      <path d="M15.5 14.5a3.8 3.8 0 0 1-6.7 1.2" />
      <path d="M8.5 13.5a3.8 3.8 0 0 1 6.7-1.2" />
      <path d="M15.4 10.5v2h-2" />
      <path d="M8.6 17.5v-2h2" />
    </>
  ),
  // Kraigo skarda ir lankstiniai
  flashing: (
    <>
      <path d="M3 13 12 5l9 8" />
      <path d="M3 17.5 12 9.5l9 8" />
      <path d="M7.5 15.2V20M16.5 15.2V20" />
    </>
  ),
  // Latakas ir lietvamzdis
  gutter: (
    <>
      <path d="M3 5h18v2.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z" />
      <path d="M16 10.5V19a2 2 0 0 0 2 2h2" />
      <path d="M8 14v1.5M11 16v1.5M8 19v1" />
    </>
  ),
};

export const ServiceGlyph = ({ name, className }: { name: ServiceIcon; className?: string }) => (
  <svg {...base} className={className}>
    {serviceIcons[name]}
  </svg>
);
