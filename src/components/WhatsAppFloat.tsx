import { company, defaultWhatsAppMessage, getWhatsAppUrl } from "../config/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl(defaultWhatsAppMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Solicitar orçamento pelo WhatsApp com a ${company.brand}`}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-oil-deep text-ivory shadow-md transition-colors hover:bg-oil-soft sm:bottom-[max(1.75rem,env(safe-area-inset-bottom))] sm:right-7"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
