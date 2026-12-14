import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAMPAIGN_INFO,
  CHRISTMAS_DINNERS,
  CHRISTMAS_KITS,
  buildWhatsAppUrl,
  getDinnerById,
  getDinnersByGuestCapacity,
} from './christmasMenu';

test('catalog contains all 4 required dinners with exact yields, prices, and weights', () => {
  assert.equal(CHRISTMAS_DINNERS.length, 4);

  const peru639 = getDinnerById('peru-639');
  assert.equal(peru639.name, 'Ceia Peru 639');
  assert.equal(peru639.servingsLabel, '5 pessoas');
  assert.equal(peru639.priceDisplay, 'R$ 1.890,00');
  assert.equal(peru639.approxWeight, '4,5 kg');
  assert.equal(peru639.items.length, 7);

  const cheesecake = peru639.items.find((item) =>
    item.name.includes('Cheesecake de Frutas Vermelhas'),
  );
  assert.ok(cheesecake);
  assert.equal(cheesecake.weightOrPortion, undefined);
  assert.equal(cheesecake.details, undefined);

  const familia = getDinnerById('familia');
  assert.equal(familia.name, 'Ceia Família');
  assert.equal(familia.servingsLabel, '4 a 6 pessoas');
  assert.equal(familia.priceShortDisplay, 'R$ 499 a R$ 599');
  assert.equal(familia.approxWeight, '4,5 kg');
  assert.equal(familia.items.length, 6);

  const especial = getDinnerById('especial');
  assert.equal(especial.name, 'Ceia Especial');
  assert.equal(especial.servingsLabel, '8 a 10 pessoas');
  assert.equal(especial.priceShortDisplay, 'R$ 749 a R$ 899');
  assert.equal(especial.approxWeight, '7,2 kg');
  assert.equal(especial.items.length, 6);

  const premium = getDinnerById('premium');
  assert.equal(premium.name, 'Ceia Premium');
  assert.equal(premium.servingsLabel, '12 a 15 pessoas');
  assert.equal(premium.priceShortDisplay, 'R$ 1.299 a R$ 1.599');
  assert.equal(premium.approxWeight, '14,5 kg');
  assert.match(premium.weightNote ?? '', /antes de assar/i);
  assert.equal(premium.items.length, 7);
});

test('kits filter includes exactly Familia, Especial, and Premium with distinct images', () => {
  assert.equal(CHRISTMAS_KITS.length, 3);
  assert.deepEqual(
    CHRISTMAS_KITS.map((k) => k.id),
    ['familia', 'especial', 'premium'],
  );

  const allImages = new Set(CHRISTMAS_DINNERS.map((d) => d.imageSrc));
  assert.equal(allImages.size, 4);
});

test('guest capacity ordering sorts from 4 a 6 pessoas through 12 a 15 pessoas', () => {
  const ordered = getDinnersByGuestCapacity();
  assert.deepEqual(
    ordered.map((d) => d.servingsLabel),
    ['4 a 6 pessoas', '5 pessoas', '8 a 10 pessoas', '12 a 15 pessoas'],
  );
});

test('campaign conversion URLs and WhatsApp message encoding match requirements', () => {
  assert.equal(CAMPAIGN_INFO.orderUrl, 'https://www.leiteria639.com.br');
  assert.equal(CAMPAIGN_INFO.orderDeadline, '17 de dezembro');
  assert.equal(CAMPAIGN_INFO.pickupAddress, 'Rua Venâncio Aires, 946');

  const defaultWa = buildWhatsAppUrl();
  assert.ok(defaultWa.startsWith('https://wa.me/5551997838173?text='));
  assert.ok(decodeURIComponent(defaultWa).includes(CAMPAIGN_INFO.whatsappDefaultMessage));

  const contextualWa = buildWhatsAppUrl('Ceia Especial');
  assert.ok(decodeURIComponent(contextualWa).includes('Ceia Especial'));
});
