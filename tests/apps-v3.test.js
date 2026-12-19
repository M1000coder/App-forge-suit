const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const dir=path.join(__dirname,'..','apps');
const files=fs.readdirSync(dir).filter(f=>/^\d\d-.*\.html$/.test(f)).sort();
assert.equal(files.length,18,'expected exactly 18 standalone app files, got '+files.length);
let featureTotal=0;
for(const file of files){
 const html=fs.readFileSync(path.join(dir,file),'utf8');
 assert(html.length>25000,file+' is too thin: '+html.length);
 assert(!/<script[^>]+src=|<link[^>]+href=["']https?:/i.test(html),file+' has external dependency');
 assert(/localStorage/.test(html),file+' missing localStorage');
 assert(/import/i.test(html)&&/export/i.test(html),file+' missing import/export');
 assert(/__APP_TEST__/.test(html),file+' missing test hook');
 assert(/appforge-v3-script/.test(html)&&/Guided tour/.test(html)&&/Command palette/.test(html)&&/Exact workflow parity/.test(html)&&/Snapshot/.test(html)&&/Accessibility/.test(html),file+' missing v3 parity layer');
 assert(!/(Notion|Todoist|Linktree|Calendly|Bitly|Typeform|Trello|Splitwise|Mailchimp|Gumroad|Loom|Duolingo|ChatGPT|Jasper|Slack|Zapier|Shopify)/i.test(html),file+' contains original brand');
 const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m=>m[1]);
 assert(scripts.length,file+' missing inline script');
 scripts.forEach((code,i)=>new vm.Script(code,{filename:file+':'+i}));
 const start=html.search(/features\s*:\s*\[/); let features=[];
 if(start>=0){let i=html.indexOf('[',start),depth=0,quote='',esc=false;const begin=i;
  for(;i<html.length;i++){const c=html[i];if(esc){esc=false;continue}if(c==='\\'){esc=true;continue}
   if(quote){if(c===quote)quote='';continue}if(c==="'"||c==='"'||c==='`'){quote=c;continue}
   if(c==='[')depth++;if(c===']'&&--depth===0){features=[...html.slice(begin,i+1).matchAll(/['"]([^'"]+)['"]/g)].map(m=>m[1]);break}}}
 assert(features.length>=8,file+' declares only '+features.length+' features');
 featureTotal+=features.length;
 console.log('ok',file,html.length,'bytes',features.length,'features');
}
console.log('\n18/18 standalone apps passed;',featureTotal,'declared features');
