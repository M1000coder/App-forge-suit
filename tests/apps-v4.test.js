const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const dir=path.join(__dirname,'..','apps');
const files=fs.readdirSync(dir).filter(f=>/^\d\d-.*\.html$/.test(f)).sort();
assert.equal(files.length,18,'expected exactly 18 standalone app files, got '+files.length);
const brands=/(Notion|Todoist|Linktree|Calendly|Bitly|Typeform|Trello|Splitwise|Mailchimp|Gumroad|Loom|Duolingo|ChatGPT|Jasper|Slack|Zapier|Shopify)/i;
function featureArrays(html){
 const out=[];const re=/(?:FEATURES(?:__)?\s*=|__V4_FEATURES__\s*=|features\s*:)\s*\[/g;let m;
 while((m=re.exec(html))){let i=html.indexOf('[',m.index),depth=0,quote='',esc=false;const begin=i;
  for(;i<html.length;i++){const c=html[i];if(esc){esc=false;continue}if(c==='\\'){esc=true;continue}
   if(quote){if(c===quote)quote='';continue}if(c==="'"||c==='"'||c==='`'){quote=c;continue}
   if(c==='[')depth++;if(c===']'&&--depth===0){out.push({at:begin,items:[...html.slice(begin,i+1).matchAll(/['"]([^'"]+)['"]/g)].map(x=>x[1])});break}}}
 return out;
}
let v4Total=0;
for(const file of files){
 const html=fs.readFileSync(path.join(dir,file),'utf8');
 assert(html.length>60000,file+' is too thin: '+html.length);
 assert(!/<script[^>]+src=|<link[^>]+href=["']https?:/i.test(html),file+' has external dependency');
 assert(/localStorage|indexedDB/.test(html),file+' missing local persistence');
 assert(/import/i.test(html)&&/export/i.test(html),file+' missing import/export');
 assert(/__APP_TEST__/.test(html),file+' missing test hook');
 const v4at=html.indexOf('appforge-v4-script');
 assert(v4at>0&&/__APP_V4__/.test(html),file+' missing v4 pro module');
 assert(!brands.test(html),file+' contains original brand');
 const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m=>m[1]);
 assert(scripts.length,file+' missing inline script');
 scripts.forEach((code,i)=>new vm.Script(code,{filename:file+':'+i}));
 const arrays=featureArrays(html).filter(a=>a.at>v4at);
 assert(arrays.length,file+' missing v4 features list');
 const feats=arrays.sort((a,b)=>b.items.length-a.items.length)[0].items;
 assert(feats.length>=8,file+' declares only '+feats.length+' v4 features');
 v4Total+=feats.length;
 console.log('ok',file,html.length,'bytes',feats.length,'v4 features');
}
console.log('\n18/18 standalone apps passed v4;',v4Total,'declared v4 pro features');
