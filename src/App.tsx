import { useState } from "react";
import { About } from "./components/About";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";

import { QuoteForm } from "./components/QuoteForm";
import { Services } from "./components/Services";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import type { ServiceId } from "./config/site";

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceId | "">("");

  function handleSelectService(id: ServiceId) {
    setSelectedService(id);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document.getElementById("orcamento")?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    window.setTimeout(() => {
      document.getElementById("quote-service")?.focus({ preventScroll: true });
    }, prefersReducedMotion ? 0 : 450);
  }

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-copper focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-oil"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo">
        <Hero />
        <Services onSelectService={handleSelectService} />
        <About />
        <QuoteForm
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
        <FAQ />
      </main>

      <Footer onSelectService={handleSelectService} />
      <WhatsAppFloat />
    </>
  );
}
