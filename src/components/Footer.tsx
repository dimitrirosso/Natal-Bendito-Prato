import { CAMPAIGN_INFO, buildWhatsAppUrl } from '../data/christmasMenu';

export function Footer() {
  return (
    <footer className="bg-[#193C2D] text-[#F7F0E5] border-t border-[#C5A36A]/25">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#C5A36A]/20">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-[#FFFFFF] mb-3">
              {CAMPAIGN_INFO.brandName}
            </p>
            <p className="text-[15px] leading-relaxed text-[#F7F0E5]/85 max-w-sm mb-4">
              {CAMPAIGN_INFO.concept} Campanha exclusiva do {CAMPAIGN_INFO.restaurantName}, em {CAMPAIGN_INFO.city}.
            </p>
            <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em] text-[#C5A36A]">
              Encomendas até {CAMPAIGN_INFO.orderDeadline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#C5A36A] mb-4">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-[15px] text-[#F7F0E5]/90">
              <li>
                <a href="#ceias" className="hover:text-[#FFFFFF] transition-colors">
                  Nossas Ceias
                </a>
              </li>
              <li>
                <a href="#kits" className="hover:text-[#FFFFFF] transition-colors">
                  Kits de Natal
                </a>
              </li>
              <li>
                <a href="#detalhes" className="hover:text-[#FFFFFF] transition-colors">
                  Composição Detalhada
                </a>
              </li>
              <li>
                <a href="#tamanhos" className="hover:text-[#FFFFFF] transition-colors">
                  Ceia por Convidados
                </a>
              </li>
              <li>
                <a href="#encomendas" className="hover:text-[#FFFFFF] transition-colors">
                  Como Encomendar
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#C5A36A] mb-4">
              Encomendas &amp; Atendimento
            </h3>
            <ul className="space-y-2.5 text-[15px] text-[#F7F0E5]/90">
              <li>
                Site oficial:{' '}
                <a
                  href={CAMPAIGN_INFO.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FFFFFF] underline underline-offset-4 hover:text-[#C5A36A] transition-colors"
                >
                  www.leiteria639.com.br
                </a>
              </li>
              <li>
                WhatsApp:{' '}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FFFFFF] underline underline-offset-4 hover:text-[#C5A36A] transition-colors tabular-nums"
                >
                  {CAMPAIGN_INFO.whatsappNumberDisplay}
                </a>
              </li>
              <li>Retirada: {CAMPAIGN_INFO.pickupAddress}, {CAMPAIGN_INFO.city}</li>
              <li>Tele-entrega: cálculo por CEP no site oficial de encomendas</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-[13px] text-[#F7F0E5]/75">
          <p>
            © {new Date().getFullYear()} {CAMPAIGN_INFO.brandName} · {CAMPAIGN_INFO.restaurantName}. Todos os direitos reservados.
          </p>
          <p>{CAMPAIGN_INFO.illustrativeNote}</p>
        </div>
      </div>
    </footer>
  );
}
