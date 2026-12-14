export type KitId = 'ceia-1' | 'ceia-2' | 'ceia-3' | 'ceia-4';

export interface ChristmasKit {
  id: KitId;
  codeLabel: string;
  subtitleLabel: string;
  name: string;
  priceDisplay: string;
  servingsLabel?: string;
  imageSrc: string;
  imageAlt: string;
  items: string[];
}

export type DishCategory =
  | 'Acompanhamentos e massas'
  | 'Saladas'
  | 'Carnes'
  | 'Especial';

export interface IndividualDish {
  id: string;
  name: string;
  portion?: string;
  priceDisplay: string;
  isConsultPrice?: boolean;
  category: DishCategory;
}

export interface DessertItem {
  id: string;
  name: string;
  priceDisplay: string;
}

export const WHATSAPP_CONFIG = {
  phoneRaw: '5551989285232',
  phoneDisplay: '(51) 98928-5232',
  baseUrl: 'https://wa.me/5551989285232',
  defaultMessage:
    'Olá! Conheci o Bendito Prato pelo site e gostaria de informações sobre as encomendas de Natal.',
  dishesMessage:
    'Olá! Gostaria de fazer uma encomenda de pratos individuais do Bendito Prato.',
  dessertsMessage:
    'Olá! Gostaria de informações sobre as sobremesas do Bendito Prato.',
} as const;

export const CAMPAIGN_INFO = {
  brandName: 'Bendito Natal',
  restaurantName: 'Bendito Prato',
  city: 'Cachoeirinha, RS',
  concept: 'Um Natal ainda mais especial começa à mesa.',
  orderDeadline: '22 de dezembro',
  pickupDate: '24 de dezembro',
  pickupDeadlineTime: 'até as 14h',
  whatsappNumberDisplay: WHATSAPP_CONFIG.phoneDisplay,
  whatsappBaseUrl: WHATSAPP_CONFIG.baseUrl,
  whatsappDefaultMessage: WHATSAPP_CONFIG.defaultMessage,
  pickupAddress: 'Rua Venâncio Aires, 946',
  illustrativeNote:
    'Imagens meramente ilustrativas produzidas para a campanha editorial Bendito Natal, não correspondendo a fotografias reais dos pratos.',
} as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_christmas_feast_1797205917384.jpg',
  alt: 'Mesa posta ilustrativa de ceia natalina com assado dourado, acompanhamentos festivos, louças claras e ramos de pinheiro sob luz de velas',
};

export const CONVERSION_IMAGE = {
  src: '/src/assets/images/conversion_christmas_table_1797205921304.jpg',
  alt: 'Mesa ilustrativa de Natal iluminada por velas com pratos festivos e taças para celebração em família',
};

