import { ArrowDown, MessageCircle } from 'lucide-react';
import { CAMPAIGN_INFO, HERO_IMAGE, buildWhatsAppUrl } from '../data/christmasMenu';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative bg-[#682B30] text-[#F7F0E5] overflow-hidden"
    >
      {/* Background photographic protagonist */}
      <div className="relative min-h-[580px] lg:min-h-[700px] flex items-center">
        <div className="absolute inset-0">
          <ResilientImage
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            fallbackTitle={CAMPAIGN_INFO.brandName}
            priority
            className="w-full h-full object-cover object-center"
          />
          {/* Measured wine-red contrast scrim ensuring >4.5:1 text legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#682B30]/94 via-[#762D32]/82 to-[#682B30]/42"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#531F23]/88 via-transparent to-[#531F23]/35"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            {/* Unboxed campaign deadline marker */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#C5A36A] mb-7">
              <div className="flex items-center gap-x-3">
                <span>{CAMPAIGN_INFO.brandName}</span>
                <span aria-hidden="true">·</span>
                <span>{CAMPAIGN_INFO.city}</span>
              </div>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="text-[#FFFFFF] font-bold">
                Encomendas até {CAMPAIGN_INFO.orderDeadline}
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.35rem,4.8vw,4.25rem)] leading-[1.08] font-semibold tracking-tight text-[#FFFFFF] mb-7">
              Um Natal ainda mais especial começa à mesa.
            </h1>

            <p className="text-base sm:text-xl leading-relaxed text-[#F7F0E5]/95 max-w-xl mb-11">
              Reúna quem você ama e celebre com uma ceia preparada para transformar
              momentos especiais em boas lembranças.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href="#ceias"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-[15px] font-bold uppercase tracking-[0.08em] bg-[#F7F0E5] text-[#682B30] hover:bg-[#FFFFFF] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36A]"
              >
                <span>Conheça nossas ceias</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-[15px] font-bold uppercase tracking-[0.08em] border-2 border-[#C5A36A]/85 text-[#FFFFFF] hover:bg-[#FFFFFF]/12 transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36A]"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A36A]" aria-hidden="true" />
                <span>Encomendar pelo WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle architectural campaign ribbon at base of hero */}
      <div className="relative z-10 border-t border-[#C5A36A]/30 bg-[#531F23]/95">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs sm:text-sm text-[#F7F0E5]/90">
          <p className="tracking-wide">
            Kits de ceia, pratos individuais e sobremesas · Retirada dia {CAMPAIGN_INFO.pickupDate} {CAMPAIGN_INFO.pickupDeadlineTime} na {CAMPAIGN_INFO.pickupAddress}
          </p>
          <p className="text-[#C5A36A] font-medium shrink-0">
            Imagens ilustrativas
          </p>
        </div>
      </div>
    </section>
  );
}
