// Read experiment A at the recorded comparison commit, even when its main branch advances.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {search,options} from '../dist/core/model.js';
const baseline=path.resolve(process.env.BASELINE_ROOT||'../eksperimen-1-repository-umm');
const current=JSON.parse(await fs.readFile('dist/data.json','utf8'));
const provenance=JSON.parse(await fs.readFile('catatan/provenance.json','utf8'));
const baselineCommit=provenance.baselineCommit;
function loadBaselineModule(file) {
  const contents = execFileSync('git', ['show', `${baselineCommit}:${file}`], {cwd:baseline});
  return import('data:text/javascript;base64,' + contents.toString('base64'));
}
const [{records:original}, {searchRecords}] = await Promise.all([
  loadBaselineModule('dist/data.js'),
  loadBaselineModule('dist/search.js'),
]);
assert.deepEqual(current,original,'Every record and field must match baseline A');
let cases=0;
const queries=['','usability','USABILITY','  Sistem   Informasi  ','litérasi','machine learning','Nadia','anlisis','<img src=x>','pendidikan'];
const years=[{}, {yearFrom:'2023',yearTo:'2025'}, {yearFrom:'2024',yearTo:'2024'}, {yearTo:'2023'}, {yearFrom:'2025'}];
for(const q of queries) for(const title of ['','Sistem','Analisis','tidakada']) for(const author of ['','Nadia','Arif'])
for(const year of years) for(const program of ['',...options(current).program]) for(const type of ['',...options(current).type]) {
  const criteria={q,title,author,...year,program,type};
  assert.deepEqual(search(current,criteria).map(r=>r.id),searchRecords(original,criteria).map(r=>r.id),JSON.stringify(criteria));
  cases++;
}
const evidence={checkedAt:new Date().toISOString(),criterion:'T20',status:'Pass',baselineCommit,records:current.length,cases,
  dataIdentical:true,resultOrderIdentical:true,queries,years,
  note:'Membandingkan hasil dan urutan pada kombinasi isian valid. B memberi pesan khusus untuk opsi URL tidak sah; perilaku pesan tersebut tidak disamakan dengan A.'};
const evidencePath = process.env.BASELINE_EVIDENCE_PATH || 'catatan/bukti/kontrol-baseline.json';
await fs.writeFile(evidencePath,JSON.stringify(evidence,null,2)+'\n');
console.log(`PASS T20: ${current.length} identical records; ${cases} search cases and ordering match baseline ${baselineCommit}.`);
