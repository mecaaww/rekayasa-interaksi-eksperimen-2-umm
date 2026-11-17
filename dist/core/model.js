export const keys = ['q','title','author','yearFrom','yearTo','program','type'];
export const labels = {q:'Kata kunci',title:'Judul',author:'Penulis',yearFrom:'Tahun awal',yearTo:'Tahun akhir',program:'Program studi',type:'Jenis karya'};
export const clean = input => Object.fromEntries(keys.map(key=>[key,String(input?.[key]??'').trim()]));
export const normalize = value => String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
export const options = records => ({program:[...new Set(records.map(r=>r.program))].sort(),type:['Skripsi','Tesis','Artikel']});

export function validate(input,records) {
  const c=clean(input), errors={};
  for(const key of ['yearFrom','yearTo']) if(c[key]&&!/^\d{4}$/.test(c[key])) errors[key]='Gunakan 4 angka, misalnya 2024.';
  if(!errors.yearFrom&&!errors.yearTo&&c.yearFrom&&c.yearTo&&Number(c.yearTo)<Number(c.yearFrom)) errors.yearTo='Tahun akhir tidak boleh sebelum tahun awal.';
  for(const [key,values] of Object.entries(options(records))) if(c[key]&&!values.includes(c[key])) errors[key]='Pilih salah satu opsi yang tersedia atau Semua.';
  return errors;
}
export function search(records,input) {
  const c=clean(input);
  if(Object.keys(validate(c,records)).length) return [];
  const matches=(text,query)=>normalize(query).split(' ').filter(Boolean).every(word=>normalize(text).includes(word));
  return records.filter(r=>
    matches([r.title,r.author,r.program,...r.keywords].join(' '),c.q)&&
    matches(r.title,c.title)&&matches(r.author,c.author)&&
    (!c.yearFrom||r.year>=Number(c.yearFrom))&&(!c.yearTo||r.year<=Number(c.yearTo))&&
    (!c.program||r.program===c.program)&&(!c.type||r.type===c.type)
  ).sort((a,b)=>b.year-a.year||a.title.localeCompare(b.title,'id'));
}
export function href(route,criteria={}) {
  const params=new URLSearchParams(Object.entries(clean(criteria)).filter(([,value])=>value));
  return '#'+route+(params.size?'?'+params.toString():'');
}
export function parse(hash) {
  const value=hash.replace(/^#/,'');
  const index=value.indexOf('?');
  const route=(index<0?value:value.slice(0,index))||'/';
  const params=new URLSearchParams(index<0?'':value.slice(index+1));
  return {route,criteria:clean(Object.fromEntries(params))};
}
export const active = input => Object.entries(clean(input)).filter(([,value])=>value);
export const hasFilters = input => active(input).some(([key])=>key!=='q');

export function validDataset(data) {
  return Array.isArray(data)&&data.every(r=>r&&['id','title','author','program','type','abstract'].every(k=>typeof r[k]==='string')&&Number.isInteger(r.year)&&Array.isArray(r.keywords)&&r.keywords.every(k=>typeof k==='string'))&&new Set(data.map(r=>r.id)).size===data.length;
}