export const CHRISTMAS_KITS_MENU: ChristmasKit[] = [
  {
    id: 'ceia-1',
    codeLabel: 'Ceia 1',
    subtitleLabel: 'Kit Especial',
    name: 'Ceia 1 — Kit Especial',
    priceDisplay: 'R$ 219,90',
    imageSrc: '/src/assets/images/dinner_familia_kit_1797205918688.jpg',
    imageAlt:
      'Imagem ilustrativa de mesa natalina com carne assada, arroz, farofa e acompanhamentos tradicionais',
    items: [
      '500 g de Carne Assada',
      '350 g de Arroz Natalino ou Agrega',
      '250 g de Farofa Especial',
      '350 g de Salpicão',
      '350 g de Maionese',
    ],
  },
  {
    id: 'ceia-2',
    codeLabel: 'Ceia 2',
    subtitleLabel: 'Para 4 a 6 pessoas',
    name: 'Ceia 2 — Para 4 a 6 pessoas',
    priceDisplay: 'R$ 429,90',
    servingsLabel: 'Para 4 a 6 pessoas',
    imageSrc: '/src/assets/images/dinner_especial_kit_1797205919347.jpg',
    imageAlt:
      'Imagem ilustrativa de ceia de Natal com carne assada ao centro, arroz natalino, farofa, salpicão e maionese',
    items: [
      '700 g de Arroz Natalino',
      '500 g de Farofa Especial',
      '700 g de Salpicão',
      '1 kg de Carne à Escolha',
      '700 g de Maionese',
      '1 Sobremesa',
    ],
  },
  {
    id: 'ceia-3',
    codeLabel: 'Ceia 3',
    subtitleLabel: 'Para 8 a 10 pessoas',
    name: 'Ceia 3 — Para 8 a 10 pessoas',
    priceDisplay: 'R$ 749,90',
    servingsLabel: 'Para 8 a 10 pessoas',
    imageSrc: '/src/assets/images/dinner_ceia_3_kit.jpg',
    imageAlt:
      'Imagem ilustrativa de ceia natalina com peru assado dourado, acompanhamentos festivos e sobremesa',
    items: [
      '1 Peru (aprox. 5 kg)',
      '1 Sobremesa',
      '1 kg de Salpicão',
      '700 g de Maionese',
      '700 g de Farofa',
      '1 kg de Arroz Natalino',
      '500 g de Sobremesa (à escolha)',
    ],
  },
  {
    id: 'ceia-4',
    codeLabel: 'Ceia 4',
    subtitleLabel: 'Para 12 a 14 pessoas',
    name: 'Ceia 4 — Para 12 a 14 pessoas',
    priceDisplay: 'R$ 1.299,00',
    servingsLabel: 'Para 12 a 14 pessoas',
    imageSrc: '/src/assets/images/dinner_premium_kit_1797205920279.jpg',
    imageAlt:
      'Imagem ilustrativa de ceia completa de Natal com peru inteiro, segunda carne, acompanhamentos fartos e sobremesas',
    items: [
      '1,5 kg de Arroz Natalino',
      '1 kg de Farofa',
      '1,5 kg de Maionese',
      '1,5 kg de Salpicão',
      '1 Peru (aprox. 5 kg)',
      '2 kg de Outra Carne',
      '2 Tipos de Sobremesas',
    ],
  },
];

export const INDIVIDUAL_DISHES: IndividualDish[] = [
  {
    id: 'biro-biro-arroz-colorido',
    name: 'Biro Biro ou Arroz Colorido',
    portion: '700 g',
    priceDisplay: 'R$ 45,00',
    category: 'Acompanhamentos e massas',
  },
  {
    id: 'arroz',
    name: 'Arroz',
    priceDisplay: 'R$ 99,90',
    category: 'Acompanhamentos e massas',
  },
  {
    id: 'pure-de-batata',
    name: 'Purê de Batata',
    portion: '1 kg',
    priceDisplay: 'R$ 79,80',
    category: 'Acompanhamentos e massas',
  },
  {
    id: 'farofa-de-frutas',
    name: 'Farofa de Frutas',
    priceDisplay: 'R$ 35,90',
    category: 'Acompanhamentos e massas',
  },
  {
    id: 'lasanha-de-frango',
    name: 'Lasanha de Frango',
    priceDisplay: 'R$ 99,90',
    category: 'Acompanhamentos e massas',
  },
  {
    id: 'lasanha-quatro-queijos',
    name: 'Lasanha Quatro Queijos',
    priceDisplay: 'R$ 99,90',
    category: 'Acompanhamentos e massas',
  },
  {
    id: 'legumes-na-manteiga',
    name: 'Legumes na Manteiga',
    priceDisplay: 'R$ 45,90',
    category: 'Acompanhamentos e massas',
  },
  {
    id: 'saladas-tropicais-manga',
    name: 'Saladas Tropicais com Manga',
    priceDisplay: 'R$ 35,90',
    category: 'Saladas',
  },
  {
    id: 'saladas-folhas-tomate-cereja',
    name: 'Saladas de Folhas e Tomate Cereja',
    priceDisplay: 'R$ 35,90',
    category: 'Saladas',
  },
  {
    id: 'salada-macarrao-especial',
    name: 'Salada de Macarrão Especial',
    priceDisplay: 'R$ 45,90',
    category: 'Saladas',
  },
  {
    id: 'salpicao',
    name: 'Salpicão',
    priceDisplay: 'R$ 70,00',
    category: 'Saladas',
  },
  {
    id: 'salada-de-maionese',
    name: 'Salada de Maionese',
    priceDisplay: 'R$ 70,00',
    category: 'Saladas',
  },
  {
    id: 'tender-suino-assado',
    name: 'Tender Suíno Assado',
    priceDisplay: 'R$ 130,00',
    category: 'Carnes',
  },
  {
    id: 'maminha-assada',
    name: 'Maminha Assada',
    portion: '1 kg',
    priceDisplay: 'R$ 170,00',
    category: 'Carnes',
  },
  {
    id: 'pernil-suino-assado',
    name: 'Pernil Suíno Assado',
    priceDisplay: 'R$ 130,00',
    category: 'Carnes',
  },
  {
    id: 'escondidinho-carne-seca',
    name: 'Escondidinho de Carne Seca',
    portion: '1 kg',
    priceDisplay: 'Consulte pelo WhatsApp',
    isConsultPrice: true,
    category: 'Especial',
  },
];

