const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('src/app.js', 'utf8');
const boot = source.slice(source.indexOf('async function initReadOnlyCatalog(){'));

function fixture({ allowed = true, owner = '123' } = {}) {
 const requests = [], elements = new Map(), listeners = {}, data = { products: [{ cost: 31.05, margin: 20 }], owner };
 function element(id) {
  if (!elements.has(id)) elements.set(id, { id, textContent: '', removedClasses: [], classList: { add(){}, remove(name){ elements.get(id).removedClasses.push(name); } }, setAttribute(){}, inert: true });
  return elements.get(id);
 }
 const context = vm.createContext({
  URL, location: new URL('https://example.test/?consulta=somente-leitura'),
  document: { body: { classList: { add(){} } }, head: { append(){} }, createElement: () => ({}), addEventListener: (name, fn) => { listeners[name] = fn; } },
  $: element, state: null, defaults: () => ({}), validState: value => Array.isArray(value.products),
  catalogOwners: value => new Set([value.owner]), render() {},
  fetch: async (input, options = {}) => {
   requests.push({ input, method: options.method ?? 'GET' });
   const body = input === '/api/ml/status'
    ? { connected: true, accessRequired: true, accessGranted: allowed, account: { id: 123 } }
    : { revision: 8, data };
   return { ok: true, json: async () => body };
  }
 });
 vm.runInContext(boot, context);
 return { context, requests, elements, listeners };
}

test('consulta lê somente a conta autorizada e bloqueia gravações e outras APIs', async () => {
 const f = fixture(); await f.context.initReadOnlyCatalog();
 assert.deepEqual(f.requests.map(r => r.input), ['/api/ml/status', '/api/catalog']);
 assert.ok(f.requests.every(r => r.method === 'GET'));
 assert.equal(f.context.state.products[0].cost, 31.05);
 assert.equal(f.context.state.products[0].margin, 20);
 assert.match(f.elements.get('cloud-catalog-status').textContent, /versão 8/);
 assert.ok(f.elements.get('read-only-manual').removedClasses.includes('hidden'));
 await assert.rejects(f.context.fetch('/api/catalog', { method: 'PUT' }), /bloqueada/);
 await assert.rejects(f.context.fetch('/api/ml/ads', { method: 'POST' }), /bloqueada/);
 await assert.rejects(f.context.fetch('https://other.test/api/catalog'), /bloqueada/);
 assert.equal(f.requests.length, 2);
});

test('consulta permite o link do manual e continua bloqueando botões de alteração', async () => {
 const f = fixture(); await f.context.initReadOnlyCatalog();
 const dispatch = button => {
  const result = { prevented: false, stopped: false };
  f.listeners.click({ target: { closest: () => button }, preventDefault(){ result.prevented = true; }, stopImmediatePropagation(){ result.stopped = true; } });
  return result;
 };
 assert.deepEqual(dispatch(null), { prevented: false, stopped: false });
 assert.deepEqual(dispatch({ id: 'sort-direction' }), { prevented: false, stopped: false });
 assert.deepEqual(dispatch({ id: 'add' }), { prevented: true, stopped: true });
 assert.deepEqual(f.requests.map(r => r.input), ['/api/ml/status', '/api/catalog']);
});

test('consulta não expõe o catálogo sem autorização nem aceita dados de outra conta', async () => {
 const unauthorized = fixture({ allowed: false }); await unauthorized.context.initReadOnlyCatalog();
 assert.deepEqual(unauthorized.requests.map(r => r.input), ['/api/ml/status']);
 assert.match(unauthorized.elements.get('access-account').textContent, /Consulta não iniciada/);
 const mismatch = fixture({ owner: '456' }); await mismatch.context.initReadOnlyCatalog();
 assert.equal(mismatch.context.state, null);
 assert.match(mismatch.elements.get('access-account').textContent, /não pôde ser validada/);
});
