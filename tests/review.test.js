const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const FH = require('../food-hub.js');
const root = path.join(__dirname, '..');

function page(name, values = {}, denied = false) {
  const html = fs.readFileSync(path.join(root, name), 'utf8');
  const elements = new Map();
  function element() { return {style: {}, children: [], classList: {add() {}, remove() {}, contains() {return false;}}, appendChild(child) {this.children.push(child);}, textContent: '', innerHTML: ''}; }
  for (const match of html.matchAll(/id="([^"]+)"/g)) elements.set(match[1], element());
  const context = vm.createContext({
    window: {FoodHub: FH, SpeechRecognition() {throw Error('Simulated controls must not request a microphone');}},
    document: {getElementById(id) {assert.ok(elements.has(id), id); return elements.get(id);}, createElement: element},
    navigator: {}, localStorage: {
      getItem(key) {if (denied) throw Error('denied'); return values[key] || null;},
      setItem(key, value) {if (denied) throw Error('denied'); values[key] = String(value);}
    }, setTimeout() {}, console
  });
  Object.assign(context, context.window);
  context.window = context;
  for (const match of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) if (!match[0].includes('type="application/ld+json"')) new vm.Script(match[1]).runInContext(context);
  return {context, elements, values, execute(code) {return vm.runInContext(code, context);}};
}

test('demo sample, log, history, skip, trial gate and reset controls', () => {
  const p = page('demo.html');
  assert.equal(p.elements.get('sampleStrip').children.length, 8);
  p.elements.get('sampleStrip').children[0].onclick();
  p.elements.get('logBtn').onclick();
  assert.equal(p.execute('daily.consumed'), 285);
  p.elements.get('historyBtn').onclick();
  assert.equal(p.elements.get('historyPanel').style.display, 'block');
  assert.equal(p.elements.get('historyList').children[0].textContent, 'Pizza — 285 kcal');
  p.elements.get('btnVoice').onclick();
  p.elements.get('skipBtn').onclick();
  assert.equal(p.execute('currentScan'), null);
  p.elements.get('btnTempleTap').onclick();
  p.elements.get('btnTempleTap').onclick();
  p.elements.get('btnTempleTap').onclick();
  p.elements.get('skipBtn').onclick();
  p.elements.get('btnTempleTap').onclick();
  assert.equal(p.execute('currentScan'), null);
  assert.equal(p.execute('scanCount'), 5);
  p.elements.get('btnCamera').onclick();
  p.elements.get('btnGesture').onclick();
  p.elements.get('closeHistoryBtn').onclick();
  p.elements.get('resetBtn').onclick();
  assert.equal(p.execute('daily.consumed'), 0);
  assert.equal(p.execute('scanCount'), 0);
});

test('demo works when storage is denied or malformed', () => {
  for (const p of [page('demo.html', {}, true), page('demo.html', {gfc_demo_daily: '{bad', gfc_demo_scans: 'bad'}), page('demo.html', {gfc_demo_daily: JSON.stringify({date: FH.todayISO(), meals: null})})]) {
    p.elements.get('btnVoice').onclick();
    p.elements.get('logBtn').onclick();
    assert.equal(p.execute('daily.meals.length'), 1);
  }
});

test('demo rolls over while open before logging a meal', () => {
  const p = page('demo.html');
  p.execute("daily.date = '2000-01-01'; daily.consumed = 1000; scanFood(SAMPLES[0]); logMeal();");
  assert.equal(p.execute('daily.consumed'), 285);
  assert.equal(p.execute('daily.date'), FH.todayISO());
});

test('day keys use local calendar components', () => {
  assert.equal(FH.todayISO({getFullYear: () => 2026, getMonth: () => 9, getDate: () => 21}), '2026-10-21');
});

test('tracker restores macro totals from existing meals and ignores stale summaries', () => {
  const daily = {consumed: 100, meals: [{cal: 100, p: 5, c: 20, f: 1}], macros: {cal: 999, p: 999}};
  assert.deepEqual(FH.trackMeal(daily, {cal: 50, p: 2, c: 3, f: 4}).macros, {cal: 150, p: 7, c: 23, f: 5});
  assert.equal(daily.macros.cal, 999);
});

test('CSV exports actual logged names, timestamps, newlines and custom separators', () => {
  const date = new Date(2026, 9, 21, 12);
  const csv = FH.exportCsv([{name: 'Apple|Pear', ts: date.getTime(), cal: 95}], {sep: '|'});
  assert.ok(csv.includes('2026-10-21|"Apple|Pear"|95|0|0|0'));
  assert.ok(FH.exportCsv([{name: 'A\nB'}]).includes('"A\nB"'));
});

test('full app handles failed scans and prevents concurrent scans', async () => {
  const p = page('index.html');
  p.elements.get('video').readyState = 0;
  await p.execute('doScan()');
  assert.equal(p.execute('scanCount'), 0);
  assert.equal(p.execute('scanning'), false);
  p.elements.get('video').readyState = 2;
  p.execute('model = {classify: () => new Promise(resolve => {window.finishScan = resolve;})}');
  const pending = p.execute('doScan()');
  await p.execute('doScan()');
  p.context.window.finishScan([{className: 'pizza', probability: 0.9}]);
  await pending;
  assert.equal(p.execute('scanCount'), 1);
  assert.equal(p.execute('currentScan.cal'), 285);
});


test('manifest and service-worker assets stay within an application sub-path', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
  const base = 'https://example.invalid/apps/food/';
  for (const ref of [manifest.start_url, manifest.scope, ...manifest.icons.map(i => i.src), ...manifest.screenshots.map(i => i.src), ...manifest.shortcuts.map(i => i.url)]) {
    assert.ok(new URL(ref, base).href.startsWith(base), ref);
    assert.ok(fs.existsSync(path.join(root, ref.split(/[?#]/)[0])), ref);
  }
  let assets;
  const listeners = {};
  vm.runInNewContext(fs.readFileSync(path.join(root, 'sw.js'), 'utf8'), {
    self: {registration: {scope: base}, addEventListener(type, cb) {listeners[type] = cb;}, skipWaiting() {}},
    caches: {open: async () => ({addAll: async list => {assets = list;}})}
  });
  return new Promise((resolve, reject) => listeners.install({waitUntil(promise) {promise.then(() => {
    for (const ref of assets) {
      assert.ok(new URL(ref, base).href.startsWith(base), ref);
      assert.ok(fs.existsSync(path.join(root, ref)), ref);
    }
    assert.ok(assets.includes('demo.html'));
    assert.ok(assets.includes('food-hub.js'));
  }).then(resolve, reject);}}));
});
