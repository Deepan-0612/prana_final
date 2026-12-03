import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getMegaMenuForms,
  getMegaMenuPiecesForForm,
  getMegaMenuVisualCards,
  normalizeCategorySlug,
  readInitialShopCategory,
  SHOP_INTENTION_ENTRIES,
} from './shopNavigation';

test('normalizeCategorySlug maps legacy and lowercase category variants accurately', () => {
  assert.equal(normalizeCategorySlug('chains'), 'neckwear');
  assert.equal(normalizeCategorySlug('rings'), 'other');
  assert.equal(normalizeCategorySlug('others'), 'other');
  assert.equal(normalizeCategorySlug('Neckwear'), 'neckwear');
  assert.equal(normalizeCategorySlug('Bracelets'), 'bracelets');
  assert.equal(normalizeCategorySlug('unknown'), 'all');
  assert.equal(normalizeCategorySlug(null), 'all');
});

test('getMegaMenuForms includes All plus Bracelets, Neckwear, and Others with accurate counts', () => {
  const forms = getMegaMenuForms();
  assert.equal(forms.length, 4);
  assert.deepEqual(
    forms.map((f) => [f.slug, f.label, f.count]),
    [
      ['all', 'All Collection', 24],
      ['bracelets', 'Bracelets', 8],
      ['neckwear', 'Neckwear', 8],
      ['other', 'Others', 8],
    ],
  );
});

test('getMegaMenuPiecesForForm highlights signature items in All and full category items when filtered', () => {
  const allPieces = getMegaMenuPiecesForForm('all');
  assert.equal(allPieces.length, 8);
  assert.ok(allPieces.some((p) => p.name === 'Rudraksha Mala'));
  assert.ok(allPieces.some((p) => p.name === 'Zibu Coin'));
  assert.ok(allPieces.some((p) => p.name === '7 Chakra Tree'));
  assert.ok(allPieces.some((p) => p.name === 'Pyrite Stone'));

  const neckwearPieces = getMegaMenuPiecesForForm('neckwear');
  assert.equal(neckwearPieces.length, 8);
  assert.equal(neckwearPieces[0]?.name, 'Rudraksha Mala');
  assert.equal(neckwearPieces[1]?.name, 'Karungali Mala');

  const otherPieces = getMegaMenuPiecesForForm('other');
  assert.equal(otherPieces.length, 8);
  assert.equal(otherPieces[0]?.name, 'Zibu Coin');
  assert.equal(otherPieces[1]?.name, '7 Chakra Tree');
  assert.equal(otherPieces[2]?.name, 'Pyrite Stone');
});

test('getMegaMenuVisualCards returns 3 visual spotlight cards matching hovered form', () => {
  const allCards = getMegaMenuVisualCards('all');
  assert.deepEqual(
    allCards.map((c) => c.title),
    ['Bracelets', 'Neckwear', 'Others'],
  );

  const neckwearCards = getMegaMenuVisualCards('neckwear');
  assert.equal(neckwearCards[0]?.title, 'Rudraksha Mala');
  assert.equal(neckwearCards[1]?.title, 'Karungali Mala');

  const otherCards = getMegaMenuVisualCards('other');
  assert.deepEqual(
    otherCards.map((c) => c.title),
    ['Zibu Coin', '7 Chakra Tree', 'Pyrite Stone'],
  );
});

test('readInitialShopCategory resolves URL query category cleanly', () => {
  assert.equal(readInitialShopCategory('?category=neckwear'), 'neckwear');
  assert.equal(readInitialShopCategory('?category=others'), 'other');
  assert.equal(readInitialShopCategory('?category=bracelets'), 'bracelets');
  assert.equal(SHOP_INTENTION_ENTRIES.length, 3);
});
