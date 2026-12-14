export type DinnerId = 'peru-639' | 'familia' | 'especial' | 'premium';

export interface MenuItem {
  name: string;
  weightOrPortion?: string;
  details?: string[];
  note?: string;
}

export interface ChristmasDinner {
  id: DinnerId;
  name: string;
  categoryLabel: string;
  isKit: boolean;
  isMostComplete?: boolean;
  servingsLabel: string;
  minServings: number;
  maxServings: number;
  priceDisplay: string;
  priceShortDisplay: string;
  approxWeight: string;
  weightNote?: string;
  shortDescription: string;
  editorialHighlight: string;
  imageSrc: string;
  imageAlt: string;
  items: MenuItem[];
}

export const CAMPAIGN_INFO = {
  brandName: 'Natal Bendito Prato',
  restaurantName: 'Bendito Prato',
  city: 'Cachoeirinha, RS',
  concept: 'Um Natal ainda mais especial começa à mesa.',
  orderDeadline: '17 de dezembro',
  orderUrl: 'https://www.leiteria639.com.br',
  whatsappNumberDisplay: '(51) 99783-8173',
  whatsappBaseUrl: 'https://wa.me/5551997838173',
  whatsappDefaultMessage:
    'Olá! Conheci as ceias de Natal do Bendito Prato pelo site e gostaria de tirar algumas dúvidas sobre as encomendas.',
  pickupAddress: 'Rua Venâncio Aires, 946',
  illustrativeNote:
    'Imagens meramente ilustrativas produzidas para a campanha editorial Natal Bendito Prato.',
} as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_christmas_feast_1797205917384.jpg',
  alt: 'Mesa posta de ceia natalina com peru assado dourado, acompanhamentos festivos, louças claras e ramos de pinheiro sob luz de velas',
};

export const CONVERSION_IMAGE = {
  src: '/src/assets/images/conversion_christmas_table_1797205921304.jpg',
  alt: 'Mesa de Natal iluminada por velas com assados natalinos, acompanhamentos e taças para celebração em família',
};

