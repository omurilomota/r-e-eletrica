import heroWide from "../assets/hero-wide.webp";
import {
  company,
  defaultWhatsAppMessage,
  getWhatsAppUrl,
} from "../config/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Hero() {
  return (
    <section
      id="inicio"
      className="section-anchor flex flex-col bg-oil text-ivory lg:grid lg:min-h-[640px] lg:grid-cols-[46fr_54fr]"
    >
      <div className="relative order-2 h-72 sm:h-96 lg:h-auto">
        <img
          src={heroWide}
          alt="Sala de estar com ar-condicionado split instalado na parede, acima do sofá. Imagem ilustrativa."
          className="absolute inset-0 h-full w-full object-cover object-top"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      <div className="flex flex-col justify-center px-5 py-12 sm:px-8 sm:py-16 lg:py-20 lg:pl-[max(3rem,calc((100vw-1320px)/2+3rem))] lg:pr-14">
        <h1 className="max-w-xl text-[2.125rem] leading-[1.18] sm:text-5xl sm:leading-[1.15] lg:text-[clamp(2.5rem,3.5vw,3.25rem)]">
          Conforto começa com uma instalação bem feita.
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/85">
          Instalação, desinstalação e manutenção de{" "}
          <span className="sm:whitespace-nowrap">ar-condicionado</span> em {company.city}.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={getWhatsAppUrl(defaultWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded bg-ivory px-6 py-4 font-semibold text-oil transition-colors hover:bg-sand"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Solicitar orçamento
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center justify-center rounded border border-ivory/50 px-6 py-4 font-semibold text-ivory transition-colors hover:bg-ivory/10"
          >
            Conhecer serviços
          </a>
        </div>
      </div>
    </section>
  );
}
