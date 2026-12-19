'use strict';
const C = window.AppForgeCore;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = C.escapeHTML;
const today = (offset=0) => { const d=new Date(); d.setDate(d.getDate()+offset); return d.toISOString().slice(0,10); };
const nowISO = () => new Date().toISOString();
const safeUrl = u => { try { const x=new URL(u); return ['http:','https:','mailto:'].includes(x.protocol)?x.href:''; } catch { return ''; } };
const uid = C.uid;

const MODULES = [
 ['home','AF','Home','Overview','#0f766e'],
 ['notes','BN','BlockNest Notes','Create','#2563eb'],
 ['todo','TL','TaskLoop','Create','#15803d'],
 ['links','LL','LinkLane','Publish','#7c3aed'],
 ['booking','SB','SlotBook','Publish','#b45309'],
 ['shortener','SP','ShortPath','Publish','#0e7490'],
 ['forms','FF','FormFlow','Publish','#be185d'],
 ['kanban','FB','FlowBoard','Work','#1d4ed8'],
 ['habits','SG','StreakGarden','Work','#16a34a'],
 ['split','SF','SplitFair','Money','#a16207'],
 ['newsletter','MN','MailNest','Publish','#c2410c'],
 ['digital','DS','DigitalShelf','Money','#6d28d9'],
 ['recorder','RR','RecordRoom','Create','#b91c1c'],
 ['language','LQ','LinguaQuest','Learn','#65a30d'],
 ['aichat','CC','ChatCanvas AI','AI','#0f766e'],
 ['copy','CF','CopyForge','AI','#9333ea'],
 ['roomchat','RC','RoomChat','Work','#0369a1'],
 ['automations','TF','TriggerFlow','Work','#ca8a04'],
 ['shop','SS','ShopShelf','Money','#15803d'],
];
const moduleName = id => (MODULES.find(m=>m[0]===id)||[])[2] || id;

function seedState(){ return {
 version:1,
 profile:{name:'Demo User',pinHash:''},
 settings:{aiEndpoint:'',aiModel:'',webhookUrl:'',websocketUrl:''},
 notes:{selected:'page_welcome',pages:[
   {id:'page_welcome',parent_id:null,title:'Welcome',blocks:[{id:uid('block'),type:'heading',text:'Build your second brain'},{id:uid('block'),type:'paragraph',text:'Nested pages, editable blocks, checklists, quotes and code — stored locally.'},{id:uid('block'),type:'check',text:'Create a child page',done:false}]},
   {id:'page_project',parent_id:'page_welcome',title:'Project plan',blocks:[{id:uid('block'),type:'paragraph',text:'Milestones and decisions live here.'}]},
   {id:'page_ideas',parent_id:null,title:'Ideas',blocks:[{id:uid('block'),type:'quote',text:'Small tools, composed well, become a platform.'}]}
 ]},
 todo:{projects:[{id:'proj_personal',name:'Personal'},{id:'proj_work',name:'Work'}],tasks:[
   {id:uid('task'),project_id:'proj_personal',title:'Review weekly goals',due:today(1),priority:'high',done:false,rrule:'FREQ=WEEKLY;INTERVAL=1'},
   {id:uid('task'),project_id:'proj_work',title:'Prepare launch checklist',due:today(3),priority:'normal',done:false,rrule:''}
 ]},
 links:{username:'demo',headline:'Tools, writing and projects',links:[
   {id:uid('link'),label:'AppForge repository',url:'https://github.com/',position:0,clicks:12},
   {id:uid('link'),label:'Read the guides',url:'https://example.com/',position:1,clicks:5}
 ]},
 booking:{slug:'demo-consult',title:'Intro call',duration:30,start:'09:00',end:'17:00',bookings:[]},
 shortener:{links:[{id:uid('short'),code:'forge',url:'https://example.com/',clicks:[{at:nowISO(),day:today(),country:'Local demo',device:'Browser'}]}]},
 forms:{selected:'form_feedback',forms:[{id:'form_feedback',title:'Product feedback',questions:[
   {id:'q_name',label:'Your name',type:'text',required:true,options:[]},
   {id:'q_rating',label:'How useful is it?',type:'rating',required:true,options:[]},
   {id:'q_use',label:'Main use case',type:'choice',required:false,options:['Work','School','Business','Personal']}
 ],responses:[{id:uid('resp'),at:nowISO(),answers:{q_name:'Demo',q_rating:'5',q_use:'Work'}}]}]},
 kanban:{columns:[{id:'col_todo',title:'To do'},{id:'col_doing',title:'Doing'},{id:'col_done',title:'Done'}],cards:[
   {id:uid('card'),column_id:'col_todo',title:'Design landing page',position:0},
   {id:uid('card'),column_id:'col_doing',title:'Write documentation',position:0},
   {id:uid('card'),column_id:'col_done',title:'Ship MVP',position:0}
 ]},
 habits:{items:[{id:uid('habit'),name:'Read 20 minutes',checkins:[today(-2),today(-1),today()]},{id:uid('habit'),name:'Move for 30 minutes',checkins:[today(-1)]}]},
 split:{group:'Weekend trip',members:['Alex','Sam','Jo'],expenses:[
   {id:uid('exp'),title:'Groceries',payer:'Alex',amount_cents:9000,participants:['Alex','Sam','Jo']},
   {id:uid('exp'),title:'Train tickets',payer:'Sam',amount_cents:6000,participants:['Alex','Sam']}
 ]},
 newsletter:{contacts:[{id:uid('contact'),name:'Demo Reader',email:'reader@example.com',status:'subscribed'}],campaigns:[],subject:'Monthly product notes',body:'Hello,\n\nHere is what changed this month.\n\nUnsubscribe: {{unsubscribe_url}}'},
 digital:{products:[{id:'prod_guide',name:'Launch Guide PDF',price_cents:1900,file_url:'',description:'A practical digital guide.'}],orders:[]},
 recorder:{recordings:[]},
 language:{xp:120,streak:3,last_day:today(-1),players:[{name:'You',xp:120,streak:3},{name:'Demo Learner',xp:90,streak:2}],lessons:[{id:'lesson_es',title:'Spanish basics',language:'Spanish',questions:[
   {prompt:'How do you say “hello”?',options:['Hola','Gracias','Adiós'],answer:'Hola'},
   {prompt:'How do you say “thank you”?',options:['Por favor','Gracias','Mañana'],answer:'Gracias'},
   {prompt:'“Casa” means…',options:['Car','House','Book'],answer:'House'}
 ]}]},
 aichat:{conversations:[{id:'chat_1',title:'Getting started',messages:[{role:'assistant',text:'Ask me anything. Without an endpoint, I answer locally with a planning helper.'}]}]},
 copy:{history:[]},
 roomchat:{room:'general',messages:[{id:uid('msg'),room:'general',author:'Demo',text:'Welcome to the local room. Open this app in another tab to test realtime sync.',at:nowISO()}],presence:[]},
 automations:{items:[{id:uid('auto'),name:'New lead → webhook',trigger:'form.response',filter:'',action:'webhook',target:'',enabled:true}],queue:[],log:[]},
 shop:{products:[{id:'shop_notebook',name:'Field Notebook',price_cents:1400,stock:25,description:'A sturdy notebook.'},{id:'shop_sticker',name:'Maker Sticker Pack',price_cents:600,stock:100,description:'Six original stickers.'}],cart:[],orders:[]}
};}

let state;
try { state = JSON.parse(localStorage.getItem('appforge-suite-v1')) || seedState(); } catch { state = seedState(); }
let route = location.hash.replace(/^#/,'') || 'home';
let formSession = null, lessonSession = null, recorderCtx = {stream:null,recorder:null,chunks:[],url:'',started:0,timer:null};
let roomChannel = ('BroadcastChannel' in window) ? new BroadcastChannel('appforge-roomchat') : null;
let socket = null;

function save(){ localStorage.setItem('appforge-suite-v1', JSON.stringify(state)); }
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3200); }
function go(id){ location.hash=id; }
function field(id,label,type='text',value='',attrs=''){ return `<label>${esc(label)}<input id="${id}" type="${type}" value="${esc(value)}" ${attrs}></label>`; }
function area(id,label,value='',attrs=''){ return `<label>${esc(label)}<textarea id="${id}" ${attrs}>${esc(value)}</textarea></label>`; }
function select(id,label,options,value=''){ return `<label>${esc(label)}<select id="${id}">${options.map(o=>{const v=Array.isArray(o)?o[0]:o,l=Array.isArray(o)?o[1]:o;return `<option value="${esc(v)}" ${v===value?'selected':''}>${esc(l)}</option>`}).join('')}</select></label>`; }
function val(id){ return ($('#'+id)?.value || '').trim(); }
function hero(title,text){ const m=MODULES.find(x=>x[2]===title)||MODULES[0]; const idx=MODULES.indexOf(m); return `<section class="hero" style="--accent:${m[4]}"><p class="eyebrow">${idx===0?'AppForge Suite':`Module ${String(idx).padStart(2,'0')} · ${esc(m[3])}`}</p><h1>${esc(title)}</h1><p>${esc(text)}</p></section>`; }
function card(title,body){ return `<section class="card"><h2>${esc(title)}</h2>${body}</section>`; }
function empty(text){ return `<p class="muted">${esc(text)}</p>`; }

