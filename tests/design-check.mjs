// Verifies the actual CSS token values against the document's contrast targets.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const css=await fs.readFile('dist/styles.css','utf8');
const token=name=>{const value=css.match(new RegExp('--'+name+':(#[0-9a-fA-F]+)'))?.[1];assert.ok(value,name);return value;};
const luminance=hex=>{
  const value=hex.slice(1);const rgb=(value.length===3?[...value].map(x=>x+x):value.match(/../g)).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
  return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
};
const ratio=(a,b)=>{const values=[luminance(a),luminance(b)].sort((a,b)=>b-a);return(values[0]+.05)/(values[1]+.05);};
const pairs=[];
for(const background of ['surface','canvas','brand-soft']) for(const foreground of ['ink','muted','brand','danger']) pairs.push({name:foreground+' / '+background,foreground:token(foreground),background:token(background),minimum:4.5});
pairs.push({name:'white / primary',foreground:'#fff',background:token('brand'),minimum:4.5});
pairs.push({name:'white / hover',foreground:'#fff',background:token('brand-hover'),minimum:4.5});
for(const foreground of ['ink','muted','brand']) pairs.push({name:foreground+' / guide',foreground:token(foreground),background:'#eeeee6',minimum:4.5});
pairs.push({name:'highlight',foreground:token('ink'),background:'#f2e5cb',minimum:4.5});
for(const foreground of ['control-line','focus']) for(const background of ['surface','canvas']) pairs.push({name:foreground+' / '+background,foreground:token(foreground),background:token(background),minimum:3});
const results=pairs.map(pair=>({...pair,ratio:Number(ratio(pair.foreground,pair.background).toFixed(2)),status:ratio(pair.foreground,pair.background)>=pair.minimum?'Pass':'Fail'}));
assert.ok(results.every(x=>x.status==='Pass'),JSON.stringify(results.filter(x=>x.status==='Fail')));
await fs.writeFile('catatan/bukti/kontras.json',JSON.stringify({checkedAt:new Date().toISOString(),scope:'Pasangan token warna teks dan kontrol. Bukan audit aksesibilitas menyeluruh.',results},null,2)+'\n');
console.log(`PASS: ${results.length} color pairs meet their stated targets.`);
