/** Farmveta logotipas: stogo ženklas + žodinis ženklas. */
export default function Logo({ size = "sm" }: { size?: "sm" | "lg" }) {
  const lg = size === "lg";
  return (
    <span className={`inline-flex items-center ${lg ? "gap-3.5" : "gap-2.5"}`}>
      <svg
        className="logo-mark shrink-0"
        viewBox="0 0 40 32"
        width={lg ? 62 : 34}
        height={lg ? 50 : 27}
        aria-hidden="true"
      >
        <path style={{ ["--i" as string]: 0 }} d="M3 29 20 16l17 13" fill="none" stroke="#f48120" strokeWidth="5" strokeLinejoin="miter" />
        <path style={{ ["--i" as string]: 1 }} d="M3 19 20 6l17 13" fill="none" stroke="#fcb813" strokeWidth="5" strokeLinejoin="miter" />
        <path style={{ ["--i" as string]: 2 }} d="M27 2h5v8.5l-5-3.8Z" fill="#f48120" />
      </svg>
      <span className="logo-word flex flex-col leading-none text-white">
        <span className={`font-head font-semibold tracking-[0.04em] ${lg ? "text-[38px]" : "text-[22px]"}`}>FARMVETA</span>
        <span
          className={`font-sans font-medium uppercase text-white/85 ${lg ? "mt-1.5 text-[11px] tracking-[0.42em]" : "mt-[3px] text-[7px] tracking-[0.36em]"}`}
        >
          Stogų dengimas
        </span>
      </span>
    </span>
  );
}
