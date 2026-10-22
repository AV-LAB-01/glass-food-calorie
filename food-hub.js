/**
 * Glass Food Calorie — pure tracker/ledger helpers (V3+).
 *
 * Extracted from the V3 inline engine so scan limits, daily calorie progress,
 * and macro totals are unit-testable with `node --test`. No DOM, no camera, no AI.
 * Browser exposes window.FoodHub (UMD); Node uses module.exports.
 *
 * Small feature added in this pass: `trackMeal`/`macroTotals` aggregate
 * per-day protein/carbs/fat/macros across meals (V3 only summed calories).
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.FoodHub = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DEFAULT_FREE_LIMIT = 5;

  // Daily progress percentage (mirrors V3: Math.min(100, round(consumed/goal*100))).
  function progressPct(consumed, goal) {
    var g = Number(goal) || 0;
    if (g <= 0) return 0;
    var p = Math.round((Number(consumed) || 0) / g * 100);
    p = Math.max(0, p);
    if (p > 100) p = 100;
    return p;
  }

  // Aggregate macro totals across an array of meals.
  function macroTotals(meals) {
    var t = { cal: 0, p: 0, c: 0, f: 0 };
    if (!Array.isArray(meals)) return t;
    for (var i = 0; i < meals.length; i++) {
      var m = meals[i] || {};
      t.cal += Number(m.cal) || 0;
      t.p += Number(m.p) || 0;
      t.c += Number(m.c) || 0;
      t.f += Number(m.f) || 0;
    }
    return t;
  }

  // Pure meal adder: returns a NEW daily object with consumed + meals + macro summary.
  // (V3 mutated globals in place; this returns a fresh object so it is testable.)
  function trackMeal(daily, meal) {
    var d = Object.assign({}, daily);
    d.meals = Array.isArray(d.meals) ? d.meals.slice() : [];
    d.consumed = Number(d.consumed) || 0;
    d.macros = macroTotals(d.meals);
    var m = meal || {};
    var cal = Number(m.cal) || 0;
    var p = Number(m.p) || 0;
    var c = Number(m.c) || 0;
    var f = Number(m.f) || 0;
    d.consumed += cal;
    d.macros.cal += cal;
    d.macros.p += p;
    d.macros.c += c;
    d.macros.f += f;
    d.meals.push(Object.assign({}, m));
    return d;
  }

  // Free scans remaining (clamped to 0).
  function freeScansLeft(scanCount, freeLimit) {
    var left = (Number(freeLimit) || DEFAULT_FREE_LIMIT) - (Number(scanCount) || 0);
    return left < 0 ? 0 : left;
  }

  // Paywall gate: can the user scan? (subscribed OR under the free limit)
  function canScan(scanCount, freeLimit, subscribed) {
    if (subscribed) return true;
    return (Number(scanCount) || 0) < (Number(freeLimit) || DEFAULT_FREE_LIMIT);
  }
  function scanExhausted(scanCount, freeLimit, subscribed) {
    return !canScan(scanCount, freeLimit, subscribed);
  }

  // Human-readable one-line macro summary.
  function formatMacroLine(totals) {
    totals = totals || {};
    return (Number(totals.cal) || 0) + ' kcal \u00B7 P' + (Number(totals.p) || 0) +
      ' C' + (Number(totals.c) || 0) + ' F' + (Number(totals.f) || 0);
  }

  function todayISO(d) {
    var x = d || new Date();
    return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  }
  // True if the stored day does not match the current day (day rollover).
  function shouldRollover(storedDateISO, nowISO) {
    var a = String(storedDateISO || '');
    var b = String(nowISO || todayISO());
    return a !== b;
  }

  // --- M2: export history CSV + share payload (pure, testable) ---
  var CSV_HEADERS = ['Date', 'Item', 'Calories', 'Protein(g)', 'Carbs(g)', 'Fat(g)'];

  function csvCell(v, sep) {
    var x = String(v == null ? '' : v);
    if (/["',\n\r]/.test(x) || x.includes(sep || ',')) { x = '"' + x.replace(/"/g, '""') + '"'; }
    return x;
  }

  function mealRow(m, sep) {
    m = m || {};
    return [
      m.date || m.d || (m.ts != null ? todayISO(new Date(m.ts)) : ''),
      m.text || m.item || m.name || '',
      m.cal != null ? m.cal : (m.calories != null ? m.calories : 0),
      m.p != null ? m.p : 0,
      m.c != null ? m.c : 0,
      m.f != null ? m.f : 0
    ].map(function (cell) { return csvCell(cell, sep); });
  }

  // Build a CSV from daily.meals rows (field names are tolerant).
  function exportCsv(meals, opts) {
    opts = opts || {};
    var sep = opts.sep != null ? opts.sep : ',';
    var headers = Array.isArray(opts.headers) ? opts.headers : CSV_HEADERS;
    var out = [headers.map(function (header) { return csvCell(header, sep); }).join(sep)];
    if (Array.isArray(meals)) {
      for (var i = 0; i < meals.length; i++) { out.push(mealRow(meals[i], sep).join(sep)); }
    }
    return out.join('\n') + '\n';
  }

  // Returns a gated download/share payload (DOM triggers the actual save/share).
  function sharePayload(text, filename, type) {
    return { text: String(text == null ? '' : text), filename: String(filename || 'export.csv'), type: String(type || 'text/csv') };
  }

  return {
    DEFAULT_FREE_LIMIT: DEFAULT_FREE_LIMIT,
    progressPct: progressPct,
    macroTotals: macroTotals,
    trackMeal: trackMeal,
    freeScansLeft: freeScansLeft,
    canScan: canScan,
    scanExhausted: scanExhausted,
    formatMacroLine: formatMacroLine,
    todayISO: todayISO,
    shouldRollover: shouldRollover,
    CSV_HEADERS: CSV_HEADERS,
    exportCsv: exportCsv,
    sharePayload: sharePayload
  };
});