export const DESSERTS_PRICE_DISPLAY = 'R$ 105,00';

export const DESSERTS: DessertItem[] = [
  { id: 'torta-de-nata', name: 'Torta de Nata', priceDisplay: DESSERTS_PRICE_DISPLAY },
  { id: 'pudim-de-leite', name: 'Pudim de Leite', priceDisplay: DESSERTS_PRICE_DISPLAY },
  { id: 'pave-de-chocolate', name: 'Pavê de Chocolate', priceDisplay: DESSERTS_PRICE_DISPLAY },
  { id: 'bombom-de-uva', name: 'Bombom de Uva', priceDisplay: DESSERTS_PRICE_DISPLAY },
  { id: 'torta-de-morango', name: 'Torta de Morango', priceDisplay: DESSERTS_PRICE_DISPLAY },
  { id: 'manjar-de-coco', name: 'Manjar de Coco', priceDisplay: DESSERTS_PRICE_DISPLAY },
  { id: 'torta-de-limao', name: 'Torta de Limão', priceDisplay: DESSERTS_PRICE_DISPLAY },
  { id: 'morogonoffe', name: 'Morogonoffe', priceDisplay: DESSERTS_PRICE_DISPLAY },
];

export const ORDERING_RULES = {
  payment: [
    'É necessário realizar um sinal de 50% no momento da reserva.',
    'Os 50% restantes poderão ser pagos na retirada do pedido.',
    'Após o envio do comprovante, a encomenda estará confirmada e reservada na agenda do Bendito Prato.',
  ],
  deadline: [
    'Encomendas aceitas até o dia 22 de dezembro.',
    'Após essa data, não serão aceitas novas encomendas.',
  ],
  pickup: [
    'A retirada será realizada no dia 24 de dezembro.',
    'Horário limite para retirada: até as 14h.',
  ],
} as const;

export function buildWhatsAppMessage(itemName?: string): string {
  return itemName
    ? `Olá! Conheci o Bendito Prato pelo site e gostaria de informações sobre as encomendas de Natal — ${itemName}.`
    : WHATSAPP_CONFIG.defaultMessage;
}

export function buildWhatsAppUrl(itemName?: string): string {
  return `${WHATSAPP_CONFIG.baseUrl}?text=${encodeURIComponent(buildWhatsAppMessage(itemName))}`;
}

export function buildKitWhatsAppUrl(kitName: string): string {
  return buildWhatsAppUrl(kitName);
}

export function buildDishesWhatsAppUrl(dishName?: string): string {
  const message = dishName
    ? `Olá! Gostaria de fazer uma encomenda de pratos individuais do Bendito Prato: ${dishName}.`
    : WHATSAPP_CONFIG.dishesMessage;
  return `${WHATSAPP_CONFIG.baseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildDessertsWhatsAppUrl(): string {
  return `${WHATSAPP_CONFIG.baseUrl}?text=${encodeURIComponent(WHATSAPP_CONFIG.dessertsMessage)}`;
}
