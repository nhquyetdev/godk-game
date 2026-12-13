/* ============================================================
 * HUYỀN VIỆT — GIAO DIỆN · ui-core.js
 * Lõi giao diện: biến dùng chung (S, tab…), tiện ích, lưu trữ, ngôn ngữ, khung app + thanh tab, data binding
 * Giao diện tách thành 9 file ui-*.js (v2.2.1). Các file KHÔNG bọc IIFE: biến/hàm cấp cao
 * dùng chung qua phạm vi toàn cục của trang → nạp đúng thứ tự trong index.html,
 * ui-core.js đầu tiên, ui-sys.js cuối cùng. Không đặt trùng tên giữa các file.
 * ============================================================ */
const C = HV.Core, t = HV.t;

/* ---------- v2.2.6: 📖 Nguồn vật phẩm (bấm vào vật liệu ở đâu cũng mở được) ---------- */
const ITEM_SRC = {
  egg: { icon: '🥚', vi: 'Trứng Ma Thú', en: 'Beast Egg', src: [['Săn yêu thú: trứng là loài của khu đang săn — đổi khu để có loài khác', 'Hunting: eggs are species of the region you hunt in — change region for other species'],
    ['Boss khu vực và boss Thần Thoại có thể rơi trứng loài boss', 'Regional and Myth bosses can drop an egg of their own species'], ['Viễn Chinh (Vạn Lý Hành)', 'Expeditions (The Long Journey)'], ['Một số cơ duyên khi Thám Hiểm', 'Some Exploration encounters']] },
  kb: { icon: '✦', vi: 'Kỳ Bảo', en: 'Rare Treasure', src: [['Đạo Cảnh Chủ và boss chặn đường', 'Stage Lords and gate bosses'], ['Boss khu vực, boss mini, Thủy Tinh · Sơn Tinh', 'Regional, mini bosses, Thủy Tinh · Sơn Tinh'],
    ['Thông Thiên Tháp (nhất là mỗi 10 tầng)', 'Heaven Tower (especially every 10th floor)'], ['Thập Bát Địa Ngục (tầng cuối chắc chắn có)', 'Eighteen Hells (guaranteed on the last floor)'], ['Yêu Tổ', 'Demon Ancestors'],
    ['Vạn Lý Hành: Thần Thú Du Hành, boss Thần Thoại, Viễn Chinh', 'The Long Journey: Wandering Myths, Myth bosses, Expeditions'], ['Hiếm khi rơi từ yêu thú Tinh Anh', 'Rarely from elite monsters']] },
};
function srcGuideHtml(focus) {
  const en = HV.lang === 'en';
  const row = (k, it, own) => `<div class="srcrow ${k === focus ? 'on' : ''}" ${k === focus ? 'id="srcFocus"' : ''}><div class="srch"><b>${it.icon} ${HV.nm(it)}</b>${own != null ? `<span class="chip">${fmt(own)}</span>` : ''}</div>
    <ul>${(it.src || []).map((x) => `<li>${en ? x[1] : x[0]}</li>`).join('')}</ul></div>`;
  return `<div class="clm srcguide"><h3>📖 ${t('src_title')}</h3>
    ${HV.MAT_IDS.map((k) => row(k, HV.MATS[k], S.mats[k] || 0)).join('')}
    ${row('egg', ITEM_SRC.egg, S.mt ? S.mt.eggs.length : null)}${row('kb', ITEM_SRC.kb, null)}
    <div class="row end"><button class="btn" data-res="1">${t('close')}</button></div></div>`;
}
async function openSrcGuide(focus) {
  const p = modal(srcGuideHtml(focus));
  setTimeout(() => { const f = document.getElementById('srcFocus'); if (f) f.scrollIntoView({ block: 'center' }); }, 30);
  return p;
}
document.addEventListener('click', (e) => {
  const m = e.target.closest('[data-matinfo]'); if (!m) return;
  e.preventDefault(); e.stopPropagation(); openSrcGuide(m.dataset.matinfo);
}, true); // HV = window.HV (toàn cục)
let S = null;                 // state người chơi
let tab = 'cult';
let worldSeg = 'map', mapSel = null, mapSpot = null, mapWorld = 0;
let statsCache = null;
let lastSubmitted = +(localStorage.getItem('hv_lastsub') || 0);
let submitTimer = null;
const fx = { particles: [], bursts: [], rot: 0 };

