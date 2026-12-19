'use strict';
const assert=require('node:assert/strict');
const C=require('../core.js');
let passed=0;
function test(name,fn){try{fn();passed++;console.log('ok -',name);}catch(e){console.error('not ok -',name);throw e;}}

// 1 Notes
test('notes tree nesting + block move',()=>{const tree=C.noteTree([{id:'a',parent_id:null,title:'A'},{id:'b',parent_id:'a',title:'B'}]);assert.equal(tree[1].depth,1);assert.equal(C.moveBlock([{id:'1'},{id:'2'}],'2',-1)[0].id,'2');});
// 2 Todo
test('todo recurrence weekly/monthly',()=>{assert.equal(C.nextOccurrence('2026-01-05','FREQ=WEEKLY;INTERVAL=2'),'2026-01-19');assert.equal(C.nextOccurrence('2026-01-31','FREQ=MONTHLY'),'2026-03-03');});
// 3 Links
test('link sorting + clicks',()=>{assert.equal(C.sortLinks([{id:'b',position:1},{id:'a',position:0}])[0].id,'a');assert.equal(C.recordLinkClick([{id:'a',clicks:1}],'a')[0].clicks,2);});
// 4 Booking
test('booking slots + conflicts',()=>{const slots=C.generateSlots('2026-01-05','09:00','10:00',30);assert.equal(slots.length,2);assert.equal(C.slotAvailable(slots[0],[{date:'2026-01-05',start:'09:00',end:'09:30',status:'confirmed'}]),false);});
// 5 Shortener
test('short codes + analytics',()=>{assert.equal(C.shortCode('https://example.com').length,6);const a=C.clickAnalytics([{country:'FR',device:'Mobile',day:'2026-01-01'}]);assert.equal(a.byCountry.FR,1);assert.equal(a.byDevice.Mobile,1);});
// 6 Forms
test('form validation + results',()=>{assert.equal(C.validateAnswer({type:'email',required:true},'bad'),'Invalid email');const r=C.formResults({questions:[{id:'q',label:'Score',type:'rating'}]},[{answers:{q:'5'}},{answers:{q:'3'}}]);assert.equal(r[0].average,4);});
// 7 Kanban
test('kanban move repositions',()=>{const cards=C.moveCard([{id:'a',column_id:'x',position:0},{id:'b',column_id:'y',position:0}],'a','y',0);assert.equal(cards.find(c=>c.id==='a').position,0);assert.equal(cards.find(c=>c.id==='b').position,1);});
// 8 Habits
test('habit streak + rate',()=>{assert.equal(C.habitStreak(['2026-01-01','2026-01-02','2026-01-03'],'2026-01-03'),3);assert.equal(C.completionRate(['2026-01-03'],2,'2026-01-03'),0.5);});
// 9 Split
test('split balances + simplification',()=>{const bal=C.splitBalances([{payer:'A',amount_cents:9000,participants:['A','B','C']}],['A','B','C']);assert.deepEqual(bal,{A:6000,B:-3000,C:-3000});assert.equal(C.simplifyDebts(bal).length,2);});
// 10 Newsletter
test('contacts CSV + batches + unsubscribe token',()=>{const c=C.parseContactsCSV('name,email\nDemo,demo@example.com');assert.equal(c[0].email,'demo@example.com');assert.equal(C.batches([1,2,3],2).length,2);assert.equal(C.unsubscribeToken('A@Example.com'),C.unsubscribeToken('a@example.com'));});
// 11 Digital
test('download token only for paid orders',()=>{const order={id:'o1',status:'paid'};assert.equal(C.canDownload(order,C.downloadToken('o1')),true);assert.equal(C.canDownload({...order,status:'pending'},C.downloadToken('o1')),false);});
// 12 Recorder
test('recorder duration + mime choice',()=>{assert.equal(C.formatDuration(3661),'01:01:01');assert.equal(C.recorderMimeType(['a','b'],t=>t==='b'),'b');});
// 13 Language
test('language grading, level, leaderboard',()=>{const g=C.gradeLesson({questions:[{answer:'Hola'}]},['hola']);assert.equal(g.xp,10);assert.equal(C.xpLevel(400),3);assert.equal(C.leaderboard([{name:'b',xp:1,streak:9},{name:'a',xp:2,streak:0}])[0].name,'a');});
// 14 AI chat
test('SSE parsing + safe markdown',()=>{assert.equal(C.parseSSEChunk('data: {"choices":[{"delta":{"content":"Hi"}}]}'),'Hi');assert.ok(C.miniMarkdown('<script>x</script> **ok**').includes('&lt;script&gt;'));assert.ok(C.miniMarkdown('**ok**').includes('<strong>ok</strong>'));});
// 15 Copy
test('copy templates prompt + local generation',()=>{assert.ok(C.buildTemplatePrompt('ad',{product:'Forge',audience:'makers',benefit:'save time'}).includes('Forge'));assert.ok(C.localCopy('post',{topic:'Shipping'}).includes('Shipping'));});
// 16 Room chat
test('room dedupe + presence',()=>{assert.equal(C.dedupeMessages([{id:'1',at:'2026-01-01'},{id:'1',at:'2026-01-01'}]).length,1);assert.deepEqual(C.presenceList([{name:'A',last_seen:new Date().toISOString()}]),['A']);});
// 17 Automations
test('automation match, queue, retry backoff',()=>{assert.equal(C.automationMatches({trigger:'order.paid',filter:'pro',enabled:true},{type:'order.paid',payload:{plan:'pro'}}),true);assert.equal(C.enqueueJob([],{action:'webhook'})[0].status,'queued');assert.equal(C.nextRetryDelay(3),4000);});
// 18 Shop
test('cart add + totals',()=>{const cart=C.addToCart([],'p1',2);const totals=C.cartTotals(cart,[{id:'p1',price_cents:1000}],0.2,500);assert.equal(totals.total_cents,2900);assert.equal(C.addToCart(cart,'p1',-2).length,0);});
// Cross-cutting
test('import validation + slug + money',()=>{assert.equal(C.validateImport({app:'AppForge Suite',state:{}}),true);assert.equal(C.validateImport({app:'Other',state:{}}),false);assert.equal(C.slugify('Café Launch!'),'cafe-launch');assert.ok(C.money(1234,'EUR').includes('12'));});

console.log(`\n${passed}/19 tests passed (18 modules + cross-cutting)`);