function renderNav(){
 const groups=[...new Set(MODULES.map(m=>m[3]))];
 $('#sidebar').innerHTML=groups.map(g=>`<h2>${esc(g)}</h2>`+MODULES.filter(m=>m[3]===g).map(m=>`<button class="nav-item ${route===m[0]?'active':''}" data-go="${m[0]}"><span class="mono" style="--accent:${m[4]}">${m[1]}</span>${esc(m[2])}</button>`).join('')).join('')+
 `<h2>Guides</h2><a class="nav-item" href="docs/INTEGRATIONS.md">Supabase / Vercel</a><a class="nav-item" href="docs/PARITY_AND_LIMITS.md">Parity & limits</a>`;
 $$('#sidebar [data-go]').forEach(b=>b.onclick=()=>{go(b.dataset.go);$('#sidebar').classList.remove('open');});
 $('#profileName').value=state.profile.name||'';
}

async function sha256(text){ const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)); return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join(''); }

function renderHome(){
 const counts={notes:state.notes.pages.length,todo:state.todo.tasks.filter(t=>!t.done).length,links:state.links.links.length,booking:state.booking.bookings.length,forms:state.forms.forms.reduce((a,f)=>a+f.responses.length,0),shop:state.shop.orders.length};
 return hero('One suite. Eighteen real apps.','Original local-first clones of the core workflows behind notes, tasks, link pages, booking, forms, kanban, habits, shared expenses, newsletters, digital sales, recording, language learning, AI chat, copy generation, realtime chat, automations and commerce. Optional Supabase, Vercel, Stripe and Resend guides are included; no account or payment is required to run this suite.')+
 `<div class="grid">${MODULES.slice(1).map((m,i)=>`<article class="card module-card" style="--accent:${m[4]}"><div class="row spread"><span class="mono large">${m[1]}</span><span class="module-index">${String(i+1).padStart(2,'0')} · ${esc(m[3])}</span></div><h3>${esc(m[2])}</h3><p class="muted">${esc(moduleBlurb(m[0]))}</p><button class="primary" data-go="${m[0]}">Open ${esc(m[2])}</button></article>`).join('')}</div>
 <div class="grid2" style="margin-top:1rem">
 ${card('Local profile & optional auth',`<div class="stack">${field('authName','Display name','text',state.profile.name)}${field('authPin','Set/change local PIN (optional)','password','', 'autocomplete="new-password"')}<div class="row"><button class="primary" data-action="save-profile">Save profile</button><button data-action="remove-pin">Remove PIN</button></div><p class="muted small">The PIN only locks this browser profile. For real multi-user accounts use Supabase Auth or Clerk with the included schema and row-level security guide.</p></div>`)}
 ${card('Your data',`<p>${counts.notes} note pages · ${counts.todo} open tasks · ${counts.links} links · ${counts.booking} bookings · ${counts.forms} form responses · ${counts.shop} shop orders.</p><p class="muted">Everything is stored in this browser until you export it or connect your own backend. API keys are kept in session storage only and excluded from exports.</p><div class="row"><button data-action="export">Download JSON backup</button><a href="docs/INTEGRATIONS.md">Integration guide</a></div>`)}
 </div>`;
}
function moduleBlurb(id){return {notes:'Nested pages and editable blocks.',todo:'Projects, due dates and recurrence.',links:'Public link page with click counts.',booking:'Availability and reservations.',shortener:'Short codes and click analytics.',forms:'One question at a time, charts.',kanban:'Drag-and-drop boards.',habits:'Daily checks, streaks, reminders.',split:'Shared expenses, simplified debts.',newsletter:'Contacts, batches, unsubscribe.',digital:'Products, orders, download tokens.',recorder:'Browser screen recording.',language:'Lessons, XP, streak, leaderboard.',aichat:'Streaming-ready AI conversations.',copy:'Template-based copy generation.',roomchat:'Rooms, presence, realtime sync.',automations:'Trigger → action queue.',shop:'Products, cart and orders.'}[id]||'';}

function renderNotes(){
 const pages=C.noteTree(state.notes.pages); const page=state.notes.pages.find(p=>p.id===state.notes.selected)||state.notes.pages[0];
 if(!page) return hero('BlockNest Notes','Create your first page.')+card('New page',`<div class="stack">${field('noteTitle','Title')}<button class="primary" data-action="note-create">Create page</button></div>`);
 state.notes.selected=page.id;
 const blockHtml=page.blocks.map(b=>`<div class="block item">
   <select data-block-type="${b.id}">${['paragraph','heading','check','quote','code','divider'].map(t=>`<option ${t===b.type?'selected':''}>${t}</option>`).join('')}</select>
   <div>${b.type==='check'?`<label class="inline"><input type="checkbox" data-block-done="${b.id}" ${b.done?'checked':''}> Done</label>`:''}<textarea data-block-text="${b.id}" ${b.type==='divider'?'disabled placeholder="Divider"':''}>${esc(b.text||'')}</textarea></div>
   <div class="row"><button data-action="block-up" data-id="${b.id}" aria-label="Move block up">↑</button><button data-action="block-down" data-id="${b.id}" aria-label="Move block down">↓</button><button data-action="block-delete" data-id="${b.id}">Delete</button></div>
 </div>`).join('');
 return hero('BlockNest Notes','Nested pages with parent_id, editable blocks, checklists, quotes and code. Data stays in your browser; the Supabase schema mirrors the same model.')+
 `<div class="grid2"><section class="card"><h2>Pages</h2><div class="list note-tree">${pages.map(p=>`<button data-action="note-open" data-id="${p.id}" style="margin-left:${p.depth*1.2}rem" class="${p.id===page.id?'primary':''}">${esc(p.title)}</button>`).join('')}</div>
 <h3>New page</h3><div class="stack">${field('noteTitle','Title')}${select('noteParent','Parent',[['','No parent'],...state.notes.pages.map(p=>[p.id,p.title])])}<button class="primary" data-action="note-create">Create page</button></div></section>
 <section class="card"><div class="stack">${field('noteRename','Page title','text',page.title)}<div class="row"><button data-action="note-rename">Rename</button><button class="danger" data-action="note-delete">Delete page</button></div><div class="list">${blockHtml||empty('No blocks yet.')}</div><div class="row"><button class="primary" data-action="block-add">Add block</button><button data-action="note-save-blocks">Save blocks</button></div></div></section></div>`;
}

function renderTodo(){
 const tasks=state.todo.tasks.slice().sort((a,b)=>(a.done-b.done)||String(a.due).localeCompare(String(b.due)));
 return hero('TaskLoop','Projects, due dates, priorities and recurrence rules. Completing a recurring task creates its next occurrence.')+
 `<div class="grid2">${card('Add task',`<div class="stack">${field('taskTitle','Task')}${select('taskProject','Project',state.todo.projects.map(p=>[p.id,p.name]))}${field('taskDue','Due date','date',today(1))}${select('taskPriority','Priority',['low','normal','high'],'normal')}${select('taskRule','Recurrence',[['','None'],['FREQ=DAILY;INTERVAL=1','Daily'],['FREQ=WEEKLY;INTERVAL=1','Weekly'],['FREQ=MONTHLY;INTERVAL=1','Monthly'],['FREQ=YEARLY;INTERVAL=1','Yearly']])}<button class="primary" data-action="task-add">Add task</button></div>`)}
 ${card('Projects',`<div class="stack"><div class="list">${state.todo.projects.map(p=>`<div class="item row spread"><span>${esc(p.name)}</span><span class="pill">${state.todo.tasks.filter(t=>t.project_id===p.id&&!t.done).length} open</span></div>`).join('')}</div>${field('projectName','New project')}<button data-action="project-add">Add project</button></div>`)}
 </div><section class="card" style="margin-top:1rem"><h2>Tasks</h2><div class="list">${tasks.map(t=>`<div class="item ${t.done?'done':''} row spread"><label class="inline"><input type="checkbox" data-task-toggle="${t.id}" ${t.done?'checked':''}> <span><strong>${esc(t.title)}</strong><br><span class="muted small">${esc(state.todo.projects.find(p=>p.id===t.project_id)?.name||'Inbox')} · due ${esc(t.due||'—')} · ${esc(t.priority)}${t.rrule?' · '+esc(t.rrule):''}</span></span></label><button data-action="task-delete" data-id="${t.id}">Delete</button></div>`).join('')||empty('No tasks.')}</div></section>`;
}

function renderLinks(){
 const links=C.sortLinks(state.links.links); const publicUrl=`${location.origin}${location.pathname}#links/${encodeURIComponent(state.links.username)}`;
 return hero('LinkLane','One public page per username, sortable links and click counters. In static mode the public page lives at a hash route; deploy with the included guide for clean /username URLs.')+
 `<div class="grid2">${card('Profile',`<div class="stack">${field('linkUsername','Username','text',state.links.username)}${field('linkHeadline','Headline','text',state.links.headline)}<button class="primary" data-action="links-profile">Save</button><p>Public page: <a href="#links/${esc(encodeURIComponent(state.links.username))}">${esc(publicUrl)}</a></p></div>`)}
 ${card('Add link',`<div class="stack">${field('linkLabel','Label')}${field('linkUrl','URL','url','https://')}<button class="primary" data-action="link-add">Add link</button></div>`)}</div>
 <section class="card" style="margin-top:1rem"><h2>Links</h2><div class="list">${links.map((l,i)=>`<div class="item row spread"><span><strong>${esc(l.label)}</strong><br><a href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener">${esc(l.url)}</a></span><span class="row"><span class="pill">${l.clicks||0} clicks</span><button data-action="link-up" data-id="${l.id}" ${i===0?'disabled':''}>↑</button><button data-action="link-down" data-id="${l.id}" ${i===links.length-1?'disabled':''}>↓</button><button data-action="link-delete" data-id="${l.id}">Delete</button></span></div>`).join('')||empty('No links.')}</div></section>`;
}
function renderPublicLinks(username){
 if(username!==state.links.username) return `<div class="public card"><h1>Page not found</h1><p>This static demo only contains the local profile “${esc(state.links.username)}”.</p><a href="#links">Open LinkLane</a></div>`;
 return `<div class="public"><section class="hero" style="text-align:center"><h1>@${esc(state.links.username)}</h1><p>${esc(state.links.headline)}</p></section>${C.sortLinks(state.links.links).map(l=>`<a class="link-button" href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener" data-public-link="${l.id}">${esc(l.label)}</a>`).join('')}<p class="muted" style="text-align:center">Powered by AppForge Suite</p></div>`;
}

