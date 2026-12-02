const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { fixture } = require('./support/catalog-lab.cjs');
const { report } = require('./support/ads-fixtures.cjs');

const appSource = fs.readFileSync('src/app.js', 'utf8');
const validationSource = fs.readFileSync('validar.cjs', 'utf8');
const runtimeSource = validationSource.slice(validationSource.indexOf('function runtime('), validationSource.indexOf('// Dados sintéticos exclusivos dos testes;'));
const harness = vm.createContext({ vm, script: appSource, URL });
vm.runInContext(runtimeSource + ';globalThis.makeRuntime=runtime;', harness);
const deferred = () => { let resolve, reject; const promise = new Promise((yes, no) => { resolve = yes; reject = no; }); return { promise, resolve, reject }; };
const clone = x => JSON.parse(JSON.stringify(x));

function createApp() {
 const app = harness.makeRuntime();
 app.sandbox.AbortController = AbortController;
 const data = fixture();
 const seed = data.products[0];
 data.products = [0,1,2,3].map(i => ({ ...clone(seed), id:'product-'+i, name:'Produto '+i,
  mercadoLivre:{...seed.mercadoLivre,itemId:'MLB123456789'+i}, mlAds:undefined }));
 const baseDate = app.run('adsCurrentPeriod().dateTo');
 const old = report({baseDate,itemId:data.products[0].mercadoLivre.itemId});
 data.adsHistory = clone(old); data.adsReports = [clone(old)];
 data.adsAccounts = []; data.adsReconciliations = [];
 app.sandbox.input = data;
 app.run("state=input; mlConnection={connected:true,account:{id:123,nickname:'Teste'}}; adsHistoryUi.initialized=true; $('ads-history-base').value=state.adsHistory.baseDate; $('ads-history-bucket').value='7'; renderAdsHistory();");
 app.run("fetchItemSalesPages=async()=>{throw Object.assign(Error('Sem permissão'),{status:403});}");
 let writes=0; app.sandbox.ConduzCatalog={onLocalChange(){writes++;}};
 function batch(ids) { const parts=ids.map(itemId=>report({baseDate,itemId,fetchedAt:new Date().toISOString()}));return {history:{...parts[0],items:parts.map(p=>p.items[0])}}; }
 return {app,old,baseDate,batch,writes:()=>writes};
}

test('cancelamento durante o segundo lote preserva o relatório anterior e não salva parciais', async()=>{
 const {app,batch,writes}=createApp(), wait=deferred(), arrived=deferred(); let calls=0,signal;
 app.sandbox.requestMock=async (_action,options)=>{calls++;if(calls===1)return batch(options.body.itemIds);signal=options.signal;arrived.resolve();return wait.promise;};
 app.run('mlRequest=requestMock'); const before=app.run('JSON.stringify(state)');
 const pending=app.run('refreshAdsHistory(true)'); await arrived.promise;
 assert.equal(app.get('ads-history-progress-bar').value,2);
 assert.equal(app.run('JSON.stringify(state)'),before);assert.equal(writes(),0);
 app.get('ads-history-cancel').onclick();assert.equal(signal.aborted,true);wait.resolve(batch(['MLB1234567892','MLB1234567893'])); await pending;
 assert.equal(app.run('JSON.stringify(state)'),before);assert.equal(writes(),0);
 assert.match(app.get('ads-history-status').textContent,/cancelada.*preservado/i);
 assert.equal(app.get('ads-history-progress').hidden,true);
});

test('falha após um lote preserva os dados e informa que a consulta não foi concluída', async()=>{
 const {app,batch,writes}=createApp();let calls=0;
 app.sandbox.requestMock=async (_action,options)=>{if(++calls===1)return batch(options.body.itemIds);throw Error('Falha de rede');};
 app.run('mlRequest=requestMock');const before=app.run('JSON.stringify(state)');await app.run('refreshAdsHistory(true)');
 assert.equal(app.run('JSON.stringify(state)'),before);assert.equal(writes(),0);
 assert.match(app.get('ads-history-status').textContent,/Falha de rede.*preservado/i);
});

test('sucesso salva o relatório completo uma vez e preserva produtos e outros dados', async()=>{
 const {app,batch,writes}=createApp();app.sandbox.requestMock=async (_action,options)=>batch(options.body.itemIds);
 app.run('mlRequest=requestMock');const before=clone(app.run('state'));
 await app.run('refreshAdsHistory(true)');const after=clone(app.run('state'));
 assert.equal(writes(),1);assert.equal(after.adsHistory.items.length,4);assert.equal(after.adsReports[0].items.length,4);
 assert.deepEqual(after.products,before.products);assert.deepEqual(after.kits,before.kits);assert.deepEqual(after.adsReconciliations,before.adsReconciliations);
 assert.match(app.get('ads-history-status').textContent,/4 anúncio\(s\) atualizado\(s\)/);
 assert.match(app.get('ads-history-status').textContent,/sem faturamento completo/i);
});

test('falha de armazenamento não substitui o relatório na memória nem sincroniza', async()=>{
 const {app,batch,writes}=createApp();app.sandbox.requestMock=async (_action,options)=>batch(options.body.itemIds);
 app.run("mlRequest=requestMock;localStorage.setItem=()=>{throw Error('Sem espaço');}");const before=app.run('JSON.stringify(state)');
 await app.run('refreshAdsHistory(true)');assert.equal(app.run('JSON.stringify(state)'),before);assert.equal(writes(),0);
 assert.match(app.get('ads-history-status').textContent,/Sem espaço.*preservado/i);
});

test('alteração nos anúncios durante a consulta descarta o resultado sem desfazer a edição',async()=>{
 const {app,batch,writes}=createApp(),wait=deferred(),arrived=deferred();let calls=0;
 app.sandbox.requestMock=async (_action,options)=>{if(++calls===1)return batch(options.body.itemIds);arrived.resolve();return wait.promise;};
 app.run('mlRequest=requestMock');const originalReport=app.run('JSON.stringify(state.adsHistory)');
 const pending=app.run('refreshAdsHistory(true)');await arrived.promise;
 app.run('state.products.pop()');wait.resolve(batch(['MLB1234567892','MLB1234567893']));await pending;
 assert.equal(app.run('state.products.length'),3);assert.equal(app.run('JSON.stringify(state.adsHistory)'),originalReport);assert.equal(writes(),0);
 assert.match(app.get('ads-history-status').textContent,/anúncios cadastrados mudaram.*preservado/i);
});
