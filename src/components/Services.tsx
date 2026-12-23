import desinstalacao from "../assets/servico-desinstalacao.webp";
import instalacao from "../assets/servico-instalacao.webp";
import manutencao from "../assets/servico-manutencao.webp";
import { services, type ServiceId } from "../config/site";

interface ServicesProps {
  onSelectService: (id: ServiceId) => void;
}

/** Fotos de banco de imagens. Trocar por fotos reais da R&E quando houver. */
const photos: Record<ServiceId, { src: string; alt: string }> = {
  instalacao: {
    src: instalacao,
    alt: "Unidade externa de ar-condicionado fixada na parede com suportes metálicos.",
  },
  desinstalacao: {
    src: desinstalacao,
    alt: "Técnico usando parafusadeira em um equipamento de climatização aberto.",
  },
  manutencao: {
    src: manutencao,
    alt: "Mãos de um técnico segurando manômetros ligados a um equipamento de climatização.",
  },
};

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="servicos" className="section-anchor bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <h2 className="text-3xl leading-tight sm:text-4xl">Serviços</h2>

        <ul className="mt-10 space-y-14 lg:mt-14 lg:space-y-20">
          {services.map((service) => (
            <li
              key={service.id}
              className="grid gap-7 md:grid-cols-2 md:items-center md:gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20"
            >
              <img
                src={photos[service.id].src}
                alt={photos[service.id].alt}
                width={1200}
                height={800}
                loading="lazy"
                className="aspect-[3/2] w-full rounded object-cover"
              />
              <div>
                <h3 className="text-2xl leading-snug lg:text-[1.75rem]">
                  {service.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted lg:text-lg">
                  {service.description}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  aria-label={`Pedir orçamento: ${service.title}`}
                  className="mt-7 rounded bg-oil px-6 py-3.5 font-semibold text-ivory transition-colors hover:bg-oil-soft"
                >
                  Pedir orçamento
                </button>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-sm text-muted">Fotos ilustrativas.</p>
      </div>
    </section>
  );
}