function renderBooking(){
 const b=state.booking; const date=today(1); const slots=C.generateSlots(date,b.start,b.end,b.duration).filter(s=>C.slotAvailable(s,b.bookings)).slice(0,12);
 return hero('SlotBook','Define availability, publish a booking page and prepare confirmation emails. Static mode stores reservations locally; connect Supabase + Resend for shared calendars and automatic email.')+
 `<div class="grid2">${card('Availability',`<div class="stack">${field('bookSlug','Public slug','text',b.slug)}${field('bookTitle','Event title','text',b.title)}${select('bookDuration','Duration (minutes)',[15,30,45,60].map(String),String(b.duration))}${field('bookStart','Day starts','time',b.start)}${field('bookEnd','Day ends','time',b.end)}<button class="primary" data-action="booking-save">Save availability</button><p>Public page: <a href="#book/${esc(encodeURIComponent(b.slug))}">#book/${esc(b.slug)}</a></p></div>`)}
 ${card('Next open slots',`<div class="row">${slots.map(s=>`<span class="pill ok">${esc(s.date)} ${esc(s.start)}</span>`).join('')||empty('No open slots tomorrow.')}</div>`)}
 </div><section class="card" style="margin-top:1rem"><h2>Bookings</h2><div class="list">${b.bookings.map(x=>`<div class="item row spread"><span><strong>${esc(x.name)}</strong> · ${esc(x.email)}<br><span class="muted">${esc(x.date)} ${esc(x.start)}–${esc(x.end)} · ${esc(x.status)}</span></span><span class="row"><a class="buttonlike" href="mailto:${esc(x.email)}?subject=${encodeURIComponent('Booking confirmed: '+b.title)}&body=${encodeURIComponent(`Hello ${x.name},\n\nYour booking is confirmed for ${x.date} at ${x.start}.`)}">Confirmation email</a><button data-action="booking-cancel" data-id="${x.id}">Cancel</button></span></div>`).join('')||empty('No bookings yet.')}</div></section>`;
}
function renderPublicBooking(slug){
 const b=state.booking; if(slug!==b.slug) return `<div class="public card"><h1>Booking page not found</h1><a href="#booking">Open SlotBook</a></div>`;
 const date=window.__bookingDate||today(1); const slots=C.generateSlots(date,b.start,b.end,b.duration).filter(s=>C.slotAvailable(s,b.bookings));
 return `<div class="public card"><h1>${esc(b.title)}</h1><p class="muted">Choose a slot. You will prepare a confirmation email after booking.</p><div class="stack">${field('pubBookDate','Date','date',date)}<button data-action="booking-date">Show slots</button>${field('pubBookName','Your name')}${field('pubBookEmail','Email','email')}<div class="row">${slots.map(s=>`<button data-action="booking-create" data-date="${s.date}" data-start="${s.start}" data-end="${s.end}">${esc(s.start)}</button>`).join('')||empty('No slots on this date.')}</div></div></div>`;
}

function renderShortener(){
 return hero('ShortPath','Generate short codes, redirect through #s/code in static mode, and record date, country label and device for every click. A server deployment turns the same model into real 301 redirects.')+
 `<div class="grid2">${card('Create short link',`<div class="stack">${field('shortUrl','Destination URL','url','https://')}${field('shortCode','Custom code (optional)')}<button class="primary" data-action="short-create">Create</button></div>`)}
 ${card('How redirects work',`<p>Static: <span class="kbd">#s/forge</span> records the click, then opens the destination.</p><p>Server: use the included API example to return HTTP 301 and store analytics in Supabase.</p>`)}</div>
 <section class="card" style="margin-top:1rem"><h2>Links & analytics</h2><div class="list">${state.shortener.links.map(l=>{const a=C.clickAnalytics(l.clicks);return `<div class="item"><div class="row spread"><span><strong>#s/${esc(l.code)}</strong> → <a href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener">${esc(l.url)}</a></span><span class="row"><a class="buttonlike" href="#s/${esc(encodeURIComponent(l.code))}">Test redirect</a><button data-action="short-delete" data-id="${l.id}">Delete</button></span></div><p class="muted small">${a.total} clicks · countries ${esc(JSON.stringify(a.byCountry))} · devices ${esc(JSON.stringify(a.byDevice))}</p></div>`}).join('')||empty('No short links.')}</div></section>`;
}

function renderForms(){
 const form=state.forms.forms.find(f=>f.id===state.forms.selected)||state.forms.forms[0];
 if(!form) return hero('FormFlow','Create a form.')+card('New form',`<div class="stack">${field('formTitle','Title')}<button class="primary" data-action="form-create">Create</button></div>`);
 state.forms.selected=form.id; const results=C.formResults(form,form.responses);
 return hero('FormFlow','Forms stored as JSON, one question at a time on the public page, responses saved locally and results charted. Connect Supabase for shared collection.')+
 `<div class="grid2"><section class="card"><h2>Builder</h2><div class="stack">${select('formSelect','Form',state.forms.forms.map(f=>[f.id,f.title]),form.id)}<button data-action="form-open">Open selected</button>${field('formTitle','New form title')}<button data-action="form-create">Create form</button><hr>${field('qLabel','Question label')}${select('qType','Type',['text','email','number','rating','choice','textarea'])}${field('qOptions','Choice options, comma separated')}<label class="inline"><input id="qRequired" type="checkbox"> Required</label><button class="primary" data-action="question-add">Add question</button><p>Public page: <a href="#form/${esc(form.id)}">#form/${esc(form.id)}</a></p></div></section>
 <section class="card"><h2>${esc(form.title)}</h2><div class="list">${form.questions.map((q,i)=>`<div class="item row spread"><span>${i+1}. <strong>${esc(q.label)}</strong> <span class="pill">${esc(q.type)}</span>${q.required?' <span class="pill warn">required</span>':''}</span><button data-action="question-delete" data-id="${q.id}">Delete</button></div>`).join('')||empty('No questions.')}</div></section></div>
 <section class="card" style="margin-top:1rem"><h2>Results (${form.responses.length} responses)</h2>${results.map(r=>`<h3>${esc(r.question)}</h3><p class="muted">${r.total} answers${r.average!==null?' · average '+r.average.toFixed(2):''}</p>${Object.entries(r.counts).map(([k,v])=>`<div class="row"><span style="min-width:140px">${esc(k)}</span><div class="bar" style="flex:1"><i style="width:${r.total?Math.round(v/r.total*100):0}%"></i></div><strong>${v}</strong></div>`).join('')}`).join('')}<details><summary>Raw responses JSON</summary><pre>${esc(JSON.stringify(form.responses,null,2))}</pre></details></section>`;
}
function renderPublicForm(id){
 const form=state.forms.forms.find(f=>f.id===id); if(!form)return `<div class="public card"><h1>Form not found</h1></div>`;
 if(!formSession||formSession.formId!==id) formSession={formId:id,index:0,answers:{}};
 const q=form.questions[formSession.index];
 if(!q) return `<div class="public card"><h1>Thank you</h1><p>Your response was saved locally.</p><a href="#forms">View results</a></div>`;
 const input=q.type==='choice'?q.options.map(o=>`<label class="inline"><input type="radio" name="answer" value="${esc(o)}"> ${esc(o)}</label>`).join(''):
   q.type==='rating'?`<div class="row">${[1,2,3,4,5].map(n=>`<label class="inline"><input type="radio" name="answer" value="${n}"> ${n}/5</label>`).join('')}</div>`:
   q.type==='textarea'?`<textarea id="answer"></textarea>`:`<input id="answer" type="${q.type==='number'?'number':q.type==='email'?'email':'text'}">`;
 return `<div class="public card"><p class="muted">${esc(form.title)} · question ${formSession.index+1}/${form.questions.length}</p><div class="bar"><i style="width:${Math.round(formSession.index/form.questions.length*100)}%"></i></div><h1>${esc(q.label)}${q.required?' *':''}</h1><div class="stack">${input}<p id="formError" class="muted"></p><div class="row"><button data-action="form-back" ${formSession.index===0?'disabled':''}>Back</button><button class="primary" data-action="form-next">${formSession.index===form.questions.length-1?'Submit':'Next'}</button></div></div></div>`;
}

function renderKanban(){
 return hero('FlowBoard','Boards, columns and cards with explicit positions. Drag cards between columns, or use the move buttons on touch devices.')+
 `<div class="card" style="margin-bottom:1rem"><div class="row">${field('cardTitle','New card')}${select('cardColumn','Column',state.kanban.columns.map(c=>[c.id,c.title]))}<button class="primary" data-action="card-add">Add card</button>${field('columnTitle','New column')}<button data-action="column-add">Add column</button></div></div>
 <div class="kanban">${state.kanban.columns.map(col=>`<section class="column" data-column="${col.id}"><h2>${esc(col.title)}</h2>${state.kanban.cards.filter(c=>c.column_id===col.id).sort((a,b)=>a.position-b.position).map(card=>`<article class="kcard" draggable="true" data-card="${card.id}"><strong>${esc(card.title)}</strong><div class="row" style="margin-top:.5rem"><button data-action="card-left" data-id="${card.id}">←</button><button data-action="card-right" data-id="${card.id}">→</button><button data-action="card-delete" data-id="${card.id}">Delete</button></div></article>`).join('')||empty('Drop cards here.')}</section>`).join('')}</div>`;
}

function renderHabits(){
 return hero('StreakGarden','One check per day, current streaks, completion rates and browser notification reminders. Install the folder as a PWA host for an app-like shell.')+
 `<div class="grid2">${card('Add habit',`<div class="stack">${field('habitName','Habit')}<button class="primary" data-action="habit-add">Add habit</button><button data-action="habit-notify">Enable notifications & remind me</button><p class="muted small">Notifications require browser permission and only fire while the browser allows them. A hosted push service is needed for guaranteed background reminders.</p></div>`)}
 <section class="card"><h2>Today</h2><div class="list">${state.habits.items.map(h=>{const done=h.checkins.includes(today());return `<div class="item"><div class="row spread"><strong>${esc(h.name)}</strong><span class="pill ok">${C.habitStreak(h.checkins,today())} day streak</span></div><div class="bar" style="margin:.6rem 0"><i style="width:${Math.round(C.completionRate(h.checkins,30,today())*100)}%"></i></div><div class="row"><button class="${done?'success':'primary'}" data-action="habit-toggle" data-id="${h.id}">${done?'Checked today ✓':'Check today'}</button><span class="muted">${Math.round(C.completionRate(h.checkins,30,today())*100)}% last 30 days</span><button data-action="habit-delete" data-id="${h.id}">Delete</button></div></div>`}).join('')||empty('No habits.')}</div></section></div>`;
}

function renderSplit(){
 const balances=C.splitBalances(state.split.expenses,state.split.members); const debts=C.simplifyDebts(balances);
 return hero('SplitFair','Groups, expenses and shares, with a debt-simplification algorithm that produces the fewest practical repayments.')+
 `<div class="grid2">${card('Group & expense',`<div class="stack">${field('splitGroup','Group name','text',state.split.group)}${field('splitMembers','Members, comma separated','text',state.split.members.join(', '))}<button data-action="split-group">Save group</button><hr>${field('expenseTitle','Expense')}${field('expenseAmount','Amount','number','','min="0" step="0.01"')}${select('expensePayer','Paid by',state.split.members)}${field('expenseParticipants','Participants, comma separated','text',state.split.members.join(', '))}<button class="primary" data-action="expense-add">Add expense</button></div>`)}
 ${card('Balances & simplified repayments',`<table><tr><th>Person</th><th>Balance</th></tr>${Object.entries(balances).map(([n,v])=>`<tr><td>${esc(n)}</td><td>${v>=0?'+':''}${C.money(v)}</td></tr>`).join('')}</table><h3>Who pays whom</h3><div class="list">${debts.map(d=>`<div class="item"><strong>${esc(d.from)}</strong> pays <strong>${esc(d.to)}</strong> ${C.money(d.amount_cents)}</div>`).join('')||empty('All settled.')}</div>`)}</div>
 <section class="card" style="margin-top:1rem"><h2>Expenses</h2><div class="list">${state.split.expenses.map(e=>`<div class="item row spread"><span><strong>${esc(e.title)}</strong><br><span class="muted">${esc(e.payer)} paid ${C.money(e.amount_cents)} for ${esc((e.participants||[]).join(', '))}</span></span><button data-action="expense-delete" data-id="${e.id}">Delete</button></div>`).join('')||empty('No expenses.')}</div></section>`;
}

function renderNewsletter(){
 const active=state.newsletter.contacts.filter(c=>c.status==='subscribed');
 return hero('MailNest','CSV contact import, email editor, batch preparation and mandatory unsubscribe links. Sending always requires your explicit validation; use Resend through the included server example for real delivery.')+
 `<div class="grid2">${card('Contacts',`<div class="stack">${area('contactsCsv','Paste CSV (name,email)','name,email\nDemo Reader,reader@example.com')}<button data-action="contacts-import">Import contacts</button><div class="list">${state.newsletter.contacts.map(c=>`<div class="item row spread"><span><strong>${esc(c.name)}</strong><br><span class="muted">${esc(c.email)} · ${esc(c.status)}</span></span><button data-action="contact-toggle" data-id="${c.id}">${c.status==='subscribed'?'Unsubscribe':'Resubscribe'}</button></div>`).join('')||empty('No contacts.')}</div></div>`)}
 ${card('Campaign',`<div class="stack">${field('campaignSubject','Subject','text',state.newsletter.subject)}${area('campaignBody','Email body — include {{unsubscribe_url}}',state.newsletter.body)}${field('campaignWebhook','Optional sending webhook URL','url',state.settings.webhookUrl)}<label class="inline"><input id="campaignConfirm" type="checkbox"> I reviewed the recipients and exact email text</label><div class="row"><button data-action="campaign-save">Save draft</button><button class="primary" data-action="campaign-send">Prepare/send validated batches</button></div><p class="muted small">${active.length} subscribed contacts · ${C.batches(active,50).length} batch(es) of up to 50. Without a webhook, this opens your mail app for the first batch and logs the campaign; it never sends silently.</p></div>`)}</div>
 <section class="card" style="margin-top:1rem"><h2>Campaign log</h2><div class="list">${state.newsletter.campaigns.map(c=>`<div class="item"><strong>${esc(c.subject)}</strong><br><span class="muted">${esc(c.at)} · ${esc(c.status)} · ${c.recipients} recipients</span></div>`).join('')||empty('No campaigns prepared.')}</div></section>`;
}

function renderDigital(){
 return hero('DigitalShelf','Digital product pages, orders and signed download tokens. Static checkout is a simulation; the included Stripe Checkout + webhook example turns payment events into real paid orders.')+
 `<div class="grid2">${card('Add product',`<div class="stack">${field('digitalName','Product name')}${field('digitalPrice','Price','number','','min="0" step="0.01"')}${field('digitalFile','Download URL (optional)','url')}${area('digitalDesc','Description')}<button class="primary" data-action="digital-add">Add product</button></div>`)}
 <section class="card"><h2>Products</h2><div class="list">${state.digital.products.map(p=>`<div class="item"><strong>${esc(p.name)}</strong> · ${C.money(p.price_cents)}<p>${esc(p.description||'')}</p><button class="primary" data-action="digital-buy" data-id="${p.id}">Simulate checkout</button></div>`).join('')||empty('No products.')}</div></section></div>
 <section class="card" style="margin-top:1rem"><h2>Orders & download links</h2><div class="list">${state.digital.orders.map(o=>{const token=C.downloadToken(o.id);return `<div class="item"><strong>${esc(o.product_name)}</strong> · ${C.money(o.amount_cents)} · ${esc(o.status)}<br><a href="#download/${esc(o.id)}/${esc(token)}">Open download page</a></div>`}).join('')||empty('No orders.')}</div></section>`;
}
function renderDownload(orderId,token){
 const order=state.digital.orders.find(o=>o.id===orderId); const product=state.digital.products.find(p=>p.id===order?.product_id);
 if(!C.canDownload(order,token)) return `<div class="public card"><h1>Download unavailable</h1><p>The order is not paid or the token is invalid.</p></div>`;
 return `<div class="public card"><h1>${esc(order.product_name)}</h1><p>Payment verified in local demo mode.</p>${product?.file_url&&safeUrl(product.file_url)?`<a class="buttonlike" href="${esc(safeUrl(product.file_url))}">Download file</a>`:`<button class="primary" data-action="download-demo" data-id="${order.id}">Download demo file</button>`}</div>`;
}

function renderRecorder(){
 return hero('RecordRoom','Record your screen with getDisplayMedia + MediaRecorder, preview it and download a shareable file. Upload to Supabase Storage with the included guide for hosted playback links.')+
 `<section class="card"><div class="stack"><div class="row"><button class="primary" data-action="record-start">Start recording</button><button class="danger" data-action="record-stop">Stop</button><span id="recordStatus" class="pill">Idle</span></div>
 <video id="recordPreview" controls playsinline></video><div class="row"><button data-action="record-download">Download recording</button><span class="muted">Your browser asks which screen/window/tab to share. Nothing uploads automatically.</span></div>
 <h2>Recording log</h2><div class="list">${state.recorder.recordings.map(r=>`<div class="item"><strong>${esc(r.name)}</strong><br><span class="muted">${esc(r.at)} · ${C.formatDuration(r.duration)} · ${Math.round(r.size/1024)} KB</span></div>`).join('')||empty('No recordings yet.')}</div></div></section>`;
}

function renderLanguage(){
 const lesson=state.language.lessons[0]; const board=C.leaderboard(state.language.players.map(p=>p.name==='You'?{...p,xp:state.language.xp,streak:state.language.streak}:p));
 let lessonHtml='';
 if(lessonSession){const q=lesson.questions[lessonSession.index]; lessonHtml=q?`<h3>${esc(q.prompt)}</h3><div class="stack">${q.options.map(o=>`<button data-action="lesson-answer" data-answer="${esc(o)}">${esc(o)}</button>`).join('')}</div><p class="muted">Question ${lessonSession.index+1}/${lesson.questions.length}</p>`:`<p>Lesson complete.</p>`;}
 else lessonHtml=`<button class="primary" data-action="lesson-start">Start ${esc(lesson.title)}</button>`;
 return hero('LinguaQuest','JSON lessons, multiple-choice questions, XP, daily streaks and a local leaderboard. Add lessons in the same JSON shape or connect a backend for global leagues.')+
 `<div class="grid2">${card('Your progress',`<p><span class="pill ok">Level ${C.xpLevel(state.language.xp)}</span> <span class="pill">${state.language.xp} XP</span> <span class="pill warn">${state.language.streak} day streak</span></p><div class="bar"><i style="width:${state.language.xp%100}%"></i></div><h3>${esc(lesson.language)} · ${esc(lesson.title)}</h3>${lessonHtml}`)}
 ${card('Leaderboard (local)',`<table><tr><th>#</th><th>Player</th><th>XP</th><th>Streak</th></tr>${board.map((p,i)=>`<tr><td>${i+1}</td><td>${esc(p.name)}</td><td>${p.xp}</td><td>${p.streak}</td></tr>`).join('')}</table><details><summary>Lesson JSON</summary><pre>${esc(JSON.stringify(lesson,null,2))}</pre></details>`)}</div>`;
}

function renderAIChat(){
 const conv=state.aichat.conversations[0];
 return hero('ChatCanvas AI','Conversation history, Markdown rendering and streaming from any OpenAI-compatible endpoint you configure. Without an endpoint, a local planning helper answers offline; no key is bundled or required.')+
 `<div class="grid2"><section class="card"><h2>Conversation</h2><div class="chatlog" id="chatLog">${conv.messages.map(m=>`<div class="msg ${m.role==='user'?'me':''}"><strong>${m.role==='user'?'You':'Assistant'}</strong><div>${C.miniMarkdown(m.text)}</div></div>`).join('')}</div><div class="stack" style="margin-top:1rem">${area('chatInput','Message')}<div class="row"><button class="primary" data-action="chat-send">Send</button><button data-action="chat-clear">Clear history</button></div></div></section>
 ${card('Optional streaming endpoint',`<div class="stack">${field('aiEndpoint','OpenAI-compatible chat completions URL','url',state.settings.aiEndpoint)}${field('aiModel','Model name','text',state.settings.aiModel)}${field('aiKey','API key (session only)','password',sessionStorage.getItem('appforge-ai-key')||'')}<button data-action="ai-settings">Save endpoint settings</button><p class="muted small">Use a provider you control, a local model server, or a free tier you verified. The key stays in session storage and is excluded from exports.</p></div>`)}</div>`;
}

function renderCopy(){
 const kind=window.__copyKind||'post'; const t=C.templates[kind];
 return hero('CopyForge','One form per template — ad, email, social post or product description — with a predefined prompt behind each. Generate locally or send the prompt to your configured AI endpoint.')+
 `<div class="grid2">${card('Template',`<div class="stack">${select('copyKind','Template',Object.entries(C.templates).map(([k,v])=>[k,v.label]),kind)}<button data-action="copy-kind">Load fields</button>${t.fields.map(f=>field('copy_'+f,f[0].toUpperCase()+f.slice(1))).join('')}<div class="row"><button class="primary" data-action="copy-generate">Generate locally</button><button data-action="copy-ai">Generate with endpoint</button></div></div>`)}
 ${card('Result',`<div class="stack">${area('copyResult','Generated text',window.__copyResult||'')}<button data-action="copy-save">Save to history</button><div class="list">${state.copy.history.map(h=>`<div class="item"><span class="pill">${esc(h.kind)}</span><p>${esc(h.text)}</p></div>`).join('')||empty('No saved copy.')}</div></div>`)}</div>`;
}

function renderRoomChat(){
 const msgs=C.dedupeMessages(state.roomchat.messages.filter(m=>m.room===state.roomchat.room));
 return hero('RoomChat','Rooms, messages and presence. Tabs on this device sync instantly with BroadcastChannel; add your WebSocket or Supabase Realtime endpoint for multi-device chat.')+
 `<div class="grid2"><section class="card"><div class="row spread"><h2>#${esc(state.roomchat.room)}</h2><span class="pill ok">Online here: ${esc(C.presenceList(state.roomchat.presence).join(', ')||state.profile.name)}</span></div><div class="chatlog">${msgs.map(m=>`<div class="msg ${m.author===state.profile.name?'me':''}"><strong>${esc(m.author)}</strong> <span class="muted small">${esc(new Date(m.at).toLocaleTimeString())}</span><div>${C.miniMarkdown(m.text)}</div></div>`).join('')||empty('No messages.')}</div><div class="stack" style="margin-top:1rem">${field('roomName','Room','text',state.roomchat.room)}<button data-action="room-open">Open room</button>${area('roomMessage','Message')}<button class="primary" data-action="room-send">Send</button></div></section>
 ${card('Optional WebSocket',`<div class="stack">${field('wsUrl','WebSocket URL','url',state.settings.websocketUrl)}<div class="row"><button data-action="ws-connect">Connect</button><button data-action="ws-disconnect">Disconnect</button></div><p class="muted small">Messages are JSON: <span class="kbd">{"id","room","author","text","at"}</span>. Your server must authenticate users and authorize rooms.</p></div>`)}</div>`;
}

function renderAutomations(){
 return hero('TriggerFlow','Trigger → action automations with a visible job queue, retries and logs. Webhooks and HTTP actions run only when you press Run or fire a test event.')+
 `<div class="grid2">${card('Create automation',`<div class="stack">${field('autoName','Name')}${select('autoTrigger','Trigger',['form.response','booking.created','order.paid','task.completed','webhook.received'])}${field('autoFilter','Optional text filter')}${select('autoAction','Action',[['webhook','Webhook POST'],['http','HTTP POST'],['email','Prepare email']])}${field('autoTarget','Target URL or email')}<button class="primary" data-action="auto-create">Create automation</button></div>`)}
 ${card('Test & queue',`<div class="stack">${select('eventType','Test event',['form.response','booking.created','order.paid','task.completed','webhook.received'])}${area('eventPayload','Payload JSON','{"source":"manual test"}')}<div class="row"><button data-action="event-fire">Fire test event</button><button class="primary" data-action="queue-run">Run queue</button></div><div class="list">${state.automations.queue.map(j=>`<div class="item"><strong>${esc(j.automation_name)}</strong> · ${esc(j.status)} · attempts ${j.attempts}<br><span class="muted small">${esc(j.last_error||'')}</span></div>`).join('')||empty('Queue empty.')}</div></div>`)}</div>
 <section class="card" style="margin-top:1rem"><h2>Automations & log</h2><div class="list">${state.automations.items.map(a=>`<div class="item row spread"><span><strong>${esc(a.name)}</strong><br><span class="muted">${esc(a.trigger)} → ${esc(a.action)} ${esc(a.target||'')}</span></span><span class="row"><button data-action="auto-toggle" data-id="${a.id}">${a.enabled?'Disable':'Enable'}</button><button data-action="auto-delete" data-id="${a.id}">Delete</button></span></div>`).join('')}</div><details><summary>Execution log</summary><pre>${esc(JSON.stringify(state.automations.log,null,2))}</pre></details></section>`;
}

function renderShop(){
 const totals=C.cartTotals(state.shop.cart,state.shop.products,0.2,499);
 return hero('ShopShelf','Products, local cart, checkout simulation and orders. Connect Stripe Checkout through the included server example for real payments; never put a secret key in this page.')+
 `<div class="grid2"><section class="card"><h2>Products</h2><div class="grid">${state.shop.products.map(p=>`<article class="item"><h3>${esc(p.name)}</h3><p>${esc(p.description||'')}</p><p><strong>${C.money(p.price_cents)}</strong> · ${p.stock} in stock</p><button class="primary" data-action="cart-add" data-id="${p.id}">Add to cart</button></article>`).join('')}</div><h3>Add product</h3><div class="stack">${field('shopName','Name')}${field('shopPrice','Price','number','','min="0" step="0.01"')}${field('shopStock','Stock','number','10','min="0"')}${area('shopDesc','Description')}<button data-action="shop-add">Add product</button></div></section>
 ${card('Cart & checkout',`<div class="list">${state.shop.cart.map(line=>{const p=state.shop.products.find(x=>x.id===line.product_id);return p?`<div class="item row spread"><span>${esc(p.name)} × ${line.qty}</span><span class="row"><button data-action="cart-dec" data-id="${p.id}">−</button><button data-action="cart-add" data-id="${p.id}">+</button><strong>${C.money(p.price_cents*line.qty)}</strong></span></div>`:''}).join('')||empty('Cart empty.')}</div><table><tr><td>Subtotal</td><td>${C.money(totals.subtotal_cents)}</td></tr><tr><td>Tax (20% demo)</td><td>${C.money(totals.tax_cents)}</td></tr><tr><td>Shipping</td><td>${C.money(totals.shipping_cents)}</td></tr><tr><th>Total</th><th>${C.money(totals.total_cents)}</th></tr></table><div class="stack">${field('checkoutEmail','Email','email')}<label class="inline"><input id="checkoutConfirm" type="checkbox"> I confirm this demo order</label><button class="primary" data-action="shop-checkout">Place demo order</button></div>`)}</div>
 <section class="card" style="margin-top:1rem"><h2>Orders</h2><div class="list">${state.shop.orders.map(o=>`<div class="item"><strong>${esc(o.id)}</strong> · ${C.money(o.total_cents)} · ${esc(o.status)}<br><span class="muted">${esc(o.email)} · ${esc(o.at)}</span></div>`).join('')||empty('No orders.')}</div></section>`;
}

const RENDERERS={home:renderHome,notes:renderNotes,todo:renderTodo,links:renderLinks,booking:renderBooking,shortener:renderShortener,forms:renderForms,kanban:renderKanban,habits:renderHabits,split:renderSplit,newsletter:renderNewsletter,digital:renderDigital,recorder:renderRecorder,language:renderLanguage,aichat:renderAIChat,copy:renderCopy,roomchat:renderRoomChat,automations:renderAutomations,shop:renderShop};

function download(name,content,type='application/json'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
function exportState(){const copy=C.clone(state);copy.profile.pinHash='';download('appforge-suite-backup.json',JSON.stringify({app:'AppForge Suite',exported_at:nowISO(),state:copy},null,2));toast('Backup downloaded.');}
function rerender(){save();render();}
function requireValue(id,label){const v=val(id);if(!v){toast(label+' is required.');throw new Error(label);}return v;}

async function callAI(prompt,onChunk){
 const endpoint=state.settings.aiEndpoint, model=state.settings.aiModel, key=sessionStorage.getItem('appforge-ai-key')||'';
 if(!endpoint||!model) return null;
 const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',...(key?{Authorization:'Bearer '+key}:{})},body:JSON.stringify({model,stream:true,messages:[{role:'user',content:prompt}]})});
 if(!res.ok) throw new Error('AI endpoint returned '+res.status);
 if(!res.body) {const j=await res.json();return j.choices?.[0]?.message?.content||'';}
 const reader=res.body.getReader(), decoder=new TextDecoder(); let full='',buffer='';
 while(true){const {done,value}=await reader.read();if(done)break;buffer+=decoder.decode(value,{stream:true});const parts=buffer.split(/\n\n/);buffer=parts.pop();for(const part of parts){const chunk=C.parseSSEChunk(part);if(chunk){full+=chunk;onChunk&&onChunk(full);}}}
 const tail=C.parseSSEChunk(buffer); if(tail){full+=tail;onChunk&&onChunk(full);}
 return full;
}
function localAssistant(prompt){
 return `Here is a practical plan for “${prompt.slice(0,140)}”:\n\n1. Define the smallest useful outcome.\n2. List inputs, constraints and risks.\n3. Build or draft the first version.\n4. Test it against one real example.\n5. Improve the weakest point, then repeat.\n\nConfigure a streaming endpoint in this module if you want model-generated answers.`;
}
function fireEvent(type,payload){
 let queued=0;
 state.automations.items.filter(a=>C.automationMatches(a,{type,payload})).forEach(a=>{
   state.automations.queue=C.enqueueJob(state.automations.queue,{automation_id:a.id,automation_name:a.name,action:a.action,target:a.target,event:{type,payload}});
   queued++;
 });
 state.automations.log.unshift({at:nowISO(),event:type,queued}); return queued;
}
async function runQueue(){
 for(const job of state.automations.queue.filter(j=>['queued','retry'].includes(j.status))){
   job.attempts++; job.status='running'; render();
   try{
     if(job.action==='email'){ location.href=`mailto:${encodeURIComponent(job.target)}?subject=${encodeURIComponent(job.automation_name)}&body=${encodeURIComponent(JSON.stringify(job.event,null,2))}`; }
     else { if(!safeUrl(job.target)) throw new Error('Invalid target URL'); const res=await fetch(job.target,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(job.event)}); if(!res.ok) throw new Error('HTTP '+res.status); }
     job.status='done'; job.last_error='';
   }catch(e){ job.status=job.attempts>=3?'failed':'retry'; job.last_error=e.message; job.next_retry_ms=C.nextRetryDelay(job.attempts); }
   state.automations.log.unshift({at:nowISO(),job:job.id,status:job.status,error:job.last_error||''});
 }
 save(); render(); toast('Queue processed.');
}
function heartbeat(){
 const me={name:state.profile.name||'Guest',last_seen:nowISO()};
 state.roomchat.presence=[...state.roomchat.presence.filter(u=>u.name!==me.name),me].slice(-30);
 roomChannel?.postMessage({type:'presence',user:me});
}
if(roomChannel) roomChannel.onmessage=e=>{
 if(e.data.type==='message'){state.roomchat.messages=C.dedupeMessages([...state.roomchat.messages,e.data.message]);save();if(route==='roomchat')render();}
 if(e.data.type==='presence'){state.roomchat.presence=[...state.roomchat.presence.filter(u=>u.name!==e.data.user.name),e.data.user];save();if(route==='roomchat')render();}
};
setInterval(()=>{heartbeat();save();},15000);

async function handleAction(action,el){
 const id=el.dataset.id;
 switch(action){
  case 'export': exportState(); break;
  case 'save-profile': state.profile.name=val('authName')||'Demo User'; if(val('authPin')) state.profile.pinHash=await sha256(val('authPin')); sessionStorage.setItem('appforge-unlocked','1'); rerender(); toast('Profile saved.'); break;
  case 'remove-pin': state.profile.pinHash=''; rerender(); toast('Local PIN removed.'); break;
  case 'unlock': if(await sha256(val('unlockPin'))===state.profile.pinHash){sessionStorage.setItem('appforge-unlocked','1');render();}else toast('Wrong PIN.'); break;

  case 'note-open': state.notes.selected=id; rerender(); break;
  case 'note-create': {const title=requireValue('noteTitle','Title');const page={id:uid('page'),parent_id:val('noteParent')||null,title,blocks:[{id:uid('block'),type:'paragraph',text:''}]};state.notes.pages.push(page);state.notes.selected=page.id;rerender();break;}
  case 'note-rename': {const p=state.notes.pages.find(x=>x.id===state.notes.selected);p.title=requireValue('noteRename','Title');rerender();break;}
  case 'note-delete': {const deleteIds=new Set([state.notes.selected]);let grew=true;while(grew){grew=false;state.notes.pages.forEach(p=>{if(deleteIds.has(p.parent_id)&&!deleteIds.has(p.id)){deleteIds.add(p.id);grew=true;}});}state.notes.pages=state.notes.pages.filter(p=>!deleteIds.has(p.id));state.notes.selected=state.notes.pages[0]?.id||'';rerender();break;}
  case 'block-add': {const p=state.notes.pages.find(x=>x.id===state.notes.selected);p.blocks.push({id:uid('block'),type:'paragraph',text:''});rerender();break;}
  case 'note-save-blocks': {const p=state.notes.pages.find(x=>x.id===state.notes.selected);p.blocks.forEach(b=>{b.type=$(`[data-block-type="${b.id}"]`)?.value||b.type;b.text=$(`[data-block-text="${b.id}"]`)?.value||'';b.done=!!$(`[data-block-done="${b.id}"]`)?.checked;});rerender();toast('Blocks saved.');break;}
  case 'block-up': case 'block-down': {const p=state.notes.pages.find(x=>x.id===state.notes.selected);p.blocks=C.moveBlock(p.blocks,id,action==='block-up'?-1:1);rerender();break;}
  case 'block-delete': {const p=state.notes.pages.find(x=>x.id===state.notes.selected);p.blocks=p.blocks.filter(b=>b.id!==id);rerender();break;}

  case 'project-add': state.todo.projects.push({id:uid('proj'),name:requireValue('projectName','Project')}); rerender(); break;
  case 'task-add': state.todo.tasks.push({id:uid('task'),project_id:val('taskProject'),title:requireValue('taskTitle','Task'),due:val('taskDue'),priority:val('taskPriority'),done:false,rrule:val('taskRule')}); rerender(); break;
  case 'task-delete': state.todo.tasks=state.todo.tasks.filter(t=>t.id!==id); rerender(); break;

  case 'links-profile': state.links.username=C.slugify(requireValue('linkUsername','Username')); state.links.headline=val('linkHeadline'); rerender(); break;
  case 'link-add': {const url=safeUrl(requireValue('linkUrl','URL'));if(!url){toast('Use an http(s) URL.');break;}state.links.links.push({id:uid('link'),label:requireValue('linkLabel','Label'),url,position:state.links.links.length,clicks:0});rerender();break;}
  case 'link-delete': state.links.links=state.links.links.filter(l=>l.id!==id); state.links.links.forEach((l,i)=>l.position=i); rerender(); break;
  case 'link-up': case 'link-down': {const links=C.sortLinks(state.links.links);const i=links.findIndex(l=>l.id===id),j=i+(action==='link-up'?-1:1);[links[i],links[j]]=[links[j],links[i]];links.forEach((l,n)=>l.position=n);state.links.links=links;rerender();break;}

  case 'booking-save': Object.assign(state.booking,{slug:C.slugify(val('bookSlug')),title:val('bookTitle'),duration:Number(val('bookDuration')),start:val('bookStart'),end:val('bookEnd')}); rerender(); toast('Availability saved.'); break;
  case 'booking-date': window.__bookingDate=val('pubBookDate'); render(); break;
  case 'booking-create': {const name=requireValue('pubBookName','Name'),email=requireValue('pubBookEmail','Email');const booking={id:uid('booking'),name,email,date:el.dataset.date,start:el.dataset.start,end:el.dataset.end,status:'confirmed'};if(!C.slotAvailable(booking,state.booking.bookings)){toast('That slot was just taken.');break;}state.booking.bookings.push(booking);fireEvent('booking.created',booking);save();toast('Booked. Confirmation email can be prepared from SlotBook.');go('booking');break;}
  case 'booking-cancel': {const b=state.booking.bookings.find(x=>x.id===id);if(b)b.status='cancelled';rerender();break;}

  case 'short-create': {const url=safeUrl(requireValue('shortUrl','URL'));if(!url){toast('Use an http(s) URL.');break;}let code=C.slugify(val('shortCode')||C.shortCode(url+Date.now()));if(state.shortener.links.some(l=>l.code===code))code+='-'+C.shortCode(Date.now(),3).toLowerCase();state.shortener.links.unshift({id:uid('short'),code,url,clicks:[]});rerender();break;}
  case 'short-delete': state.shortener.links=state.shortener.links.filter(l=>l.id!==id); rerender(); break;

  case 'form-open': state.forms.selected=val('formSelect'); rerender(); break;
  case 'form-create': {const f={id:uid('form'),title:requireValue('formTitle','Form title'),questions:[],responses:[]};state.forms.forms.push(f);state.forms.selected=f.id;rerender();break;}
  case 'question-add': {const f=state.forms.forms.find(x=>x.id===state.forms.selected);f.questions.push({id:uid('q'),label:requireValue('qLabel','Question'),type:val('qType'),required:$('#qRequired').checked,options:val('qOptions').split(',').map(x=>x.trim()).filter(Boolean)});rerender();break;}
  case 'question-delete': {const f=state.forms.forms.find(x=>x.id===state.forms.selected);f.questions=f.questions.filter(q=>q.id!==id);rerender();break;}
  case 'form-back': formSession.index=Math.max(0,formSession.index-1); render(); break;
  case 'form-next': {const form=state.forms.forms.find(f=>f.id===formSession.formId);const q=form.questions[formSession.index];const answer=$(`input[name="answer"]:checked`)?.value ?? val('answer');const error=C.validateAnswer(q,answer);if(error){$('#formError').textContent=error;break;}formSession.answers[q.id]=answer;formSession.index++;if(formSession.index>=form.questions.length){const response={id:uid('resp'),at:nowISO(),answers:{...formSession.answers}};form.responses.push(response);fireEvent('form.response',{form:form.title,response});save();}render();break;}

  case 'card-add': state.kanban.cards.push({id:uid('card'),column_id:val('cardColumn'),title:requireValue('cardTitle','Card'),position:state.kanban.cards.filter(c=>c.column_id===val('cardColumn')).length}); rerender(); break;
  case 'column-add': state.kanban.columns.push({id:uid('col'),title:requireValue('columnTitle','Column')}); rerender(); break;
  case 'card-delete': state.kanban.cards=state.kanban.cards.filter(c=>c.id!==id); rerender(); break;
  case 'card-left': case 'card-right': {const card=state.kanban.cards.find(c=>c.id===id);const idx=state.kanban.columns.findIndex(c=>c.id===card.column_id);const next=state.kanban.columns[idx+(action==='card-left'?-1:1)];if(next)state.kanban.cards=C.moveCard(state.kanban.cards,id,next.id,999);rerender();break;}

  case 'habit-add': state.habits.items.push({id:uid('habit'),name:requireValue('habitName','Habit'),checkins:[]}); rerender(); break;
  case 'habit-toggle': {const h=state.habits.items.find(x=>x.id===id);h.checkins=h.checkins.includes(today())?h.checkins.filter(d=>d!==today()):[...h.checkins,today()];rerender();break;}
  case 'habit-delete': state.habits.items=state.habits.items.filter(h=>h.id!==id); rerender(); break;
  case 'habit-notify': {if(!('Notification' in window)){toast('Notifications are not supported here.');break;}const perm=await Notification.requestPermission();if(perm==='granted')new Notification('StreakGarden',{body:'Check today’s habits to keep your streak alive.'});else toast('Notification permission was not granted.');break;}

  case 'split-group': state.split.group=val('splitGroup'); state.split.members=val('splitMembers').split(',').map(x=>x.trim()).filter(Boolean); rerender(); break;
  case 'expense-add': state.split.expenses.push({id:uid('exp'),title:requireValue('expenseTitle','Expense'),amount_cents:Math.round(Number(val('expenseAmount'))*100),payer:val('expensePayer'),participants:val('expenseParticipants').split(',').map(x=>x.trim()).filter(Boolean)}); rerender(); break;
  case 'expense-delete': state.split.expenses=state.split.expenses.filter(e=>e.id!==id); rerender(); break;

  case 'contacts-import': {const imported=C.parseContactsCSV(val('contactsCsv'));const known=new Set(state.newsletter.contacts.map(c=>c.email.toLowerCase()));state.newsletter.contacts.push(...imported.filter(c=>!known.has(c.email.toLowerCase())));rerender();toast(imported.length+' contact(s) parsed.');break;}
  case 'contact-toggle': {const c=state.newsletter.contacts.find(x=>x.id===id);c.status=c.status==='subscribed'?'unsubscribed':'subscribed';rerender();break;}
  case 'campaign-save': state.newsletter.subject=val('campaignSubject');state.newsletter.body=val('campaignBody');state.settings.webhookUrl=val('campaignWebhook');rerender();toast('Draft saved.');break;
  case 'campaign-send': {
    state.newsletter.subject=requireValue('campaignSubject','Subject');state.newsletter.body=requireValue('campaignBody','Body');state.settings.webhookUrl=val('campaignWebhook');
    if(!state.newsletter.body.includes('{{unsubscribe_url}}')){toast('Add {{unsubscribe_url}} before sending.');break;}
    if(!$('#campaignConfirm').checked){toast('Review and tick the validation box first.');break;}
    const active=state.newsletter.contacts.filter(c=>c.status==='subscribed');const batches=C.batches(active,50);let status='prepared in mail app';
    if(state.settings.webhookUrl){ if(!safeUrl(state.settings.webhookUrl)){toast('Invalid webhook URL.');break;}
      for(const batch of batches){const res=await fetch(state.settings.webhookUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({subject:state.newsletter.subject,body:state.newsletter.body,recipients:batch.map(c=>({name:c.name,email:c.email,unsubscribe_url:`${location.origin}${location.pathname}#unsubscribe/${encodeURIComponent(c.email)}/${C.unsubscribeToken(c.email)}`}))})});if(!res.ok)throw new Error('Sending webhook returned '+res.status);}
      status='sent to webhook in '+batches.length+' batch(es)';
    } else if(active.length){ const first=batches[0]; location.href=`mailto:?bcc=${encodeURIComponent(first.map(c=>c.email).join(','))}&subject=${encodeURIComponent(state.newsletter.subject)}&body=${encodeURIComponent(state.newsletter.body.replace('{{unsubscribe_url}}','Reply UNSUBSCRIBE to opt out.'))}`; }
    state.newsletter.campaigns.unshift({id:uid('campaign'),subject:state.newsletter.subject,at:nowISO(),status,recipients:active.length});rerender();toast('Campaign '+status+'.');break;}

  case 'digital-add': state.digital.products.push({id:uid('prod'),name:requireValue('digitalName','Product'),price_cents:Math.round(Number(val('digitalPrice'))*100),file_url:safeUrl(val('digitalFile')),description:val('digitalDesc')}); rerender(); break;
  case 'digital-buy': {const p=state.digital.products.find(x=>x.id===id);const order={id:uid('order'),product_id:p.id,product_name:p.name,amount_cents:p.price_cents,status:'paid',at:nowISO()};state.digital.orders.unshift(order);fireEvent('order.paid',order);rerender();toast('Demo checkout paid. Download link created.');break;}
  case 'download-demo': download('appforge-demo-download.txt','Thanks for testing DigitalShelf. Replace this with your real file URL or protected storage.','text/plain'); break;

  case 'record-start': {
    if(!navigator.mediaDevices?.getDisplayMedia||!window.MediaRecorder){toast('Screen recording is not supported in this browser.');break;}
    recorderCtx.stream=await navigator.mediaDevices.getDisplayMedia({video:true,audio:true});
    const mime=C.recorderMimeType(['video/webm;codecs=vp9,opus','video/webm','video/mp4'],t=>MediaRecorder.isTypeSupported(t));
    recorderCtx.chunks=[];recorderCtx.recorder=new MediaRecorder(recorderCtx.stream,mime?{mimeType:mime}:undefined);recorderCtx.started=Date.now();
    recorderCtx.recorder.ondataavailable=e=>{if(e.data.size)recorderCtx.chunks.push(e.data);};
    recorderCtx.recorder.onstop=()=>{const blob=new Blob(recorderCtx.chunks,{type:recorderCtx.recorder.mimeType||'video/webm'});recorderCtx.url=URL.createObjectURL(blob);const video=$('#recordPreview');if(video)video.src=recorderCtx.url;state.recorder.recordings.unshift({id:uid('rec'),name:'Screen recording',at:nowISO(),duration:(Date.now()-recorderCtx.started)/1000,size:blob.size});recorderCtx.stream.getTracks().forEach(t=>t.stop());save();toast('Recording ready to preview/download.');};
    recorderCtx.recorder.start(1000);$('#recordStatus').textContent='Recording…';const video=$('#recordPreview');if(video){video.srcObject=recorderCtx.stream;video.muted=true;video.play().catch(()=>{});}break;}
  case 'record-stop': recorderCtx.recorder?.stop(); {const s=$('#recordStatus');if(s)s.textContent='Processing…';} break;
  case 'record-download': if(recorderCtx.url){const a=document.createElement('a');a.href=recorderCtx.url;a.download='appforge-recording.webm';a.click();}else toast('Record something first.'); break;

  case 'lesson-start': lessonSession={index:0,answers:[]}; render(); break;
  case 'lesson-answer': {lessonSession.answers.push(el.dataset.answer);lessonSession.index++;const lesson=state.language.lessons[0];if(lessonSession.index>=lesson.questions.length){const grade=C.gradeLesson(lesson,lessonSession.answers);state.language.xp+=grade.xp;if(state.language.last_day!==today()){state.language.streak=state.language.last_day===today(-1)?state.language.streak+1:1;state.language.last_day=today();}const you=state.language.players.find(p=>p.name==='You');if(you){you.xp=state.language.xp;you.streak=state.language.streak;}lessonSession=null;rerender();toast(`Lesson complete: ${grade.correct}/${grade.total}, +${grade.xp} XP.`);}else render();break;}

  case 'ai-settings': state.settings.aiEndpoint=val('aiEndpoint');state.settings.aiModel=val('aiModel');sessionStorage.setItem('appforge-ai-key',val('aiKey'));rerender();toast('AI endpoint settings saved.');break;
  case 'chat-clear': state.aichat.conversations[0].messages=[]; rerender(); break;
  case 'chat-send': {const prompt=requireValue('chatInput','Message');const conv=state.aichat.conversations[0];conv.messages.push({role:'user',text:prompt},{role:'assistant',text:'Thinking…'});save();render();try{const answer=await callAI(prompt,full=>{conv.messages[conv.messages.length-1].text=full;const log=$('#chatLog');if(log)log.lastElementChild.querySelector('div').innerHTML=C.miniMarkdown(full);});conv.messages[conv.messages.length-1].text=answer||localAssistant(prompt);}catch(e){conv.messages[conv.messages.length-1].text='Endpoint error: '+e.message+'\n\n'+localAssistant(prompt);}rerender();break;}

  case 'copy-kind': window.__copyKind=val('copyKind'); render(); break;
  case 'copy-generate': case 'copy-ai': {const kind=val('copyKind')||window.__copyKind||'post';const values={};C.templates[kind].fields.forEach(f=>values[f]=val('copy_'+f));if(action==='copy-ai'){try{window.__copyResult=await callAI(C.buildTemplatePrompt(kind,values))||C.localCopy(kind,values);}catch(e){window.__copyResult=C.localCopy(kind,values);toast('Endpoint failed; local copy generated.');}}else window.__copyResult=C.localCopy(kind,values);window.__copyKind=kind;render();break;}
  case 'copy-save': if(val('copyResult'))state.copy.history.unshift({id:uid('copy'),kind:window.__copyKind||'post',text:val('copyResult')}); rerender(); break;

  case 'room-open': state.roomchat.room=C.slugify(val('roomName'))||'general'; heartbeat(); rerender(); break;
  case 'room-send': {const message={id:uid('msg'),room:state.roomchat.room,author:state.profile.name||'Guest',text:requireValue('roomMessage','Message'),at:nowISO()};state.roomchat.messages=C.dedupeMessages([...state.roomchat.messages,message]);roomChannel?.postMessage({type:'message',message});if(socket?.readyState===WebSocket.OPEN)socket.send(JSON.stringify(message));heartbeat();rerender();break;}
  case 'ws-connect': {state.settings.websocketUrl=val('wsUrl');socket=new WebSocket(state.settings.websocketUrl);socket.onmessage=e=>{try{const m=JSON.parse(e.data);if(m.id&&m.text){state.roomchat.messages=C.dedupeMessages([...state.roomchat.messages,m]);save();if(route==='roomchat')render();}}catch{}};socket.onopen=()=>toast('WebSocket connected.');socket.onerror=()=>toast('WebSocket connection failed.');save();break;}
  case 'ws-disconnect': socket?.close(); socket=null; toast('WebSocket disconnected.'); break;

  case 'auto-create': state.automations.items.push({id:uid('auto'),name:requireValue('autoName','Name'),trigger:val('autoTrigger'),filter:val('autoFilter'),action:val('autoAction'),target:val('autoTarget'),enabled:true}); rerender(); break;
  case 'auto-toggle': {const a=state.automations.items.find(x=>x.id===id);a.enabled=!a.enabled;rerender();break;}
  case 'auto-delete': state.automations.items=state.automations.items.filter(a=>a.id!==id); rerender(); break;
  case 'event-fire': {let payload;try{payload=JSON.parse(val('eventPayload')||'{}');}catch{toast('Payload must be valid JSON.');break;}const n=fireEvent(val('eventType'),payload);rerender();toast(n+' job(s) queued.');break;}
  case 'queue-run': await runQueue(); break;

  case 'shop-add': state.shop.products.push({id:uid('shop'),name:requireValue('shopName','Name'),price_cents:Math.round(Number(val('shopPrice'))*100),stock:Number(val('shopStock'))||0,description:val('shopDesc')}); rerender(); break;
  case 'cart-add': state.shop.cart=C.addToCart(state.shop.cart,id,1); rerender(); break;
  case 'cart-dec': state.shop.cart=C.addToCart(state.shop.cart,id,-1); rerender(); break;
  case 'shop-checkout': {if(!state.shop.cart.length){toast('Cart is empty.');break;}if(!$('#checkoutConfirm').checked){toast('Confirm the demo order first.');break;}const totals=C.cartTotals(state.shop.cart,state.shop.products,0.2,499);const order={id:uid('shoporder'),email:requireValue('checkoutEmail','Email'),items:C.clone(state.shop.cart),total_cents:totals.total_cents,status:'paid (demo)',at:nowISO()};state.shop.cart.forEach(line=>{const p=state.shop.products.find(x=>x.id===line.product_id);if(p)p.stock=Math.max(0,p.stock-line.qty);});state.shop.orders.unshift(order);state.shop.cart=[];fireEvent('order.paid',order);rerender();toast('Demo order placed.');break;}
 }
}

