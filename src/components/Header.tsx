import { useEffect, useRef, useState } from "react";
import {
  company,
  defaultWhatsAppMessage,
  getWhatsAppUrl,
  navLinks,
} from "../config/site";
import { Brand } from "./Brand";
import { Menu, X } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    firstLinkRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b hairline-light bg-oil text-ivory"
    >
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a
          href="#inicio"
          className="rounded-sm focus-visible:outline-2"
          aria-label="R&E Elétrica — voltar ao início"
        >
          <Brand light />
        </a>

        <nav aria-label="Navegação principal" className="hidden md:block">
          <ul className="flex items-center gap-9">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="py-2 text-[0.9375rem] font-semibold text-ivory underline-offset-8 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={getWhatsAppUrl(defaultWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2.5 rounded border border-ivory/40 px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/10 md:inline-flex"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            <span>Solicitar orçamento</span>
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-ivory/30 text-ivory transition-colors hover:bg-ivory/10 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t hairline-light bg-oil-deep text-ivory md:hidden"
        >
          <nav aria-label="Navegação mobile" className="px-5 py-6 sm:px-8">
            <ul className="flex flex-col divide-y divide-ivory/12">
              {navLinks.map((link, index) => (
                <li key={link.href}>
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-4 text-lg font-semibold"
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={getWhatsAppUrl(defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-6 flex w-full items-center justify-center rounded bg-ivory px-5 py-4 text-base font-semibold text-oil transition-colors hover:bg-sand"
            >
              <span className="inline-flex items-center gap-2.5">
                <WhatsAppIcon className="h-5 w-5" />
                Solicitar orçamento
              </span>
            </a>
            <p className="mt-5 text-sm text-ivory/75">
              WhatsApp · {company.phoneDisplay}
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
