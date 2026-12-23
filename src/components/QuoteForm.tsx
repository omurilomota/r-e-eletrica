import { ChevronDown } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import {
  buildQuoteMessage,
  company,
  defaultWhatsAppMessage,
  getWhatsAppUrl,
  services,
  type ServiceId,
} from "../config/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface QuoteFormProps {
  selectedService: ServiceId | "";
  onServiceChange: (value: ServiceId | "") => void;
}

type FieldName = "name" | "service" | "city" | "details";
type FormErrors = Partial<Record<FieldName, string>>;

const steps = [
  "Informe o serviço desejado.",
  "Descreva sua necessidade.",
  "Envie e converse sobre o orçamento pelo WhatsApp.",
];

const fieldClass =
  "w-full rounded border border-transparent bg-white px-4 py-3.5 text-base text-oil placeholder:text-muted";

interface FieldProps {
  name: FieldName;
  label: string;
  error?: string;
  children: ReactNode;
}

function Field({ name, label, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={`quote-${name}`} className="mb-2 block font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p
          id={`quote-${name}-error`}
          className="mt-2 text-sm font-semibold text-copper-light"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function QuoteForm({
  selectedService,
  onServiceChange,
}: QuoteFormProps) {
  const [name, setName] = useState("");
  const [city, setCity] = useState<string>(company.city);
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null);

  function clearFeedback(field: FieldName) {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setWhatsAppUrl(null);
  }

  function fieldProps(field: FieldName) {
    return {
      id: `quote-${field}`,
      name: field,
      required: true,
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `quote-${field}-error` : undefined,
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) nextErrors.name = "Informe seu nome.";
    if (!selectedService) nextErrors.service = "Selecione o tipo de serviço.";
    if (!city.trim()) nextErrors.city = "Informe a cidade.";
    if (!details.trim()) nextErrors.details = "Descreva sua necessidade.";

    setErrors(nextErrors);

    const firstError = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstError) {
      document.getElementById(`quote-${firstError}`)?.focus();
      return;
    }

    const service =
      services.find((item) => item.id === selectedService)?.title ?? "";
    const url = getWhatsAppUrl(
      buildQuoteMessage({ name, service, city, details }),
    );

    setWhatsAppUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="orcamento" className="section-anchor bg-ivory">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:px-12 lg:py-28">
        <div>
          <h2 className="text-3xl leading-tight sm:text-4xl">
            Solicite um orçamento
          </h2>
          <ol className="mt-7 max-w-sm list-decimal space-y-3 pl-5 text-lg leading-relaxed text-muted">
            {steps.map((step) => (
              <li key={step} className="pl-1">
                {step}
              </li>
            ))}
          </ol>

          <p className="mt-10 text-muted">Ou chame direto no WhatsApp:</p>
          <a
            href={getWhatsAppUrl(defaultWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2.5 py-2 text-xl font-bold underline-offset-4 hover:underline"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {company.phoneDisplay}
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-lg bg-oil p-6 text-ivory sm:p-10"
        >
          <Field name="name" label="Nome" error={errors.name}>
            <input
              {...fieldProps("name")}
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                clearFeedback("name");
              }}
              className={fieldClass}
            />
          </Field>

          <div className="grid gap-6 sm:grid-cols-2">
            <Field name="service" label="Tipo de serviço" error={errors.service}>
              <div className="relative">
                <select
                  {...fieldProps("service")}
                  value={selectedService}
                  onChange={(event) => {
                    onServiceChange(event.target.value as ServiceId | "");
                    clearFeedback("service");
                  }}
                  className={`${fieldClass} appearance-none pr-11`}
                >
                  <option value="">Selecione</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.shortTitle}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-oil"
                />
              </div>
            </Field>

            <Field name="city" label="Cidade" error={errors.city}>
              <input
                {...fieldProps("city")}
                type="text"
                autoComplete="address-level2"
                value={city}
                onChange={(event) => {
                  setCity(event.target.value);
                  clearFeedback("city");
                }}
                className={fieldClass}
              />
            </Field>
          </div>

          <Field
            name="details"
            label="Descrição da necessidade"
            error={errors.details}
          >
            <textarea
              {...fieldProps("details")}
              rows={4}
              placeholder="Ex.: instalar um aparelho split no quarto"
              value={details}
              onChange={(event) => {
                setDetails(event.target.value);
                clearFeedback("details");
              }}
              className={`${fieldClass} block resize-y`}
            />
          </Field>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded bg-ivory px-7 py-4 font-semibold text-oil transition-colors hover:bg-sand sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Enviar pelo WhatsApp
          </button>

          <div role="status">
            {whatsAppUrl && (
              <p>
                Se a conversa não abriu,{" "}
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4"
                >
                  abra o WhatsApp por aqui
                </a>
                .
              </p>
            )}
          </div>

          <p className="text-sm text-ivory/75">
            Este site não armazena seus dados.
          </p>
        </form>
      </div>
    </section>
  );
}
