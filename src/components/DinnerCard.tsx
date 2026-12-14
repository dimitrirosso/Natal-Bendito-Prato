import { Check, MessageCircle } from 'lucide-react';
import { ChristmasKit, buildKitWhatsAppUrl } from '../data/christmasMenu';
import { ResilientImage } from './ResilientImage';

interface DinnerCardProps {
  kit: ChristmasKit;
}

export function DinnerCard({ kit }: DinnerCardProps) {
  return (
    <article className="group flex flex-col bg-[#FCF9F3] border border-[#193C2D]/14 transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#193C2D]/10">
        <ResilientImage
          src={kit.imageSrc}
          alt={kit.imageAlt}
          fallbackTitle={kit.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <span className="absolute bottom-3 right-3 bg-[#17261E]/75 backdrop-blur-xs px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#F7F0E5]">
          Imagem meramente ilustrativa
        </span>
      </div>

      <div className="flex flex-col flex-1 p-6 sm:p-8">
        {/* Zero-pill unboxed metadata */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em] text-[#762D32] mb-2.5">
          <span>{kit.codeLabel}</span>
          <span aria-hidden="true" className="text-[#C5A36A]">·</span>
          <span className="text-[#193C2D]">{kit.subtitleLabel}</span>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 mb-5 border-b border-[#193C2D]/12">
          <h3 className="font-serif text-2xl sm:text-[1.85rem] font-semibold text-[#193C2D]">
            {kit.codeLabel} — {kit.subtitleLabel}
          </h3>
          <span className="text-xl sm:text-2xl font-bold text-[#762D32] tabular-nums whitespace-nowrap">
            {kit.priceDisplay}
          </span>
        </div>

        <ul className="space-y-2.5 mb-7 flex-1 text-[15px] sm:text-base text-[#17261E]">
          {kit.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 leading-snug">
              <Check
                className="w-4 h-4 mt-1 text-[#762D32] shrink-0"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="pt-2">
          <a
            href={buildKitWhatsAppUrl(kit.name)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Encomendar ${kit.name} pelo WhatsApp`}
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[13px] sm:text-sm font-bold uppercase tracking-[0.08em] bg-[#193C2D] text-[#FFFFFF] hover:bg-[#112A1F] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#762D32]"
          >
            <MessageCircle className="w-4 h-4 text-[#C5A36A]" aria-hidden="true" />
            <span>Encomendar no WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
