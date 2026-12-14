import {
  CalendarClock,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import {
  CAMPAIGN_INFO,
  ORDERING_RULES,
  buildWhatsAppUrl,
} from '../data/christmasMenu';

export function OrderingInformation() {
  return (
    <section id="encomendas" className="scroll-mt-16 py-20 sm:py-24 lg:py-28 bg-[#F7F0E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#762D32] mb-3.5">
            04. Informações Importantes
          </p>
          <h2 className="font-serif text-3xl sm:text-[2.5rem] lg:text-[3rem] leading-[1.12] font-semibold text-[#193C2D]">
            Como funciona sua encomenda
          </h2>
        </div>

        {/* Highlighted Deadlines Row: Order Limit & Pickup Day/Time */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 items-stretch">
          <div className="bg-[#762D32] text-[#FFFFFF] p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#C5A36A] mb-3">
                <CalendarClock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Prazo para encomendas</span>
              </div>
              <p className="font-serif text-3xl sm:text-[2.25rem] font-semibold text-[#FFFFFF] mb-4">
                Até o dia {CAMPAIGN_INFO.orderDeadline}
              </p>
              <ul className="space-y-2 text-[15px] sm:text-base leading-relaxed text-[#F7F0E5]/95">
                {ORDERING_RULES.deadline.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[#193C2D] text-[#FFFFFF] p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#C5A36A] mb-3">
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Retirada</span>
              </div>
              <p className="font-serif text-2xl sm:text-[1.95rem] leading-tight font-semibold text-[#FFFFFF] mb-4">
                Dia {CAMPAIGN_INFO.pickupDate}{' '}
                <span className="whitespace-nowrap text-[#C5A36A]">
                  · {CAMPAIGN_INFO.pickupDeadlineTime}
                </span>
              </p>
              <ul className="space-y-2 text-[15px] sm:text-base leading-relaxed text-[#F7F0E5]/95 mb-5">
                {ORDERING_RULES.pickup.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#C5A36A]/25 flex items-center gap-2 text-sm sm:text-[15px] font-semibold text-[#C5A36A]">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {CAMPAIGN_INFO.pickupAddress} · {CAMPAIGN_INFO.city}
              </span>
            </div>
          </div>
        </div>

        {/* Payment + Official WhatsApp Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-[#FCF9F3] border border-[#193C2D]/14 p-7 sm:p-9">
            <div className="flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-[0.13em] text-[#762D32] mb-3">
              <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Pagamento e Reserva</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#193C2D] mb-5">
              Sinal de 50% para confirmação na agenda
            </h3>

            <ol className="space-y-4 pt-4 border-t border-[#193C2D]/12 text-[15px] sm:text-base leading-relaxed text-[#17261E]">
              {ORDERING_RULES.payment.map((step, idx) => (
                <li key={step} className="flex items-start gap-3.5">
                  <span className="font-serif text-lg font-bold text-[#762D32] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#193C2D]/14 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-[0.13em] text-[#762D32] mb-3">
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Atendimento Oficial</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#193C2D] mb-3">
                Encomende pelo WhatsApp
              </h3>
              <p className="text-[15px] leading-relaxed text-[#634536] mb-4">
                Reserve seu kit, prato individual ou sobremesa e envie o comprovante do sinal diretamente pelo nosso atendimento:
              </p>
              <p className="text-lg font-bold text-[#193C2D] tabular-nums mb-6">
                WhatsApp: {CAMPAIGN_INFO.whatsappNumberDisplay}
              </p>
            </div>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 text-[13px] sm:text-sm font-bold uppercase tracking-[0.09em] bg-[#193C2D] text-[#FFFFFF] hover:bg-[#112A1F] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#762D32]"
            >
              <MessageCircle className="w-4 h-4 text-[#C5A36A]" aria-hidden="true" />
              <span>Fazer encomenda no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
