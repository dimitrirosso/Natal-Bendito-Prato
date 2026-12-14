import { CAMPAIGN_INFO, CHRISTMAS_KITS_MENU } from '../data/christmasMenu';
import { DinnerCard } from './DinnerCard';

export function ChristmasMenu() {
  return (
    <section id="ceias" className="scroll-mt-16 py-20 sm:py-24 lg:py-28 bg-[#F7F0E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#762D32] mb-3.5">
              01. Kits de Ceia
            </p>
            <h2 className="font-serif text-3xl sm:text-[2.5rem] lg:text-[3rem] leading-[1.12] font-semibold text-[#193C2D] mb-4">
              Quatro kits preparados para a sua celebração.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#634536]">
              Escolha o kit ideal para a sua mesa neste Natal, com combinações equilibradas e
              encomenda direta pelo WhatsApp até {CAMPAIGN_INFO.orderDeadline}.
            </p>
          </div>
          <p className="text-[13px] text-[#634536] max-w-xs leading-relaxed">
            {CAMPAIGN_INFO.illustrativeNote}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {CHRISTMAS_KITS_MENU.map((kit) => (
            <DinnerCard key={kit.id} kit={kit} />
          ))}
        </div>
      </div>
    </section>
  );
}
