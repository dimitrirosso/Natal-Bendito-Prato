import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAMPAIGN_INFO,
  CHRISTMAS_KITS_MENU,
  DESSERTS,
  DESSERTS_PRICE_DISPLAY,
  INDIVIDUAL_DISHES,
  ORDERING_RULES,
  buildWhatsAppUrl,
} from './christmasMenu';

test('kits catalog contains all 4 updated Christmas kits with exact prices and compositions', () => {
  assert.equal(CHRISTMAS_KITS_MENU.length, 4);

  const [ceia1, ceia2, ceia3, ceia4] = CHRISTMAS_KITS_MENU;

  assert.equal(ceia1.codeLabel, 'Ceia 1');
  assert.equal(ceia1.subtitleLabel, 'Kit Especial');
  assert.equal(ceia1.priceDisplay, 'R$ 219,90');
  assert.deepEqual(ceia1.items, [
    '500 g de Carne Assada',
    '350 g de Arroz Natalino ou Agrega',
    '250 g de Farofa Especial',
    '350 g de Salpicão',
    '350 g de Maionese',
  ]);

  assert.equal(ceia2.codeLabel, 'Ceia 2');
  assert.equal(ceia2.subtitleLabel, 'Para 4 a 6 pessoas');
  assert.equal(ceia2.priceDisplay, 'R$ 429,90');
  assert.deepEqual(ceia2.items, [
    '700 g de Arroz Natalino',
    '500 g de Farofa Especial',
    '700 g de Salpicão',
    '1 kg de Carne à Escolha',
    '700 g de Maionese',
    '1 Sobremesa',
  ]);

  assert.equal(ceia3.codeLabel, 'Ceia 3');
  assert.equal(ceia3.subtitleLabel, 'Para 8 a 10 pessoas');
  assert.equal(ceia3.priceDisplay, 'R$ 749,90');
  assert.deepEqual(ceia3.items, [
    '1 Peru (aprox. 5 kg)',
    '1 Sobremesa',
    '1 kg de Salpicão',
    '700 g de Maionese',
    '700 g de Farofa',
    '1 kg de Arroz Natalino',
    '500 g de Sobremesa (à escolha)',
  ]);

  assert.equal(ceia4.codeLabel, 'Ceia 4');
  assert.equal(ceia4.subtitleLabel, 'Para 12 a 14 pessoas');
  assert.equal(ceia4.priceDisplay, 'R$ 1.299,00');
  assert.deepEqual(ceia4.items, [
    '1,5 kg de Arroz Natalino',
    '1 kg de Farofa',
    '1,5 kg de Maionese',
    '1,5 kg de Salpicão',
    '1 Peru (aprox. 5 kg)',
    '2 kg de Outra Carne',
    '2 Tipos de Sobremesas',
  ]);
});

test('individual dishes catalog contains all 16 dishes and consult-only Escondidinho', () => {
  assert.equal(INDIVIDUAL_DISHES.length, 16);

  const escondidinho = INDIVIDUAL_DISHES.find(
    (d) => d.name === 'Escondidinho de Carne Seca',
  );
  assert.ok(escondidinho);
  assert.equal(escondidinho.portion, '1 kg');
  assert.equal(escondidinho.priceDisplay, 'Consulte pelo WhatsApp');
  assert.equal(escondidinho.isConsultPrice, true);

  const maminha = INDIVIDUAL_DISHES.find((d) => d.name === 'Maminha Assada');
  assert.ok(maminha);
  assert.equal(maminha.portion, '1 kg');
  assert.equal(maminha.priceDisplay, 'R$ 170,00');

  const biroBiro = INDIVIDUAL_DISHES.find(
    (d) => d.name === 'Biro Biro ou Arroz Colorido',
  );
  assert.ok(biroBiro);
  assert.equal(biroBiro.portion, '700 g');
  assert.equal(biroBiro.priceDisplay, 'R$ 45,00');

  assert.equal(
    INDIVIDUAL_DISHES.filter((d) => d.category === 'Acompanhamentos e massas').length,
    7,
  );
  assert.equal(
    INDIVIDUAL_DISHES.filter((d) => d.category === 'Saladas').length,
    5,
  );
  assert.equal(
    INDIVIDUAL_DISHES.filter((d) => d.category === 'Carnes').length,
    3,
  );
  assert.equal(
    INDIVIDUAL_DISHES.filter((d) => d.category === 'Especial').length,
    1,
  );
});

test('desserts catalog contains all 8 desserts at R$ 105,00 each', () => {
  assert.equal(DESSERTS.length, 8);
  assert.equal(DESSERTS_PRICE_DISPLAY, 'R$ 105,00');
  assert.deepEqual(
    DESSERTS.map((d) => d.name),
    [
      'Torta de Nata',
      'Pudim de Leite',
      'Pavê de Chocolate',
      'Bombom de Uva',
      'Torta de Morango',
      'Manjar de Coco',
      'Torta de Limão',
      'Morogonoffe',
    ],
  );
  for (const dessert of DESSERTS) {
    assert.equal(dessert.priceDisplay, 'R$ 105,00');
  }
});

test('ordering rules, dates, and WhatsApp URLs preserve official contact and exact rules', () => {
  assert.equal(CAMPAIGN_INFO.orderDeadline, '22 de dezembro');
  assert.equal(CAMPAIGN_INFO.pickupDate, '24 de dezembro');
  assert.equal(CAMPAIGN_INFO.pickupDeadlineTime, 'até as 14h');
  assert.equal(CAMPAIGN_INFO.whatsappNumberDisplay, '(51) 99783-8173');
  assert.equal(CAMPAIGN_INFO.whatsappBaseUrl, 'https://wa.me/5551997838173');
  assert.equal(ORDERING_RULES.payment.length, 3);
  assert.equal(ORDERING_RULES.deadline.length, 2);
  assert.equal(ORDERING_RULES.pickup.length, 2);

  const defaultWa = buildWhatsAppUrl();
  assert.equal(
    defaultWa,
    `https://wa.me/5551997838173?text=${encodeURIComponent(
      'Olá! Conheci o Natal Bendito Prato pelo site e gostaria de mais informações sobre as encomendas de Natal.',
    )}`,
  );

  const itemWa = buildWhatsAppUrl('Ceia 1 — Kit Especial');
  assert.ok(itemWa.startsWith('https://wa.me/5551997838173?text='));
  assert.ok(decodeURIComponent(itemWa).includes('Ceia 1 — Kit Especial'));
});
