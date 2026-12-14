import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { CAMPAIGN_INFO, CONVERSION_IMAGE, buildWhatsAppUrl } from '../data/christmasMenu';
import { ResilientImage } from './ResilientImage';

export function ConversionSection() {
  return (
    <section className="relative bg-[#112A1F] text-[#F7F0E5] overflow-hidden">
      <div className="relative py-24 sm:py-28 lg:py-32">
        <div className="absolute inset-0">
          <ResilientImage
            src={CONVERSION_IMAGE.src}
            alt={CONVERSION_IMAGE.alt}
            fallbackTitle={CAMPAIGN_INFO.brandName}
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#112A1F]/78"
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#C5A36A] mb-4">
            Encomendas até {CAMPAIGN_INFO.orderDeadline}
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3.25rem] leading-[1.12] font-semibold text-[#FFFFFF] max-w-3xl mx-auto mb-6">
            Não deixe para a última hora. Seu Natal merece uma ceia especial.
          </h2>

          <p className="text-base sm:text-xl leading-relaxed text-[#F7F0E5]/95 max-w-xl mx-auto mb-10">
            Escolha sua ceia e garanta sua encomenda até {CAMPAIGN_INFO.orderDeadline}.
            Celebre com quem você ama e aproveite cada momento.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={CAMPAIGN_INFO.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-[15px] font-bold uppercase tracking-[0.08em] bg-[#762D32] text-[#FFFFFF] hover:bg-[#5E2226] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36A]"
            >
              <span>Escolher minha ceia</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-[15px] font-bold uppercase tracking-[0.08em] border-2 border-[#C5A36A]/80 text-[#FFFFFF] hover:bg-[#F7F0E5]/10 transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36A]"
            >
              <MessageCircle className="w-4 h-4 text-[#C5A36A]" aria-hidden="true" />
              <span>Tirar dúvidas no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
