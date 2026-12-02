'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const app=fs.readFileSync('app.js','utf8'),css=fs.readFileSync('v15.css','utf8'),html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
const source=app.slice(app.indexOf('function reportNoteKey('),app.indexOf('function bindReport(card,e)'));
const listeners={},input={value:'',addEventListener(k,f){listeners[k]=f}},button={addEventListener(k,f){listeners[k]=f}},status={textContent:''};
const box={dataset:{eventId:'event-1'},querySelector(s){return {'.report-note-input':input,'.report-note-save':button,'.report-note-status':status}[s]}};
const event={id:'event-1',notes:'original'},list={querySelectorAll(){return [box]}},card={querySelector(){return box}};
let saved,filters=[],fail=false;
const sb={from(table){assert.equal(table,'events');return {update(v){saved=v;return this},eq(k,v){filters.push([k,v]);return this},select(s){assert.equal(s,'id,notes');return this},async single(){return fail?{error:{message:'offline'}}:{data:{id:event.id,notes:saved.notes}}}}}};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const t=new Function('event','list','sb','esc', 'let events=[event],session={user:{id:"owner"}},reportNoteDrafts=new Map(),reportNoteSaving=new Set();'+source+'return {reportNoteHtml,bindReportNote,events:()=>events};')(event,list,sb,esc);
(async()=>{
 assert.match(t.reportNoteHtml({...event,notes:'<script>'}),/&lt;script&gt;/);
 t.bindReportNote(card,event);input.value='第一行\n第二行';listeners.input();assert.equal(button.disabled,false);await listeners.click();assert.deepEqual(saved,{notes:'第一行\n第二行'});assert.deepEqual(filters,[['id','event-1'],['user_id','owner']]);assert.equal(t.events()[0].notes,'第一行\n第二行');assert.equal(button.disabled,true);
 input.value='retry';listeners.input();fail=true;await listeners.click();assert.equal(input.value,'retry');assert.equal(button.disabled,false);assert.match(status.textContent,/儲存失敗/);fail=false;await listeners.click();assert.equal(t.events()[0].notes,'retry');
 input.value='';listeners.input();await listeners.click();assert.equal(saved.notes,null);assert.equal(t.events()[0].notes,'');
 assert.match(css,/\.v15-share-mode \.report-note/);
 for(const asset of ['./app.js?v=5.17.0','./v15.css?v=5.17.0','./app-version.js?v=5.17.0']){assert.ok(html.includes(asset));assert.ok(sw.includes(asset))}
 console.log('PASS: event note save, owner filter, multiline, failure recovery, clearing, share privacy, cache');
})().catch(e=>{console.error(e);process.exitCode=1});