/* ---------------- helpers ---------------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function fmt(n) {
  if (!isFinite(n)) return '∞';
  if (n < 0) return '-' + fmt(-n);
  if (n < 1000) return n < 10 ? String(Math.round(n * 10) / 10) : String(Math.floor(n));
  if (n >= 1e36) { const e = Math.floor(Math.log10(n)); return (n / Math.pow(10, e)).toFixed(2) + 'e' + e; }
  const u = ['K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];
  let i = -1;
  while (n >= 1000 && i < u.length - 1) { n /= 1000; i++; }
  return n.toFixed(n < 10 ? 2 : n < 100 ? 1 : 0) + u[i];
}
const pct = (x, d) => (x * 100).toFixed(d == null ? 1 : d) + '%';
function fmtTime(s) {
  s = Math.floor(s);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return h ? `${h}h ${m}m` : m ? `${m}m ${sec}s` : `${sec}s`;
}
const realmName = (r) => HV.nm(HV.REALMS[r]);
const stageName = (r, st) => HV.stageLabel(r, st, HV.lang);
const fullRealm = (L) => `${realmName(C.realmOf(L))} · ${stageName(C.realmOf(L), C.stageOf(L))}`;
const primaryColor = () => (S ? HV.ROOTS[S.roots[0]].color : '#d8b56a');

function toast(msg, kind) {
  const box = $('#toasts');
  const d = document.createElement('div');
  d.className = 'toast ' + (kind || '');
  d.innerHTML = msg;
  box.appendChild(d);
  while (box.children.length > 5) box.firstChild.remove();
  setTimeout(() => d.classList.add('out'), 2800);
  setTimeout(() => d.remove(), 3300);
}

function modal(html, opts) {
  opts = opts || {};
  const m = $('#modal');
  m.innerHTML = `<div class="modal-box ${opts.cls || ''}">${html}</div>`;
  m.classList.remove('hidden');
  return new Promise((resolve) => {
    m.onclick = (e) => {
      const b = e.target.closest('[data-res]');
      if (b) { const v = b.dataset.res; closeModal(); resolve(v); }
      else if (e.target === m && opts.dismiss !== false) { closeModal(); resolve(null); }
    };
  });
}
function closeModal() { const m = $('#modal'); m.classList.add('hidden'); m.innerHTML = ''; m.onclick = null; }
function supportHtml(compact) {
  const links = HV.CONFIG.SUPPORT_LINKS || [];
  if (!links.length) return '';
  return `<div class="support ${compact ? 'compact' : ''}">${compact ? '' : `<h3>♥ ${t('support_title')}</h3><p class="muted">${t('support_desc')}</p>`}
    <div class="row wrap center-row">${links.map((l) => `<a class="btn sup ${l.cls || ''}" href="${esc(l.url)}" target="_blank" rel="noopener">${l.icon} ${esc(l.label)}</a>`).join('')}</div></div>`;
}
function openSupport() {
  modal(`${supportHtml(false)}<div class="row end"><button class="btn ghost" data-res="0">${t('close')}</button></div>`);
}

async function confirmBox(msg) {
  const r = await modal(`<p>${msg}</p><div class="row end"><button class="btn ghost" data-res="0">${t('cancel')}</button><button class="btn gold" data-res="1">${t('ok')}</button></div>`);
  return r === '1';
}
async function promptBox(msg, ph) {
  const m = modal(`<p>${msg}</p><input id="pbox" class="input" placeholder="${ph || ''}" autocomplete="off"><div class="row end"><button class="btn ghost" data-res="0">${t('cancel')}</button><button class="btn gold" id="pok">${t('ok')}</button></div>`);
  let val = null;
  $('#pok').onclick = () => { val = $('#pbox').value; closeModal(); $('#modal').dispatchEvent(new Event('done')); };
  $('#pbox').focus();
  return new Promise((res) => {
    $('#modal').addEventListener('done', () => res(val), { once: true });
    m.then((r) => { if (r === '0' || r === null) res(null); });
  });
}

/* ---------------- lưu trữ ---------------- */
function saveLocal() {
  if (!S) return;
  try { localStorage.setItem(HV.CONFIG.SAVE_KEY, C.serialize(S)); } catch (e) { /* đầy bộ nhớ */ }
}
function loadLocal() {
  try { const s = localStorage.getItem(HV.CONFIG.SAVE_KEY); return s ? C.deserialize(s) : null; } catch (e) { return null; }
}
async function cloudSave(silent) {
  if (!HV.Cloud.enabled()) { if (!silent) toast(t('cloud_off'), 'warn'); return; }
  try { await HV.Cloud.save(S); if (!silent) toast(t('cloud_ok'), 'good'); }
  catch (e) { if (!silent) toast(t('cloud_fail'), 'bad'); }
}
function scheduleSubmit(force) {
  if (!HV.Cloud.enabled() || !S) return;
  if (!force && S.maxLevel <= lastSubmitted) return;
  clearTimeout(submitTimer);
  submitTimer = setTimeout(async () => {
    try {
      await HV.Cloud.submitScore(S);
      lastSubmitted = S.maxLevel;
      localStorage.setItem('hv_lastsub', lastSubmitted);
    } catch (e) { /* thử lại lần sau */ }
  }, force ? 200 : 4000);
}