function bindDynamic(){
 $$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
 $$('[data-action]').forEach(el=>el.onclick=async()=>{try{await handleAction(el.dataset.action,el);}catch(e){if(e.message)toast(e.message);}});
 $$('[data-task-toggle]').forEach(box=>box.onchange=()=>{const t=state.todo.tasks.find(x=>x.id===box.dataset.taskToggle);t.done=box.checked;if(t.done&&t.rrule){state.todo.tasks.push({...t,id:uid('task'),due:C.nextOccurrence(t.due||today(),t.rrule),done:false});fireEvent('task.completed',t);}rerender();});
 $$('[data-public-link]').forEach(a=>a.addEventListener('click',()=>{state.links.links=C.recordLinkClick(state.links.links,a.dataset.publicLink);save();}));
 // Kanban drag and drop
 $$('[data-card]').forEach(card=>{card.ondragstart=e=>e.dataTransfer.setData('text/plain',card.dataset.card);});
 $$('[data-column]').forEach(col=>{col.ondragover=e=>{e.preventDefault();col.classList.add('dragover');};col.ondragleave=()=>col.classList.remove('dragover');col.ondrop=e=>{e.preventDefault();col.classList.remove('dragover');const cardId=e.dataTransfer.getData('text/plain');state.kanban.cards=C.moveCard(state.kanban.cards,cardId,col.dataset.column,999);rerender();};});
}

