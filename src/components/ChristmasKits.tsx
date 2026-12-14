import { ArrowRight } from 'lucide-react';
import { CHRISTMAS_KITS, DinnerId } from '../data/christmasMenu';
import { ResilientImage } from './ResilientImage';

interface ChristmasKitsProps {
  onSelectKit: (id: DinnerId) => void;
}

export function ChristmasKits({ onSelectKit }: ChristmasKitsProps) {
  return (
    <section
      id="kits"
      className="scroll-mt-16 py-16 sm:py-20 lg:py-22 bg-[#FCF9F3] border-y border-[#193C2D]/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#762D32] mb-2.5">
              02. Kits de Natal
            </p>
            <h2 className="font-serif text-3xl sm:text-[2.45rem] lg:text-[2.85rem] leading-[1.12] font-semibold text-[#193C2D]">
              Três tamanhos pensados para a sua mesa.
            </h2>
          </div>
          <p className="text-[15px] sm:text-base text-[#634536] max-w-md leading-relaxed">
            Do encontro íntimo às grandes reuniões de família, cada kit reúne carnes,
            acompanhamentos e sobremesa em proporções planejadas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {CHRISTMAS_KITS.map((kit) => {
            const isPremium = kit.id === 'premium';
            const isEspecial = kit.id === 'especial';

            const cardTheme = isPremium
              ? 'bg-[#193C2D] text-[#F7F0E5] border-[#C5A36A]/45'
              : isEspecial
                ? 'bg-[#FFFFFF] text-[#17261E] border-[#762D32]/25'
                : 'bg-[#F7F0E5] text-[#17261E] border-[#193C2D]/15';

            const mutedColor = isPremium ? 'text-[#C5A36A]' : 'text-[#634536]';
            const headingColor = isPremium ? 'text-[#FFFFFF]' : 'text-[#193C2D]';
            const priceColor = isPremium ? 'text-[#C5A36A]' : 'text-[#762D32]';
            const dividerColor = isPremium ? 'border-[#C5A36A]/25' : 'border-[#193C2D]/12';

            return (
              <article
                key={kit.id}
                className={`flex flex-col border transition-transform duration-200 hover:-translate-y-0.5 ${cardTheme}`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#193C2D]/10">
                  <ResilientImage
                    src={kit.imageSrc}
                    alt={kit.imageAlt}
                    fallbackTitle={kit.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex flex-col flex-1 p-6 sm:p-7">
                  {/* Discreet unboxed distinction */}
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em] mb-3">
                    <span className={mutedColor}>{kit.categoryLabel}</span>
                  </div>

                  <h3 className={`font-serif text-2xl sm:text-[1.9rem] font-semibold mb-2.5 ${headingColor}`}>
                    {kit.name}
                  </h3>

                  <p className={`text-xl sm:text-2xl font-bold tabular-nums mb-5 ${priceColor}`}>
                    {kit.priceShortDisplay}
                  </p>

                  {/* Key metrics grid with hairline dividers */}
                  <dl className={`grid grid-cols-2 gap-4 py-4 mb-5 border-y ${dividerColor}`}>
                    <div>
                      <dt className={`text-xs font-semibold uppercase tracking-[0.1em] mb-1 ${mutedColor}`}>
                        Rendimento
                      </dt>
                      <dd className={`text-base sm:text-[1.0625rem] font-bold ${headingColor}`}>
                        {kit.servingsLabel}
                      </dd>
                    </div>
                    <div>
                      <dt className={`text-xs font-semibold uppercase tracking-[0.1em] mb-1 ${mutedColor}`}>
                        Peso total aprox.
                      </dt>
                      <dd className={`text-base sm:text-[1.0625rem] font-bold tabular-nums ${headingColor}`}>
                        {kit.approxWeight}
                      </dd>
                    </div>
                  </dl>

                  <p
                    className={`text-[15px] leading-relaxed mb-6 flex-1 ${
                      isPremium ? 'text-[#F7F0E5]/90' : 'text-[#634536]'
                    }`}
                  >
                    {kit.editorialHighlight}.
                    {kit.weightNote ? ` ${kit.weightNote}` : ''}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectKit(kit.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-[13px] sm:text-sm font-bold uppercase tracking-[0.09em] transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isPremium
                        ? 'bg-[#C5A36A] text-[#112A1F] hover:bg-[#d4b680] focus-visible:outline-[#C5A36A]'
                        : isEspecial
                          ? 'bg-[#762D32] text-[#FFFFFF] hover:bg-[#5E2226] focus-visible:outline-[#762D32]'
                          : 'bg-[#193C2D] text-[#FFFFFF] hover:bg-[#112A1F] focus-visible:outline-[#193C2D]'
                    }`}
                  >
                    <span>Ver composição</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
