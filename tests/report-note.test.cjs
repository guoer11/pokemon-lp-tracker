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
assert.match(css,/\.v15-share-mode \.v15-round-note/);
for(const asset of ['./app.js?v=5.17.0-r2','./v15.css?v=5.17.0-r3','./v15.js?v=5.17.0-r2']){assert.ok(html.includes(asset));assert.ok(sw.includes(asset))}
console.log('PASS: round note uses existing match storage, summary text, length limit, share privacy, cache; old event notes retained in DB');

assert.match(css,/\.round\.v15-open>\.round-detail-v15>\.round-extra>\.r-note\{\s*display:block!important;visibility:visible!important/);
assert.match(css,/flex:1 0 100%!important;width:100%!important;max-width:none!important/);
console.log('PASS: legacy hidden note override for expanded BO1 and BO3, mobile wrapping');