export const CHRISTMAS_DINNERS: ChristmasDinner[] = [
  {
    id: 'peru-639',
    name: 'Ceia Peru 639',
    categoryLabel: 'Ceia Assinatura',
    isKit: false,
    servingsLabel: '5 pessoas',
    minServings: 5,
    maxServings: 5,
    priceDisplay: 'R$ 1.890,00',
    priceShortDisplay: 'R$ 1.890,00',
    approxWeight: '4,5 kg',
    shortDescription:
      'Menu autoral completo para 5 pessoas com Peru 639 tropical, Salmão à Belle Meunière, entradas frias e Cheesecake de Frutas Vermelhas.',
    editorialHighlight: 'Ideal para celebrações intimistas de 5 pessoas com receitas autorais',
    imageSrc: '/src/assets/images/dinner_peru_639_1797205919549.jpg',
    imageAlt:
      'Apresentação ilustrativa da Ceia Peru 639 com peru assado com frutas, salmão Belle Meunière, salpicão, salada caprese com camarão, torta salgada e cheesecake de frutas vermelhas',
    items: [
      {
        name: 'Peru 639',
        weightOrPortion: 'Aproximadamente 4,5 kg',
        details: [
          'Marinado com ervas frescas especiais e suco de laranja.',
          'Assado lentamente para manter sua suculência e aroma.',
          'Versão com estilo tropical, preservando o toque tradicional.',
          'Decorado com ervas, frutas tropicais frescas e desidratadas.',
          'Acompanha farofa da casa.',
        ],
      },
      {
        name: 'Salmão à Belle Meunière',
        weightOrPortion: 'Aproximadamente 1 kg',
        details: [
          'Salmão assado e finalizado com molho Belle Meunière.',
          'Alcaparras, cogumelos Paris, palmito, alho-poró e manteiga.',
        ],
      },
      {
        name: 'Salpicão de Frango',
        weightOrPortion: 'Aproximadamente 500 g',
        details: [
          'Pimentões coloridos, cenoura ralada, alho-poró, salsão, mussarela e salsa.',
          'Maionese caseira.',
          'Finalizado com tomate-cereja e brotos frescos.',
        ],
      },
      {
        name: 'Arroz à Grega',
        weightOrPortion: 'Aproximadamente 500 g',
        details: [
          'Cenoura, presunto, alho-poró, uvas-passas e ervilhas frescas.',
          'Refogado na manteiga.',
          'Finalizado com salsa e castanha-de-caju.',
        ],
      },
      {
        name: 'Salada Caprese com Camarão',
        weightOrPortion: 'Aproximadamente 750 g',
        details: [
          'Camarões marinados.',
          'Tomate-cereja confit.',
          'Mussarela de búfala.',
          'Toque de pesto.',
        ],
      },
      {
        name: 'American Pie',
        weightOrPortion: 'Aproximadamente 10 fatias',
        details: [
          'Torta salgada ao estilo americano.',
          'Recheada com camarões, abobrinha e cream cheese.',
        ],
      },
      {
        name: 'Cheesecake de Frutas Vermelhas',
        note: 'Quantidade e descrição detalhada sob consulta pelo WhatsApp.',
      },
    ],
  },
  {
    id: 'familia',
    name: 'Ceia Família',
    categoryLabel: 'Kit Econômico',
    isKit: true,
    servingsLabel: '4 a 6 pessoas',
    minServings: 4,
    maxServings: 6,
    priceDisplay: 'R$ 499,00 a R$ 599,00',
    priceShortDisplay: 'R$ 499 a R$ 599',
    approxWeight: '4,5 kg',
    shortDescription:
      'Opção pensada para famílias menores de 4 a 6 pessoas, reunindo frango gratinado ou lombo, acompanhamentos clássicos e sobremesa.',
    editorialHighlight: 'Equilíbrio na medida certa para reunir de 4 a 6 pessoas',
    imageSrc: '/src/assets/images/dinner_familia_kit_1797205918688.jpg',
    imageAlt:
      'Apresentação ilustrativa da Ceia Família com frango gratinado, lombo assado fatiado, arroz natalino, farofa, maionese e sobremesa',
    items: [
      { name: 'Frango gratinado ou lombo', weightOrPortion: '1 kg' },
      { name: 'Arroz natalino', weightOrPortion: '700 g' },
      { name: 'Farofa especial', weightOrPortion: '500 g' },
      { name: 'Maionese', weightOrPortion: '700 g' },
      { name: 'Salpicão', weightOrPortion: '700 g' },
      { name: 'Sobremesa', weightOrPortion: '1 kg' },
    ],
  },
  {
    id: 'especial',
    name: 'Ceia Especial',
    categoryLabel: 'Kit Intermediário',
    isKit: true,
    servingsLabel: '8 a 10 pessoas',
    minServings: 8,
    maxServings: 10,
    priceDisplay: 'R$ 749,00 a R$ 899,00',
    priceShortDisplay: 'R$ 749 a R$ 899',
    approxWeight: '7,2 kg',
    shortDescription:
      'Carne assada como protagonista — pernil ou lombo de 2 kg — acompanhada de arroz à grega, farofa natalina, saladas e sobremesa para 8 a 10 pessoas.',
    editorialHighlight: 'Pernil ou lombo assado como protagonista para 8 a 10 pessoas',
    imageSrc: '/src/assets/images/dinner_especial_kit_1797205919347.jpg',
    imageAlt:
      'Apresentação ilustrativa da Ceia Especial com pernil assado dourado ao centro, arroz à grega, farofa natalina, maionese e salpicão',
    items: [
      { name: 'Pernil ou lombo assado', weightOrPortion: '2 kg' },
      { name: 'Arroz à grega', weightOrPortion: '1 kg' },
      { name: 'Farofa natalina', weightOrPortion: '700 g' },
      { name: 'Maionese', weightOrPortion: '1 kg' },
      { name: 'Salpicão', weightOrPortion: '1 kg' },
      { name: 'Sobremesa', weightOrPortion: '1,5 kg' },
    ],
  },
  {
    id: 'premium',
    name: 'Ceia Premium',
    categoryLabel: 'Kit Especial · Opção mais completa',
    isKit: true,
    isMostComplete: true,
    servingsLabel: '12 a 15 pessoas',
    minServings: 12,
    maxServings: 15,
    priceDisplay: 'R$ 1.299,00 a R$ 1.599,00',
    priceShortDisplay: 'R$ 1.299 a R$ 1.599',
    approxWeight: '14,5 kg',
    weightNote: 'Observação: o peso considera o peru antes de assar.',
    shortDescription:
      'A proposta mais completa da campanha: peru inteiro, segunda carne assada, variedade generosa de acompanhamentos e 2 kg de sobremesas para 12 a 15 pessoas.',
    editorialHighlight: 'A ceia mais completa da campanha para grandes celebrações de 12 a 15 pessoas',
    imageSrc: '/src/assets/images/dinner_premium_kit_1797205920279.jpg',
    imageAlt:
      'Apresentação ilustrativa da Ceia Premium com peru inteiro assado, segunda carne, acompanhamentos fartos e sobremesas sobre mesa natalina',
    items: [
      { name: 'Peru inteiro', weightOrPortion: 'Aproximadamente 5 kg' },
      { name: 'Segunda carne assada', weightOrPortion: '2 kg' },
      { name: 'Arroz natalino', weightOrPortion: '1,5 kg' },
      { name: 'Farofa especial', weightOrPortion: '1 kg' },
      { name: 'Maionese', weightOrPortion: '1,5 kg' },
      { name: 'Salpicão', weightOrPortion: '1,5 kg' },
      { name: 'Sobremesas', weightOrPortion: '2 kg' },
    ],
  },
];

export const CHRISTMAS_KITS = CHRISTMAS_DINNERS.filter((dinner) => dinner.isKit);

export function getDinnerById(id: DinnerId): ChristmasDinner {
  const found = CHRISTMAS_DINNERS.find((dinner) => dinner.id === id);
  return found ?? CHRISTMAS_DINNERS[0];
}

export function getDinnersByGuestCapacity(): ChristmasDinner[] {
  return [...CHRISTMAS_DINNERS].sort((a, b) => {
    if (a.minServings !== b.minServings) {
      return a.minServings - b.minServings;
    }
    return a.maxServings - b.maxServings;
  });
}

export function buildWhatsAppUrl(dinnerName?: string): string {
  const message = dinnerName
    ? `Olá! Conheci a ${dinnerName} do Bendito Prato pelo site e gostaria de tirar algumas dúvidas sobre as encomendas.`
    : CAMPAIGN_INFO.whatsappDefaultMessage;
  return `${CAMPAIGN_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