/* ---------------- ngôn ngữ ---------------- */
function setLang(l) {
  HV.lang = l;
  localStorage.setItem('hv_lang', l);
  if (S) S.lang = l;
  document.documentElement.lang = l;
  renderShell();
}

/* ============================================================
 * MÀN HÌNH TẠO NHÂN VẬT / TRÙNG SINH
 * ============================================================ */
const create = { cls: 'buffer', roots: null, rerolls: 3, mode: 'new' };

function showCreate(mode) {
  create.mode = mode;
  create.cls = mode === 'rebirth' ? S.cls : 'kiem';
  create.sub = mode === 'rebirth' && S.paths ? S.paths.sub : null;
  create.roots = C.rollRoots();
  create.rerolls = 3;
  $('#app').classList.add('hidden');
  $('#create').classList.remove('hidden');
  renderCreate();
}

function rootBadges(roots, big) {
  const g = C.rootGrade(roots);
  return `<div class="roots ${big ? 'big' : ''}">${roots.map((id) => {
    const r = HV.ROOTS[id];
    return `<span class="root" style="--c:${r.color}" title="${esc(HV.lang === 'en' ? r.tEn : r.tVi)}"><b>${r.han}</b>${HV.nm(r)}</span>`;
  }).join('')}</div><div class="grade" style="color:${g.color}">${HV.nm(g)} · ×${g.purity} ${HV.lang === 'en' ? 'cultivation' : 'tu luyện'}</div>`;
}

function rootDetail(roots) {
  const scale = 1.5 / roots.length;
  return roots.map((id) => {
    const r = HV.ROOTS[id];
    const mods = Object.entries(r.mods).map(([k, v]) => {
      const lbl = { hp: t('hp'), atk: t('atk'), def: t('def'), spd: t('spd'), spi: t('spi'), cult: t('tuvi'), regen: t('regen'), trib: t('tribRes'), pill: HV.lang === 'en' ? 'Pill effect' : 'Hiệu quả đan', crit: t('crit'), cd: t('cdr'), suppress: HV.lang === 'en' ? 'Suppression' : 'Áp chế' }[k] || k;
      const val = k === 'regen' ? '+' + (v * scale * 100).toFixed(2) + '%/s' : '+' + (v * scale * 100).toFixed(1) + '%';
      return `${lbl} ${val}`;
    }).join(' · ');
    return `<div class="rd"><span style="color:${r.color}">${r.han} ${HV.nm(r)}</span> <small>${esc(HV.lang === 'en' ? r.tEn : r.tVi)}</small><div class="muted">${mods}</div></div>`;
  }).join('');
}

