import {
  company,
  defaultWhatsAppMessage,
  getWhatsAppUrl,
  navLinks,
  services,
  type ServiceId,
} from "../config/site";
import { Brand } from "./Brand";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface FooterProps {
  onSelectService: (id: ServiceId) => void;
}

const linkClass =
  "py-2.5 text-left text-ivory/85 underline-offset-4 hover:text-ivory hover:underline";

export function Footer({ onSelectService }: FooterProps) {
  return (
    <footer className="bg-oil-deep text-ivory">
      <div className="mx-auto max-w-[1320px] px-5 pb-24 pt-16 sm:px-8 lg:px-12 lg:pb-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_0.7fr_1fr]">
          <div>
            <a
              href="#inicio"
              aria-label={`${company.brand}, voltar ao início`}
              className="inline-block"
            >
              <Brand light />
            </a>
          </div>

          <div>
            <h2 className="text-base">Serviços</h2>
            <ul className="mt-4 space-y-2">
              {services.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className={`${linkClass} cursor-pointer`}
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className="text-base">Páginas</h2>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={`${linkClass} inline-block`}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-base">Contato</h2>
            <a
              href={getWhatsAppUrl(defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} mt-4 inline-flex items-center gap-2.5`}
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              {company.phoneDisplay}
            </a>
            <p className="mt-2 text-ivory/85">{company.location}</p>
          </div>
        </div>

        <p className="mt-14 border-t hairline-light pt-6 text-sm text-ivory/70">
          © {new Date().getFullYear()} {company.legalName} Fotos ilustrativas.
        </p>
      </div>
    </footer>
  );
}
