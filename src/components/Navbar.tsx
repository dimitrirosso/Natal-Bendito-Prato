import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CAMPAIGN_INFO } from '../data/christmasMenu';

const NAV_LINKS = [
  { href: '#ceias', label: 'Ceias' },
  { href: '#kits', label: 'Kits' },
  { href: '#detalhes', label: 'Detalhes' },
  { href: '#tamanhos', label: 'Tamanhos' },
  { href: '#encomendas', label: 'Encomendas' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F0E5]/95 backdrop-blur-md border-b border-[#193C2D]/12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          className="font-serif text-xl sm:text-[1.35rem] font-bold tracking-tight text-[#193C2D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#762D32]"
        >
          {CAMPAIGN_INFO.brandName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-[#634536] hover:text-[#193C2D] transition-colors duration-200 underline-offset-6 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#762D32]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={CAMPAIGN_INFO.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-bold uppercase tracking-[0.08em] bg-[#193C2D] text-[#FFFFFF] hover:bg-[#112A1F] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#762D32]"
          >
            Encomendar
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#193C2D] hover:bg-[#193C2D]/5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#762D32]"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-[#193C2D]/12 bg-[#FCF9F3] px-4 py-5"
        >
          <nav aria-label="Menu mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 px-2 text-base font-medium text-[#193C2D] border-b border-[#193C2D]/10 hover:text-[#762D32] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={CAMPAIGN_INFO.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center w-full py-3.5 px-5 text-xs font-semibold uppercase tracking-[0.1em] bg-[#762D32] text-[#FFFFFF] hover:bg-[#5E2226] transition-colors"
            >
              Faça sua encomenda
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
