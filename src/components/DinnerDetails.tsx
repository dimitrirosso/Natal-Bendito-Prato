import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  CAMPAIGN_INFO,
  CHRISTMAS_DINNERS,
  DinnerId,
  buildWhatsAppUrl,
  getDinnerById,
} from '../data/christmasMenu';
import { ResilientImage } from './ResilientImage';

interface DinnerDetailsProps {
  selectedId: DinnerId;
  onSelectDinner: (id: DinnerId) => void;
}

export function DinnerDetails({ selectedId, onSelectDinner }: DinnerDetailsProps) {
  const dinner = getDinnerById(selectedId);

  return (
    <section id="detalhes" className="scroll-mt-16 py-20 sm:py-24 lg:py-28 bg-[#F7F0E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#762D32] mb-3">
              03. Conheça Cada Detalhe
            </p>
            <h2 className="font-serif text-3xl sm:text-[2.5rem] lg:text-[3rem] leading-[1.12] font-semibold text-[#193C2D]">
              Composição completa de cada ceia.
            </h2>
          </div>
          <p className="text-[15px] sm:text-base text-[#634536] max-w-md leading-relaxed">
            Selecione uma das quatro opções abaixo para conferir cada prato e seu peso aproximado.
          </p>
        </div>

        {/* Accessible editorial tab bar */}
        <div
          role="tablist"
          aria-label="Selecionar ceia para ver composição"
          className="flex flex-wrap gap-2.5 pb-6 mb-10 border-b border-[#193C2D]/15"
        >
          {CHRISTMAS_DINNERS.map((option) => {
            const isActive = option.id === dinner.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                id={`tab-${option.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${option.id}`}
                onClick={() => onSelectDinner(option.id)}
                className={`px-5 py-3.5 text-sm font-bold tracking-wide transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#762D32] ${
                  isActive
                    ? 'bg-[#193C2D] text-[#FFFFFF]'
                    : 'bg-[#FCF9F3] text-[#634536] border border-[#193C2D]/15 hover:text-[#193C2D] hover:border-[#193C2D]/35'
                }`}
              >
                {option.name}
              </button>
            );
          })}
        </div>

        {/* Editorial Menu Dossier */}
        <div
          id={`panel-${dinner.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${dinner.id}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left column: Sticky editorial photo + key summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#FCF9F3] border border-[#193C2D]/14">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#193C2D]/10">
              <ResilientImage
                src={dinner.imageSrc}
                alt={dinner.imageAlt}
                fallbackTitle={dinner.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.13em] text-[#762D32] mb-2">
                {dinner.categoryLabel}
              </p>
              <h3 className="font-serif text-3xl sm:text-[2rem] font-semibold text-[#193C2D] mb-4">
                {dinner.name}
              </h3>

              <dl className="grid grid-cols-2 gap-y-4 gap-x-6 py-5 border-y border-[#193C2D]/12 mb-6">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#634536] mb-1">
                    Rendimento
                  </dt>
                  <dd className="text-base sm:text-[1.0625rem] font-bold text-[#193C2D]">
                    Serve {dinner.servingsLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#634536] mb-1">
                    Peso aproximado
                  </dt>
                  <dd className="text-base sm:text-[1.0625rem] font-bold text-[#193C2D] tabular-nums">
                    {dinner.approxWeight}
                  </dd>
                </div>
                <div className="col-span-2 pt-2 border-t border-[#193C2D]/10">
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#634536] mb-1">
                    Investimento
                  </dt>
                  <dd className="text-xl sm:text-2xl font-bold text-[#762D32] tabular-nums">
                    {dinner.priceDisplay}
                  </dd>
                </div>
              </dl>

              {dinner.weightNote && (
                <p className="text-[13px] leading-relaxed text-[#634536] mb-6">
                  {dinner.weightNote}
                </p>
              )}

              <div className="flex flex-col gap-3">
                <a
                  href={CAMPAIGN_INFO.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 text-[13px] sm:text-sm font-bold uppercase tracking-[0.09em] bg-[#762D32] text-[#FFFFFF] hover:bg-[#5E2226] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#762D32]"
                >
                  <span>Encomendar pelo site</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={buildWhatsAppUrl(dinner.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 text-[13px] sm:text-sm font-bold uppercase tracking-[0.09em] border border-[#193C2D]/30 text-[#193C2D] hover:bg-[#193C2D]/5 transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#193C2D]"
                >
                  <MessageCircle className="w-4 h-4 text-[#193C2D]" aria-hidden="true" />
                  <span>Tirar dúvidas no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Editorial menu list */}
          <div className="lg:col-span-7 bg-[#FCF9F3] border border-[#193C2D]/14 p-6 sm:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-6 border-b border-[#193C2D]/15">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#634536] mb-1">
                  Cardápio Detalhado
                </p>
                <h4 className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-[#193C2D]">
                  Itens incluídos na {dinner.name}
                </h4>
              </div>
              <span className="text-sm sm:text-[15px] font-bold text-[#762D32]">
                Rendimento: {dinner.servingsLabel}
              </span>
            </div>

            <ol className="divide-y divide-[#193C2D]/12">
              {dinner.items.map((item, idx) => (
                <li key={item.name} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 mb-2">
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs sm:text-sm font-bold text-[#C5A36A] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <h5 className="font-serif text-lg sm:text-[1.35rem] font-semibold text-[#193C2D]">
                        {item.name}
                      </h5>
                    </div>

                    {item.weightOrPortion && (
                      <span className="text-sm sm:text-base font-bold text-[#762D32] tabular-nums shrink-0 pl-7 sm:pl-0">
                        {item.weightOrPortion}
                      </span>
                    )}
                  </div>

                  {item.details && item.details.length > 0 && (
                    <ul className="pl-7 mt-2 space-y-1.5 text-[15px] leading-relaxed text-[#634536]">
                      {item.details.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  )}

                  {item.note && (
                    <p className="pl-7 mt-2 text-[13px] text-[#634536]/90 italic">
                      {item.note}
                    </p>
                  )}
                </li>
              ))}
            </ol>

            <p className="mt-8 pt-6 border-t border-[#193C2D]/12 text-[13px] text-[#634536]">
              {CAMPAIGN_INFO.illustrativeNote} Encomendas realizadas até {CAMPAIGN_INFO.orderDeadline}, sujeitas à disponibilidade de estoque.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