function renderCreate() {
  const reb = create.mode === 'rebirth';
  $('#create').innerHTML = `
    <div class="create-wrap">
      <div class="lang-sw">${langButtons()}</div>
      <div class="logo"><img class="logo-img" src="img/icon.svg" alt="" onerror="this.remove()"><div class="logo-han">玄越</div><h1>${t('title')}</h1><p>${t('subtitle')}</p></div>
      ${reb ? `<div class="panel center"><h2>${t('rebirth_start')}</h2><p>${esc(S.name)} · ${t('st_rebirths')}: ${S.rebirths} → ${S.rebirths + 1}</p><p class="gold-t">☯ +${fmt(C.dqGain(S.level))} ${t('dq')}</p><p class="muted">${t('rebirth_desc')}</p></div>`
            : `<div class="panel lore">${HV.LORE[HV.lang].slice(0, 2).map((p) => `<p>${p}</p>`).join('')}</div>`}
      ${reb ? '' : `<label class="lbl">${t('create_name')}</label><input id="cname" class="input" maxlength="20" placeholder="${t('create_name_ph')}" value="${esc(create.name || '')}">`}
      <label class="lbl">${t('create_class')}</label>
      <div class="class-pick paths5">${HV.PATH_IDS.map((id) => {
        const c = HV.PATHS[id];
        return `<button class="class-card ${create.cls === id ? 'on' : ''}" data-cls="${id}" style="--c:${c.color}"><div class="ci">${c.icon}</div><b>${HV.nm(c)}</b><span class="tag">${HV.lang === 'en' ? c.sEn : c.sVi}</span><small>${HV.ds(c)}</small></button>`;
      }).join('')}</div>
      <label class="lbl">${t('sub_path')}</label>
      <div class="subpick">${[null].concat(HV.PATH_IDS.filter((id) => id !== create.cls)).map((id) => `<button data-sub="${id || ''}" class="${(create.sub || null) === id ? 'on' : ''}">${id ? HV.PATHS[id].icon + ' ' + HV.nm(HV.PATHS[id]) : '—'}</button>`).join('')}</div>
      <label class="lbl">${t('create_root')}</label>
      <div class="panel center">${rootBadges(create.roots, true)}<div class="root-detail">${rootDetail(create.roots)}</div>
        <button class="btn ghost" id="reroll" ${create.rerolls <= 0 ? 'disabled' : ''}>🜂 ${t('reroll', { n: create.rerolls })}</button></div>
      <button class="btn gold big" id="cstart">${reb ? t('rebirth_start') : t('start')}</button>
      ${!reb && HV.Cloud.enabled() ? `<button class="link" id="cload">${t('load_code')}</button>` : ''}
      ${reb ? `<button class="link" id="cback">${t('cancel')}</button>` : ''}
      ${reb ? '' : `<div class="panel center">${supportHtml(false)}</div>`}
    </div>`;
  $$('.class-card').forEach((b) => (b.onclick = () => { create.name = $('#cname') ? $('#cname').value : ''; create.cls = b.dataset.cls; if (create.sub === create.cls) create.sub = null; renderCreate(); }));
  $$('.subpick button').forEach((b) => (b.onclick = () => { create.name = $('#cname') ? $('#cname').value : ''; create.sub = b.dataset.sub || null; renderCreate(); }));
  $('#reroll').onclick = () => { if (create.rerolls > 0) { create.name = $('#cname') ? $('#cname').value : ''; create.rerolls--; create.roots = C.rollRoots(); renderCreate(); } };
  $$('.lang-sw button', $('#create')).forEach((b) => (b.onclick = () => { create.name = $('#cname') ? $('#cname').value : ''; setLang(b.dataset.lang); renderCreate(); }));
  $('#cstart').onclick = () => {
    if (reb) {
      C.rebirth(S, create.cls, create.roots);
      HV.Paths.setSub(S, create.sub);
      S.pathFreeReset = true;
      saveLocal(); cloudSave(true); scheduleSubmit(true);
      toast(t('rebirth_done', { n: S.rebirths }) + `<br>☯ +${fmt(S.lastDq || 0)} ${t('dq')}`, 'gold');
      showMain();
      return;
    }
    const name = $('#cname').value.trim();
    if (!name) { toast(t('name_required'), 'warn'); return; }
    S = C.newState(name, create.cls, create.roots);
    HV.Paths.setSub(S, create.sub);
    S.lang = HV.lang;
    saveLocal();
    scheduleSubmit(true);
    showMain();
  };
  if ($('#cload')) $('#cload').onclick = loadFromCode;
  if ($('#cback')) $('#cback').onclick = showMain;
}

async function loadFromCode() {
  const code = await promptBox(t('enter_code'), 'abc123…');
  if (!code) return;
  try {
    const s = await HV.Cloud.load(code);
    if (!s) { toast(t('load_fail'), 'bad'); return; }
    S = s; saveLocal(); lastSubmitted = 0; scheduleSubmit(true);
    toast(t('load_ok'), 'good'); showMain();
  } catch (e) { toast(t('load_fail'), 'bad'); }
}

/* ============================================================
 * KHUNG CHÍNH
 * ============================================================ */
const TABS = [
  ['cult', '☯'], ['hunt', '⚔'], ['beast', '🐲'], ['char', '人'], ['skill', '📜'], ['shop', '⚗'], ['world', '🗺'], ['rank', '🏆'], ['sys', '⚙'],
];
function langButtons() {
  return ['vi', 'en'].map((l) => `<button data-lang="${l}" class="${HV.lang === l ? 'on' : ''}">${l.toUpperCase()}</button>`).join('');
}

function showMain() {
  $('#create').classList.add('hidden');
  $('#app').classList.remove('hidden');
  renderShell();
}

