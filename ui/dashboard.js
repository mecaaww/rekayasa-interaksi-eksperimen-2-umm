import { options } from '../core/model.js';
import { e, link } from './components.js';

const github = 'https://github.com/mecaaww/rekayasa-interaksi-eksperimen-2-umm/blob/main';
const documents = [
  ['PRD.md', 'Kebutuhan pengguna dan cakupan produk.'],
  ['UX-SPEC.md', 'Alur pengguna dan susunan halaman.'],
  ['DESIGN-SYSTEM.md', 'Warna, tipografi, dan komponen.'],
  ['INTERACTION-SPEC.md', 'Perilaku kontrol dan respons sistem.'],
  ['ACCEPTANCE-CRITERIA.md', 'Kriteria untuk memeriksa aplikasi.'],
  ['AGENTS.md', 'Instruksi untuk AI saat mengembangkan aplikasi.'],
];

export function dashboard(records) {
  const collection = options(records);
  const years = records.map(record => record.year).sort((a, b) => a - b);
  const earliest = years[0];
  const latest = years.at(-1);
  const knownTypes = collection.type
    .map(type => ({ type, count: records.filter(record => record.type === type).length }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count || a.type.localeCompare(b.type, 'id'));
  let period = 'Belum ada';
  if (years.length) period = earliest === latest ? earliest : `${earliest}–${latest}`;

  return `
    <section class="dashboard-hero">
      <div class="wrap dashboard-summary">
        <p class="dashboard-context">Eksperimen 2 · Dokumentasi UX lengkap</p>
        <div class="dashboard-heading">
          <div><h1>Dashboard</h1><p>Buka koleksi contoh, kriteria pencarian, dan spesifikasi eksperimen.</p></div>
          <div class="dashboard-actions">
            ${link('/hasil', {}, 'Lihat koleksi', 'button primary')}
            ${link('/advanced', {}, 'Advanced Search', 'button secondary')}
          </div>
        </div>
        <dl class="dashboard-stats">
          <div><dt>Karya contoh</dt><dd>${records.length}</dd></div>
          <div><dt>Program studi</dt><dd>${collection.program.length}</dd></div>
          <div><dt>Tahun terbit</dt><dd>${period}</dd></div>
        </dl>
      </div>
    </section>
    <div class="wrap dashboard-layout">
      <section class="dashboard-panel dashboard-collection" aria-labelledby="dashboard-types">
        <h2 id="dashboard-types">Koleksi per jenis</h2>
        <p>Pilih jenis karya untuk membuka daftar yang sesuai.</p>
        ${knownTypes.length ? `
          <ul class="dashboard-types">
            ${knownTypes.map(({ type, count }) => `
              <li>
                ${link('/hasil', { type }, `
                  <span>${e(type)}</span><span>${count} karya</span>
                  <span class="dashboard-track" aria-hidden="true"><span style="width:${100 * count / records.length}%"></span></span>
                `, 'dashboard-type')}
              </li>`).join('')}
          </ul>` : '<p>Belum ada karya dalam koleksi.</p>'}
      </section>
      <section class="dashboard-panel dashboard-specs" aria-labelledby="dashboard-docs">
        <h2 id="dashboard-docs">Dokumen masukan</h2>
        <p>Enam spesifikasi pengembangan Eksperimen 2 tersedia di GitHub.</p>
        <ul class="dashboard-docs">
          ${documents.map(([file, description]) => `
            <li><a class="dashboard-document" href="${github}/${file}">
              <strong>${file}</strong>
              <span>${description}</span>
            </a></li>`).join('')}
        </ul>
        <div class="dashboard-related">
          <a class="text-link" href="${github}/catatan/PROMPT-DAN-ITERASI.md">Change log</a>
          <a class="text-link" href="${github}/catatan/HASIL-EKSPERIMEN.md">Hasil pengujian</a>
        </div>
      </section>
    </div>`;
}
