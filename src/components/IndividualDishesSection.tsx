import { MessageCircle } from 'lucide-react';
import {
  DishCategory,
  INDIVIDUAL_DISHES,
  buildDishesWhatsAppUrl,
} from '../data/christmasMenu';

const LEFT_COLUMN_CATEGORIES: { key: DishCategory; title: string }[] = [
  { key: 'Acompanhamentos e massas', title: 'Acompanhamentos e massas' },
];

const RIGHT_COLUMN_CATEGORIES: { key: DishCategory; title: string }[] = [
  { key: 'Saladas', title: 'Saladas' },
  { key: 'Carnes', title: 'Carnes' },
];

function DishCategoryBlock({
  categoryKey,
  title,
}: {
  categoryKey: DishCategory;
  title: string;
}) {
  const dishes = INDIVIDUAL_DISHES.filter(
    (dish) => dish.category === categoryKey,
  );

  return (
    <div data-category={categoryKey}>
      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#193C2D] pb-3 mb-1 border-b border-[#762D32]/35">
        {title}
      </h3>

      <ul className="divide-y divide-[#193C2D]/12">
        {dishes.map((dish) => {
          const labelWithPortion = dish.portion
            ? `${dish.name} (${dish.portion})`
            : dish.name;

          return (
            <li
              key={dish.id}
              className="flex items-baseline justify-between gap-4 py-3.5"
            >
              <span className="text-[15px] sm:text-base font-medium text-[#17261E] leading-snug">
                {dish.name}
                {dish.portion && (
                  <span className="text-[#634536] font-normal">
                    {' '}
                    ({dish.portion})
                  </span>
                )}
              </span>

              {dish.isConsultPrice ? (
                <a
                  href={buildDishesWhatsAppUrl(labelWithPortion)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-[15px] font-semibold text-[#762D32] underline underline-offset-4 hover:text-[#193C2D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#762D32]"
                >
                  {dish.priceDisplay}
                </a>
              ) : (
                <span className="text-[15px] sm:text-base font-bold text-[#762D32] tabular-nums whitespace-nowrap shrink-0">
                  {dish.priceDisplay}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function IndividualDishesSection() {
  return (
    <section
      id="pratos"
      className="scroll-mt-16 py-16 sm:py-20 bg-[#FCF9F3] border-y border-[#193C2D]/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-[#193C2D]/15">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#762D32] mb-2.5">
              02. Cardápio À Parte
            </p>
            <h2 className="font-serif text-3xl sm:text-[2.4rem] lg:text-[2.75rem] leading-[1.12] font-semibold text-[#193C2D]">
              Pratos Individuais
            </h2>
          </div>

          <p className="text-[15px] sm:text-base text-[#634536] max-w-md leading-relaxed">
            Opções preparadas à parte para complementar a sua ceia ou montar a mesa ao seu estilo.
          </p>
        </div>

        {/* Classic restaurant-style two-column menu sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-10 items-start">
          <div className="space-y-10">
            {LEFT_COLUMN_CATEGORIES.map((section) => (
              <DishCategoryBlock
                key={section.key}
                categoryKey={section.key}
                title={section.title}
              />
            ))}
          </div>

          <div className="space-y-10">
            {RIGHT_COLUMN_CATEGORIES.map((section) => (
              <DishCategoryBlock
                key={section.key}
                categoryKey={section.key}
                title={section.title}
              />
            ))}
          </div>
        </div>

        <div className="mt-10 pt-7 border-t border-[#193C2D]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm sm:text-[15px] text-[#634536]">
            Monte sua seleção de pratos individuais e faça seu pedido diretamente pelo atendimento.
          </p>
          <a
            href={buildDishesWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[13px] sm:text-sm font-bold uppercase tracking-[0.08em] bg-[#193C2D] text-[#FFFFFF] hover:bg-[#112A1F] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#762D32]"
          >
            <MessageCircle className="w-4 h-4 text-[#C5A36A]" aria-hidden="true" />
            <span>Encomendar pratos pelo WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