function renderShell() {
  if (!S || $('#app').classList.contains('hidden')) return;
  $('#top').innerHTML = `
    <div class="brand"><img class="brand-img" src="img/icon.svg" alt="" onerror="this.remove()"><span class="han">玄越</span><span>${t('title')}</span></div>
    <div class="who"><b>${esc(S.name)}</b>${typeof titleTag === 'function' ? titleTag() : ''}<small style="color:${HV.CLASSES[S.cls].color}">${HV.CLASSES[S.cls].icon} ${HV.nm(HV.CLASSES[S.cls]).split('·')[0]}</small></div>
    <button class="ver" id="verBtn" title="${t('changelog')}">v${HV.VERSION}</button>
    <button class="heart" id="supBtn" title="${t('support')}">♥</button>
    <div class="lang-sw">${langButtons()}</div>`;
  $('#supBtn').onclick = openSupport;
  $('#verBtn').onclick = openChangelog;
  $$('#top .lang-sw button').forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));
  $('#tabs').innerHTML = TABS.map(([id, ic]) => `<button data-tab="${id}" class="${tab === id ? 'on' : ''}"><span>${ic}</span><small>${t('tab_' + id)}</small></button>`).join('');
  $$('#tabs button').forEach((b) => (b.onclick = () => { tab = b.dataset.tab; renderShell(); }));
  renderTab();
}

document.addEventListener('click', (e) => {
  const g = e.target.closest && e.target.closest('[data-goto]');
  if (g && S) { tab = g.dataset.goto; renderShell(); return; }
  const sm = e.target.closest && e.target.closest('details.today > summary');
  if (sm) setTimeout(() => localStorage.setItem('hv_today', sm.parentElement.open ? '1' : '0'), 0);
});
// v2.3: thanh tài nguyên dính trên đầu ở các tab nâng cấp (kéo xuống vẫn thấy còn bao nhiêu)
const RES_TABS = { char: ['stones', 'pot'], skill: ['stones'], shop: ['stones', 'tt', 'th', 'dh', 'hd'], beast: ['stones', 'yd', 'th', 'dh', 'hd'] };
function resbarHtml(tb) {
  return (RES_TABS[tb] || []).map((k) => {
    if (k === 'stones') return `<span class="rb" title="${t('stones')}">💎 <b>${fmt(S.stones)}</b></span>`;
    if (k === 'pot') return `<span class="rb" title="${t('free_pts')}">◆ <b>${fmt(S.free || 0)}</b></span>`;
    const m = HV.MATS[k]; return m ? `<span class="rb" title="${HV.nm(m)}" data-matinfo="${k}">${m.icon} <b>${fmt((S.mats && S.mats[k]) || 0)}</b></span>` : '';
  }).join('');
}
function renderTab() {
  const v = $('#view');
  v.onclick = null;
  v.className = 'tab-' + tab;
  try {
    v.innerHTML = (RES_TABS[tab] ? `<div class="resbar" data-h="resbar:${tab}"></div>` : '') + ({ cult: viewCult, hunt: viewHunt, beast: viewBeast, char: viewChar, skill: viewSkill, shop: viewShop, world: viewWorld, rank: viewRank, sys: viewSys }[tab])();
    ({ cult: wireCult, hunt: wireHunt, beast: wireBeast, char: wireChar, skill: wireSkill, shop: wireShop, world: wireWorld, rank: wireRank, sys: wireSys }[tab])();
    refresh(true);
    const tp = document.getElementById('top'); if (tp) document.documentElement.style.setProperty('--toph', tp.offsetHeight + 'px');
  } catch (e) { showError(e, 'tab ' + tab); }
}
// v2.0.1: lỗi không làm đơ game — hiện thông báo để người chơi chụp màn hình gửi lại
function showError(e, where) {
  console.error(e);
  const v = $('#view'), miss = missingFiles();
  v.innerHTML = `<div class="panel errbox"><h3>⚠ ${t('err_title')}</h3><p>${t('err_desc')}</p>
    ${miss.length ? `<p class="bad-t">${t('err_missing')}: <b>${miss.join(', ')}</b></p>` : ''}
    <pre>${esc(where + ' · v' + HV.VERSION + '\n' + (e && (e.stack || e.message) || e)).slice(0, 900)}</pre>
    <div class="row"><button class="btn gold sm" onclick="location.reload(true)">⟳ ${t('err_reload')}</button></div></div>`;
}
function missingFiles() {
  const need = { 'hoang.js': HV.Map && HV.Map.svg4, 'equip.js': HV.Equip, 'kybao.js': HV.KyBao, 'diangu.js': HV.Hell, 'mathu.js': HV.MaThu, 'yeuto.js': HV.YeuTo, 'vanly.js': HV.VanLy, 'arena.js': HV.Arena, 'mtart.js': HV.MT_ART, 'tamgioi.js': HV.Map && HV.Map.svg3, 'sea.js': HV.Map && HV.Map.svg2, 'endgame.js': HV.Tower,
    // v2.2.1: các phần giao diện (typeof an toàn với tên chưa khai báo)
    // file cũ chưa cập nhật (thiếu tính năng mới) cũng báo luôn
    'core.js': (C.FV || 0) >= 3, 'qol.js': ((HV.FV || {})['qol.js'] || 0) >= 3,
    'thanhtuu.js': HV.Ach, 'thaico.js': HV.ThaiCo, 'ui-ach.js': typeof achHtml === 'function', 'tongmon.js': HV.Tong, 'vangioi.js': HV.VanGioi, 'ui-tong.js': typeof viewSect === 'function',
    'ui-cult.js': typeof viewCult === 'function', 'ui-trib.js': typeof openTrib === 'function', 'ui-hunt.js': typeof viewHunt === 'function', 'ui-fight.js': typeof openBossFight === 'function',
    'ui-char.js': typeof viewChar === 'function', 'ui-beast.js': typeof viewBeast === 'function', 'ui-world.js': typeof viewWorld === 'function' };
  return Object.keys(need).filter((k) => !need[k]).map((k) => 'js/' + k);
}
HV.missingFiles = missingFiles;

