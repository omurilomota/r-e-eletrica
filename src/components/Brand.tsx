import { company } from "../config/site";

/** Marca em texto + símbolo. Substituir pelo logotipo oficial quando a empresa enviar. */
export function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 leading-tight">
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className={`h-9 w-9 shrink-0 ${light ? "text-ivory" : "text-oil"}`}
      >
        <circle
          cx="32"
          cy="32"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray="96 30"
          strokeLinecap="round"
          transform="rotate(-40 32 32)"
        />
        <path d="M35.5 13 23 34h8.5L28 51l13-21h-8.5z" className="fill-copper" />
      </svg>
      <span className="flex flex-col">
        <span
          className={`text-xl font-bold ${light ? "text-ivory" : "text-oil"}`}
        >
          {company.brand}
        </span>
        <span className={`text-xs ${light ? "text-ivory/75" : "text-muted"}`}>
          {company.location}
        </span>
      </span>
    </span>
  );
}
