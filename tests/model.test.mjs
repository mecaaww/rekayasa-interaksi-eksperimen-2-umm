import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {clean,search,validate,href,parse,validDataset} from '../dist/core/model.js';
import {highlighted} from '../dist/ui/components.js';
const source=fs.readFileSync(new URL('../dist/data.json',import.meta.url),'utf8').replace(/\r\n/g,'\n');
const records=JSON.parse(source);
const provenance=JSON.parse(fs.readFileSync(new URL('../catatan/provenance.json',import.meta.url)));

test('T20: dataset terkunci pada 12 karya dengan hash yang dicatat',()=>{
  assert.equal(records.length,12);assert.ok(validDataset(records));
  assert.equal(crypto.createHash('sha256').update(source).digest('hex'),provenance.datasetSha256);
});
test('T01: usability menghasilkan empat karya',()=>assert.equal(search(records,{q:'usability'}).length,4));
test('T02: pencarian ulang mempertahankan filter',()=>assert.deepEqual(search(records,{q:'machine learning',program:'Informatika'}).map(r=>r.id),['demo-06']));
test('T04: seluruh kriteria digabung AND dengan tahun inklusif',()=>assert.deepEqual(search(records,{author:'Nadia',yearFrom:'2024',yearTo:'2024',program:'Informatika',type:'Artikel'}).map(r=>r.id),['demo-08']));
test('T07: tahun tidak sah dan rentang terbalik ditolak',()=>{
  for(const c of [{yearFrom:'abc'},{yearTo:'24'},{yearFrom:'2025',yearTo:'2023'}]) assert.ok(Object.keys(validate(c,records)).length);
  assert.deepEqual(validate({yearFrom:'2024',yearTo:'2024'},records),{});
});
test('T18: opsi URL asing tidak diabaikan diam-diam',()=>{
  assert.ok(validate({program:'INVALID'},records).program);assert.ok(validate({type:'INVALID'},records).type);
});
test('T11: karakter khusus dan state bisa melewati URL tanpa kehilangan isian',()=>{
  const c={q:'A&B <test> ?=',author:'Nadia',program:'Informatika'};
  assert.deepEqual(parse(href('/hasil',c)).criteria,clean(c));
});
test('T12: hasil kosong berbeda dari input kosong',()=>{
  assert.equal(search(records,{q:'xyznotfound987'}).length,0);assert.equal(search(records,{}).length,12);
});
test('T20: normalisasi dan urutan tetap seperti baseline',()=>{
  assert.equal(search(records,{q:'  SISTEM   INFORMASI  '}).length,2);
  const all=search(records,{});assert.ok(all.every((r,i)=>!i||r.year<=all[i-1].year));
});
test('T14: highlight tidak mengeksekusi markup atau regex input',()=>{
  assert.equal(highlighted('<script>x</script>','script'),'&lt;<mark>script</mark>&gt;x&lt;/<mark>script</mark>&gt;');
  assert.equal(highlighted('topik [a]','[a]'),'topik <mark>[a]</mark>');
});
test('T13: bentuk data yang tidak lengkap ditolak',()=>{
  assert.equal(validDataset({records}),false);assert.equal(validDataset([{id:'x'}]),false);assert.equal(validDataset([records[0],records[0]]),false);
});
test('T08–T09: penghapusan kriteria tetap eksplisit di URL',()=>{
  const c={q:'usability',program:'Informatika',type:'Artikel'};
  const after=parse(href('/hasil',{...c,program:''})).criteria;
  assert.equal(after.program,'');assert.equal(after.type,'Artikel');assert.equal(after.q,'usability');
});
