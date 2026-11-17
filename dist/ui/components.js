import { active,labels,href } from '../core/model.js';
export const e = value => String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const paths={search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',back:'<path d="M20 12H4m6-6-6 6 6 6"/>',filter:'<path d="M3 7h18M3 17h18"/><circle cx="9" cy="7" r="2" fill="currentColor"/><circle cx="15" cy="17" r="2" fill="currentColor"/>',book:'<path d="M12 5c-3-2-7-2-10-1v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 1zm0 0v16"/>',file:'<path d="M14 3H5v18h14V8zm0 0v5h5M8 12h8M8 16h6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 10v7m0-10v1"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m5 12 4 4 10-10"/>'};
export const icon = name => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.book}</svg>`;
export const link = (route,c,text,classes='text-link') => `<a class="${classes}" href="${e(href(route,c))}">${text}</a>`;
export const breadcrumb = items => `<nav class="breadcrumb" aria-label="Jejak halaman">${link('/',{},'Beranda')}${items.map(item=>`<span aria-hidden="true">/</span>${item.route?link(item.route,item.c,item.text):`<span aria-current="page">${item.text}</span>`}`).join('')}</nav>`;
export function searchBox(c={},home=false) {
  return `<form id="search-form"><label for="keyword">Kata kunci</label><div class="search-box">${icon('search')}<input id="keyword" name="q" type="search" value="${e(c.q||'')}" placeholder="Judul, penulis, atau topik" aria-describedby="search-help"><button class="button primary" type="submit">Cari ${icon('arrow')}</button></div><p class="hint" id="search-help">${home?'Contoh: usability, sistem informasi, atau literasi digital.':'Cari ulang di sini. Filter yang aktif tetap digunakan.'}</p></form>`;
}
export function chips(c,removable=false) {
  const pairs=active(c);
  if(!pairs.length)return '<span class="muted">Semua koleksi, tanpa kriteria tambahan.</span>';
  return pairs.map(([key,value])=>`<span class="chip"><span><span class="chip-label">${labels[key]}:</span> ${e(value)}</span>${removable?`<button type="button" data-remove="${key}" aria-label="Hapus ${labels[key]}">${icon('close')}</button>`:''}</span>`).join('');
}
export function highlighted(text,query) {
  const words=[...new Set(query.trim().split(/\s+/).filter(Boolean))].sort((a,b)=>b.length-a.length);
  if(!words.length) return e(text);
  const pattern=words.map(word=>word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
  const regex=new RegExp('('+pattern+')','gi');
  return text.split(regex).map((part,index)=>index%2?`<mark>${e(part)}</mark>`:e(part)).join('');
}
export function recordCard(r,c) {
  return `<article class="record-card"><div class="record-symbol">${icon('file')}</div><div class="record-body"><div class="metadata"><span class="kind">${e(r.type)}</span><span>${r.year}</span><span>${e(r.program)}</span></div><h2>${link('/karya/'+r.id,c,highlighted(r.title,c.q),'record-title')}</h2><p class="author">${e(r.author)}</p><div class="record-bottom"><div class="tags">${r.keywords.slice(0,2).map(k=>`<span>${e(k)}</span>`).join('')}</div>${link('/karya/'+r.id,c,'Lihat detail '+icon('arrow'))}</div></div></article>`;
}
export const notice = text => `<div class="notice">${icon('info')}<p>${text}</p></div>`;
export function field(key,title,help,value,type='text') {
  return `<div class="field"><label for="${key}">${title} <span>Opsional</span></label><p class="hint" id="${key}-hint">${help}</p><input id="${key}" name="${key}" type="${type}" ${key.startsWith('year')?'inputmode="numeric" maxlength="4"':''} value="${e(value||'')}" aria-describedby="${key}-hint ${key}-error"><p class="field-error" id="${key}-error"></p></div>`;
}
export function select(key,title,help,values,value) {
  const unknown=value&&!values.includes(value);
  return `<div class="field"><label for="${key}">${title} <span>Opsional</span></label><p class="hint" id="${key}-hint">${help}</p><select id="${key}" name="${key}" aria-describedby="${key}-hint ${key}-error"><option value="">Semua ${title.toLowerCase()}</option>${unknown?`<option value="${e(value)}" selected>${e(value)} (tidak tersedia)</option>`:''}${values.map(v=>`<option value="${e(v)}" ${v===value?'selected':''}>${e(v)}</option>`).join('')}</select><p class="field-error" id="${key}-error"></p></div>`;
}
