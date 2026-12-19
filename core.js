/* AppForge Suite core logic. Pure functions shared by browser UI and Node tests. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AppForgeCore = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const uid = (prefix='id') => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,9)}`;
  const clone = value => JSON.parse(JSON.stringify(value));
  const clean = value => String(value ?? '').trim();
  const slugify = value => clean(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'item';
  const money = (cents, currency='EUR') => new Intl.NumberFormat('en', {style:'currency', currency}).format((Number(cents)||0)/100);

  // 1. BlockNest notes
  function noteTree(pages) {
    const byParent = new Map();
    pages.forEach(p => { const k=p.parent_id||'root'; if(!byParent.has(k)) byParent.set(k,[]); byParent.get(k).push(p); });
    const walk=(parent,depth)=> (byParent.get(parent)||[]).slice().sort((a,b)=>a.title.localeCompare(b.title)).flatMap(p=>[{...p,depth},...walk(p.id,depth+1)]);
    return walk('root',0);
  }
  function moveBlock(blocks, id, direction) {
    const out=clone(blocks), i=out.findIndex(b=>b.id===id), j=i+direction;
    if(i<0||j<0||j>=out.length) return out;
    [out[i],out[j]]=[out[j],out[i]]; return out;
  }

  // 2. TaskLoop recurrence (small RRULE subset: FREQ=DAILY|WEEKLY|MONTHLY|YEARLY;INTERVAL=n;COUNT=n)
  function parseRRule(rule='') {
    const out={freq:'DAILY',interval:1,count:null};
    clean(rule).split(';').forEach(part=>{const [k,v]=part.split('='); if(k==='FREQ')out.freq=v; if(k==='INTERVAL')out.interval=Math.max(1,parseInt(v)||1); if(k==='COUNT')out.count=parseInt(v)||null;});
    return out;
  }
  function nextOccurrence(dateISO, rule) {
    const d=new Date(dateISO+'T12:00:00Z'), r=parseRRule(rule);
    if(r.freq==='WEEKLY') d.setUTCDate(d.getUTCDate()+7*r.interval);
    else if(r.freq==='MONTHLY') d.setUTCMonth(d.getUTCMonth()+r.interval);
    else if(r.freq==='YEARLY') d.setUTCFullYear(d.getUTCFullYear()+r.interval);
    else d.setUTCDate(d.getUTCDate()+r.interval);
    return d.toISOString().slice(0,10);
  }

  // 3. LinkLane
  function sortLinks(links){return clone(links).sort((a,b)=>(a.position??0)-(b.position??0));}
  function recordLinkClick(links,id,at=new Date().toISOString()){return links.map(l=>l.id===id?{...l,clicks:(l.clicks||0)+1,last_click_at:at}:l);}

  // 4. SlotBook
  function generateSlots(dateISO,start='09:00',end='17:00',minutes=30,breaks=[]) {
    const toMin=t=>{const [h,m]=t.split(':').map(Number);return h*60+m;};
    const fmt=m=>`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
    const slots=[];
    for(let m=toMin(start);m+minutes<=toMin(end);m+=minutes){
      if(breaks.some(b=>m<toMin(b.end)&&m+minutes>toMin(b.start))) continue;
      slots.push({date:dateISO,start:fmt(m),end:fmt(m+minutes),id:`${dateISO}T${fmt(m)}`});
    }
    return slots;
  }
  function slotAvailable(slot,bookings){return !bookings.some(b=>b.date===slot.date&&b.start<slot.end&&slot.start<b.end&&b.status!=='cancelled');}

  // 5. ShortPath
  function shortCode(input,length=6){
    let h=2166136261; const s=String(input);
    for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
    const chars='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'; let out='';
    let x=h>>>0; for(let i=0;i<length;i++){out+=chars[x%62];x=Math.floor(x/62)+i*17;}
    return out;
  }
  function clickAnalytics(clicks){
    const by=(key)=>clicks.reduce((a,c)=>{const k=c[key]||'Unknown';a[k]=(a[k]||0)+1;return a;},{});
    return {total:clicks.length,byCountry:by('country'),byDevice:by('device'),byDay:by('day')};
  }

  // 6. FormFlow
  function validateAnswer(question,value){
    if(question.required && (value===undefined||value===null||clean(value)==='')) return 'Required';
    if(question.type==='email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email';
    if(question.type==='number' && value!=='' && Number.isNaN(Number(value))) return 'Invalid number';
    if(question.type==='choice' && value && !(question.options||[]).includes(value)) return 'Invalid choice';
    return '';
  }
  function formResults(form,responses){
    return form.questions.map(q=>{
      const vals=responses.map(r=>r.answers[q.id]).filter(v=>v!==undefined&&v!=='');
      const counts={}; vals.forEach(v=>counts[v]=(counts[v]||0)+1);
      const numeric=q.type==='number'||q.type==='rating'?vals.map(Number).filter(Number.isFinite):[];
      return {question:q.label,total:vals.length,counts,average:numeric.length?numeric.reduce((a,b)=>a+b,0)/numeric.length:null};
    });
  }

  // 7. FlowBoard
  function moveCard(cards,cardId,columnId,position){
    const out=clone(cards); const card=out.find(c=>c.id===cardId); if(!card)return out;
    card.column_id=columnId;
    const siblings=out.filter(c=>c.column_id===columnId&&c.id!==cardId).sort((a,b)=>a.position-b.position);
    siblings.splice(Math.max(0,Math.min(position,siblings.length)),0,card);
    siblings.forEach((c,i)=>c.position=i); return out;
  }

  // 8. StreakGarden
  function habitStreak(checkins,todayISO){
    const set=new Set(checkins); let d=new Date(todayISO+'T12:00:00Z'), streak=0;
    if(!set.has(todayISO)) d.setUTCDate(d.getUTCDate()-1);
    while(set.has(d.toISOString().slice(0,10))){streak++;d.setUTCDate(d.getUTCDate()-1);}
    return streak;
  }
  function completionRate(checkins,days,todayISO){
    const end=new Date(todayISO+'T12:00:00Z'); let done=0;
    for(let i=0;i<days;i++){const d=new Date(end);d.setUTCDate(d.getUTCDate()-i);if(checkins.includes(d.toISOString().slice(0,10)))done++;}
    return days?done/days:0;
  }

  // 9. SplitFair
  function splitBalances(expenses,members){
    const bal=Object.fromEntries(members.map(m=>[m,0]));
    expenses.forEach(e=>{
      const shares=e.shares&&Object.keys(e.shares).length?e.shares:Object.fromEntries((e.participants||members).map(m=>[m,1]));
      const totalWeight=Object.values(shares).reduce((a,b)=>a+Number(b||0),0)||1;
      bal[e.payer]=(bal[e.payer]||0)+Number(e.amount_cents||0);
      Object.entries(shares).forEach(([m,w])=>{bal[m]=(bal[m]||0)-Number(e.amount_cents||0)*Number(w)/totalWeight;});
    });
    Object.keys(bal).forEach(k=>bal[k]=Math.round(bal[k])); return bal;
  }
  function simplifyDebts(balances){
    const debtors=Object.entries(balances).filter(([,v])=>v<0).map(([name,v])=>({name,amount:-v})).sort((a,b)=>b.amount-a.amount);
    const creditors=Object.entries(balances).filter(([,v])=>v>0).map(([name,v])=>({name,amount:v})).sort((a,b)=>b.amount-a.amount);
    const out=[]; let i=0,j=0;
    while(i<debtors.length&&j<creditors.length){const pay=Math.min(debtors[i].amount,creditors[j].amount); if(pay>0)out.push({from:debtors[i].name,to:creditors[j].name,amount_cents:pay}); debtors[i].amount-=pay;creditors[j].amount-=pay;if(!debtors[i].amount)i++;if(!creditors[j].amount)j++;}
    return out;
  }

  // 10. MailNest
  function parseContactsCSV(text){
    const lines=clean(text).split(/\r?\n/).filter(Boolean); if(!lines.length)return[];
    const split=line=>line.split(/[,;\t]/).map(x=>clean(x.replace(/^"|"$/g,'')));
    const head=split(lines[0]).map(x=>x.toLowerCase()); const hasHeader=head.some(x=>x.includes('mail')||x.includes('name'));
    const rows=hasHeader?lines.slice(1):lines;
    return rows.map(line=>{const c=split(line); const email=c.find(x=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x))||''; const name=c.find(x=>x!==email)||email.split('@')[0]; return {id:uid('contact'),name,email,status:'subscribed'};}).filter(c=>c.email);
  }
  function batches(items,size=50){const out=[];for(let i=0;i<items.length;i+=size)out.push(items.slice(i,i+size));return out;}
  function unsubscribeToken(email){return shortCode('unsubscribe:'+clean(email).toLowerCase(),12);}

  // 11. DigitalShelf
  function downloadToken(orderId,secret='local-demo'){return shortCode(`${orderId}:${secret}`,16);}
  function canDownload(order,token,secret='local-demo'){return !!order&&order.status==='paid'&&token===downloadToken(order.id,secret);}

  // 12. RecordRoom
  function formatDuration(seconds){seconds=Math.max(0,Math.floor(seconds));const h=Math.floor(seconds/3600),m=Math.floor(seconds%3600/60),s=seconds%60;return [h,m,s].map((v,i)=>i===0&&!h?null:String(v).padStart(2,'0')).filter(Boolean).join(':');}
  function recorderMimeType(candidates,isSupported){return candidates.find(t=>isSupported(t))||'';}

  // 13. LinguaQuest
  function xpLevel(xp){return Math.floor(Math.sqrt(Math.max(0,xp)/100))+1;}
  function gradeLesson(lesson,answers){let correct=0;lesson.questions.forEach((q,i)=>{if(clean(answers[i]).toLowerCase()===clean(q.answer).toLowerCase())correct++;});return {correct,total:lesson.questions.length,xp:correct*10,passed:correct>=Math.ceil(lesson.questions.length*0.6)};}
  function leaderboard(players){return clone(players).sort((a,b)=>b.xp-a.xp||b.streak-a.streak);}

  // 14. ChatCanvas AI
  function parseSSEChunk(text){
    const out=[]; clean(text).split(/\r?\n/).forEach(line=>{if(!line.startsWith('data:'))return;const data=line.slice(5).trim();if(data==='[DONE]')return;try{const j=JSON.parse(data);out.push(j.choices?.[0]?.delta?.content||j.delta?.text||j.content?.[0]?.text||'');}catch{out.push(data);}});return out.join('');
  }
  function escapeHTML(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function miniMarkdown(s){
    return escapeHTML(s).replace(/```([\s\S]*?)```/g,'<pre><code>$1</code></pre>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>').replace(/\n/g,'<br>');
  }

  // 15. CopyForge
  const templates={
    ad:{label:'Ad',fields:['product','audience','benefit','tone'],prompt:v=>`Write a ${v.tone||'clear'} ad for ${v.product} aimed at ${v.audience}. Lead with this benefit: ${v.benefit}. Give 3 variants and one call to action.`},
    email:{label:'Email',fields:['goal','audience','offer','tone'],prompt:v=>`Write a ${v.tone||'friendly'} email to ${v.audience}. Goal: ${v.goal}. Offer: ${v.offer}. Include 3 subject lines.`},
    post:{label:'Social post',fields:['topic','audience','angle','tone'],prompt:v=>`Write a ${v.tone||'energetic'} social post about ${v.topic} for ${v.audience}, angle: ${v.angle}. Add a hook and 5 hashtags.`},
    product:{label:'Product description',fields:['product','features','audience','tone'],prompt:v=>`Describe ${v.product} for ${v.audience} in a ${v.tone||'clear'} tone. Features: ${v.features}. Benefits first, no invented claims.`}
  };
  function buildTemplatePrompt(kind,values){const t=templates[kind]||templates.post;return t.prompt(values||{});}
  function localCopy(kind,v){
    if(kind==='ad')return `Meet ${v.product||'your product'} — built for ${v.audience||'busy people'}. ${v.benefit||'Save time every day.'}\n\nTry it today.`;
    if(kind==='email')return `Subject: A simpler way to ${v.goal||'reach your goal'}\n\nHi,\n\n${v.offer||'Here is something useful for you.'}\n\nReply and tell me what you think.`;
    if(kind==='product')return `${v.product||'Product'} helps ${v.audience||'you'} do more with less effort.\n\n${v.features||'Thoughtful features, ready out of the box.'}`;
    return `${v.topic||'A useful idea'} — ${v.angle||'here is why it matters'}.\n\nMade for ${v.audience||'curious people'}. What would you add?`;
  }

  // 16. RoomChat
  function dedupeMessages(messages){const seen=new Set();return messages.filter(m=>{if(seen.has(m.id))return false;seen.add(m.id);return true;}).sort((a,b)=>a.at.localeCompare(b.at));}
  function presenceList(users,now=Date.now(),windowMs=30000){return users.filter(u=>now-new Date(u.last_seen).getTime()<=windowMs).map(u=>u.name).sort();}

  // 17. TriggerFlow
  function nextRetryDelay(attempt){return Math.min(60000,1000*Math.pow(2,Math.max(0,attempt-1)));}
  function enqueueJob(queue,job){return [...queue,{id:job.id||uid('job'),status:'queued',attempts:0,created_at:new Date().toISOString(),...job}];}
  function automationMatches(automation,event){return automation.enabled!==false&&automation.trigger===event.type&&(!automation.filter||JSON.stringify(event.payload||{}).includes(automation.filter));}

  // 18. ShopShelf
  function cartTotals(cart,products,taxRate=0,shippingCents=0){
    const byId=Object.fromEntries(products.map(p=>[p.id,p])); let subtotal=0,items=0;
    cart.forEach(line=>{const p=byId[line.product_id];if(!p)return;subtotal+=p.price_cents*line.qty;items+=line.qty;});
    const tax=Math.round(subtotal*taxRate); const shipping=items?shippingCents:0;
    return {items,subtotal_cents:subtotal,tax_cents:tax,shipping_cents:shipping,total_cents:subtotal+tax+shipping};
  }
  function addToCart(cart,productId,qty=1){const out=clone(cart);const line=out.find(x=>x.product_id===productId);if(line)line.qty=Math.max(0,line.qty+qty);else if(qty>0)out.push({product_id:productId,qty});return out.filter(x=>x.qty>0);}

  function validateImport(data){return !!data&&typeof data==='object'&&data.app==='AppForge Suite'&&data.state&&typeof data.state==='object';}

  return {uid,clone,clean,slugify,money,noteTree,moveBlock,parseRRule,nextOccurrence,sortLinks,recordLinkClick,generateSlots,slotAvailable,shortCode,clickAnalytics,validateAnswer,formResults,moveCard,habitStreak,completionRate,splitBalances,simplifyDebts,parseContactsCSV,batches,unsubscribeToken,downloadToken,canDownload,formatDuration,recorderMimeType,xpLevel,gradeLesson,leaderboard,parseSSEChunk,escapeHTML,miniMarkdown,templates,buildTemplatePrompt,localCopy,dedupeMessages,presenceList,nextRetryDelay,enqueueJob,automationMatches,cartTotals,addToCart,validateImport};
});
