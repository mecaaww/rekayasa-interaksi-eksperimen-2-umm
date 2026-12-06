import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const {chromium}=await import(pathToFileURL(process.env.PLAYWRIGHT_ENTRY||path.resolve('node_modules/playwright/index.mjs')));
const browser=await chromium.launch({headless:true,...(process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
const base=process.env.BASE_URL||'http://127.0.0.1:4174/';
const out=path.resolve(process.env.BROWSER_EVIDENCE_DIR || 'catatan/bukti');await fs.mkdir(out,{recursive:true});
const results=[],runtimeErrors=[];
page.on('pageerror',error=>runtimeErrors.push(error.message));
const pass=(id,note)=>{results.push({id,status:'Pass',evidence:note});console.log('PASS '+id+' '+note);};
const go=async hash=>{await page.goto(base+hash,{waitUntil:'networkidle'});};
const shot=async name=>{
  // Capture a consistent page origin, including fixed/sticky elements after validation scrolls.
  await page.evaluate(()=>window.scrollTo(0,0));
  return page.screenshot({path:path.join(out,name+'.png'),fullPage:true});
};
const count = async expected => {
  await page.waitForFunction(number => document.querySelectorAll('.record-card').length === number, expected);
  assert.equal(await page.locator('.record-card').count(), expected);
};
const applied='#/hasil?author=Nadia&yearFrom=2024&yearTo=2024&program=Informatika&type=Artikel';
try {
  await go('#/');await shot('01-beranda-desktop');
  await page.getByRole('searchbox',{name:'Kata kunci',exact:true}).fill('usability');
  await page.getByRole('button',{name:'Cari',exact:true}).click();await count(4);
  assert.ok((await page.locator('.chips').innerText()).includes('usability'));pass('T01','Pencarian awal menghasilkan empat karya.');
  await go('#/hasil?q=usability&program=Informatika');
  await page.locator('#keyword').fill('machine learning');await page.locator('#keyword').press('Enter');await count(1);
  assert.ok(page.url().includes('program=Informatika'));pass('T02','Pencarian ulang memakai Enter dan mempertahankan filter.');
  await go('#/advanced');
  assert.equal(await page.locator('.field label').count(),7);
  assert.equal(await page.locator('.field label span').filter({hasText:'Opsional'}).count(),7);
  await page.locator('#author').fill('Nadia');assert.ok(await page.locator('#author-hint').isVisible());
  assert.equal(await page.locator('#author').evaluate(el=>el===document.activeElement),true);
  pass('T03','Tujuh kolom berlabel, petunjuk permanen, dan fokus tidak hilang saat mengisi.');
  const draftUrl=page.url();
  await page.locator('#yearFrom').fill('2024');await page.locator('#yearTo').fill('2024');
  await page.locator('#program').selectOption('Informatika');await page.locator('#type').selectOption('Artikel');
  assert.match(await page.locator('.preview-count').innerText(),/^1 karya$/);assert.equal(page.url(),draftUrl);
  await shot('03-advanced-desktop');
  await page.getByRole('button',{name:'Terapkan pencarian'}).click();await count(1);
  assert.ok((await page.locator('.record-title').innerText()).includes('Repository'));
  pass('T04','Pratinjau 1, URL tetap sampai Terapkan, lalu hasil demo-08.');
  const saved=page.url();
  await page.getByRole('link',{name:'Ubah kriteria',exact:true}).click();await page.locator('#author').fill('Arif');
  await page.getByRole('link',{name:'Batal',exact:true}).click();assert.equal(page.url(),saved);await count(1);
  pass('T05','Batal membuang draft dan kembali ke pencarian semula.');
  await page.getByRole('link',{name:'Ubah kriteria',exact:true}).click();const beforeClear=page.url();
  await page.getByRole('button',{name:'Kosongkan isian'}).click();
  assert.equal(page.url(),beforeClear);assert.equal(await page.locator('#author').inputValue(),'');
  assert.match(await page.locator('.preview-count').innerText(),/^12 karya$/);pass('T06','Kosongkan isian hanya mengubah draft, pratinjau menjadi 12.');
  await page.locator('#author').fill('Nadia');await page.locator('#yearFrom').fill('2025');await page.locator('#yearTo').fill('2023');
  await page.getByRole('button',{name:'Terapkan pencarian'}).click();
  assert.equal(await page.locator('#yearTo').getAttribute('aria-invalid'),'true');
  assert.equal(await page.locator('#yearTo').evaluate(el=>el===document.activeElement),true);
  assert.equal(await page.locator('#author').inputValue(),'Nadia');
  await page.locator('#yearFrom').fill('abcd');await page.getByRole('button',{name:'Terapkan pencarian'}).click();
  assert.equal(await page.locator('#yearFrom').getAttribute('aria-invalid'),'true');
  await shot('04-validasi-form');pass('T07','Rentang terbalik/nonangka ditolak; isian lain dan fokus benar.');
  await go('#/hasil?q=usability&program=Informatika&type=Artikel');
  await page.getByRole('button',{name:'Hapus Program studi',exact:true}).click();
  assert.ok(!page.url().includes('program='));assert.ok(page.url().includes('q=usability'));await count(1);
  assert.ok(await page.locator('[data-remove]').first().evaluate(el=>el===document.activeElement));
  pass('T08','Hapus satu chip memperbarui URL dan menjaga kata kunci serta fokus.');
  await page.getByRole('link',{name:'Hapus filter',exact:true}).click();await count(4);assert.ok(page.url().includes('q=usability'));
  await page.getByRole('link',{name:'Reset pencarian',exact:true}).click();await count(12);pass('T09','Hapus filter mempertahankan q; Reset mengosongkan semuanya.');
  await go(applied);await page.getByRole('link',{name:'Lihat detail',exact:true}).click();
  await page.getByRole('heading',{name:'Abstrak',exact:true}).waitFor();assert.ok((await page.locator('h1').innerText()).includes('Repository'));
  await shot('05-detail-desktop');await page.getByRole('link',{name:'Kembali ke hasil',exact:true}).click();
  assert.ok(page.url().includes('author=Nadia'));await count(1);pass('T10','Detail cocok dan kembali mempertahankan kriteria.');
  await page.reload({waitUntil:'networkidle'});await count(1);
  await page.getByRole('link',{name:'Ubah kriteria',exact:true}).click();await page.goBack();await count(1);await page.goForward();
  assert.equal(await page.locator('#author').inputValue(),'Nadia');pass('T11','Reload, Back, dan Forward mengikuti state URL.');
  await go('#/hasil?q=anlisis&program=Informatika');
  assert.ok(await page.getByRole('heading',{name:'Belum ada hasil yang sesuai'}).isVisible());
  assert.ok(await page.getByRole('link',{name:'Lihat semua koleksi',exact:true}).isVisible());
  await shot('06-hasil-kosong');pass('T12','Hasil kosong tetap menunjukkan konteks dan tindakan pemulihan.');
  await page.route('**/data.json',route=>route.abort());await page.reload({waitUntil:'networkidle'});
  assert.ok(await page.getByRole('heading',{name:'Koleksi belum dapat dimuat'}).isVisible());
  await shot('07-gagal-muat');await page.unroute('**/data.json');
  await page.getByRole('button',{name:'Coba lagi',exact:true}).click();
  await page.getByRole('heading',{name:'Belum ada hasil yang sesuai'}).waitFor();assert.ok(page.url().includes('q=anlisis'));
  pass('T13','Fetch gagal menampilkan error; retry mempertahankan pencarian.');
  await go('#/hasil?q='+encodeURIComponent('<img src=x onerror=alert(1)>'));
  assert.equal(await page.locator('main img').count(),0);assert.ok((await page.locator('.chips').innerText()).includes('<img'));
  pass('T14','Masukan HTML di-escape dan tidak menjadi elemen aktif.');
  for(const width of [1440,768,390,320]) {
    await page.setViewportSize({width,height:900});
    for(const [route,name] of [['#/','beranda'],['#/hasil?q=usability','hasil'],['#/advanced?author=Nadia','advanced'],['#/karya/demo-01?q=usability','detail']]) {
      await go(route);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${width} ${name} overflow`);
      await shot(`${width}-${name}`);
    }
  }
  pass('T15','Empat halaman pada 1440, 768, 390, dan 320px tanpa overflow.');
  await page.setViewportSize({width:1440,height:1000});await go('#/');
  // Start the keyboard scenario as a fresh page visit; hash navigation retains focus.
  await page.reload({waitUntil:'networkidle'});
  await page.keyboard.press('Tab');assert.equal(await page.locator('.skip').evaluate(el=>el===document.activeElement),true,'First Tab focuses the skip link');
  await page.keyboard.press('Enter');assert.equal(await page.locator('#main').evaluate(el=>el===document.activeElement),true,'Skip link focuses main');
  await page.locator('#keyword').focus();assert.equal(await page.locator('#keyword').evaluate(el=>getComputedStyle(el).outlineWidth),'3px');
  await page.locator('#keyword').fill('usability');await page.locator('#keyword').press('Enter');await count(4);
  assert.ok((await page.locator('#status').innerText()).includes('4 karya'));pass('T16','Skip link, keyboard Enter, outline fokus, label dan live status berfungsi.');
  for(const route of ['#/','#/hasil?q=usability','#/advanced','#/karya/demo-01']) {
    await go(route);await page.evaluate(()=>document.fonts.ready);
    assert.ok(await page.evaluate(()=>document.fonts.check('16px "DM Sans"')));
    assert.equal(await page.locator('h1').evaluate(el=>getComputedStyle(el).fontFamily.includes('DM Sans')),true);
    assert.equal(await page.locator('nav[aria-label="Navigasi utama"]').getByRole('link',{name:/Advanced Search/}).count(),1);
    assert.equal(await page.locator('body').evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--brand').trim()),'#8e2434');
  }
  pass('T17','DM Sans, label Advanced Search, dan token marun konsisten pada empat halaman.');
  await go('#/hasil?yearFrom=oops&program=TidakAda');
  assert.ok(await page.getByRole('heading',{name:'Kriteria belum valid'}).isVisible());
  await page.getByRole('link',{name:'Perbaiki kriteria',exact:true}).click();
  assert.equal(await page.locator('#yearFrom').getAttribute('aria-invalid'),'true');
  assert.equal(await page.locator('#program').getAttribute('aria-invalid'),'true');
  await page.locator('#yearFrom').fill('2024');await page.locator('#program').selectOption('Informatika');
  await page.getByRole('button',{name:'Terapkan pencarian'}).click();
  await page.locator('.record-card').first().waitFor();
  pass('T18','Kriteria URL tidak sah terlihat dan bisa diperbaiki.');
  await go('#/karya/tidak-ada?q=usability');assert.ok(await page.getByRole('heading',{name:'Karya tidak ditemukan'}).isVisible());
  await page.getByRole('link',{name:'Kembali ke hasil',exact:true}).click();await count(4);
  await go('#/tidak-ada');assert.ok(await page.getByRole('heading',{name:'Halaman tidak ditemukan'}).isVisible());
  pass('T19','Rute dan ID tidak tersedia memiliki pesan dan jalan kembali.');
  await go('#/');
  const dashboardNav = page.getByRole('navigation', {name:'Navigasi utama'}).getByRole('link', {name:'Dashboard',exact:true});
  await dashboardNav.focus();
  await page.keyboard.press('Enter');
  const dashboardHeading = page.getByRole('heading', {name:'Dashboard',exact:true});
  await dashboardHeading.waitFor();
  assert.equal(await dashboardNav.getAttribute('aria-current'),'page');
  await page.reload({waitUntil:'networkidle'});
  await dashboardHeading.waitFor();
  const docs = await page.locator('.dashboard-docs a').evaluateAll(links => links.map(a => a.href));
  const repositoryFiles = 'https://github.com/mecaaww/rekayasa-interaksi-eksperimen-2-umm/blob/main/';
  assert.deepEqual(docs, ['PRD.md','UX-SPEC.md','DESIGN-SYSTEM.md','INTERACTION-SPEC.md','ACCEPTANCE-CRITERIA.md','AGENTS.md']
    .map(name => repositoryFiles + name));
  await shot('dashboard-desktop');
  pass('T21','Dashboard dapat dimuat ulang dan memuat enam tautan dokumen masukan di repo Eksperimen 2.');

  assert.deepEqual(await page.locator('.dashboard-stats dd').allTextContents(), ['12', '6', '2022–2025']);
  await page.getByRole('link', {name:'Artikel 3 karya'}).click();
  await page.getByRole('heading', {name:'Hasil pencarian',exact:true}).waitFor();
  await count(3);
  assert.ok(page.url().endsWith('#/hasil?type=Artikel'));
  assert.deepEqual(await page.locator('.record-card .kind').allTextContents(), ['Artikel','Artikel','Artikel']);
  pass('T22','Ringkasan sesuai dataset dan membuka hasil sesuai jenis karya yang dipilih.');

  await page.goBack();
  await dashboardHeading.waitFor();
  for (const width of [1440,768,390,320]) {
    await page.setViewportSize({width,height:900});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),false,`${width}px Dashboard overflow`);
  }
  await page.reload({waitUntil:'networkidle'});
  await dashboardHeading.waitFor();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('#main').evaluate(el => el === document.activeElement),true);
  const firstAction = page.locator('.dashboard-actions a').first();
  await page.keyboard.press('Tab');
  assert.equal(await firstAction.evaluate(el => el === document.activeElement && getComputedStyle(el).outlineWidth === '3px'),true);
  await firstAction.blur();
  await shot('dashboard-320');
  pass('T23','Dashboard muat pada empat lebar layar dan aksi pertama memiliki fokus keyboard yang terlihat.');
  assert.deepEqual(runtimeErrors,[]);
  await fs.writeFile(path.join(out,'hasil-browser.json'),JSON.stringify({checkedAt:new Date().toISOString(),browser:await browser.version(),results,runtimeErrors,pass:results.length},null,2)+'\n');
} catch(error) {
  await fs.writeFile(path.join(out,'browser-failure.json'),JSON.stringify({checkedAt:new Date().toISOString(),results,error:error.message,stack:error.stack},null,2));
  throw error;
} finally {await browser.close();}
