import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CAMPAIGN_INFO, HERO_IMAGE } from '../data/christmasMenu';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative bg-[#193C2D] text-[#F7F0E5] overflow-hidden"
    >
      {/* Background photographic protagonist */}
      <div className="relative min-h-[560px] lg:min-h-[680px] flex items-center">
        <div className="absolute inset-0">
          <ResilientImage
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            fallbackTitle={CAMPAIGN_INFO.brandName}
            priority
            className="w-full h-full object-cover object-center"
          />
          {/* Measured contrast scrim ensuring >4.5:1 text legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#112A1F]/92 via-[#112A1F]/76 to-[#112A1F]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#112A1F]/80 via-transparent to-[#112A1F]/30"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            {/* Unboxed campaign deadline marker */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-[#C5A36A] mb-6">
              <div className="flex items-center gap-x-3">
                <span>{CAMPAIGN_INFO.brandName}</span>
                <span aria-hidden="true">·</span>
                <span>{CAMPAIGN_INFO.city}</span>
              </div>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="text-[#F7F0E5] font-semibold">
                Encomendas até {CAMPAIGN_INFO.orderDeadline}
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.1] font-medium tracking-tight text-[#FFFFFF] mb-6">
              Um Natal ainda mais especial começa à mesa.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#F7F0E5]/90 max-w-xl mb-10">
              Reúna quem você ama e celebre com uma ceia preparada para transformar
              momentos especiais em boas lembranças.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href="#ceias"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.09em] bg-[#762D32] text-[#FFFFFF] hover:bg-[#5E2226] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36A]"
              >
                <span>Conheça nossas ceias</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={CAMPAIGN_INFO.orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.09em] border border-[#C5A36A]/70 text-[#F7F0E5] hover:bg-[#F7F0E5]/10 transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36A]"
              >
                <span>Faça sua encomenda</span>
                <ArrowUpRight className="w-4 h-4 text-[#C5A36A]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle architectural campaign ribbon at base of hero */}
      <div className="relative z-10 border-t border-[#C5A36A]/25 bg-[#112A1F]/95">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#F7F0E5]/80">
          <p className="tracking-wide">
            Quatro opções exclusivas para receber de 4 a 15 pessoas · Retirada na Rua Venâncio Aires, 946 ou tele-entrega
          </p>
          <p className="text-[#C5A36A]/90 shrink-0">
            Imagens ilustrativas
          </p>
        </div>
      </div>
    </section>
  );
}
