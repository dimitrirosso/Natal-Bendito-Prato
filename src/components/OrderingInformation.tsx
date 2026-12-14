import {
  ArrowUpRight,
  CalendarClock,
  CreditCard,
  MapPin,
  MessageCircle,
  Truck,
} from 'lucide-react';
import { CAMPAIGN_INFO, buildWhatsAppUrl } from '../data/christmasMenu';

export function OrderingInformation() {
  return (
    <section id="encomendas" className="scroll-mt-16 py-20 sm:py-24 lg:py-28 bg-[#FCF9F3]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#762D32] mb-3.5">
              05. Como Funcionam as Encomendas
            </p>
            <h2 className="font-serif text-3xl sm:text-[2.5rem] lg:text-[3rem] leading-[1.12] font-semibold text-[#193C2D]">
              Você escolhe a ceia. Nós ajudamos a levar o Natal até você.
            </h2>
          </div>

          {/* Highlighted Order Deadline Block */}
          <div className="lg:col-span-5 bg-[#762D32] text-[#FFFFFF] p-7 sm:p-8">
            <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#F7F0E5]/90 mb-2.5">
              <CalendarClock className="w-4 h-4 text-[#C5A36A]" aria-hidden="true" />
              <span>Prazo de Encomendas</span>
            </div>
            <p className="font-serif text-2xl sm:text-[2rem] font-semibold text-[#FFFFFF] mb-2.5">
              Até {CAMPAIGN_INFO.orderDeadline}
            </p>
            <p className="text-[15px] leading-relaxed text-[#F7F0E5]/95">
              Os produtos estão sujeitos à disponibilidade de estoque. A produção e as embalagens são limitadas.
            </p>
          </div>
        </div>

        {/* Structured Ordering Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Site de Encomendas */}
          <div className="bg-[#F7F0E5] border border-[#193C2D]/14 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.13em] text-[#762D32] mb-3">
                01. Site de Encomendas
              </p>
              <h3 className="font-serif text-2xl sm:text-[1.6rem] font-semibold text-[#193C2D] mb-3">
                Pedido oficial online
              </h3>
              <p className="text-[15px] leading-relaxed text-[#634536] mb-6">
                Todas as encomendas são realizadas diretamente pelo nosso site oficial de pedidos:{' '}
                <span className="font-semibold text-[#193C2D]">www.leiteria639.com.br</span>.
              </p>
            </div>
            <a
              href={CAMPAIGN_INFO.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full px-5 py-4 text-[13px] sm:text-sm font-bold uppercase tracking-[0.09em] bg-[#193C2D] text-[#FFFFFF] hover:bg-[#112A1F] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#762D32]"
            >
              <span>Encomendar pelo site</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Entrega */}
          <div className="bg-[#F7F0E5] border border-[#193C2D]/14 p-7 sm:p-8">
            <div className="flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-[0.13em] text-[#762D32] mb-3">
              <Truck className="w-4 h-4" aria-hidden="true" />
              <span>02. Entrega</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-[1.6rem] font-semibold text-[#193C2D] mb-3">
              Tele-entrega programada
            </h3>
            <p className="text-[15px] leading-relaxed text-[#634536]">
              Você pode escolher a opção de tele-entrega no momento da compra, com cálculo automático do valor conforme o CEP informado no site oficial de encomendas.
            </p>
          </div>

          {/* Retirada */}
          <div className="bg-[#F7F0E5] border border-[#193C2D]/14 p-7 sm:p-8">
            <div className="flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-[0.13em] text-[#762D32] mb-3">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>03. Retirada</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-[1.6rem] font-semibold text-[#193C2D] mb-3">
              Retirada presencial
            </h3>
            <p className="text-[15px] leading-relaxed text-[#634536] mb-3">
              Também oferecemos a opção de retirada presencial diretamente em nossa unidade:
            </p>
            <p className="text-[15px] font-bold text-[#193C2D]">
              {CAMPAIGN_INFO.pickupAddress} · {CAMPAIGN_INFO.city}
            </p>
          </div>
        </div>

        {/* Payment + WhatsApp row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#193C2D]/14 p-7 sm:p-8">
            <div className="flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-[0.13em] text-[#762D32] mb-3">
              <CreditCard className="w-4 h-4" aria-hidden="true" />
              <span>04. Pagamento</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-[1.6rem] font-semibold text-[#193C2D] mb-5">
              Condições para entregas e retiradas
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#193C2D]/12">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-[0.08em] text-[#193C2D] mb-2.5">
                  Para entregas
                </h4>
                <ul className="space-y-2 text-[15px] leading-relaxed text-[#634536]">
                  <li>Pagamento integral pelo site.</li>
                  <li>Possibilidade de parcelamento em até 2 vezes no cartão de crédito.</li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-[0.08em] text-[#193C2D] mb-2.5">
                  Para retiradas
                </h4>
                <ul className="space-y-2 text-[15px] leading-relaxed text-[#634536]">
                  <li>Pagamento pelo site.</li>
                  <li>Cartão de crédito ou Pix.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#193C2D] text-[#F7F0E5] p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-[0.13em] text-[#C5A36A] mb-3">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>05. Dúvidas</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-[1.6rem] font-semibold text-[#FFFFFF] mb-3">
                Atendimento pelo WhatsApp
              </h3>
              <p className="text-[15px] leading-relaxed text-[#F7F0E5]/90 mb-3">
                Precisa de ajuda para escolher sua ceia ou tirar alguma dúvida sobre entrega e retirada? Fale com nossa equipe:
              </p>
              <p className="text-base sm:text-lg font-bold text-[#C5A36A] tabular-nums mb-6">
                WhatsApp: {CAMPAIGN_INFO.whatsappNumberDisplay}
              </p>
            </div>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 text-[13px] sm:text-sm font-bold uppercase tracking-[0.09em] bg-[#C5A36A] text-[#112A1F] hover:bg-[#d4b680] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36A]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Tirar dúvidas pelo WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
