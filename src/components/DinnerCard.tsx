import { ArrowRight } from 'lucide-react';
import { ChristmasDinner, DinnerId } from '../data/christmasMenu';
import { ResilientImage } from './ResilientImage';

interface DinnerCardProps {
  dinner: ChristmasDinner;
  onInspect: (id: DinnerId) => void;
}

export function DinnerCard({ dinner, onInspect }: DinnerCardProps) {
  return (
    <article className="group flex flex-col bg-[#FCF9F3] border border-[#193C2D]/14 transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#193C2D]/10">
        <ResilientImage
          src={dinner.imageSrc}
          alt={dinner.imageAlt}
          fallbackTitle={dinner.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-col flex-1 p-6 sm:p-8">
        {/* Zero-pill unboxed metadata */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.11em] text-[#634536] mb-3.5">
          <span>{dinner.categoryLabel}</span>
          <span aria-hidden="true" className="text-[#C5A36A]">·</span>
          <span className="text-[#193C2D] font-bold">{dinner.servingsLabel}</span>
          <span aria-hidden="true" className="text-[#C5A36A]">·</span>
          <span className="tabular-nums">Aprox. {dinner.approxWeight}</span>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 mb-4 border-b border-[#193C2D]/12">
          <h3 className="font-serif text-2xl sm:text-[1.875rem] font-semibold text-[#193C2D]">
            {dinner.name}
          </h3>
          <span className="text-lg sm:text-xl font-bold text-[#762D32] tabular-nums whitespace-nowrap">
            {dinner.priceDisplay}
          </span>
        </div>

        <p className="text-[15px] sm:text-base leading-relaxed text-[#634536] mb-7 flex-1">
          {dinner.shortDescription}
        </p>

        <div className="pt-2 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onInspect(dinner.id)}
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.08em] text-[#193C2D] hover:text-[#762D32] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#762D32]"
          >
            <span>Conhecer detalhes</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