function render(){
 route=location.hash.replace(/^#/,'')||'home';
 renderNav();
 const main=$('#main');
 if(state.profile.pinHash&&sessionStorage.getItem('appforge-unlocked')!=='1'){
   main.innerHTML=`<div class="public card"><h1>Profile locked</h1><div class="stack">${field('unlockPin','Local PIN','password')}<button class="primary" data-action="unlock">Unlock</button></div></div>`;bindDynamic();return;
 }
 const parts=route.split('/').map(decodeURIComponent);
 if(parts[0]==='links'&&parts[1]) main.innerHTML=renderPublicLinks(parts[1]);
 else if(parts[0]==='book'&&parts[1]) main.innerHTML=renderPublicBooking(parts[1]);
 else if(parts[0]==='form'&&parts[1]) main.innerHTML=renderPublicForm(parts[1]);
 else if(parts[0]==='download'&&parts[1]) main.innerHTML=renderDownload(parts[1],parts[2]||'');
 else if(parts[0]==='unsubscribe'&&parts[1]){const email=parts[1],token=parts[2];const ok=token===C.unsubscribeToken(email);if(ok){const c=state.newsletter.contacts.find(x=>x.email.toLowerCase()===email.toLowerCase());if(c)c.status='unsubscribed';save();}main.innerHTML=`<div class="public card"><h1>${ok?'Unsubscribed':'Invalid unsubscribe link'}</h1><p>${ok?'You will no longer receive this newsletter.':'Check the link and try again.'}</p></div>`;}
 else if(parts[0]==='s'&&parts[1]){const link=state.shortener.links.find(l=>l.code===parts[1]);if(link){link.clicks.push({at:nowISO(),day:today(),country:'Local browser',device:/Mobi/.test(navigator.userAgent)?'Mobile':'Desktop'});save();main.innerHTML=`<div class="public card"><h1>Redirecting…</h1><p>${esc(link.url)}</p></div>`;setTimeout(()=>location.href=safeUrl(link.url),250);}else main.innerHTML=`<div class="public card"><h1>Short link not found</h1></div>`;}
 else main.innerHTML=(RENDERERS[route]||renderHome)();
 bindDynamic();
 document.title=(moduleName(route)||'AppForge Suite')+' · AppForge Suite';
}

$('#menuBtn').onclick=()=>$('#sidebar').classList.toggle('open');
$('#exportBtn').onclick=exportState;
$('#resetBtn').onclick=()=>{if(confirm('Reset all local demo data?')){state=seedState();save();render();toast('Demo data reset.');}};
$('#profileName').onchange=e=>{state.profile.name=e.target.value.trim()||'Demo User';heartbeat();save();};
$('#importFile').onchange=async e=>{try{const data=JSON.parse(await e.target.files[0].text());if(!C.validateImport(data))throw new Error('Not an AppForge Suite backup.');state=data.state;save();render();toast('Backup imported.');}catch(err){toast(err.message);}};
window.addEventListener('hashchange',render);
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(()=>{});
heartbeat(); save(); render();
