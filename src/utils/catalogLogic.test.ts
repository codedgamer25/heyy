import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_HAIR_LOOKS,
  INITIAL_SUB_BUSINESSES,
  KITCHEN_OFFERINGS,
} from '../data/brandData';
import {
  computeTiltAngles,
  createSlug,
  createSubBusinessRecord,
  filterHairLooks,
  filterKitchenOfferings,
  validateInquiryInput,
  validateSubBusinessInput,
} from './catalogLogic';

test('filterHairLooks filters videos and hair categories accurately', () => {
  assert.equal(filterHairLooks(INITIAL_HAIR_LOOKS, 'all').length, 4);
  const videos = filterHairLooks(INITIAL_HAIR_LOOKS, 'video');
  assert.equal(videos.length, 1);
  assert.equal(videos[0].mediaType, 'video');

  const wigs = filterHairLooks(INITIAL_HAIR_LOOKS, 'wigs');
  assert.equal(wigs.length, 2);

  const braids = filterHairLooks(INITIAL_HAIR_LOOKS, 'braids');
  assert.equal(braids.length, 1);
});

test('filterKitchenOfferings returns matching culinary items', () => {
  assert.equal(filterKitchenOfferings(KITCHEN_OFFERINGS, 'all').length, 4);
  assert.equal(filterKitchenOfferings(KITCHEN_OFFERINGS, 'signature').length, 2);
  assert.equal(filterKitchenOfferings(KITCHEN_OFFERINGS, 'catering').length, 1);
  assert.equal(filterKitchenOfferings(KITCHEN_OFFERINGS, 'drinks').length, 1);
});

test('createSlug produces clean URL-safe identifiers', () => {
  assert.equal(createSlug('Royal Shea Skincare!'), 'royal-shea-skincare');
  assert.equal(createSlug('   '), 'venture');
});

test('validateSubBusinessInput rejects incomplete fields and accepts valid drafts', () => {
  const invalid = validateSubBusinessInput({
    name: '',
    division: '',
    tagline: '',
    description: 'short',
    status: 'Concept',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.division);
  assert.ok(invalid.errors.tagline);
  assert.ok(invalid.errors.description);

  const valid = validateSubBusinessInput({
    name: 'Royal Shea Apothecary',
    division: 'Beauty & Body',
    tagline: 'Whipped Botanical Butters',
    description: 'Small-batch raw shea and baobab skincare oils crafted in West Africa.',
    status: 'Launching Soon',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('createSubBusinessRecord assigns next zero-padded editorial numeral', () => {
  const created = createSubBusinessRecord(INITIAL_SUB_BUSINESSES, {
    name: 'Royal Shea Apothecary',
    division: 'Skincare',
    tagline: 'Pure Botanical Body Care',
    description: 'Unrefined shea butter and cold-pressed marula oils for radiant skin.',
    status: 'Active',
  });
  assert.equal(created.accentNumeral, '05');
  assert.equal(created.slug, 'royal-shea-apothecary');
  assert.equal(created.ctaLabel, 'Inquire Now');
});

test('validateInquiryInput checks email format and required message length', () => {
  const bad = validateInquiryInput({
    fullName: 'A',
    email: 'not-an-email',
    businessInterest: '',
    message: 'Hi',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.businessInterest);
  assert.ok(bad.errors.message);

  const ok = validateInquiryInput({
    fullName: 'Amara Okafor',
    email: 'amara@example.com',
    businessInterest: 'Royal Headmistress',
    message: 'I would like to book a custom glueless unit consultation.',
  });
  assert.equal(ok.valid, true);
});

test('computeTiltAngles clamps coordinates and returns symmetric 3D degrees', () => {
  assert.deepEqual(computeTiltAngles(0, 0, 8), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(computeTiltAngles(0.5, -0.5, 8), { rotateX: 8, rotateY: 8 });
  assert.deepEqual(computeTiltAngles(2, 2, 6), { rotateX: -6, rotateY: 6 });
});
