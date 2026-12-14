import { ArrowRight, Users } from 'lucide-react';
import { DinnerId, getDinnersByGuestCapacity } from '../data/christmasMenu';

interface GuestGuideProps {
  selectedId: DinnerId;
  onSelectDinner: (id: DinnerId) => void;
}

export function GuestGuide({ selectedId, onSelectDinner }: GuestGuideProps) {
  const orderedDinners = getDinnersByGuestCapacity();

  return (
    <section
      id="tamanhos"
      className="scroll-mt-16 py-20 sm:py-24 lg:py-28 bg-[#193C2D] text-[#F7F0E5]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14 sm:mb-16">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#C5A36A] mb-3.5">
            04. Uma Ceia Para Cada Família
          </p>
          <h2 className="font-serif text-3xl sm:text-[2.5rem] lg:text-[3rem] leading-[1.12] font-semibold text-[#FFFFFF] mb-5">
            Encontre a ceia perfeita para sua celebração.
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#F7F0E5]/90">
            Compare os rendimentos de cada opção para escolher com segurança de acordo com o número de convidados à mesa.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {orderedDinners.map((dinner) => {
            const isSelected = dinner.id === selectedId;
            return (
              <div
                key={dinner.id}
                className={`flex flex-col justify-between p-6 sm:p-7 border transition-colors duration-200 ${
                  isSelected
                    ? 'bg-[#112A1F] border-[#C5A36A]'
                    : 'bg-[#112A1F]/55 border-[#C5A36A]/25 hover:border-[#C5A36A]/65'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#C5A36A] mb-4">
                    <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Rendimento</span>
                  </div>

                  <p className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#FFFFFF] mb-2">
                    {dinner.servingsLabel}
                  </p>

                  <p className="text-[15px] font-semibold text-[#C5A36A] mb-4">
                    {dinner.name} · {dinner.categoryLabel.split('·')[0].trim()}
                  </p>

                  <dl className="space-y-2.5 py-4 mb-5 border-y border-[#C5A36A]/20 text-[15px]">
                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="text-[#F7F0E5]/75">Peso aprox.</dt>
                      <dd className="font-bold text-[#FFFFFF] tabular-nums">
                        {dinner.approxWeight}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="text-[#F7F0E5]/75">Valor</dt>
                      <dd className="font-bold text-[#C5A36A] tabular-nums">
                        {dinner.priceShortDisplay}
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDinner(dinner.id)}
                  className="inline-flex items-center justify-between w-full pt-1 text-[13px] font-bold uppercase tracking-[0.09em] text-[#F7F0E5] hover:text-[#C5A36A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A36A]"
                >
                  <span>Ver detalhes desta ceia</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
