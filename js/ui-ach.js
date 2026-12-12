/* ============================================================
 * HUYỀN VIỆT — GIAO DIỆN · ui-ach.js (v2.3)
 * Bảng Thành Tựu & Danh Hiệu (tab Nhân Vật). Nạp TRƯỚC ui-sys.js. Không bọc IIFE (xem ui-core.js).
 * ============================================================ */
let achOpen = false; // mở rộng danh sách
function achVal(a, v) {
  if (a.fmt === 'time') return fmtTime(v);
  return fmt(v);
}
function achHtml() {
  if (!HV.Ach || !S.ach) return '';
  const A = HV.Ach, p = S.ach.p || 0, b = A.bonus(p), en = HV.lang === 'en';
  const tl = A.titles(S);
  const rows = A.LIST.map((a) => {
    const v = a.val(S), tr = A.tierOf(S, a), nx = a.tiers[tr];
    const pct = nx == null ? 100 : Math.min(100, (v / nx) * 100);
    return `<div class="achrow ${tr >= 5 ? 'max' : ''}"><div class="achi">${a.icon}</div><div class="achb">
      <div class="row between"><b>${en ? a.en : a.vi}</b><span class="stars">${'★'.repeat(tr)}<i>${'☆'.repeat(5 - tr)}</i></span></div>
      <div class="bar thin"><div class="fill" style="width:${pct}%"></div></div>
      <small class="muted">${achVal(a, v)}${nx != null ? ' / ' + achVal(a, nx) : ' · ' + t('ach_done')}${tr >= 5 ? ` · 🎖 ${en ? a.tEn : a.tVi}` : ''}</small></div></div>`;
  }).join('');
  return `<div class="panel achbox">
    <div class="row between"><h3>🏆 ${t('ach_title')}</h3><span class="chip gold">${p} / ${A.MAXP}</span></div>
    <small class="muted">${t('ach_bonus', { c: (b.cult * 100).toFixed(1), s: (b.stat * 100).toFixed(1) })}</small>
    <div class="row wrap achtl"><span class="lbl">🎖 ${t('ach_wear')}</span>
      <select class="input sm" data-achtitle="1"><option value="">${t('ach_none')}</option>${tl.map((a) => `<option value="${a.id}" ${S.ach.title === a.id ? 'selected' : ''}>${esc(en ? a.tEn : a.tVi)}</option>`).join('')}</select>
      ${tl.length ? '' : `<small class="muted">${t('ach_tl_hint')}</small>`}</div>
    <div class="achlist ${achOpen ? 'open' : ''}">${rows}</div>
    <button class="btn ghost sm" data-achmore="1">${achOpen ? t('ach_less') : t('ach_more')}</button>
  </div>`;
}
document.addEventListener('change', (e) => {
  const sel = e.target.closest && e.target.closest('[data-achtitle]'); if (!sel) return;
  if (HV.Ach.setTitle(S, sel.value)) { saveLocal(); renderShell(); toast(sel.value ? '🎖 ' + HV.Ach.titleName(sel.value, HV.lang) : t('ach_none'), 'jade'); }
});
document.addEventListener('click', (e) => {
  const m = e.target.closest && e.target.closest('[data-achmore]'); if (!m) return;
  achOpen = !achOpen; renderTab();
});
const titleTag = () => (S && S.ach && S.ach.title ? `<small class="ttl">「${esc(HV.Ach.titleName(S.ach.title, HV.lang))}」</small>` : '');
