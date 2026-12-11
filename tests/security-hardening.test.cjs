'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8'),html=read('index.html'),app=read('app.js');
const p=html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i)?.[1],supa="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js",canvas="https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js";
assert(p);const src=p.split(';').map(v=>v.trim()).find(v=>v.startsWith('script-src '));assert(src&&!/unsafe-inline|unsafe-eval/.test(src));assert.match(p,/script-src-attr 'none'/);assert.match(p,/object-src 'none'/);assert.match(p,/base-uri 'none'/);
for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){assert(!m[2].trim(),'unexpected inline script');const url=m[1].match(/\bsrc="([^"]+)"/)?.[1];if(url&&/^https?:/.test(url)){assert.equal(url,supa);assert(m[1].includes('integrity="sha384-52qrr4g2otI6DO3GY9aVkrMvpcIQmZsUFXzMF3SqV/x7cWDxfdXmNBaNj1lio1MV"'));assert.match(m[1],/crossorigin="anonymous"/);assert(src.includes(url));}}
assert.doesNotMatch(html,/\son[a-z]+\s*=/i);assert(src.includes(canvas));
for(const file of ['share-image-v5.16.0.js','share-image-v5.15.0.js']){const text=read(file);assert(text.includes(canvas));assert(text.includes("script.integrity='sha384-ZZ1pncU3bQe8y31yfZdMFdSpttDoPmOZg2wguVK9almUodir1PghgT0eY7Mrty8H'"));assert(text.includes("script.crossOrigin='anonymous'"));}
const manifest=JSON.parse(read('package.json'));assert(supa.includes('@'+manifest.dependencies['@supabase/supabase-js']+'/'));assert(canvas.includes('@'+manifest.dependencies.html2canvas+'/'));
const srcEscape=app.match(/,esc=(s=>String\(s\?\?''\)\.replace\([^\n]+\));/)[1];
const esc=vm.runInNewContext(srcEscape),start=app.indexOf('function deckVisual('),end=app.indexOf('function opponentImage(',start);assert(start>=0&&end>start);
const ctx={esc};vm.createContext(ctx);vm.runInContext(app.slice(start,end),ctx);
const unsafe='data:image/png;base64,ABC" <tag> &';const result=ctx.deckVisual({image:unsafe,name:'<name>"'});assert(!result.includes(unsafe));assert(result.includes('&quot;'));assert(result.includes('&lt;tag&gt;'));assert(result.includes('&lt;name&gt;'));
for(const item of ['esc(x.id)','esc(d.id)','esc(String(e.date','esc(e.participants)','esc(e.placement)','esc(e.lp)','esc(m.id)','esc(m.roundNo)','esc(m.pokemonId','esc(p.id)'])assert(app.includes(item),item+' output escape missing');
assert(read('sw.js').includes("k.startsWith('pokemon-lp-tracker-')"));assert(read('sw.js').includes("url.searchParams.has(k)"));
console.log('PASS: CSP, CDN SRI, safe HTML output and scoped PWA cache');
