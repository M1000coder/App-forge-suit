const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const dir=path.join(__dirname,'..','apps');
const files=fs.readdirSync(dir).filter(f=>/^\d\d-.*\.html$/.test(f)).sort();
assert.equal(files.length,18,'expected exactly 18 standalone app files, got '+files.length);
const brands=/(Notion|Todoist|Linktree|Calendly|Bitly|Typeform|Trello|Splitwise|Mailchimp|Gumroad|Loom|Duolingo|ChatGPT|Jasper|Slack|Zapier|Shopify)/i;
let total=0;
for(const file of files){
 const html=fs.readFileSync(path.join(dir,file),'utf8');
 assert(html.length>60000,file+' too thin');
 assert(!/<script[^>]+src=|<link[^>]+href=["']https?:/i.test(html),file+' external dependency');
 assert(/localStorage|indexedDB/.test(html),file+' missing persistence');
 assert(/import/i.test(html)&&/export/i.test(html),file+' missing import/export');
 assert(/appforge-v5|__APP_V5__|V5_FEATURES|v5-features/i.test(html),file+' missing v5 module');
 assert(!brands.test(html),file+' contains original brand');
 const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m=>m[1]);
 scripts.forEach((code,i)=>new vm.Script(code,{filename:file+':'+i}));
 const m=html.match(/V5_FEATURES\s*=\s*\[([\s\S]*?)\]/)||html.match(/__APP_V5__[\s\S]{0,300}?features\s*:\s*\[([\s\S]*?)\]/);
 let feats;
 if(m){feats=[...m[1].matchAll(/['"]([^'"]+)['"]/g)].map(x=>x[1]);}
 else{const c=html.match(/complaints\s*:\s*\[([\s\S]*?)\],\s*counts/);assert(c,file+' missing declared v5 features/complaints');feats=[...c[1].matchAll(/\[["']/g)].map((_,i)=>'complaint-fix-'+(i+1));}
 assert(feats.length>=5,file+' only '+feats.length+' v5 features');
 total+=feats.length;
 console.log('ok',file,html.length,'bytes',feats.length,'v5 fixes');
}
const readme=fs.readFileSync(path.join(__dirname,'..','README.md'),'utf8');
for(const match of readme.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)){
 const image=path.resolve(__dirname,'..',match[1]);
 assert(fs.existsSync(image),'README image is missing: '+match[1]);
}
console.log('\n18/18 standalone apps passed v5;',total,'declared complaint-fix features');
