const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const fixtures=require('./support/ml-import-fixtures.cjs'),clone=x=>JSON.parse(JSON.stringify(x));
const adsFixtures=require('./support/ads-fixtures.cjs');
function app(){
 let time=Date.parse(fixtures.stamp),synced=true;const nodes=new Map(),storage=new Map(),sessions=new Map(),calls=[],saved=[],timers=[];
 const get=id=>{if(!nodes.has(id))nodes.set(id,{value:'',textContent:'',open:false,disabled:false,classList:{toggle(){}},showModal(){this.open=true;},close(){this.open=false;}});return nodes.get(id);};
 const memory=map=>({getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)});
 const c=vm.createContext({URL,Date:class extends Date{constructor(...args){super(...(args.length?args:[time]));}static now(){return time;}},document:{hidden:false,getElementById:get,addEventListener(){}},localStorage:memory(storage),sessionStorage:memory(sessions),setTimeout:(f,delay)=>{timers.push({f,delay});return timers.length;},clearTimeout(){},setInterval(){},addEventListener(){},render(){},renderMlConnection(){},toast(){},ConduzCatalog:{readyForImport:()=>true,isSynced:()=>synced,async sync(){},disconnect(){c.ConduzMlPolicy?.disconnected();}},ConduzAccess:{acceptConnection(){}},fetch:async(url,options)=>{calls.push({url,options});if(options.method==='POST')return Response.json({dataPolicy:{sellerId:'123',epoch:1,enabled:false,purgedAt:new Date(time).toISOString()}});return Response.json({revision:1,counts:{products:2,kits:2,pending:0,reports:1,manualReconciliations:2}});},persist(){saved.push(clone(vm.runInContext('state',c)));return !c.failStorage;}});
 vm.runInContext(fs.readFileSync('shared/ml-data-rules.js','utf8'),c);const src=fs.readFileSync('src/app.js','utf8');vm.runInContext(src.slice(0,src.indexOf('let state=defaults()'))+'\n'+['savedAdsPricingInput','pricingMatches'].map(n=>src.match(new RegExp('^function '+n+'.*$','m'))[0]).join('\n'),c);
 c.seed=fixtures.data();vm.runInContext('let state=seed;activeCatalogAccount="123";KEY=accountCatalogKey("123");let mlConnection={configured:true,connected:true,account:{id:123,nickname:"FICTÍCIA"}},currentPricesBusy=false,mlAdsBusy=false,kitEditing=null,kitItems=new Map(),adsUi={busy:false},adsHistoryUi={busy:false};',c);
 vm.runInContext(fs.readFileSync('src/ml-catalog-import.js','utf8'),c);const loader=fixtures.requests();c.mlRequest=async(action,options)=>{calls.push({action,options});if(action==='refresh-lease')return {acquired:true,owner:null};if(action==='disconnect')return {};return loader.request(action,options);};vm.runInContext(fs.readFileSync('src/ml-data-policy.js','utf8'),c);
 return {c,get,storage,sessions,calls,saved,timers,api:c.ConduzMlPolicy,data:()=>clone(vm.runInContext('state',c)),run:s=>vm.runInContext(s,c),unsynced:()=>{synced=false;},time:n=>{time+=n;}};
}
test('renova somente dados importados e não confirma janela compartilhada se a gravação falhar',async()=>{
 const a=app(),before=a.data();a.api.catalogReady(123);await a.api.refresh();assert.equal(a.saved.length,1);assert.equal(a.data().products[0].cost,before.products[0].cost);assert.equal(a.data().products[0].margin,20);assert.equal(a.data().products[0].mercadoLivre.price,55);assert.match(a.get('ml-data-status').textContent,/renovados/);
 a.time(5*3600000+1);a.unsynced();await a.api.refresh();assert.match(a.get('ml-data-status').textContent,/aguardam/);
});
test('não disputa uma revisão aberta nem faz consulta antes do Retry-After compartilhado',async()=>{
 const a=app();a.api.catalogReady(123);a.get('product-dialog').open=true;await a.api.refresh();assert.equal(a.calls.length,0);a.get('product-dialog').open=false;
 a.api.noteError({status:429,retryAfter:120});assert.throws(()=>a.api.checkWait('pricing'),/espera/);await a.api.refresh();assert.equal(a.calls.length,0);a.time(120001);assert.doesNotThrow(()=>a.api.checkWait('pricing'));
});
test('política de encerramento limpa cache, base de sincronização e cópia anterior sem alterar custos ou outra empresa',()=>{
 const a=app(),before=a.data();a.storage.set('margem.painel.v1.account.123',JSON.stringify(before));a.storage.set('margem.painel.v1.account.456','OUTRA EMPRESA');a.storage.set('conduz.catalog.sync.v1.123',JSON.stringify({revision:1,base:before}));a.storage.set('conduz.catalog.before-sharing.123',JSON.stringify({data:before}));
 a.api.acceptPolicy({sellerId:'123',epoch:1,enabled:false,purgedAt:'2026-11-26T12:00:00Z'});assert.equal(a.data().products[0].mercadoLivre,undefined);assert.equal(a.data().products[0].cost,10);assert.equal(JSON.parse(a.storage.get('conduz.catalog.sync.v1.123')).base.products[0].mercadoLivre,undefined);assert.equal(JSON.parse(a.storage.get('conduz.catalog.before-sharing.123')).data.products[0].mercadoLivre,undefined);assert.equal(a.storage.get('margem.painel.v1.account.456'),'OUTRA EMPRESA');assert.equal(a.api.epoch(123),1);
});
test('limpeza de Ads remove cópias antigas e mantém vínculos e dados de outra empresa',()=>{
 const a=app(),before=a.data();before.adsReports=[adsFixtures.report(),adsFixtures.report({sellerId:456})];before.adsAccounts=[adsFixtures.account(),adsFixtures.account({sellerId:456})];before.adsReconciliations=[adsFixtures.reconciliation(),adsFixtures.reconciliation(adsFixtures.report({sellerId:456}).items[0].periods[0])];
 a.c.seedAds=before;a.run('state=seedAds');a.storage.set('margem.painel.v1.account.123',JSON.stringify(before));a.storage.set('margem.painel.v1.account.456','OUTRA EMPRESA');a.storage.set('conduz.catalog.sync.v1.123',JSON.stringify({revision:1,base:before}));
 a.api.acceptPolicy({sellerId:'123',epoch:0,enabled:true,purgedAt:null,adsPurgedAt:'2026-11-26T14:00:00Z'});
 assert.deepEqual(a.data().adsReports.map(r=>r.sellerId),[456]);assert.deepEqual(a.data().adsAccounts.map(r=>r.sellerId),[456]);assert.deepEqual(a.data().adsReconciliations.map(r=>r.sellerId),[456]);
 assert.deepEqual(a.data().products[0].mercadoLivre,before.products[0].mercadoLivre);assert.equal(a.data().products[0].cost,before.products[0].cost);
 assert.deepEqual(JSON.parse(a.storage.get('conduz.catalog.sync.v1.123')).base.adsReports.map(r=>r.sellerId),[456]);assert.equal(a.storage.get('margem.painel.v1.account.456'),'OUTRA EMPRESA');
});
test('revisão de Ads só remove após confirmação e mantém a conta conectada',async()=>{
 const a=app(),before=a.data();let connected=0;
 a.c.ConduzCatalog.connect=async()=>{connected++;};
 a.c.fetch=async(url,options)=>{a.calls.push({url,options});return options.method==='POST'?Response.json({dataPolicy:{sellerId:'123',epoch:0,enabled:true,purgedAt:null,adsPurgedAt:'2026-11-26T14:00:00Z'}}):Response.json({revision:1,counts:{products:2,kits:2,pending:0,reports:1,manualReconciliations:2}});};
 await a.get('ads-clean-open').onclick();assert.equal(a.get('ads-clean-dialog').open,true);assert.equal(a.calls.filter(c=>c.options?.method==='POST').length,0);
 a.get('ads-clean-confirmation').value='REMOVER ADS';await a.get('ads-clean-form').onsubmit({preventDefault(){}});
 const request=a.calls.find(c=>c.options?.method==='POST');assert.equal(JSON.parse(request.options.body).action,'purge-ads');assert.equal(JSON.parse(request.options.body).revision,1);
 assert.equal(connected,1);assert.equal(a.run('mlConnection.connected'),true);assert.deepEqual(a.data().products[0].mercadoLivre,before.products[0].mercadoLivre);
});
test('abrir e cancelar revisão não removem dados, confirmação envia conta, geração e revisão do catálogo',async()=>{
 const a=app(),before=a.data();await a.get('ml-retention-open').onclick();assert.equal(a.get('ml-retention-dialog').open,true);assert.deepEqual(a.data(),before);assert.equal(a.calls.filter(c=>c.options?.method==='POST').length,0);a.get('ml-retention-cancel').onclick();assert.deepEqual(a.data(),before);
 await a.get('ml-retention-open').onclick();a.get('ml-retention-confirmation').value='REMOVER IMPORTADOS';await a.get('ml-retention-form').onsubmit({preventDefault(){}});const call=a.calls.find(c=>c.url&&c.options.method==='POST');assert.equal(call.options.headers['X-Conduz-Catalog-Account'],'123');assert.equal(JSON.parse(call.options.body).revision,1);assert.equal(a.data().products[0].cost,10);assert.equal(a.data().products[0].mercadoLivre,undefined);
});
