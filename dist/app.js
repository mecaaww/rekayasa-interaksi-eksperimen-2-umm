import { clean,parse,href,validate,search,validDataset } from './core/model.js';
import { home,results,advanced,detail,notFound,preview,loading,loadError } from './ui/pages.js';
import { dashboard } from './ui/dashboard.js';

const main=document.getElementById('main');
const status=document.getElementById('status');
let records=[], state='loading', attempted=false, focusAfterChip=false;
const draft=()=>clean(Object.fromEntries(new FormData(document.getElementById('advanced-form'))));
function go(route,c) {
  const next=href(route,c);
  if(location.hash===next)render(true);else location.hash=next;
}
function showErrors(errors) {
  main.querySelectorAll('.field-error').forEach(el=>el.textContent='');
  main.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
  for(const [key,message] of Object.entries(errors)) {
    document.getElementById(key+'-error').textContent=message;
    document.getElementById(key).setAttribute('aria-invalid','true');
  }
  document.getElementById('form-error').textContent=Object.keys(errors).length?'Periksa isian yang ditandai. Data lainnya tetap tersimpan.':'';
}
function updateDraft() {
  if(!document.getElementById('advanced-form'))return;
  const value=draft();
  document.getElementById('preview').innerHTML=preview(records,value);
  if(attempted)showErrors(validate(value,records));
}
function pageContent(route, criteria) {
  if (state === 'loading') return loading();
  if (state === 'error') return loadError();
  switch (route) {
    case '/': return home(records);
    case '/dashboard': return dashboard(records);
    case '/hasil': return results(records, criteria);
    case '/advanced': return advanced(records, criteria);
    default: return route.startsWith('/karya/')
      ? detail(records, route.slice(7), criteria)
      : notFound(criteria);
  }
}
function render(moveFocus=false) {
  const {route,criteria}=parse(location.hash);
  document.getElementById('nav-advanced').href=href('/advanced',route==='/dashboard' ? {} : criteria);
  const nav = { '/': 'home', '/dashboard': 'dashboard', '/advanced': 'advanced' }[route] || 'results';
  document.querySelectorAll('[data-page]').forEach(a=>{if(a.dataset.page===nav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  main.innerHTML = pageContent(route, criteria);
  attempted=false;
  if(state==='ready'&&route==='/advanced'&&Object.keys(validate(criteria,records)).length) {attempted=true;showErrors(validate(criteria,records));}
  const heading=main.querySelector('h1')?.textContent||'Repository';
  document.title=heading+' — UMM Repository';
  status.textContent=state==='ready'&&route==='/hasil'&&!Object.keys(validate(criteria,records)).length?`${search(records,criteria).length} karya ditemukan. Kriteria pencarian diperbarui.`:heading;
  if(moveFocus) {
    window.scrollTo(0,0);
    const target=focusAfterChip?(main.querySelector('[data-remove]')||document.getElementById('results-heading')||main):main;
    target.focus({preventScroll:true});
    focusAfterChip=false;
  }
}
async function load() {
  state='loading';render();
  try {
    const response=await fetch('./data.json',{cache:'no-store'});
    if(!response.ok)throw new Error('Cannot load collection');
    const data=await response.json();
    if(!validDataset(data))throw new Error('Invalid collection');
    records=data;state='ready';
  } catch {state='error';}
  render();
}
main.addEventListener('submit',event=>{
  event.preventDefault();
  const {criteria}=parse(location.hash);
  if(event.target.id==='search-form') {
    go('/hasil',{...criteria,q:new FormData(event.target).get('q')});
  } else if(event.target.id==='advanced-form') {
    attempted=true;const value=draft(), errors=validate(value,records);showErrors(errors);
    if(Object.keys(errors).length){document.getElementById(Object.keys(errors)[0]).focus();return;}
    go('/hasil',value);
  }
});
main.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  if(button.id==='retry'){load();return;}
  if(button.id==='clear-draft') {
    document.querySelectorAll('#advanced-form input,#advanced-form select').forEach(el=>el.value='');
    attempted=false;showErrors({});updateDraft();document.getElementById('q').focus();return;
  }
  if(button.dataset.remove) {
    const {criteria}=parse(location.hash);
    criteria[button.dataset.remove]='';focusAfterChip=true;go('/hasil',criteria);
  }
});
main.addEventListener('input',updateDraft);
main.addEventListener('change',updateDraft);
window.addEventListener('hashchange',()=>render(true));
document.querySelector('.skip').addEventListener('click',event=>{event.preventDefault();main.focus();});
load();
