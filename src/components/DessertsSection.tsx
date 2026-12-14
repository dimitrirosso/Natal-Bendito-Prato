import { MessageCircle } from 'lucide-react';
import {
  DESSERTS,
  DESSERTS_PRICE_DISPLAY,
  buildWhatsAppUrl,
} from '../data/christmasMenu';

export function DessertsSection() {
  return (
    <section
      id="sobremesas"
      className="scroll-mt-16 py-16 sm:py-20 bg-[#193C2D] text-[#F7F0E5]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-[#C5A36A]/30">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#C5A36A] mb-2.5">
              03. Para Finalizar a Mesa
            </p>
            <h2 className="font-serif text-3xl sm:text-[2.4rem] lg:text-[2.75rem] leading-[1.12] font-semibold text-[#FFFFFF]">
              Sobremesas
            </h2>
          </div>

          <p className="text-base sm:text-lg font-bold text-[#C5A36A] tabular-nums lg:text-right">
            {DESSERTS_PRICE_DISPLAY} cada — vendidos à parte
          </p>
        </div>

        {/* Compact traditional two-column dessert menu list */}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-14">
          {DESSERTS.map((dessert) => (
            <li
              key={dessert.id}
              className="flex items-baseline justify-between gap-4 py-3.5 border-b border-[#C5A36A]/20"
            >
              <span className="font-serif text-lg sm:text-xl font-medium text-[#FFFFFF]">
                {dessert.name}
              </span>
              <span className="text-[15px] sm:text-base font-bold text-[#C5A36A] tabular-nums whitespace-nowrap shrink-0">
                {dessert.priceDisplay}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm sm:text-[15px] text-[#F7F0E5]/85">
            Todas as sobremesas acima são vendidas à parte por{' '}
            <span className="font-semibold text-[#C5A36A] tabular-nums">
              {DESSERTS_PRICE_DISPLAY} cada
            </span>
            .
          </p>
          <a
            href={buildWhatsAppUrl('Sobremesas (R$ 105,00 cada)')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[13px] sm:text-sm font-bold uppercase tracking-[0.08em] bg-[#C5A36A] text-[#112A1F] hover:bg-[#d4b680] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36A]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Encomendar sobremesas pelo WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
