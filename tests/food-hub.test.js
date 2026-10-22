// Glass Food Calorie — pure-logic tests (node --test).
// Run from the app dir: node --test tests/food-hub.test.js
const assert = require('assert');
const test = require('node:test');
const FH = require('../food-hub.js');

test('module exports expected surface', () => {
  assert.ok(FH);
  ['progressPct', 'macroTotals', 'trackMeal', 'freeScansLeft', 'canScan',
   'scanExhausted', 'formatMacroLine', 'todayISO', 'shouldRollover'].forEach(function (k) {
    assert.strictEqual(typeof FH[k], 'function', 'missing ' + k);
  });
  assert.strictEqual(FH.DEFAULT_FREE_LIMIT, 5);
});

test('progressPct mirrors V3 formula and clamps', () => {
  assert.strictEqual(FH.progressPct(500, 2000), 25);
  assert.strictEqual(FH.progressPct(2000, 2000), 100);
  assert.strictEqual(FH.progressPct(2000, 0), 0);   // zero goal -> 0 (no div-by-zero)
  assert.strictEqual(FH.progressPct(5000, 2000), 100); // clamp high
  assert.strictEqual(FH.progressPct(-10, 2000), 0);    // clamp low
  assert.strictEqual(FH.progressPct(1234, 1500), 82);   // round(1234/1500*100)=round(82.27)=82
});

test('macroTotals sums meals', () => {
  var meals = [{ cal: 100, p: 10, c: 20, f: 5 }, { cal: 250, p: 15, c: 30, f: 8 }];
  assert.deepStrictEqual(FH.macroTotals(meals), { cal: 350, p: 25, c: 50, f: 13 });
  assert.deepStrictEqual(FH.macroTotals([]), { cal: 0, p: 0, c: 0, f: 0 });
  assert.deepStrictEqual(FH.macroTotals(null), { cal: 0, p: 0, c: 0, f: 0 });
  // ignores missing fields
  assert.deepStrictEqual(FH.macroTotals([{ cal: 100 }]), { cal: 100, p: 0, c: 0, f: 0 });
});

test('trackMeal returns a new object accumulating calories + macros (immutable)', () => {
  var daily = { date: '2026-10-07', goal: 2000, consumed: 100, meals: [], macros: { cal: 0, p: 0, c: 0, f: 0 } };
  var meal = { name: 'apple', cal: 120, p: 0, c: 25, f: 0 };
  var d2 = FH.trackMeal(daily, meal);
  assert.notStrictEqual(d2, daily);          // new object
  assert.strictEqual(d2.consumed, 220);
  assert.deepStrictEqual(d2.macros, { cal: 120, p: 0, c: 25, f: 0 });
  assert.strictEqual(d2.meals.length, 1);
  assert.strictEqual(daily.consumed, 100);   // original untouched (immutable)

  var d3 = FH.trackMeal(d2, { cal: 80, p: 8, c: 10, f: 3 });
  assert.strictEqual(d3.consumed, 300);
  assert.deepStrictEqual(d3.macros, { cal: 200, p: 8, c: 35, f: 3 });
});

test('freeScansLeft and canScan gate', () => {
  assert.strictEqual(FH.freeScansLeft(0), 5);
  assert.strictEqual(FH.freeScansLeft(2), 3);
  assert.strictEqual(FH.freeScansLeft(5), 0);
  assert.strictEqual(FH.freeScansLeft(8), 0);            // clamp
  assert.strictEqual(FH.freeScansLeft(2, 10), 8);         // custom limit
  assert.strictEqual(FH.canScan(0, 5, false), true);
  assert.strictEqual(FH.canScan(4, 5, false), true);
  assert.strictEqual(FH.canScan(5, 5, false), false);      // exactly at limit -> locked
  assert.strictEqual(FH.canScan(99, 5, true), true);       // subscribed -> always allowed
  assert.strictEqual(FH.scanExhausted(5, 5, false), true);
  assert.strictEqual(FH.scanExhausted(4, 5, false), false);
  assert.strictEqual(FH.scanExhausted(5, 5, true), false); // subscribed never exhausted
});

test('formatMacroLine renders a summary string', () => {
  var s = FH.formatMacroLine(FH.macroTotals([{ cal: 100, p: 10, c: 20, f: 5 }]));
  assert.strictEqual(s, '100 kcal \u00B7 P10 C20 F5');
  assert.strictEqual(FH.formatMacroLine({}), '0 kcal \u00B7 P0 C0 F0');
  assert.strictEqual(FH.formatMacroLine(null), '0 kcal \u00B7 P0 C0 F0');
});

test('shouldRollover detects day boundary', () => {
  var now = '2026-10-07';
  assert.strictEqual(FH.shouldRollover('2026-10-07', now), false);
  assert.strictEqual(FH.shouldRollover('2026-10-06', now), true);
  assert.strictEqual(FH.shouldRollover('2026-10-08', now), true);
  assert.strictEqual(FH.shouldRollover('', now), true);
});