/* ---------------- data binding ----------------
 * data-b="key"  → textContent     data-h="key" → innerHTML (khi đổi)
 * data-w="key"  → width %         data-dis="key" → disabled khi false
 */
function val(key) {
  const st = statsCache;
  const [a, b] = key.split(':');
  switch (a) {
    case 'tier': return HV.nm(HV.TIERS[HV.REALMS[C.realmOf(S.level)].tier]) + ' — ' + HV.ds({ dVi: HV.TIERS[HV.REALMS[C.realmOf(S.level)].tier].subVi, dEn: HV.TIERS[HV.REALMS[C.realmOf(S.level)].tier].subEn });
    case 'realm': return realmName(C.realmOf(S.level));
    case 'han': return HV.REALMS[C.realmOf(S.level)].han;
    case 'stage': return stageName(C.realmOf(S.level), C.stageOf(S.level)) + ' · ' + t('level') + ' ' + S.level;
    case 'realmDesc': return HV.ds(HV.REALMS[C.realmOf(S.level)]);
    case 'tuviTxt': return fmt(S.tuvi) + ' / ' + fmt(C.tuviNeed(S.level));
    case 'tuviPct': return Math.min(100, (S.tuvi / C.tuviNeed(S.level)) * 100);
    case 'rate': return '+' + fmt(C.cultRate(S)) + t('per_sec');
    case 'stones': return fmt(S.stones);
    case 'resbar': return resbarHtml(b);
    case 'srate': return '+' + fmt(C.stoneRate(S)) + t('per_sec');
    case 'status': {
      if (S.level >= HV.MAX_LEVEL) return t('max_realm');
      if (S.crippled) return t('crippled_title') + ' — ' + t('crippled_desc', { n: HV.nm(HV.Combat.BOSS[S.crippled]) });
      if (S.injury > 0) return t('injured') + ' ' + fmtTime(S.injury) + ' — ' + t('injured_desc');
      if (C.isBottleneck(S)) return S.tuvi >= C.tuviNeed(S.level) ? t('bottleneck') : t('bottleneck_wait');
      return HV.ds(HV.REALMS[C.realmOf(S.level)]);
    }
    case 'breakLbl': {
      const gb = HV.Combat.gateBossFor(S);
      if (S.crippled) return '✕ ' + t('crippled_title');
      if (gb) return t('gate_block', { n: HV.nm(gb) });
      if (S.level >= HV.MAX_LEVEL) return S.ascended ? t('ascended') : '—';
      if (C.breakKind(S) === 'trib') {
        if (C.canSkipTrib && C.canSkipTrib(S)) return '⏭ ' + t('trib_skip') + ' · ' + t('trib_btn');
        if (S.injury > 0 && C.isBottleneck(S)) return '🩹 ' + t('injured') + ' · ' + fmtTime(S.injury);
        return '⚡ ' + t('trib_btn') + ' (' + C.tribInfo(S).n + ')';
      }
      return '✦ ' + t('breakthrough') + ' · ' + pct(C.breakChance(S), 0);
    }
    case 'canBreak': return C.canBreak(S);
    case 'canBreakBtn': { const gb = HV.Combat.gateBossFor(S); return gb ? HV.Combat.bossAvailable(S, gb) : C.canBreak(S) || !!(C.canSkipTrib && C.canSkipTrib(S)); }
    case 'crippled': return crippledHtml();
    case 'gatePanel': return gatePanelHtml();
    case 'huntLive': return huntLiveHtml();
    case 'huntLbl': return S.hunt ? '⏸ ' + t('hunt_stop') : '▶ ' + t('hunt_off');
    case 'hk': return fmt(S.hk || 0);
    case 'localBosses': return localBossesHtml();
    case 'mtInc': return mtIncHtml();
    case 'today': return todayHtml();
    case 'sweepBtn': { const cd = HV.QoL.sweepLeft(S); return `<button class="btn jade sm" data-sweep="1" ${cd > 0 ? 'disabled' : ''}>🧹 ${cd > 0 ? fmtTime(cd) : t('q_sweep', { n: HV.QoL.SWEEP_N })}</button>`; }
    case 'hellStatus': {
      if (!HV.Hell.open(S)) return `<p class="muted">🔒 ${reqText(HV.HELL.realm)}</p>`;
      const cd = HV.Hell.cdLeft(S), d = HV.Hell.floorDef(S, 1), dl = HV.Hell.floorDef(S, HV.HELL.floors);
      return `<small>${t('hell_today')}: ${affixChips(dl.affixes)}</small><small class="muted">${t('hell_eq', { a: HV.Hell.towerEq(S, 1), b: HV.Hell.towerEq(S, HV.HELL.floors) })}</small>
        <div class="row between"><small>${t('hell_reward')}</small><button class="btn gold sm" data-hell="1" ${HV.Hell.canStart(S) && S.injury <= 0 ? '' : 'disabled'}>${cd > 0 ? t('respawn', { t: fmtTime(cd) }) : t('dg_enter')}</button></div>`;
    }
    case 'towerStatus': {
      if (!HV.Tower.open(S)) return `<p class="muted">🔒 ${t('req', { r: realmName(HV.Tower.realm) })}</p>`;
      const f = HV.Tower.next(S), d = HV.Tower.floorDef(f);
      return `<div class="bossrow">${bossIcon(d)}<div class="bi"><b>${HV.nm(d)}</b><small>${t('tw_seal', { p: Math.round(HV.Tower.sealBonus(S) * 100) })}</small>${affixChips(d.affixes)}</div>
        <div class="ba"><button class="btn gold xs" data-tw="1" ${S._bf || S.trib || S.crippled || S.injury > 0 ? 'disabled' : ''}>${t('challenge')}</button></div></div>`;
    }
    case 'dgStatus': {
      if (C.realmOf(S.maxLevel) < HV.DUNGEON.realm) return `<p class="muted">🔒 ${t('req', { r: realmName(HV.DUNGEON.realm) })}</p>`;
      const cd = HV.Dungeon.cdLeft(S);
      return `<div class="row between"><small>${S.relics && S.relics.cungthan ? '🏹 ' + HV.nm(HV.RELICS.cungthan) + ' ✓' : t('dg_reward')}</small><button class="btn gold sm" data-dg="1" ${cd > 0 || !HV.Dungeon.available(S) ? 'disabled' : ''}>${cd > 0 ? t('respawn', { t: fmtTime(cd) }) : t('dg_enter')}</button></div>`;
    }
    case 'chips': {
      let h = '';
      if (S.buff.tukhi > 0) h += `<span class="chip good">💊 ${t('buff_tukhi')} ×2 · ${fmtTime(S.buff.tukhi)}</span>`;
      if (S.buff.cd > 0) h += `<span class="chip good">✦ ${t('buff_cd')} ×1.5 · ${fmtTime(S.buff.cd)}</span>`;
      if (S.injury > 0) h += `<span class="chip bad">🩸 ${t('injured')} · ${fmtTime(S.injury)}</span>`;
      if (S.pills.phacanh > 0) h += `<span class="chip">🔮 ×${S.pills.phacanh}</span>`;
      if (S.free > 0) h += `<span class="chip gold">◆ ${t('free_pts')}: ${S.free}</span>`;
      return h;
    }
    case 'dots': {
      const r = C.realmOf(S.level), cur = C.stageOf(S.level), N = HV.stagesOf(r);
      if (N > 16) return `<div class="stagebar"><div class="fill" style="width:${((cur + 1) / N) * 100}%"></div><span>${cur + 1} / ${N}</span></div>`;
      return Array.from({ length: N }, (_, i) => `<i class="${i < cur ? 'done' : i === cur ? 'cur' : ''}"></i>`).join('');
    }
    case 'loop': {
      let step = 2;
      if (C.isBottleneck(S)) step = C.canBreak(S) ? 4 : 3;
      if (S.injury > 0) step = 1;
      return t('loop').map((n, i) => `<span class="${i === step ? 'on' : i < step ? 'done' : ''}">${n}</span>`).join('<em>›</em>');
    }
    case 'power': return fmt(st.power);
    case 'gm': return '×' + st.gm.toFixed(4);
    case 'free': return S.free;
    case 'hasFree': return S.free > 0;
    case 'stat': {
      if (b === 'crit' || b === 'tribRes' || b === 'cdr') return pct(st[b]);
      if (b === 'regen') return pct(st.regen, 2) + t('per_sec');
      return fmt(st[b]);
    }
    case 'pt': return S.pts[b];
    case 'skl': return 'Lv ' + C.skillLvl(S, b);
    case 'skxp': { const s = S.skills[b]; return s.lvl ? fmt(s.xp) + ' / ' + fmt(C.skillXpNeed(s.lvl)) : ''; }
    case 'skxpw': { const s = S.skills[b]; return s.lvl ? (s.xp / C.skillXpNeed(s.lvl)) * 100 : 0; }
    case 'skdesc': return skillDesc(b);
    case 'skcost': return fmt(C.trainCost(C.skillLvl(S, b)));
    case 'cantrain': return C.skillLvl(S, b) > 0 && S.stones >= C.trainCost(C.skillLvl(S, b));
    case 'skglobal': { const n = C.totalSkillLevels(S); return t('skill_global', { n, p: (n * 0.01).toFixed(2) }); }
    case 'pown': return S.pills[b] + (HV.PILLS[b].max ? '/' + HV.PILLS[b].max : '');
    case 'pcost': return fmt(C.pillCost(b, S.level));
    case 'exSpecial': return '✦ ' + t('ex_special', { n: Math.max(1, HV.Events.SPECIAL_EVERY - (S.exN || 0)) });
    case 'tkcost': { const p = C.tukhiPlan(S, +b * 3600); return p.need ? ' · 💊' + p.need + (p.buy ? ' · 💎' + fmt(p.cost) : '') : ' · ✓'; }
    case 'forge': return HV.Equip.canForge(S, b);
    case 'canbuy': return S.stones >= C.pillCost(b, S.level) && !(HV.PILLS[b].max && S.pills[b] >= HV.PILLS[b].max);
    case 'canuse': return b === 'tukhi' ? S.pills.tukhi > 0 : b === 'hoithuong' ? S.pills.hoithuong > 0 && S.injury > 0 : false;
    case 'canRebirth': return C.canRebirth(S);
    case 'locTxt': {
      const r = HV.Map.region(S.loc), sp = S.spot && HV.Map.spot(S.spot);
      const em = HV.Map.locMods(S);
      return `📍 <b>${HV.nm(r)}</b>${sp ? ` · ${sp.icon} ${HV.nm(sp)}` : ''} <small class="muted">· ${t('cult_x')} ×${em.cultX.toFixed(2)} · ${t('stone_x')} ×${(em.stoneX || 1).toFixed(2)}</small>`;
    }
    case 'canExplore': return S.exCd <= 0 && !S.pend && !S.trib;
    case 'exploreLbl': return '🧭 ' + t('explore') + (S.exCd > 0 ? ` (${Math.ceil(S.exCd)}s)` : '');
    case 'hasPend': return !!S.pend;
    case 'pendLbl': return S.pend ? `${t('event_pending')} ${HV.nm(HV.Events.byId(S.pend.id))} · ${Math.ceil(S.pend.ttl)}s` : '';
    case 'evlog': return evLogHtml(3);
    case 'playtime': return fmtTime(S.st.playSec);
    default: return '';
  }
}
function skillDesc(id) {
  const sk = HV.SKILLS[id];
  const x = sk.show(sk.v(Math.max(1, C.skillLvl(S, id))));
  const vars = {};
  for (const k in x) vars[k] = (Math.round(x[k] * 100) / 100).toString();
  let d = HV.ds(sk);
  for (const k in vars) d = d.split('{' + k + '}').join(vars[k]);
  return d;
}

function refresh(force) {
  if (!S) return;
  statsCache = C.stats(S);
  const v = $('#view');
  $$('[data-b]', v).forEach((e) => { const x = String(val(e.dataset.b)); if (e.textContent !== x) e.textContent = x; });
  $$('[data-h]', v).forEach((e) => { let x; try { x = String(val(e.dataset.h)); } catch (err) { if (!e._err) { e._err = 1; console.error(err); } x = `<small class="bad-t">⚠ ${esc(String(err && err.message || err)).slice(0, 120)}</small>`; } if (force || e._h !== x) { e.innerHTML = x; e._h = x; } });
  $$('[data-w]', v).forEach((e) => { e.style.width = val(e.dataset.w) + '%'; });
  $$('[data-dis]', v).forEach((e) => { e.disabled = !val(e.dataset.dis); });
  $$('[data-show]', v).forEach((e) => { e.style.display = val(e.dataset.show) ? '' : 'none'; });
}
