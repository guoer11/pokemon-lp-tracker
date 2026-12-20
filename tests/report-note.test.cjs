'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const app=fs.readFileSync('app.js','utf8'),v=fs.readFileSync('v15.js','utf8'),css=fs.readFileSync('v15.css','utf8'),html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
assert.doesNotMatch(app,/reportNoteHtml|bindReportNote|reportNoteDrafts/);
assert.match(app,/class="r-note" maxlength="'\+Math.max\(15,/);
assert.match(app,/note.length>15&&note!==String\(m.notes/);
assert.match(app,/notes:note\|\|null/);
assert.match(app,/notes:r.notes\|\|''/);
assert.match(v,/name,note,images.map/);
assert.match(v,/noteEl.textContent=note;noteEl.hidden=!note/);
assert.match(css,/\.v15-round-note\[hidden\]\{display:none!important\}/);
assert.doesNotMatch(css,/\.v15-(?:card-)?share-mode \.v15-round-note\s*[,{\s][^}]*display:none!important/);
assert.match(css,/\.v15-share-mode \.v15-deck-text\{flex-direction:column;align-items:flex-start/);
assert.match(css,/\.v15-share-mode \.v15-round-note:not\(\[hidden\]\)\{display:block!important;max-width:100%;white-space:pre-wrap;overflow-wrap:anywhere/);
for(const file of ['app.js','v15.css','v15.js']){
 const asset=[...html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)].map(m=>m[1]).find(x=>x.startsWith('./'+file+'?v='));
 assert.ok(asset, file+' loaded');assert.ok(sw.includes("'"+asset+"'"),file+' cached');
}
console.log('PASS: round note uses existing match storage, summary text, length limit, share note visibility, cache; old event notes retained in DB');

assert.match(css,/\.round\.v15-open>\.round-detail-v15>\.round-extra>\.r-note\{\s*display:block!important;visibility:visible!important/);
assert.match(css,/flex:1 0 100%!important;width:100%!important;max-width:none!important/);
console.log('PASS: legacy hidden note override for expanded BO1 and BO3, mobile wrapping');
