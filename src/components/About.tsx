import { company } from "../config/site";

export function About() {
  return (
    <section id="empresa" className="section-anchor bg-sand py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1320px] gap-6 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:px-12">
        <h2 className="text-3xl leading-tight sm:text-4xl">
          A {company.brand}
        </h2>
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
          <p>
            A {company.brand} trabalha com instalação, desinstalação e
            manutenção de{" "}
            <span className="sm:whitespace-nowrap">ar-condicionado</span> em{" "}
            {company.location}.
          </p>
          <p>
            A empresa também aparece em registros públicos da Prefeitura de{" "}
            {company.city}, em contratações desses mesmos serviços.
          </p>
          <p className="text-base text-muted">
            Razão social: {company.legalName}
          </p>
        </div>
      </div>
    </section>
  );
}
