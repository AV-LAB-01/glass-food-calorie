// Glass Food Calorie — M2 export-history CSV tests (node --test).
// Run from the app dir: node --test tests/food-csv.test.js
const assert = require('assert');
const test = require('node:test');
const FH = require('../food-hub.js');

test('M2 CSV surface exported', () => {
  assert.ok(Array.isArray(FH.CSV_HEADERS) && FH.CSV_HEADERS.length === 6, 'CSV_HEADERS');
  assert.strictEqual(typeof FH.exportCsv, 'function');
  assert.strictEqual(typeof FH.sharePayload, 'function');
});

test('exportCsv returns a header line + trailing newline for empty meals', () => {
  var csv = FH.exportCsv([]);
  assert.strictEqual(csv, FH.CSV_HEADERS.join(',') + '\n');
});

test('exportCsv quotes fields containing commas/quotes/newlines', () => {
  var meals = [
    { date: '2026-10-07', text: 'Avocado, Toast', cal: 320, p: 4, c: 30, f: 18 },
    { date: '2026-10-07', text: 'Line "quote"', item: 'Soup', cal: 150, p: 5, c: 20, f: 3 }
  ];
  var csv = FH.exportCsv(meals);
  var lines = csv.split('\n');
  assert.strictEqual(lines.length, 4); // header + 2 rows + trailing ''
  assert.strictEqual(lines[0], FH.CSV_HEADERS.join(','));
  // comma inside field -> quoted
  assert.ok(lines[1].indexOf('"Avocado, Toast"') >= 0, 'comma field should be quoted');
  assert.ok(lines[2].indexOf('"Line ""quote"""') >= 0, 'quote field should be escaped');
});

test('exportCsv honors custom headers + separator', () => {
  var csv = FH.exportCsv([{ text: 'X', cal: 10, p: 1, c: 2, f: 3 }], { headers: ['Name', 'C'], sep: '|' });
  assert.strictEqual(csv.split('\n').length, 3);
  assert.strictEqual(csv.split('\n')[0], 'Name|C');
});

test('sharePayload wraps text for download/share', () => {
  var p = FH.sharePayload('a,b\n', 'gl-food-history-2026-10-07.csv');
  assert.deepStrictEqual(p, { text: 'a,b\n', filename: 'gl-food-history-2026-10-07.csv', type: 'text/csv' });
  assert.strictEqual(FH.sharePayload(null).type, 'text/csv');
});
