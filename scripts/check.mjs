import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const folder=process.argv[2]||'dist',base=process.argv[3]||'/';
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)])}
const html=files(folder).filter(p=>p.endsWith('.html'));
assert([5,26].includes(html.length),'expected 5 or 26 static HTML pages');
let refs=0;
for(const p of html){
 const t=fs.readFileSync(p,'utf8');
 assert.match(t,/noindex,nofollow,noarchive/);assert.match(t,/<html lang="en"/);assert.match(t,/<title>[^<]+<\/title>/);assert.equal((t.match(/<h1\b/g)||[]).length,1);
 assert.ok(!/<form\b|https?:\/\/[^" ]+\.js/.test(t),'no data sending or remote scripts');
 for(const m of t.matchAll(/(?:href|src)="([^"]+)"/g)){
  const v=m[1].split('#')[0].split('?')[0];
  if(!v || !v.startsWith('/')) continue;
  assert.ok(v.startsWith(base),p+': link outside build base '+v);
  const rel=v.slice(base.length);const resolved=path.join(folder,rel);
  const file=rel.endsWith('/')||!rel?path.join(resolved,'index.html'):resolved;
  assert.ok(fs.existsSync(file),p+': missing link '+v);refs++;
 }
 if(p.includes('/contact/'))assert.match(t,/<fieldset disabled>/);
}
console.log(`PASS: ${html.length} pages; ${refs} internal links/assets; noindex, one h1/page, no submission forms, disabled contact examples.`);
