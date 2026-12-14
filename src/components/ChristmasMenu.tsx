import { CHRISTMAS_DINNERS, DinnerId } from '../data/christmasMenu';
import { DinnerCard } from './DinnerCard';

interface ChristmasMenuProps {
  onInspectDinner: (id: DinnerId) => void;
}

export function ChristmasMenu({ onInspectDinner }: ChristmasMenuProps) {
  return (
    <section id="ceias" className="scroll-mt-16 py-20 sm:py-24 lg:py-28 bg-[#F7F0E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14 sm:mb-16">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#762D32] mb-3.5">
            01. Cardápio de Natal
          </p>
          <h2 className="font-serif text-3xl sm:text-[2.5rem] lg:text-[3rem] leading-[1.12] font-semibold text-[#193C2D] mb-5">
            O sabor de um Natal inesquecível.
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#634536]">
            Preparamos opções especiais para tornar sua celebração ainda mais saborosa.
            Escolha a ceia ideal para reunir sua família e aproveitar cada momento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {CHRISTMAS_DINNERS.map((dinner) => (
            <DinnerCard
              key={dinner.id}
              dinner={dinner}
              onInspect={onInspectDinner}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
