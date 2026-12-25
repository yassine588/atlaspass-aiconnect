import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  ATLAS_TOOLS,
  estimateTripBudget,
  getStayDetails,
  searchStays,
  STAYS,
  TOOL_NAMES,
  validateReservation,
} from './stays.mjs';

test('searchStays filters by region, vibe, budget, guests, and keyword', () => {
  const africa = searchStays({ region: 'Africa', maxNightlyUsd: 170 });
  assert.ok('stays' in africa);
  assert.ok(africa.stays.length >= 2);
  assert.ok(africa.stays.every((s) => s.region === 'Africa' && s.nightlyUsd <= 170));

  const tunis = searchStays({ query: 'Sidi Bou Said' });
  assert.ok('stays' in tunis);
  assert.equal(tunis.stays.length, 1);
  assert.equal(tunis.stays[0].id, 'villa-sidi-azure');

  const large = searchStays({ guests: 6 });
  assert.ok('stays' in large);
  assert.ok(large.stays.every((s) => s.maxGuests >= 6));
});

test('searchStays rejects invalid numeric constraints', () => {
  assert.ok('error' in searchStays({ maxNightlyUsd: 0 }));
  assert.ok('error' in searchStays({ maxNightlyUsd: -50 }));
  assert.ok('error' in searchStays({ guests: 1.5 }));
});

test('getStayDetails returns stay or clear error', () => {
  const ok = getStayDetails({ stayId: STAYS[0].id });
  assert.ok('stay' in ok);
  assert.equal(ok.stay.name, STAYS[0].name);

  assert.ok('error' in getStayDetails({ stayId: 'non-existent' }));
  assert.ok('error' in getStayDetails({}));
});

test('estimateTripBudget calculates fees, taxes, flights, and per-guest share', () => {
  const result = estimateTripBudget({
    stayId: 'villa-sidi-azure',
    nights: 4,
    guests: 2,
    flightEstimateUsd: 300,
  });
  assert.ok('budget' in result);
  assert.equal(result.budget.lodgingUsd, 560);
  assert.equal(result.budget.cleaningFeeUsd, 35);
  assert.equal(result.budget.taxesUsd, 56);
  assert.equal(result.budget.flightsTotalUsd, 600);
  assert.equal(result.budget.totalUsd, 1251);
  assert.equal(result.budget.perGuestUsd, 626);

  assert.ok('error' in estimateTripBudget({ stayId: 'villa-sidi-azure', nights: 0 }));
  assert.ok('error' in estimateTripBudget({ stayId: 'villa-sidi-azure', nights: 2, guests: 10 }));
});

test('validateReservation checks ISO calendar dates and guest limits', () => {
  const valid = validateReservation({
    stayId: 'dar-sirocco',
    checkIn: '2027-03-15',
    nights: 3,
    guests: 2,
    guestName: 'Yassine Karfouh',
  });
  assert.ok('reservation' in valid);
  assert.equal(valid.reservation.city, 'Marrakech');
  assert.ok(valid.reservation.totalUsd > 0);

  assert.ok('error' in validateReservation({
    stayId: 'dar-sirocco',
    checkIn: '2027-02-30',
    nights: 3,
    guests: 2,
    guestName: 'Yassine',
  }));
  assert.ok('error' in validateReservation({
    stayId: 'dar-sirocco',
    checkIn: '2027-03-15',
    nights: 3,
    guests: 2,
    guestName: 'Y',
  }));
});

test('ATLAS_TOOLS marks write tools as non-read-only and cancel as destructive', () => {
  const reserve = ATLAS_TOOLS.find((t) => t.name === TOOL_NAMES.RESERVE_STAY);
  const cancel = ATLAS_TOOLS.find((t) => t.name === TOOL_NAMES.CANCEL_RESERVATION);
  const search = ATLAS_TOOLS.find((t) => t.name === TOOL_NAMES.SEARCH_STAYS);
  assert.equal(search?.annotations?.readOnlyHint, true);
  assert.equal(reserve?.annotations?.readOnlyHint, false);
  assert.equal(cancel?.annotations?.destructiveHint, true);
});
