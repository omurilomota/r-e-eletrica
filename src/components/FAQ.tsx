import { ChevronDown } from "lucide-react";
import { company } from "../config/site";

const faqs = [
  {
    question: "Quais serviços são oferecidos?",
    answer:
      "Instalação de ar-condicionado, desinstalação de equipamentos e manutenção de ar-condicionado.",
  },
  {
    question: `Onde a ${company.brand} atende?`,
    answer: `Em ${company.location}. Para outras cidades, consulte pelo WhatsApp.`,
  },
  {
    question: "O que devo informar no pedido de orçamento?",
    answer:
      "O serviço desejado, a cidade e uma descrição do que você precisa. Se souber, inclua o modelo do aparelho e o local de instalação.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="section-anchor bg-ivory py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:px-12">
        <h2 className="text-3xl leading-tight sm:text-4xl">
          Perguntas frequentes
        </h2>

        <div className="border-t hairline">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-b hairline">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="max-w-xl pb-6 pr-8 leading-relaxed text-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
