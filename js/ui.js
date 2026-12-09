/* ============================================================
 * HUYỀN VIỆT — GIAO DIỆN
 * ============================================================ */
(function () {
  const HV = window.HV, C = HV.Core, t = HV.t;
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
        <div class="logo"><div class="logo-han">玄越</div><h1>${t('title')}</h1><p>${t('subtitle')}</p></div>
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
      <div class="brand"><span class="han">玄越</span><span>${t('title')}</span></div>
      <div class="who"><b>${esc(S.name)}</b><small style="color:${HV.CLASSES[S.cls].color}">${HV.CLASSES[S.cls].icon} ${HV.nm(HV.CLASSES[S.cls]).split('·')[0]}</small></div>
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
  function renderTab() {
    const v = $('#view');
    v.onclick = null;
    v.className = 'tab-' + tab;
    try {
      v.innerHTML = ({ cult: viewCult, hunt: viewHunt, beast: viewBeast, char: viewChar, skill: viewSkill, shop: viewShop, world: viewWorld, rank: viewRank, sys: viewSys }[tab])();
      ({ cult: wireCult, hunt: wireHunt, beast: wireBeast, char: wireChar, skill: wireSkill, shop: wireShop, world: wireWorld, rank: wireRank, sys: wireSys }[tab])();
      refresh(true);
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
    const need = { 'hoang.js': HV.Map && HV.Map.svg4, 'equip.js': HV.Equip, 'kybao.js': HV.KyBao, 'diangu.js': HV.Hell, 'mathu.js': HV.MaThu, 'yeuto.js': HV.YeuTo, 'arena.js': HV.Arena, 'mtart.js': HV.MT_ART, 'tamgioi.js': HV.Map && HV.Map.svg3, 'sea.js': HV.Map && HV.Map.svg2, 'endgame.js': HV.Tower };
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
        if (C.breakKind(S) === 'trib') return '⚡ ' + t('trib_btn') + ' (' + C.tribInfo(S).n + ')';
        return '✦ ' + t('breakthrough') + ' · ' + pct(C.breakChance(S), 0);
      }
      case 'canBreak': return C.canBreak(S);
      case 'canBreakBtn': { const gb = HV.Combat.gateBossFor(S); return gb ? HV.Combat.bossAvailable(S, gb) : C.canBreak(S); }
      case 'crippled': return crippledHtml();
      case 'gatePanel': return gatePanelHtml();
      case 'huntLive': return huntLiveHtml();
      case 'huntLbl': return S.hunt ? '⏸ ' + t('hunt_stop') : '▶ ' + t('hunt_off');
      case 'hk': return fmt(S.hk || 0);
      case 'localBosses': return localBossesHtml();
      case 'mtInc': return mtIncHtml();
      case 'today': return todayHtml();
      case 'sweepBtn': { const cd = HV.QoL.sweepLeft(S); return `<button class="btn jade sm" data-sweep="1" ${cd > 0 ? 'disabled' : ''}>🧹 ${cd > 0 ? fmtTime(cd) : t('q_sweep')}</button>`; }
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

  /* ---------------- TAB: TU LUYỆN ---------------- */
  function viewCult() {
    return `
    <section class="cult">
      <div data-h="crippled"></div>
      <details class="panel today" ${localStorage.getItem('hv_today') === '0' ? '' : 'open'}><summary>📅 ${t('today_title')}</summary><div data-h="today"></div></details>
      <div class="realm-head">
        <div class="tier" data-b="tier"></div>
        <div class="realm-line"><span class="han" data-b="han"></span><h2 data-b="realm"></h2></div>
        <div class="stage" data-b="stage"></div>
        <div class="dots" data-h="dots"></div>
      </div>
      <div class="stage-art"><canvas id="cultCanvas"></canvas></div>
      <div class="bar tuvi"><div class="fill" data-w="tuviPct"></div><span data-b="tuviTxt"></span></div>
      <div class="rates"><span>${t('tuvi')} <b data-b="rate"></b></span><span>💎 <b data-b="stones"></b> <small data-b="srate"></small></span></div>
      <div class="locline" data-h="locTxt"></div>
      <div class="chips" data-h="chips"></div>
      <p class="status" data-b="status"></p>
      <div class="actions">
        <button class="btn jade big" id="btnCult">🌀 ${t('cultivate')}</button>
        <button class="btn gold big" id="btnBreak" data-dis="canBreakBtn"><span data-b="breakLbl"></span></button>
      </div>
      <div class="quick">
        <button class="btn ghost sm" id="qTukhi" data-dis="canuse:tukhi">💊 ${HV.nm(HV.PILLS.tukhi)} (<span data-b="pown:tukhi"></span>)</button>
        <button class="btn ghost sm" id="qHeal" data-dis="canuse:hoithuong">🌿 ${HV.nm(HV.PILLS.hoithuong)} (<span data-b="pown:hoithuong"></span>)</button>
      </div>
      <div class="explore-row">
        <button class="btn sm" id="btnExplore" data-dis="canExplore"><span data-b="exploreLbl"></span></button>
        <button class="btn gold sm glowing" id="btnPend" data-show="hasPend">✦ <span data-b="pendLbl"></span></button>
      </div>
      <div class="evlog-box"><small>${t('ev_log')}</small><div data-h="evlog"></div></div>
      <div class="loop"><small>${t('loop_title')}</small><div data-h="loop"></div></div>
    </section>`;
  }
  function wireCult() {
    $('#btnCult').onclick = (e) => {
      const g = C.clickCultivate(S);
      const r = $('#cultCanvas').getBoundingClientRect();
      fx.bursts.push({ x: r.width / 2, y: r.height * 0.55, t: 0, txt: '+' + fmt(g) });
      for (let i = 0; i < 14; i++) spawnParticle(true);
      refresh();
    };
    $('#btnBreak').onclick = doBreak;
    $('#view').onclick = (e) => { if (e.target.closest('[data-reborn]')) showCreate('rebirth'); };
    $('#btnExplore').onclick = () => {
      const r = HV.Events.explore(S);
      if (!r) return;
      if (r.auto) showEventResult(r.auto);
      else openPending();
      refresh();
    };
    $('#btnPend').onclick = openPending;
    $('#qTukhi').onclick = () => { C.usePill(S, 'tukhi'); refresh(); };
    $('#qHeal').onclick = () => { C.usePill(S, 'hoithuong'); refresh(); };
    fx.particles = [];
  }

  /* ---------- canvas tu luyện: trống đồng + linh khí ---------- */
  function spawnParticle(burst) {
    const cv = $('#cultCanvas');
    if (!cv) return;
    const w = cv.clientWidth, h = cv.clientHeight;
    const a = Math.random() * Math.PI * 2, R = Math.max(w, h) * (0.45 + Math.random() * 0.25);
    const roots = S.roots;
    fx.particles.push({
      x: w / 2 + Math.cos(a) * R, y: h * 0.55 + Math.sin(a) * R, a, R,
      s: burst ? 2.2 : 1 + Math.random() * 1.5, sp: burst ? 0.9 : 0.25 + Math.random() * 0.3,
      c: HV.ROOTS[roots[Math.floor(Math.random() * roots.length)]].color, life: 1,
    });
  }

  function drawDrum(ctx, cx, cy, R, rot, col) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    const rings = [0.18, 0.28, 0.42, 0.55, 0.72, 0.86, 1];
    ctx.globalAlpha = 0.22;
    rings.forEach((k) => { ctx.beginPath(); ctx.arc(0, 0, R * k, 0, Math.PI * 2); ctx.lineWidth = 1; ctx.stroke(); });
    // ngôi sao 14 cánh trung tâm (trống đồng Đông Sơn)
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    for (let i = 0; i < 28; i++) {
      const rr = i % 2 === 0 ? R * 0.18 : R * 0.07;
      const an = (i / 28) * Math.PI * 2;
      ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr);
    }
    ctx.closePath(); ctx.fill();
    // vạch răng lược
    ctx.globalAlpha = 0.2;
    for (let i = 0; i < 72; i++) {
      const an = (i / 72) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(Math.cos(an) * R * 0.42, Math.sin(an) * R * 0.42); ctx.lineTo(Math.cos(an) * R * 0.55, Math.sin(an) * R * 0.55); ctx.stroke();
    }
    // chim Lạc cách điệu bay quanh vành
    ctx.globalAlpha = 0.28;
    for (let i = 0; i < 6; i++) {
      const an = (i / 6) * Math.PI * 2;
      ctx.save(); ctx.rotate(an); ctx.translate(R * 0.79, 0); ctx.rotate(Math.PI / 2);
      ctx.beginPath(); ctx.moveTo(-R * 0.07, 0); ctx.quadraticCurveTo(0, -R * 0.05, R * 0.09, -R * 0.02);
      ctx.lineTo(R * 0.03, R * 0.01); ctx.quadraticCurveTo(-R * 0.02, R * 0.04, -R * 0.07, 0); ctx.fill();
      ctx.beginPath(); ctx.moveTo(R * 0.06, -R * 0.02); ctx.lineTo(R * 0.12, -R * 0.06); ctx.stroke();
      ctx.restore();
    }
    // chấm tròn đồng tâm
    ctx.globalAlpha = 0.22;
    for (let i = 0; i < 36; i++) {
      const an = (i / 36) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(Math.cos(an) * R * 0.635, Math.sin(an) * R * 0.635, R * 0.018, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  function drawMeditator(ctx, cx, cy, s, col, glow) {
    ctx.save();
    ctx.translate(cx, cy);
    const g = ctx.createRadialGradient(0, -s * 0.2, s * 0.1, 0, -s * 0.2, s * 1.4);
    g.addColorStop(0, col + 'aa'); g.addColorStop(0.5, col + '22'); g.addColorStop(1, col + '00');
    ctx.fillStyle = g; ctx.globalAlpha = 0.6 + glow * 0.4;
    ctx.beginPath(); ctx.arc(0, -s * 0.2, s * 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#0c0f16';
    ctx.strokeStyle = col; ctx.lineWidth = 1.5;
    // chân xếp bằng
    ctx.beginPath(); ctx.ellipse(0, s * 0.42, s * 0.62, s * 0.18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // thân
    ctx.beginPath(); ctx.moveTo(-s * 0.34, s * 0.36); ctx.quadraticCurveTo(-s * 0.36, -s * 0.2, -s * 0.12, -s * 0.38);
    ctx.lineTo(s * 0.12, -s * 0.38); ctx.quadraticCurveTo(s * 0.36, -s * 0.2, s * 0.34, s * 0.36); ctx.closePath(); ctx.fill(); ctx.stroke();
    // tay kết ấn
    ctx.beginPath(); ctx.ellipse(0, s * 0.22, s * 0.16, s * 0.07, 0, 0, Math.PI * 2); ctx.stroke();
    // đầu + búi tóc
    ctx.beginPath(); ctx.arc(0, -s * 0.55, s * 0.17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -s * 0.76, s * 0.06, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // đan điền phát sáng
    ctx.fillStyle = col; ctx.globalAlpha = 0.5 + glow * 0.5;
    ctx.beginPath(); ctx.arc(0, s * 0.08, s * 0.05 + glow * s * 0.03, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  /* ---------- AURA theo đại tầng: càng lên cao càng "ngầu" ----------
   * T0 hào quang nhẹ · T1 vòng linh khí · T2 vòng phù văn + cột sáng · T3 lôi điện
   * T4 thần quang, quầng sau đầu, đôi cánh ánh sáng · T5 tinh hà, hành tinh quay · T6 Thái Cực cầu vồng */
  const AU = { a: 0, sparks: [], pulses: [] };
  function hslHex(h, sat, l) {
    const f = (n) => { const k = (n + h / 30) % 12, a = sat * Math.min(l, 1 - l); const c = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(c * 255).toString(16).padStart(2, '0'); };
    return '#' + f(0) + f(8) + f(4);
  }
  function drawAura(ctx, cx, cy, s, tier, frac, dt, front) {
    const now = performance.now() / 1000;
    const T = HV.TIERS[tier];
    let col = T.aura;
    if (tier >= 6) col = hslHex((now * 60) % 360, 0.9, 0.7);
    AU.a += dt;
    ctx.save();
    ctx.translate(cx, cy - s * 0.2);
    if (!front) {
      // hào quang nền
      const g = ctx.createRadialGradient(0, 0, s * 0.2, 0, 0, s * (1.6 + tier * 0.25));
      g.addColorStop(0, tier >= 6 ? 'rgba(255,255,255,0.35)' : col + '55');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.55 * frac + 0.15 * Math.sin(now * 2);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, s * (1.6 + tier * 0.25), 0, Math.PI * 2); ctx.fill();
      // T2+: cột sáng
      if (tier >= 2) {
        const lg = ctx.createLinearGradient(0, -s * 4, 0, s);
        lg.addColorStop(0, 'rgba(0,0,0,0)'); lg.addColorStop(0.6, tier >= 6 ? 'rgba(255,255,255,0.25)' : col + '40'); lg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = 0.5 * frac;
        ctx.fillStyle = lg;
        const wd = s * (0.35 + 0.08 * Math.sin(now * 3));
        ctx.fillRect(-wd, -s * 4, wd * 2, s * 5);
      }
      // T4+: tia thần quang xoay + đôi cánh
      if (tier >= 4) {
        ctx.save(); ctx.rotate(now * 0.3);
        for (let i = 0; i < 12; i++) {
          ctx.rotate(Math.PI / 6);
          ctx.globalAlpha = 0.18 * frac;
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-s * 0.08, -s * 2.6); ctx.lineTo(s * 0.08, -s * 2.6); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
        const flap = Math.sin(now * 1.6) * 0.12;
        [-1, 1].forEach((d) => {
          ctx.save(); ctx.scale(d, 1); ctx.rotate(flap);
          ctx.globalAlpha = 0.35 * frac;
          const wg = ctx.createLinearGradient(0, 0, s * 1.9, -s * 0.6);
          wg.addColorStop(0, col + 'cc'); wg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = wg;
          ctx.beginPath(); ctx.moveTo(s * 0.15, 0);
          ctx.bezierCurveTo(s * 0.9, -s * 1.3, s * 1.8, -s * 1.1, s * 2.1, -s * 0.5);
          ctx.bezierCurveTo(s * 1.5, -s * 0.4, s * 1.4, s * 0.1, s * 1.7, s * 0.35);
          ctx.bezierCurveTo(s * 1.1, s * 0.2, s * 0.6, s * 0.4, s * 0.15, s * 0.2);
          ctx.closePath(); ctx.fill();
          ctx.restore();
        });
      }
      // T5+: tinh hà
      if (tier >= 5) {
        for (let i = 0; i < 5; i++) {
          const a = now * (0.4 + i * 0.12) + i * 1.3, R = s * (1.3 + i * 0.22);
          ctx.globalAlpha = 0.8 * frac;
          ctx.fillStyle = ['#ff7d8a', '#ffd76a', '#5cb6f0', '#b59cff', '#9fe3d0'][i];
          ctx.beginPath(); ctx.arc(Math.cos(a) * R, Math.sin(a) * R * 0.35, s * (0.05 + i * 0.01), 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 0.12; ctx.strokeStyle = '#fff';
          ctx.beginPath(); ctx.ellipse(0, 0, R, R * 0.35, 0, 0, Math.PI * 2); ctx.stroke();
        }
      }
      // T6: Thái Cực
      if (tier >= 6) {
        ctx.save(); ctx.rotate(now * 0.5); ctx.globalAlpha = 0.25;
        const R = s * 1.4;
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, R, -Math.PI / 2, Math.PI / 2); ctx.arc(0, R / 2, R / 2, Math.PI / 2, -Math.PI / 2, true); ctx.arc(0, -R / 2, R / 2, Math.PI / 2, -Math.PI / 2); ctx.fill();
        ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(0, 0, R, Math.PI / 2, -Math.PI / 2); ctx.arc(0, -R / 2, R / 2, -Math.PI / 2, Math.PI / 2, true); ctx.arc(0, R / 2, R / 2, -Math.PI / 2, Math.PI / 2); ctx.fill();
        ctx.restore();
      }
    } else {
      // T1+: vòng linh khí xoay quanh
      if (tier >= 1) {
        ctx.save(); ctx.rotate(now * 0.8);
        ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.globalAlpha = 0.7 * frac;
        ctx.setLineDash([s * 0.25, s * 0.12]);
        ctx.beginPath(); ctx.ellipse(0, s * 0.45, s * 1.15, s * 0.32, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      // T2+: phù văn xoay ngược
      if (tier >= 2) {
        ctx.save(); ctx.rotate(-now * 0.5);
        ctx.fillStyle = col; ctx.globalAlpha = 0.75 * frac;
        ctx.font = `${Math.round(s * 0.22)}px "Noto Serif TC", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const runes = '道玄越靈氣神仙天地心';
        for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; ctx.fillText(runes[i], Math.cos(a) * s * 1.45, Math.sin(a) * s * 1.45); }
        ctx.restore();
      }
      // T3+: lôi điện
      if (tier >= 3) {
        if (Math.random() < dt * (4 + tier * 2)) {
          const a = Math.random() * Math.PI * 2, R1 = s * 0.6, R2 = s * (1.2 + Math.random() * 0.6);
          const pts = [[Math.cos(a) * R1, Math.sin(a) * R1]];
          for (let k = 1; k <= 5; k++) { const rr = R1 + ((R2 - R1) * k) / 5; pts.push([Math.cos(a) * rr + (Math.random() - 0.5) * s * 0.3, Math.sin(a) * rr + (Math.random() - 0.5) * s * 0.3]); }
          AU.sparks.push({ pts, t: 0 });
        }
        AU.sparks = AU.sparks.filter((sp) => {
          sp.t += dt;
          ctx.globalAlpha = Math.max(0, 1 - sp.t / 0.2);
          ctx.strokeStyle = tier >= 6 ? '#fff' : tier >= 4 ? '#fff5c0' : '#d9ccff';
          ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.lineWidth = 1.6;
          ctx.beginPath(); sp.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
          return sp.t < 0.2;
        });
        ctx.shadowBlur = 0;
      }
      // T4+: quầng sau đầu
      if (tier >= 4) {
        ctx.globalAlpha = 0.8 * frac; ctx.strokeStyle = col; ctx.lineWidth = 3;
        ctx.shadowColor = col; ctx.shadowBlur = 16;
        ctx.beginPath(); ctx.arc(0, -s * 0.38, s * (0.32 + 0.02 * Math.sin(now * 4)), 0, Math.PI * 2); ctx.stroke();
        ctx.shadowBlur = 0;
      }
    }
    ctx.restore();
  }
  function drawPulses(ctx, cx, cy, s, dt, col) {
    AU.pulses = AU.pulses.filter((p) => {
      p.t += dt;
      const k = p.t / p.d;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - k);
      ctx.strokeStyle = p.big ? '#fff5c0' : col; ctx.lineWidth = p.big ? 6 * (1 - k) + 1 : 3 * (1 - k) + 1;
      ctx.shadowColor = col; ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.arc(cx, cy - s * 0.2, s * (0.4 + k * (p.big ? 5 : 2.5)), 0, Math.PI * 2); ctx.stroke();
      if (p.big && k < 0.3) { ctx.globalAlpha = 0.4 * (1 - k / 0.3); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height); }
      ctx.restore();
      return k < 1;
    });
  }
  // Hiệu ứng đột phá cảnh giới (toàn màn hình)
  function realmFx(r) {
    const R = HV.REALMS[r], T = HV.TIERS[R.tier];
    const d = document.createElement('div');
    d.className = 'realmfx tier' + R.tier;
    d.style.setProperty('--c', T.aura);
    d.innerHTML = `<div class="rfx-pillar"></div><div class="rfx-ring"></div><div class="rfx-ring r2"></div>
      <div class="rfx-text"><div class="rfx-sub">${t('realm_break')}</div><div class="rfx-han">${R.han}</div><div class="rfx-name">${HV.nm(R)}</div><div class="rfx-tier">${HV.nm(T)}</div></div>`;
    document.body.appendChild(d);
    setTimeout(() => d.classList.add('out'), 2400);
    setTimeout(() => d.remove(), 3000);
    AU.pulses.push({ t: 0, d: 1.6, big: true });
  }

  function drawCult(dt) {
    const cv = $('#cultCanvas');
    if (!cv) return;
    const dpr = window.devicePixelRatio || 1;
    const w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const col = primaryColor();
    const cx = w / 2, cy = h * 0.55;
    fx.rot += dt * (S.buff.tukhi > 0 ? 0.25 : 0.08);
    drawDrum(ctx, cx, cy, Math.min(w, h) * 0.48, fx.rot, col);
    if (Math.random() < dt * (S.buff.tukhi > 0 ? 40 : 18) && fx.particles.length < 160) spawnParticle(false);
    ctx.save();
    fx.particles = fx.particles.filter((p) => {
      p.R -= p.R * p.sp * dt * 1.4 + 6 * dt;
      p.a += dt * 0.6;
      p.x = cx + Math.cos(p.a) * p.R; p.y = cy + Math.sin(p.a) * p.R * 0.8;
      if (p.R < 12) return false;
      ctx.globalAlpha = Math.min(1, p.R / 60);
      ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2); ctx.fill();
      return true;
    });
    ctx.restore();
    const glow = (Math.sin(performance.now() / 600) + 1) / 2;
    const sz = Math.min(w, h) * 0.2;
    const r = C.realmOf(S.level), tier = HV.REALMS[r].tier;
    const frac = 0.45 + 0.55 * (C.stageOf(S.level) / Math.max(1, HV.stagesOf(r) - 1));
    drawAura(ctx, cx, cy, sz, tier, frac, dt, false);
    drawMeditator(ctx, cx, cy, sz, tier >= 4 ? HV.TIERS[tier].aura : col, glow);
    drawAura(ctx, cx, cy, sz, tier, frac, dt, true);
    drawPulses(ctx, cx, cy, sz, dt, HV.TIERS[tier].aura);
    ctx.save();
    ctx.font = 'bold 15px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
    fx.bursts = fx.bursts.filter((b) => {
      b.t += dt;
      ctx.globalAlpha = Math.max(0, 1 - b.t);
      ctx.fillStyle = col;
      ctx.fillText(b.txt, b.x, b.y - 40 - b.t * 50);
      return b.t < 1;
    });
    ctx.restore();
  }

  /* ---------------- ĐỘT PHÁ ---------------- */
  async function doBreak() {
    const gb = HV.Combat.gateBossFor(S);
    if (gb) { if (HV.Combat.bossAvailable(S, gb)) openBossIntro(gb.id); return; }
    if (!C.canBreak(S)) return;
    if (C.breakKind(S) === 'tam') {
      const ch = C.breakChance(S);
      modal(`<div class="tam"><h3>${t('tam_title')}</h3><div class="tam-swirl"></div><p>${t('tam_running')}</p><p class="muted">${t('chance')}: ${pct(ch, 0)}</p></div>`, { dismiss: false, cls: 'dark' });
      await new Promise((r) => setTimeout(r, 1600));
      const res = C.attemptTam(S);
      const ok = res && res.ok;
      await modal(`<div class="tam ${ok ? 'ok' : 'fail'}"><h3>${ok ? '✦' : '✕'} ${t('tam_title')}</h3><p>${ok ? t('tam_ok') : t('tam_fail')}</p>${ok ? `<p class="gold-t">${fullRealm(S.level)}</p>` : ''}<button class="btn gold" data-res="1">${t('ok')}</button></div>`, { cls: 'dark' });
      saveLocal(); renderTab();
      return;
    }
    const info = C.tribInfo(S);
    const ok = await confirmBox(`⚡ <b>${t('trib_title')}</b> → ${realmName(info.r)}<br>${t('trib_confirm', { n: info.n })}<br><small class="muted">${t('pill_phacanh_note', { n: S.pills.phacanh })}</small>`);
    if (!ok || !C.canBreak(S)) return;
    C.startTrib(S);
    saveLocal();
    openTrib();
  }

  /* ---------------- THIÊN KIẾP (mini-game) ---------------- */
  const TR = { fx: [], flash: 0, shake: 0, endAt: 0, clouds: [] };
  function openTrib() {
    const acts = C.activesOf(S).filter((id) => HV.TRIB_KINDS.includes(HV.SKILLS[id].kind));
    modal(`
      <div class="trib">
        <div class="trib-top"><h3>⚡ ${t('trib_title')} → ${realmName(S.trib.r)}</h3><span id="tbCount"></span></div>
        <canvas id="tribCanvas"></canvas>
        <div class="bar hp"><div class="fill" id="tbHp"></div><div class="shield" id="tbSh"></div><span id="tbHpT"></span></div>
        <div class="trib-skills">${acts.map((id) => `<button class="tsk" data-sk="${id}"><b>${HV.nm(HV.SKILLS[id])}</b><small>${skillDesc(id)}</small><i class="cdv"></i><em class="cdt"></em></button>`).join('')}</div>
        <div class="row between"><label class="auto"><input type="checkbox" id="tbAuto" ${S.autoTrib ? 'checked' : ''}> ${t('trib_auto')}</label><small class="muted">${t('trib_hint')}</small></div>
        <div id="tbResult"></div>
      </div>`, { dismiss: false, cls: 'trib-modal' });
    $$('.tsk').forEach((b) => (b.onclick = () => C.tribUse(S, b.dataset.sk)));
    $('#tbAuto').onchange = (e) => { S.autoTrib = e.target.checked; };
    TR.fx = []; TR.flash = 0; TR.shake = 0; TR.endAt = 0;
    TR.clouds = Array.from({ length: 9 }, (_, i) => ({ x: i / 8, y: Math.random() * 0.08, r: 0.12 + Math.random() * 0.1 }));
  }

  function boltPath(x0, y0, x1, y1) {
    const pts = [[x0, y0]];
    const n = 9;
    for (let i = 1; i < n; i++) {
      const k = i / n;
      pts.push([x0 + (x1 - x0) * k + (Math.random() - 0.5) * 50, y0 + (y1 - y0) * k]);
    }
    pts.push([x1, y1]);
    return pts;
  }

  function onBolt(info) {
    const cv = $('#tribCanvas'); if (!cv) return;
    const w = cv.clientWidth, h = cv.clientHeight;
    const tx = w / 2 + (info.dodged ? (Math.random() < 0.5 ? -60 : 60) : 0);
    TR.fx.push({ kind: 'bolt', pts: boltPath(w / 2 + (Math.random() - 0.5) * w * 0.5, 0, tx, h * 0.72), t: 0, big: info.last, cut: info.cut });
    TR.flash = info.last ? 1 : 0.6;
    TR.shake = info.dodged ? 0 : Math.min(14, 4 + (info.dmg / S.trib.max) * 40);
    const txt = info.dodged ? t('trib_dodge') : '-' + fmt(info.dmg) + (info.cut ? ' · ' + t('trib_cut', { p: Math.round(info.cut * 100) }) : '');
    if (info.dodged || info.dmg >= 1) TR.fx.push({ kind: 'txt', txt, x: w / 2, y: h * 0.5, t: 0, c: info.dodged ? '#9fe3d0' : '#ff8a7a' });
    if (info.absorbed > 0) TR.fx.push({ kind: 'txt', txt: '🛡 ' + fmt(info.absorbed), x: w / 2 + 70, y: h * 0.6, t: 0, c: '#ffd76a' });
  }

  function drawTrib(dt) {
    const T = S.trib;
    const cv = $('#tribCanvas');
    if (!T || !cv) return;
    const dpr = window.devicePixelRatio || 1;
    const w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    TR.shake = Math.max(0, TR.shake - dt * 30);
    ctx.save();
    ctx.translate((Math.random() - 0.5) * TR.shake, (Math.random() - 0.5) * TR.shake);
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#0b0820'); sky.addColorStop(1, '#151b2b');
    ctx.fillStyle = sky; ctx.fillRect(-20, -20, w + 40, h + 40);
    // mây kiếp: lóe sáng khi sắp đánh
    const warn = T.done ? 0 : Math.max(0, 1 - (T.next - T.t) / 0.8);
    TR.clouds.forEach((c, i) => {
      const x = c.x * w, y = c.y * h + 10, r = c.r * w;
      ctx.fillStyle = `rgba(${60 + warn * 120},${50 + warn * 90},${110 + warn * 140},${0.65 + 0.1 * Math.sin(performance.now() / 300 + i)})`;
      ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.45, 0, 0, Math.PI * 2); ctx.fill();
    });
    // mặt đất / bồ đoàn
    ctx.fillStyle = '#1d2433';
    ctx.beginPath(); ctx.ellipse(w / 2, h * 0.86, w * 0.3, h * 0.05, 0, 0, Math.PI * 2); ctx.fill();
    // nhân vật
    const col = primaryColor();
    drawMeditator(ctx, w / 2, h * 0.76, Math.min(w, h) * 0.17, col, warn);
    // khiên
    if (T.shield > 0) {
      ctx.strokeStyle = '#ffd76a'; ctx.lineWidth = 2;
      ctx.globalAlpha = 0.35 + Math.min(0.5, T.shield / T.max);
      ctx.beginPath(); ctx.arc(w / 2, h * 0.7, Math.min(w, h) * 0.26, Math.PI, 0); ctx.stroke();
      ctx.globalAlpha = 1;
    }
    // ấn giảm sát thương
    if (T.drT > 0) {
      ctx.save(); ctx.translate(w / 2, h * 0.86); ctx.rotate(performance.now() / 800);
      ctx.strokeStyle = '#c9a26b'; ctx.globalAlpha = 0.7; ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); ctx.strokeRect(w * 0.18, -4, 10, 8); }
      ctx.beginPath(); ctx.ellipse(0, 0, w * 0.2, h * 0.04, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    if (T.dodge) { ctx.fillStyle = '#9fe3d0'; ctx.globalAlpha = 0.25; drawMeditator(ctx, w / 2 - 40, h * 0.76, Math.min(w, h) * 0.17, '#9fe3d0', 0); drawMeditator(ctx, w / 2 + 40, h * 0.76, Math.min(w, h) * 0.17, '#9fe3d0', 0); ctx.globalAlpha = 1; }
    if (T.intercept > 0) { ctx.strokeStyle = '#5cb6f0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(w / 2 + 20, h * 0.65); ctx.lineTo(w / 2 + 20 + 40 * Math.sin(performance.now() / 200), h * 0.35); ctx.stroke(); }
    // hiệu ứng
    TR.fx = TR.fx.filter((f) => {
      f.t += dt;
      if (f.kind === 'bolt') {
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - f.t / 0.35);
        ctx.strokeStyle = f.big ? '#ffffff' : '#d9ccff';
        ctx.shadowColor = '#b59cff'; ctx.shadowBlur = 20;
        ctx.lineWidth = f.big ? 6 : 3;
        ctx.beginPath(); f.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
        ctx.restore();
        return f.t < 0.35;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - f.t / 1.2);
      ctx.fillStyle = f.c; ctx.font = 'bold 18px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(f.txt, f.x, f.y - f.t * 40);
      ctx.restore();
      return f.t < 1.2;
    });
    ctx.restore();
    if (TR.flash > 0) { ctx.fillStyle = `rgba(230,220,255,${TR.flash * 0.5})`; ctx.fillRect(0, 0, w, h); TR.flash = Math.max(0, TR.flash - dt * 3); }

    // HUD
    $('#tbCount').textContent = t('trib_bolt', { i: Math.min(T.i + (T.done ? 0 : 1), T.n), n: T.n });
    $('#tbHp').style.width = (T.hp / T.max) * 100 + '%';
    $('#tbSh').style.width = Math.min(100, (T.shield / T.max) * 100) + '%';
    $('#tbHpT').textContent = `${fmt(T.hp)} / ${fmt(T.max)}${T.shield > 0 ? ` · ${t('shield')} ${fmt(T.shield)}` : ''}`;
    $$('.tsk').forEach((b) => {
      const id = b.dataset.sk, cd = T.cds[id] || 0, full = HV.SKILLS[id].cd * (1 - T.cdr);
      b.disabled = cd > 0 || T.done;
      b.querySelector('.cdv').style.height = (cd / full) * 100 + '%';
      b.querySelector('.cdt').textContent = cd > 0 ? cd.toFixed(1) : '';
    });
  }

  function tribFrame(dt) {
    const T = S.trib;
    if (!T) return;
    if (!T.done) {
      // tick nhỏ để ổn định
      let left = dt;
      while (left > 0) { const s = Math.min(left, 0.05); if (S.autoTrib) C.tribAuto(S); C.tribTick(S, s); left -= s; }
    } else if (!TR.endAt) {
      TR.endAt = performance.now() + 1100;
    } else if (performance.now() > TR.endAt && !$('#tbResult').innerHTML) {
      const win = T.win;
      $('#tbResult').innerHTML = `<div class="trib-res ${win ? 'ok' : 'fail'}"><h3>${win ? '⚡ ' + t('trib_win') : '✕ ' + t('trib_lose')}</h3>${win ? `<p class="gold-t">${realmName(T.r)} · ${stageName(T.r, 0)}</p>` : ''}<button class="btn gold" id="tbClose">${t('ok')}</button></div>`;
      $('#tbClose').onclick = () => { C.finishTrib(S); closeModal(); saveLocal(); renderTab(); };
    }
    drawTrib(dt);
  }

  /* ---------------- CƠ DUYÊN ---------------- */
  const STAT_NAME = (k) => ({ hp: t('hp'), atk: t('atk'), def: t('def'), spd: t('spd'), spi: t('spi'), cult: t('cult'), bt: t('bt') }[k] || k);
  function effText(res) {
    if (!res || !res.length) return t('eff_none');
    return res.map((x) => {
      switch (x.k) {
        case 'tuvi': return t('eff_tuvi', { n: fmt(x.v) });
        case 'stones': return t('eff_stones', { n: fmt(x.v) });
        case 'loseT': return t('eff_loseT', { n: fmt(x.v) });
        case 'loseS': return t('eff_loseS', { n: fmt(x.v) });
        case 'pill': return t('eff_pill', { n: x.v, p: HV.nm(HV.PILLS[x.id]) });
        case 'buff': return t('eff_buff', { t: fmtTime(x.v) });
        case 'injury': return t('eff_injury', { t: fmtTime(x.v) });
        case 'sxp': return t('eff_sxp', { n: x.v });
        case 'perm': return t('eff_perm', { s: STAT_NAME(x.id), p: Math.round(x.v * 100) });
        default: return '';
      }
    }).join(' · ');
  }
  const isBad = (res) => res && res.some((x) => x.k === 'injury' || x.k === 'loseT' || x.k === 'loseS');
  function evLogHtml(n) {
    const L = (S.evLog || []).slice(0, n);
    if (!L.length) return `<p class="muted">${t('ev_none')}</p>`;
    return L.map((l) => {
      const e = HV.Events.byId(l.id); if (!e) return '';
      const outs = l.c >= 0 ? e.ch[l.c].out : e.out;
      return `<div class="evl ${isBad(l.r) ? 'bad' : ''}"><b>${HV.nm(e)}</b> — ${HV.nm(outs[l.o])} <small>${effText(l.r)}</small></div>`;
    }).join('');
  }
  function showEventResult(r) {
    if (!r) return;
    const bad = isBad(r.res);
    toast(`<b>✦ ${HV.nm(r.e)}</b><br>${HV.nm(r.text)}<br><small>${effText(r.res)}</small>`, bad ? 'bad' : 'jade');
  }
  async function openPending() {
    if (!S.pend) return;
    const e = HV.Events.byId(S.pend.id);
    const btns = e.ch.map((c, i) => {
      const cost = HV.Events.costOf(S, c.cost);
      const ok = HV.Events.canPay(S, c);
      return `<button class="btn ${i === 0 ? 'gold' : ''} evc" data-res="${i}" ${ok ? '' : 'disabled'}>${HV.nm(c)}${cost ? `<small>💎 ${fmt(cost)}</small>` : ''}</button>`;
    }).join('');
    const pick = await modal(`<div class="evm"><div class="evm-ic">✦</div><h3>${HV.nm(e)}</h3><p>${HV.ds(e)}</p><small class="muted">${t('ttl', { t: fmtTime(S.pend.ttl) })}</small><div class="evc-list">${btns}</div></div>`);
    if (pick === null || pick === undefined || !S.pend) return;
    const r = HV.Events.choose(S, +pick);
    if (!r) return;
    await modal(`<div class="evm ${isBad(r.res) ? 'bad' : 'good'}"><h3>${HV.nm(e)}</h3><p>${HV.nm(r.text)}</p><p class="eff">${effText(r.res)}</p><button class="btn gold" data-res="1">${t('ok')}</button></div>`);
    saveLocal();
    refresh(true);
  }

  /* ================= SĂN YÊU / BOSS / CHIẾN ĐẤU ================= */
  function elBadge(el) {
    if (!el) return `<span class="elb">◯ ${t('neutral')}</span>`;
    const W = HV.WUXING[el];
    return `<span class="elb" style="--c:${W.color}">${HV.nm(W)}</span>`;
  }
  function matchup(pe, ee) {
    const a = HV.elemMult(pe, ee), d = HV.elemMult(ee, pe);
    if (a > 1) return `<span class="chip good">${t('eff_vs')} +30%</span>`;
    if (d > 1) return `<span class="chip bad">${t('eff_weak')} -25%</span>`;
    if (a < 1) return `<span class="chip">-10%</span>`;
    return '';
  }
  function bossIcon(b, big) {
    const col = b.el ? HV.WUXING[b.el].color : '#d8b56a';
    return `<div class="bicon ${big ? 'big' : ''}" style="--c:${col}">${b.img ? `<img src="${esc(b.img)}" alt="">` : b.icon}</div>`;
  }
  function crippledHtml() {
    if (!S.crippled) return '';
    const b = HV.Combat.BOSS[S.crippled];
    return `<div class="panel crippled"><h3>✕ ${t('crippled_title')}</h3><p>${t('crippled_desc', { n: HV.nm(b) })}</p><button class="btn gold" data-reborn="1">${t('rebirth_now')}</button></div>`;
  }
  const predictCache = {};
  function gatePanelHtml() {
    const r = C.realmOf(S.level);
    const gates = HV.BOSSES.filter((b) => (b.tier === 'gate' || b.tier === 'final') && b.gate === r);
    if (!gates.length) return `<h3>👹 ${t('gate_title')}</h3><p class="muted">${t('gate_none')}</p>`;
    return `<h3>👹 ${t('gate_title')}</h3>` + gates.map((b) => {
      const done = S.gates[b.id];
      const avail = HV.Combat.bossAvailable(S, b);
      const pk = b.id + ':' + S.level;
      const pr = predictCache[pk];
      const L = HV.Combat.bossLevel(b, S);
      return `<div class="bossrow gate">${bossIcon(b)}<div class="bi"><b>${HV.nm(b)}</b><small>${t('boss_lv', { l: L })} · ${HV.lang === 'en' ? b.hEn : b.hVi} · ${HV.lang === 'en' ? b.aEn : b.aVi}</small>${affixChips(b.affixes)}
        ${done ? `<small class="good-t">${t('gate_done')}</small>` : avail ? `<small class="bad-t">${t('gate_warn')}</small>` : `<small class="muted">${t('gate_wait', { s: realmName(r) + ' · ' + stageName(r, 99) })}</small>`}
        ${pr != null && !done ? `<small class="gold-s">${t('predict_res', { p: Math.round(pr * 100) })}</small>` : ''}
        ${!done && S.gateEver[b.id] ? `<small class="jade-t">⏭ ${t('gate_ever')}</small>` : ''}</div>
        <div class="ba">${done ? '✓' : `<button class="btn xs" data-predict="${b.id}" ${S.crippled ? 'disabled' : ''}>${t('predict')}</button><button class="btn gold xs" data-boss="${b.id}" ${avail ? '' : 'disabled'}>${t('challenge')}</button>${S.gateEver[b.id] ? `<button class="btn jade xs" data-skipgate="1" ${HV.Combat.canSkipGate(S) ? '' : 'disabled'}>⏭ ${t('gate_skip')}</button>` : ''}`}</div></div>`;
    }).join('');
  }
  function localBossesHtml() {
    const list = HV.Combat.localBosses(S);
    if (!list.length) return `<p class="muted">${t('no_local')}</p>`;
    return list.map((b) => {
      const tier = HV.BOSS_TIER[b.tier];
      const left = HV.Combat.respawnLeft(S, b);
      const avail = HV.Combat.bossAvailable(S, b);
      const kills = S.bossKills[b.id] || 0;
      return `<div class="bossrow">${bossIcon(b)}<div class="bi"><b>${HV.nm(b)}</b> <span class="tier-tag" style="--c:${tier.color}">${HV.nm(tier)}</span>
        <small>${t('boss_lv', { l: HV.Combat.bossLevel(b, S) })} · ${HV.lang === 'en' ? b.hEn : b.hVi}${kills ? ` · ⚔×${kills}` : ''}</small>${affixChips(b.affixes)}
        ${!S.firstKill[b.id] && b.reward.perm ? `<small class="good-t">${t('first_kill')}: ${effPreview(b.reward)}</small>` : ''}
        ${left > 0 ? `<small class="muted">${t('respawn', { t: fmtTime(left) })}</small>` : ''}
        ${b.spot && S.spot !== b.spot ? `<small class="gold-s">📍 ${t('go_spot', { n: HV.nm(HV.Map.spot(b.spot)) })}</small>` : ''}</div>
        <div class="ba"><button class="btn gold xs" data-boss="${b.id}" ${avail ? '' : 'disabled'}>${t('challenge')}</button></div></div>`;
    }).join('');
  }
  function effPreview(rw) {
    const parts = [];
    if (rw.perm) for (const k in rw.perm) parts.push(`${STAT_NAME(k)} +${Math.round(rw.perm[k] * 100)}%`);
    return parts.join(', ');
  }
  function huntLiveHtml() {
    const F = S._hf;
    if (!S.hunt) return `<p class="muted">${t('hunt_desc')}</p>`;
    if (!F) return `<p class="muted center">${t('hunt_idle')}</p>`;
    const m = F.mob, E = F.E, P = F.P;
    const col = m.el ? HV.WUXING[m.el].color : '#ccc';
    return `<div class="hl"><div class="bicon" style="--c:${col}">${m.icon}</div><div class="hb">
      <div class="row between"><b>${HV.nm(m)}${m.tier === 'elite' ? ` <span class="tier-tag" style="--c:#9fe3d0">${t('hunt_title') && HV.nm(HV.BOSS_TIER.elite)}</span>` : ''}</b>${elBadge(m.el)}</div>
      <div class="bar thin boss"><div class="fill" style="width:${(E.hp / E.max) * 100}%"></div></div>
      <div class="bar thin hp"><div class="fill" style="width:${(P.hp / P.max) * 100}%"></div></div>
      ${matchup(P.el, m.el)}</div></div>`;
  }
  function viewHunt() {
    const pool = HV.MOBS[S.loc] || HV.MOBS.bacbo;
    const pe = HV.Combat.playerEl(S);
    return `<section class="hunt">
      <div data-h="crippled"></div>
      <div class="panel" data-h="gatePanel"></div>
      <div class="panel huntbox">
        <div class="row between"><h3>🗡 ${t('hunt_title')}</h3><button class="btn jade sm" id="huntBtn"><span data-b="huntLbl"></span></button></div>
        <div class="locline" data-h="locTxt"></div>
        <div class="danger">${HV.DANGER.map((d, i) => `<button data-danger="${i}" class="${(S.danger || 0) === i ? 'on' : ''} d${i}"><b>${d.icon} ${HV.nm(d)}</b><small>${t('danger_rew', { x: (1 + 1.6 * d.rew).toFixed(1) })}</small></button>`).join('')}</div>
        <small class="muted">${t('danger_info', { p: Math.round(HV.Combat.dangerOf(S).lose * 100), t: HV.Combat.dangerOf(S).inj })}</small>
        <div data-h="huntLive"></div>
        <small class="muted">${t('hunt_kills')}: <b data-b="hk"></b></small>
      </div>
      ${HV.YeuTo.open(S) ? `<div class="panel ytbox"><div class="row between"><h3>☠ ${t('yt_title')}</h3></div><small class="muted">${t('yt_desc')}</small>
        ${HV.YeuTo.LIST.map((b) => { const ok = HV.YeuTo.unlocked(S, b), left = HV.Combat.respawnLeft(S, b), av = HV.Combat.bossAvailable(S, b);
          return `<div class="bossrow">${bossIcon(ok ? b : { icon: '？', tier: 'forbidden' })}<div class="bi"><b>${ok ? HV.nm(b) : '？？？'}</b><small>${ok ? t('yt_eq', { f: HV.YeuTo.towerEq(S, b.k) }) + ' · ⚔×' + ((S.bossKills || {})[b.id] || 0) : t('yt_locked')}</small>${ok ? affixChips(b.affixes) : ''}</div>
          <div class="ba">${ok ? `<button class="btn gold xs" data-boss="${b.id}" ${av ? '' : 'disabled'}>${left > 0 ? fmtTime(left) : t('challenge')}</button>` : ''}</div></div>`; }).join('')}</div>` : ''}
      <div class="panel hellbox"><div class="row between"><h3>${HV.HELL.icon} ${HV.nm(HV.HELL)}</h3><span class="chip bad">${t('hell_best', { n: S.hellBest || 0 })}</span></div>
        <small class="muted">${HV.ds(HV.HELL)}</small><div data-h="hellStatus"></div>
        ${HV.Hell.open(S) && HV.Hell.maxSkip(S) > 1 ? `<label class="check sm">${t('q_hell_from')} <select class="input sm" id="hellFrom">${Array.from({ length: HV.Hell.maxSkip(S) }, (_, i) => `<option value="${i + 1}" ${i + 1 === Math.min(hellFrom, HV.Hell.maxSkip(S)) ? 'selected' : ''}>${t('hell_floor', { f: i + 1, n: HV.HELL.floors })}</option>`).join('')}</select></label>` : ''}</div>
      <div class="panel towerbox"><div class="row between"><h3>🗼 ${t('tw_title')}</h3><span class="chip gold">${t('tw_best', { n: S.towerBest || 0 })}</span></div>
        <small class="muted">${t('tw_desc')}</small><div data-h="towerStatus"></div>
        ${HV.Tower.open(S) && (S.towerBest || 0) > 0 ? `<div class="row between"><small class="muted">${t('q_sweep_desc', { n: HV.QoL.SWEEP_N })}</small><span data-h="sweepBtn"></span></div>` : ''}</div>
      <div class="panel dgbox"><div class="row between"><h3>${HV.DUNGEON.icon} ${HV.nm(HV.DUNGEON)}</h3><span class="chip">${t('dg_best', { n: S.dgBest || 0 })}</span></div>
        <small class="muted">${HV.ds(HV.DUNGEON)}</small><div data-h="dgStatus"></div></div>
      <div class="panel"><h3>🐉 ${t('local_bosses')}</h3><div data-h="localBosses"></div></div>
      <div class="panel"><h3>☯ ${t('element')}</h3><p>${t('your_el', { e: '' })}${elBadge(pe)}</p><small class="muted">${t('wuxing_cycle')}<br>${t('wuxing_note')}</small>
        <div class="lbl">${t('mob_bestiary')}</div>
        <div class="mobs">${pool.list.concat([pool.elite]).map((m, i) => `<span class="mobchip">${m.icon} ${HV.nm(m)} ${elBadge(m.el)} ${i === 3 ? `<span class="tier-tag" style="--c:#9fe3d0">${HV.nm(HV.BOSS_TIER.elite)}</span>` : ''} ${matchup(pe, m.el)}</span>`).join('')}</div>
      </div>
    </section>`;
  }
  let hellFrom = +(localStorage.getItem('hv_hellFrom') || 1);
  function wireHunt() {
    const hf = $('#hellFrom'); if (hf) hf.onchange = () => { hellFrom = +hf.value; localStorage.setItem('hv_hellFrom', hellFrom); };
    $('#huntBtn').onclick = () => { if (S.crippled && !S.hunt) { S.hunt = true; } else S.hunt = !S.hunt; if (!S.hunt) S._hf = null; refresh(); };
    $('#view').onclick = async (e) => {
      const rb = e.target.closest('[data-reborn]');
      if (rb) { showCreate('rebirth'); return; }
      const hlb = e.target.closest('[data-hell]');
      if (hlb && !hlb.disabled) { if (HV.Hell.start(S, hellFrom)) { saveLocal(); openBossFight(); } return; }
      const swb = e.target.closest('[data-sweep]');
      if (swb && !swb.disabled) { const r = HV.QoL.sweepTower(S); if (r) { saveLocal(); toast(t('q_swept', { a: r.from, b: r.to, s: fmt(r.stones) }), 'gold'); refresh(true); } return; }
      const twb = e.target.closest('[data-tw]');
      if (twb && !twb.disabled) { if (HV.Tower.start(S)) openBossFight(); return; }
      const dgb = e.target.closest('[data-dg]');
      if (dgb && !dgb.disabled) { if (HV.Dungeon.start(S)) { saveLocal(); openBossFight(); } return; }
      const db = e.target.closest('[data-danger]');
      if (db) { S.danger = +db.dataset.danger; S._hf = null; renderTab(); return; }
      const sgb = e.target.closest('[data-skipgate]');
      if (sgb && !sgb.disabled) { HV.Combat.skipGate(S); saveLocal(); refresh(true); return; }
      const pb = e.target.closest('[data-predict]');
      if (pb && !pb.disabled) {
        pb.disabled = true;
        await new Promise((r) => setTimeout(r, 30));
        predictCache[pb.dataset.predict + ':' + S.level] = HV.Combat.predict(S, pb.dataset.predict, 24);
        refresh(true);
        return;
      }
      const bb = e.target.closest('[data-boss]');
      if (bb && !bb.disabled) openBossIntro(bb.dataset.boss);
    };
  }

  /* ---------- giới thiệu boss ---------- */
  const KIND_ICON = { hit: '⚔', dot: '☠', bind: '⛓', seal: '🔒', heal: '✚', buff: '▲', reflect: '⟲', ult: '⚠' };
  async function openBossIntro(id) {
    const b = HV.Combat.BOSS[id];
    const tier = HV.BOSS_TIER[b.tier];
    const pe = HV.Combat.playerEl(S);
    const gate = b.tier === 'gate' || b.tier === 'final';
    const skills = b.skills.map((x) => `<li>${KIND_ICON[x.kind] || '•'} ${HV.nm(x)}</li>`).join('');
    const phases = (b.phases || []).map((p, i) => `<li><b>P${i + 2}</b> ${HV.nm(p)}${p.ult ? ` — ⚠ ${HV.nm(p.ult)}` : ''}</li>`).join('');
    const r = await modal(`<div class="bintro">
      ${bossIcon(b, true)}
      <span class="tier-tag" style="--c:${tier.color}">${HV.nm(tier)}</span>
      <h3>${HV.nm(b)}</h3>
      <small>${t('boss_lv', { l: HV.Combat.bossLevel(b, S) })} · ${HV.lang === 'en' ? b.hEn : b.hVi}${b.aVi ? ' · ' + (HV.lang === 'en' ? b.aEn : b.aVi) : ''}</small>
      <p>${HV.ds(b)}</p>
      <div class="row center-row">${elBadge(pe)} vs ${elBadge(b.el)} ${matchup(pe, b.el)}</div>
      ${b.affixes && b.affixes.length ? `<div class="lbl">${t('affixes')}</div><div class="affixes">${b.affixes.map((a) => { const A = HV.AFFIXES[a], im = (HV.affixImmune ? HV.affixImmune(S) : {})[a]; return `<div class="${im ? 'immune' : ''}"><b>${A.icon} ${HV.nm(A)}</b> <small class="muted">${HV.ds(A)}</small>${im ? ` <small class="jade-t inl">🛡 ${t('kb_immune')}</small>` : ''}</div>`; }).join('')}</div>` : ''}
      <div class="cols"><div><div class="lbl">Skills</div><ul>${skills}</ul></div>${phases ? `<div><div class="lbl">Phases</div><ul><li><b>P1</b> —</li>${phases}</ul></div>` : ''}</div>
      <small class="muted">${t('boss_items', { i: HV.lang === 'en' ? b.items.en : b.items.vi })}${b.reward.perm ? ' · ' + effPreview(b.reward) : ''}</small>
      ${gate ? `<p class="bad-t">${t('gate_warn')}</p>` : ''}
      <div class="row end"><button class="btn ghost" data-res="0">${t('cancel')}</button><button class="btn gold" data-res="1">⚔ ${t('challenge')}</button></div>
    </div>`);
    if (r !== '1') return;
    if (!HV.Combat.startBoss(S, id)) return;
    saveLocal();
    openBossFight();
  }

  /* ---------- màn hình đánh boss ---------- */
  const BF = { endAt: 0, seenFx: 0 };
  function openBossFight() {
    const F = S._bf, b = F.boss;
    const tier = HV.BOSS_TIER[b.tier];
    const ticks = (b.phases || []).map((p) => `<i class="tick" style="left:${p.at * 100}%"></i>`).join('');
    const acts = C.activesOf(S);
    F.auto = !!S.autoDef;
    const dgTxt = F.hell ? `<span class="chip bad">${HV.HELL.icon} ${t('hell_floor', { f: F.hell, n: HV.HELL.floors })}</span>` : F.tower ? '' : S._dg ? `<span class="chip gold">${HV.DUNGEON.icon} ${t('dg_floor', { f: S._dg.floor, n: HV.DUNGEON.floors, i: S._dg.idx + 1, m: HV.Dungeon.fightsPer })}</span>` : '';
    modal(`<div class="bf">
      <div class="bf-top">${dgTxt}<span class="tier-tag" style="--c:${tier.color}">${HV.nm(tier)}</span><b>${HV.nm(b)}</b><span id="bfPhase" class="chip"></span><span id="bfTime" class="muted"></span></div>
      <div class="bf-arena" id="bfArena">
        <div class="bf-row">${bossIcon(b, true)}<div class="bf-st" id="bfEst"></div></div>
        <div class="bar boss"><div class="fill" id="bfEhp"></div>${ticks}<span id="bfEhpT"></span></div>
        ${F.P.poiseMul ? `<div class="bar thin poise"><div class="fill" id="bfPoise"></div><span>${t('poise')}</span></div>` : ''}
        <div class="castbar" id="bfCast"><div class="fill" id="bfCastF"></div><span id="bfCastT"></span></div>
        <div class="bf-floats" id="bfFloats"></div>
        <div class="bf-row me"><div class="bicon" style="--c:${primaryColor()}">${HV.CLASSES[S.cls].icon}</div>${F.P.pet ? `<div class="pet"><span>${F.P.pet.icon}</span><div class="bar thin"><div class="fill" id="bfPet"></div></div></div>` : ''}<div class="bf-st" id="bfPst"></div><div class="mu">${matchup(F.P.el, F.E.el)}</div></div>
        <div class="bar hp"><div class="fill" id="bfPhp"></div><div class="shield" id="bfPsh"></div><span id="bfPhpT"></span></div>
      </div>
      <div class="bf-skills">${acts.map((id) => `<span class="bsk" data-sk="${id}">${HV.nm(HV.SKILLS[id])}<i class="cdv"></i></span>`).join('')}</div>
      <div class="bf-acts">
        <button class="bact dodge" data-act="dodge">🌀 ${t('act_dodge')}<small>Q</small><i class="cdv"></i></button>
        <button class="bact block" data-act="block">🛡 ${t('act_block')}<small>W</small><i class="cdv"></i></button>
        <button class="bact intr" data-act="intr">✋ ${t('act_intr')}<small>E</small><i class="cdv"></i></button>
      </div>
      <div class="row between"><label class="auto"><input type="checkbox" id="bfAuto" ${F.auto ? 'checked' : ''}> ${t('fight_auto')}</label></div>
      <small class="muted">${t('fight_hint')}</small>
      <div id="bfResult"></div>
    </div>`, { dismiss: false, cls: 'bf-modal' });
    $$('.bact').forEach((btn) => (btn.onpointerdown = (e) => { e.preventDefault(); HV.Combat.act(S._bf, btn.dataset.act); }));
    $('#bfAuto').onchange = (e) => { S.autoDef = e.target.checked; if (S._bf) S._bf.auto = S.autoDef; };
    BF.endAt = 0; BF.seenFx = 0; F.fx.length = 0;
  }
  window.addEventListener('keydown', (e) => {
    if (!S || !S._bf || S._bf.done) return;
    const k = e.key.toLowerCase();
    const a = k === 'q' || k === ' ' ? 'dodge' : k === 'w' ? 'block' : k === 'e' ? 'intr' : null;
    if (a) { e.preventDefault(); HV.Combat.act(S._bf, a); }
  });

  const FX_TXT = { perfect: ['fx_perfect', 'gold'], parry: ['fx_parry', 'gold'], dodge: ['fx_dodge', 'jade'], block: ['fx_block', ''], intr: ['fx_intr', 'gold'], enrage: ['enrage', 'bad'],
    poise: ['fx_poise', 'gold'], trap: ['fx_trap', 'gold'], qi: ['fx_qi', 'jade'], petDown: ['fx_petdown', 'bad'], mtIgnore: ['fx_mtignore', ''], mtBetray: ['fx_mtbetray', 'bad'], mtSkill: ['fx_mtskill', 'gold'],
    miss: ['fx_miss', ''], summon: ['fx_summon', 'bad'], revive: ['fx_revive', 'bad'] };
  function floatTxt(txt, cls, who) {
    const box = $('#bfFloats'); if (!box) return;
    const d = document.createElement('div');
    d.className = 'flt ' + (cls || '') + ' ' + (who || '');
    d.style.left = 30 + Math.random() * 40 + '%';
    d.textContent = txt;
    box.appendChild(d);
    setTimeout(() => d.remove(), 1100);
  }
  function bossFrame(dt) {
    const F = S._bf;
    if (!F || !$('#bfArena')) return;
    if (!F.done) { let left = dt; while (left > 0) { HV.Combat.step(F, Math.min(left, 0.05), S); left -= 0.05; } }
    // hiệu ứng
    F.fx.splice(0).forEach((f) => {
      if (f.t === 'hitE' || f.t === 'crit' || f.t === 'counter') floatTxt((f.t === 'counter' ? t('fx_counter') + ' ' : f.t === 'crit' ? '✦' : '') + fmt(f.v), f.t, 'e');
      else if (f.t === 'hitP' && f.v >= 1) floatTxt('-' + fmt(f.v), 'hurt', 'p');
      else if (f.t === 'healP') floatTxt('+' + fmt(f.v), 'heal', 'p');
      else if (f.t === 'healE') floatTxt('+' + fmt(f.v), 'heal', 'e');
      else if (FX_TXT[f.t]) floatTxt(t(FX_TXT[f.t][0]), FX_TXT[f.t][1], 'p');
      else if (f.t === 'phase') { floatTxt(t('phase', { n: f.n }) + ': ' + HV.nm(f.ph), 'phase', 'e'); $('#bfArena').classList.add('shake'); setTimeout(() => $('#bfArena') && $('#bfArena').classList.remove('shake'), 500); }
    });
    const P = F.P, E = F.E;
    $('#bfEhp').style.width = (E.hp / E.max) * 100 + '%';
    $('#bfEhpT').textContent = `${fmt(E.hp)} / ${fmt(E.max)}`;
    $('#bfPhp').style.width = (P.hp / P.max) * 100 + '%';
    $('#bfPsh').style.width = Math.min(100, (P.shield / P.max) * 100) + '%';
    $('#bfPhpT').textContent = `${fmt(P.hp)} / ${fmt(P.max)}${P.shield > 1 ? ' · 🛡' + fmt(P.shield) : ''}`;
    $('#bfPhase').textContent = t('phase', { n: E.phase + 1 });
    if ($('#bfPoise')) $('#bfPoise').style.width = Math.min(100, ((E.poise || 0) / (E.poiseMax || 100)) * 100) + '%';
    if ($('#bfPet') && P.pet) { $('#bfPet').style.width = (P.pet.dead > 0 ? 0 : (P.pet.hp / P.pet.max) * 100) + '%'; }
    $('#bfTime').textContent = Math.max(0, Math.ceil(F.limit - F.t)) + 's';
    const cb = $('#bfCast');
    if (E.cast) {
      cb.classList.add('on'); cb.classList.toggle('unint', !!E.cast.s.unint);
      $('#bfCastF').style.width = (1 - E.cast.t / E.cast.T) * 100 + '%';
      $('#bfCastT').textContent = `${t('casting')}: ${HV.nm(E.cast.s)}${E.cast.s.unint ? ' ' + t('unint') : ''}`;
    } else { cb.classList.remove('on', 'unint'); $('#bfCastF').style.width = '0%'; $('#bfCastT').textContent = ''; }
    const est = [], pst = [];
    if (E.staggerT > 0) est.push(t('st_stagger'));
    if (E.burnT > 0) est.push('🔥 ' + t('st_hoa'));
    if (E.frozenT > 0) est.push('❄ ' + t('st_thuy'));
    if (E.shredT > 0) est.push('⚔ ' + t('st_kim'));
    if (E.sealT > 0) est.push('🔒 ' + t('st_seal'));
    if (F.traps > 0) est.push('🕸 ×' + F.traps);
    (E.affixes || []).forEach((a) => { if (a === 'batkhuat' && !E.revive) return; est.push(HV.AFFIXES[a].icon); });
    if (F.immuned && F.immuned.length) est.push('🛡' + F.immuned.map((a) => HV.AFFIXES[a].icon).join(''));
    if (P.combo > 1) pst.push('🗡 ×' + P.combo);
    if (E.reflectT > 0) est.push('⟲ ' + t('st_reflect'));
    if (E.buffT > 0) est.push('▲ ' + t('st_buff'));
    if (F.enraged) est.push('🔥');
    if (P.dotT > 0) pst.push('☠ ' + t('st_poison'));
    if (P.stunT > 0) pst.push('⛓ ' + t('st_stun'));
    if (P.sealT > 0) pst.push('🔒 ' + t('st_seal'));
    $('#bfEst').innerHTML = est.map((x) => `<span class="chip">${x}</span>`).join('');
    $('#bfPst').innerHTML = pst.map((x) => `<span class="chip bad">${x}</span>`).join('');
    $$('.bact').forEach((btn) => {
      const a = btn.dataset.act, cd = P.acd[a], full = HV.COMBAT_ACT[a].cd;
      btn.querySelector('.cdv').style.height = (cd / full) * 100 + '%';
      btn.disabled = F.done || P.stunT > 0 || (a === 'intr' && (!E.cast || E.cast.s.unint));
      btn.classList.toggle('ready', a === 'intr' && !!E.cast && !E.cast.s.unint && cd <= 0);
    });
    $$('.bsk').forEach((x) => {
      const id = x.dataset.sk, cd = P.skCd[id] || 0, full = HV.SKILLS[id].cd * (1 - P.cdr);
      x.querySelector('.cdv').style.height = (cd / full) * 100 + '%';
      x.classList.toggle('sealed', P.sealT > 0);
    });
    if (F.done && !BF.endAt) BF.endAt = performance.now() + 900;
    if (F.done && F.dg && BF.endAt && performance.now() > BF.endAt - 500 && !$('#bfResult').innerHTML) {
      const r = HV.Dungeon.advance(S);
      if (r && r.next) { openBossFight(); return; }
      const o = r.end; saveLocal();
      $('#bfResult').innerHTML = `<div class="trib-res ${o.win ? 'ok' : 'fail'}"><h3>${HV.DUNGEON.icon} ${o.win ? t('dg_win') : t('dg_lose', { f: o.cleared })}</h3>
        ${o.first ? `<p class="gold-t">🏹 ${HV.nm(HV.RELICS.cungthan)} — ${HV.ds(HV.RELICS.cungthan)}</p>` : ''}<p class="eff good-t">${effText(o.res)}</p><button class="btn gold" id="bfClose">${t('ok')}</button></div>`;
      $('#bfClose').onclick = () => { closeModal(); renderTab(); };
      return;
    }
    if (F.done && F.tower && BF.endAt && performance.now() > BF.endAt && !$('#bfResult').innerHTML) {
      const o = HV.Tower.finish(S); saveLocal(); scheduleSubmit(true);
      $('#bfResult').innerHTML = `<div class="trib-res ${o.win ? 'ok' : 'fail'}"><h3>🗼 ${o.win ? t('tw_win', { f: o.floor }) : t('tw_lose', { f: o.floor })}</h3>
        ${o.first ? `<p class="gold-t">☯ +${fmt(o.dq)} ${t('dq')}</p>` : ''}<p class="eff good-t">${o.win ? effText(o.res) : t('eff_injury', { t: fmtTime(60) })}</p>
        <div class="row center-row"><button class="btn ghost" id="bfClose">${t('close')}</button>${o.win ? `<button class="btn gold" id="bfNext">${t('tw_next')} ▲</button>` : ''}</div></div>`;
      $('#bfClose').onclick = () => { closeModal(); renderTab(); };
      if ($('#bfNext')) $('#bfNext').onclick = () => { if (HV.Tower.start(S)) openBossFight(); else { closeModal(); renderTab(); } };
      return;
    }
    if (F.done && F.hell && BF.endAt && performance.now() > BF.endAt && !$('#bfResult').innerHTML) {
      const o = HV.Hell.finish(S); saveLocal();
      $('#bfResult').innerHTML = `<div class="trib-res ${o.win ? 'ok' : 'fail'}"><h3>${HV.HELL.icon} ${o.win ? (o.last ? t('hell_clear') : t('hell_win', { f: o.floor })) : t('hell_lose', { f: o.floor })}</h3>
        <p class="eff good-t">${o.win ? effText(o.res) : t('eff_injury', { t: fmtTime(60) })}</p>${o.win && !o.last ? `<small class="muted">${t('hell_hp', { p: Math.round(S._hell.hpR * 100) })}</small>` : ''}
        <div class="row center-row"><button class="btn ghost" id="bfClose">${o.win && !o.last ? t('hell_leave') : t('close')}</button>${o.win && !o.last ? `<button class="btn gold" id="bfNext">${t('tw_next')} ▼</button>` : ''}</div></div>`;
      $('#bfClose').onclick = async () => { if (S._hell && !(await confirmBox(t('hell_leave_confirm')))) return; HV.Hell.abandon(S); saveLocal(); closeModal(); renderTab(); };
      if ($('#bfNext')) $('#bfNext').onclick = () => { if (HV.Hell.next(S)) openBossFight(); else { closeModal(); renderTab(); } };
      return;
    }
    if (F.done && !F.dg && !F.tower && !F.hell && BF.endAt && performance.now() > BF.endAt && !$('#bfResult').innerHTML) {
      const b = F.boss;
      const out = HV.Combat.finishBoss(S);
      saveLocal();
      const gate = b.tier === 'gate' || b.tier === 'final';
      let html;
      if (out.win) {
        html = `<div class="trib-res ok"><h3>${b.trial ? t('trial_win', { n: HV.nm(b) }) : t('boss_win', { n: HV.nm(b) })}</h3>
          <p>${t('boss_items', { i: HV.lang === 'en' ? b.items.en : b.items.vi })}</p><p class="eff good-t">${effText(out.res)}</p>
          ${b.tier === 'final' ? `<p class="gold-t">${t('ascended')}</p>` : ''}<button class="btn gold" id="bfClose">${t('ok')}</button></div>`;
      } else if (gate) {
        html = `<div class="trib-res fail"><h3>✕ ${t('crippled_title')}</h3><p>${t('crippled_desc', { n: HV.nm(b) })}</p>
          <div class="row center-row"><button class="btn ghost" id="bfClose">${t('close')}</button><button class="btn gold" id="bfReborn">${t('rebirth_now')}</button></div></div>`;
      } else {
        html = `<div class="trib-res fail"><h3>${t('boss_lose', { n: HV.nm(b) })}</h3><p>${t('eff_injury', { t: fmtTime(120) })}</p><button class="btn gold" id="bfClose">${t('ok')}</button></div>`;
      }
      $('#bfResult').innerHTML = html;
      $('#bfClose').onclick = () => { closeModal(); renderTab(); };
      if ($('#bfReborn')) $('#bfReborn').onclick = () => { closeModal(); showCreate('rebirth'); };
    }
  }

  /* ---------- ghi chú phiên bản ---------- */
  function changelogHtml(n) {
    return HV.CHANGELOG.slice(0, n || 99).map((c) => `<div class="cl"><b>v${c.v}</b> <small class="muted">${c.date}</small><ul>${(HV.lang === 'en' ? c.en : c.vi).map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('');
  }
  function openChangelog() {
    modal(`<div class="clm"><h3>📜 ${t('whats_new')} · v${HV.VERSION}</h3>${changelogHtml()}<div class="row end"><button class="btn gold" data-res="1">${t('ok')}</button></div></div>`);
  }

  /* ---------------- TAB: NHÂN VẬT ---------------- */
  function qolCharHtml() {
    const q = S.qol, POT = ['vit', 'str', 'bone', 'agi', 'spi'];
    const cost = HV.QoL.presetCost(S);
    return `<div class="panel qpot"><h3>⚖ ${t('q_potw')}</h3><small class="muted">${t('q_potw_desc')}</small>
      <div class="potw">${POT.map((k) => `<label><span>${HV.nm(HV.POINTS[k])}</span><input type="number" min="0" max="20" class="input xs" data-potw="${k}" value="${q.potW[k] || 0}"></label>`).join('')}</div></div>
      <div class="panel qpre"><h3>📋 ${t('q_presets')}</h3><small class="muted">${t('q_presets_desc')} ${cost ? '· 💎 ' + fmt(cost) : '· ' + t('free')}</small>
      ${q.presets.map((p, i) => `<div class="row between preset"><span>${i + 1}. ${p ? `<b>${esc(p.name)}</b> <small class="muted">${HV.PATH_IDS.filter((id) => p.pts[id]).map((id) => HV.PATHS[id].icon + p.pts[id]).join(' ')}</small>` : `<small class="muted">${t('q_empty')}</small>`}</span>
        <span><button class="btn ghost xs" data-psave="${i}">💾 ${t('q_save')}</button>${p ? `<button class="btn gold xs" data-papply="${i}" ${S.stones >= cost ? '' : 'disabled'}>${t('q_apply')}</button>` : ''}</span></div>`).join('')}</div>`;
  }
  function viewChar() {
    const c = HV.CLASSES[S.cls];
    const row = (k, ptKey) => `<tr><td>${t(k)}</td><td class="num" data-b="stat:${k}"></td>${ptKey ? `<td class="num pt" data-b="pt:${ptKey}"></td><td><button class="btn xs" data-alloc="${ptKey}" data-n="1" data-dis="hasFree">+1</button><button class="btn xs" data-alloc="${ptKey}" data-n="10" data-dis="hasFree">+10</button></td>` : '<td></td><td></td>'}</tr>`;
    return `
    <section class="char">
      <div class="panel class-box" style="--c:${c.color}"><div class="ci">${c.icon}</div><div><b>${HV.nm(c)}</b>${S.paths.sub ? ` <span class="chip">+ ${HV.PATHS[S.paths.sub].icon} ${HV.nm(HV.PATHS[S.paths.sub])} 50%</span>` : ''}<p class="muted">${HV.lang === 'en' ? c.mEn : c.mVi}</p><small>${elBadge(HV.Combat.playerEl(S))} ${t('wuxing_note')}</small></div></div>
      ${pathsPanelHtml()}
      <div class="panel center"><div class="lbl">${t('roots')}</div>${rootBadges(S.roots)}<div class="root-detail">${rootDetail(S.roots)}</div></div>
      <div class="panel">
        <div class="row between"><div><div class="lbl">${t('power')}</div><div class="power" data-b="power"></div></div><div class="muted right">${fullRealm(S.level)}<br><small>${t('skill_global', { n: C.totalSkillLevels(S), p: (C.totalSkillLevels(S) * 0.01).toFixed(2) }).split('→')[1] || ''}</small></div></div>
        <table class="stats">
          <tr class="head"><th></th><th></th><th>◆</th><th><span class="chip gold">${t('free_pts')}: <b data-b="free"></b></span></th></tr>
          ${row('hp', 'vit')}${row('atk', 'str')}${row('def', 'bone')}${row('spd', 'agi')}${row('spi', 'spi')}
          ${row('crit')}${row('regen')}${row('tribRes')}${row('cdr')}
        </table>
        ${permHtml()}
        ${dqHtml()}
        <div class="row between"><small class="muted">${t('pts_hint')}<br>${Object.values(HV.POINTS).map((p) => HV.nm(p)).join(' · ')}</small><div class="col-btns"><label class="check sm"><input type="checkbox" id="qAutoPot" ${S.qol.autoPot ? 'checked' : ''}> ${t('q_autopot')}</label><button class="btn gold sm" id="autoAlloc" data-dis="hasFree">${t('auto_alloc')}</button><button class="btn ghost xs" id="ptsReset">${t('pts_reset')} · ${C.ptsResetCost(S) ? '💎 ' + fmt(C.ptsResetCost(S)) : t('free')}</button></div></div>
      </div>
      ${qolCharHtml()}
    </section>`;
  }
  function dqHtml() {
    return `<div class="dqbox"><b>☯ ${t('dq')}: ${fmt(S.dq || 0)}</b><small>${t('dq_eff', { c: fmt(C.dqCult(S)), s: C.dqStat(S).toFixed(2) })}</small></div>`;
  }
  function permHtml() {
    const p = HV.Events.permEff(S);
    const keys = Object.keys(p).filter((k) => p[k] > 0);
    const em = HV.Map.locMods(S);
    return `<div class="perm"><div class="lbl">${t('loc_bonus')}</div><small>${t('cult_x')} ×${em.cultX.toFixed(2)} · ${t('stone_x')} ×${(em.stoneX || 1).toFixed(2)}${['atk', 'def', 'spi', 'bt', 'trib'].filter((k) => em[k]).map((k) => ` · ${k === 'trib' ? t('tribRes') : STAT_NAME(k)} +${Math.round(em[k] * 100)}%`).join('')}</small>
      <div class="lbl">${t('perm_title')}</div><small>${keys.length ? keys.map((k) => `${STAT_NAME(k)} +${(p[k] * 100).toFixed(1)}%`).join(' · ') : '—'}</small></div>`;
  }
  /* v1.6: giữ nút để lặp liên tục (tăng tốc dần). fn trả về false để dừng. */
  function holdRepeat(btn, fn) {
    let tm = null, n = 0;
    const stop = () => { if (tm) { clearTimeout(tm); tm = null; } };
    const loop = () => { if (btn.disabled || fn() === false) return stop(); n++; tm = setTimeout(loop, Math.max(25, 160 - n * 12)); };
    btn.onpointerdown = (e) => { if (btn.disabled) return; e.preventDefault(); n = 0; stop(); if (fn() === false) return; tm = setTimeout(loop, 380); };
    ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach((ev) => btn.addEventListener(ev, stop));
    btn.onclick = (e) => { if (e.detail === 0) fn(); }; // bàn phím (Enter/Space)
    btn.oncontextmenu = (e) => e.preventDefault();
  }
  /* ---------- Đạo Lộ ---------- */
  const pathResetCost = () => (S.pathFreeReset ? 0 : Math.ceil(C.stoneRate(S) * 600));
  function pathsPanelHtml() {
    const Pa = HV.Paths;
    const rows = HV.PATH_IDS.map((id) => {
      const D = HV.PATHS[id], n = Pa.pts(S, id), role = S.paths.main === id ? 'main' : S.paths.sub === id ? 'sub' : '';
      const nxt = HV.PATH_UNLOCK.find((u) => u > n);
      const mile = n >= HV.PATH_PERFECT ? t('path_perfect') : n >= HV.PATH_GREAT ? t('path_great') : n >= HV.PATH_SMALL ? t('path_small') : nxt ? t('path_next', { n: nxt }) : t('path_small_at', { n: HV.PATH_SMALL });
      return `<div class="prow ${role}" style="--c:${D.color}">
        <div class="pi">${D.icon}</div>
        <div class="pn"><b>${HV.nm(D)}</b> ${role ? `<span class="chip ${role === 'main' ? 'gold' : ''}">${t(role === 'main' ? 'path_main' : 'path_sub')}</span>` : ''}<small>${n} ${t('path_pts')} · ${mile}</small></div>
        <div class="pa">
          <button class="btn xs" data-padd="${id}" data-n="1" ${Pa.free(S) ? '' : 'disabled'}>+1</button><button class="btn xs" data-padd="${id}" data-n="5" ${Pa.free(S) ? '' : 'disabled'}>+5</button>
          ${role !== 'main' ? `<button class="btn xs gold" data-pmain="${id}">${t('path_set_main')}</button>` : ''}
          ${role === 'sub' ? `<button class="btn xs" data-psub="">${t('path_unset')}</button>` : role !== 'main' ? `<button class="btn xs" data-psub="${id}">${t('path_set_sub')}</button>` : ''}
        </div></div>`;
    }).join('');
    let extra = '';
    if (Pa.eff(S, 'phap')) extra += `<div class="lbl">🔥 ${t('phap_el')}</div><div class="elpick">${Object.keys(HV.WUXING).map((e) => `<button data-pel="${e}" class="${S.phapEl === e ? 'on' : ''}" style="--c:${HV.WUXING[e].color}">${HV.nm(HV.WUXING[e])}<small>${t('st_' + e)}</small></button>`).join('')}</div>`;
    if (Pa.eff(S, 'phu')) {
      const slots = Pa.formSlots(S);
      extra += `<div class="lbl">☯ ${t('formations', { n: slots })}</div><div class="formpick">${HV.FORMATION_IDS.map((f) => { const F = HV.FORMATIONS[f]; const on = (S.formation || []).indexOf(f); return `<button data-form="${f}" class="${on >= 0 && on < slots ? 'on' : ''}"><b>${F.icon} ${HV.nm(F)}</b><small>${(HV.lang === 'en' ? F.dEn : F.dVi).replace('{a}', f === 'khonlong' ? F.v : Math.round(F.v * 100))}</small></button>`; }).join('')}</div>`;
    }
    if (Pa.eff(S, 'ngu')) { const pt = Pa.pet(S); extra += `<div class="lbl">🐾 ${t('pet')}</div><p>${pt.icon} <b>${HV.nm(pt)}</b> <small class="muted">${t('pet_evo')}</small></p>`; }
    const relics = Object.keys(S.relics || {}).filter((k) => S.relics[k] && HV.RELICS[k]);
    if (relics.length) extra += `<div class="lbl">${t('relics')}</div>${relics.map((k) => `<p>${HV.RELICS[k].icon} <b>${HV.nm(HV.RELICS[k])}</b> <small class="muted">${HV.ds(HV.RELICS[k])}</small></p>`).join('')}`;
    const cost = pathResetCost();
    return `<div class="panel paths">
      <div class="row between"><h3>🧭 ${t('paths_title')}</h3><span class="chip gold">${t('path_free')}: ${Pa.free(S)} / ${Pa.total(S)}</span></div>
      <small class="muted">${t('paths_hint')}</small>
      ${rows}
      <div class="row between"><small class="muted">${t('path_milestones')}</small><button class="btn ghost xs" id="pReset">${t('path_reset')} ${cost ? '· 💎 ' + fmt(cost) : '· ' + t('free')}</button></div>
      ${extra}
    </div>`;
  }
  function wireChar() {
    $('#view').onclick = (e) => {
      const Pa = HV.Paths; let ch = false;
      const a = e.target.closest('[data-padd]'); if (a && !a.disabled) { Pa.add(S, a.dataset.padd, +a.dataset.n); ch = true; }
      const m = e.target.closest('[data-pmain]'); if (m) { Pa.setMain(S, m.dataset.pmain); ch = true; }
      const sb = e.target.closest('[data-psub]'); if (sb) { Pa.setSub(S, sb.dataset.psub || null); ch = true; }
      const el = e.target.closest('[data-pel]'); if (el) { S.phapEl = el.dataset.pel; ch = true; }
      const fm = e.target.closest('[data-form]');
      if (fm) {
        const f = fm.dataset.form, slots = Pa.formSlots(S);
        let list = (S.formation || []).slice(0, slots).filter((x) => x !== f);
        if (list.length === (S.formation || []).slice(0, slots).length) { list.unshift(f); list = list.slice(0, slots); }
        S.formation = list; ch = true;
      }
      if (e.target.closest('#pReset')) {
        const c = pathResetCost();
        if (S.stones >= c) { S.stones -= c; Pa.reset(S); S.pathFreeReset = false; ch = true; } else toast(t('not_enough'), 'warn');
      }
      if (ch) { C.ensureSkills(S); saveLocal(); renderShell(); }
    };
    $$('[data-alloc]').forEach((b) => holdRepeat(b, () => { const n = C.allocate(S, b.dataset.alloc, +b.dataset.n); refresh(); return n !== 0 && S.free > 0; }));
    $('#autoAlloc').onclick = () => { if (S.qol.autoPot) HV.QoL.allocW(S, S.qol.potW); else C.autoAllocate(S); refresh(); };
    $('#qAutoPot').onchange = (e) => { S.qol.autoPot = e.target.checked; saveLocal(); refresh(); };
    $$('[data-potw]').forEach((inp) => (inp.onchange = () => { S.qol.potW[inp.dataset.potw] = Math.max(0, Math.min(20, +inp.value || 0)); saveLocal(); }));
    $$('[data-psave]').forEach((b) => (b.onclick = async () => { const i = +b.dataset.psave; if (S.qol.presets[i] && !(await confirmBox(t('q_overwrite')))) return; HV.QoL.savePreset(S, i); saveLocal(); toast(t('q_saved'), 'good'); renderTab(); }));
    $$('[data-papply]').forEach((b) => (b.onclick = async () => { if (!(await confirmBox(t('q_apply_confirm')))) return; if (HV.QoL.applyPreset(S, +b.dataset.papply)) { saveLocal(); toast(t('q_applied'), 'gold'); } else toast(t('not_enough'), 'warn'); renderTab(); }));
    $('#ptsReset').onclick = async (e) => { e.stopPropagation(); if (!(await confirmBox(t('pts_reset_confirm')))) return; if (C.resetPoints(S)) { saveLocal(); renderTab(); } else toast(t('not_enough'), 'warn'); };
  }

  /* ---------------- TAB: CÔNG PHÁP ---------------- */
  function skillCard(id) {
    const sk = HV.SKILLS[id];
    const learned = C.skillLvl(S, id) > 0;
    const cc = HV.PATHS[sk.path] || HV.CLASSES[sk.cls];
    const idx = cc.skills ? cc.skills.indexOf(id) : -1;
    return `<div class="skill ${learned ? '' : 'locked'}" style="--c:${cc.color}">
      <div class="row between"><b>${HV.nm(sk)}</b><span class="lv" data-b="skl:${id}"></span></div>
      <div class="tags"><span class="tag">${sk.type === 'passive' ? t('passive') : t('active')}</span>${sk.cd ? `<span class="tag">${t('cd')} ${sk.cd}s</span>` : ''}<span class="tag" style="color:${cc.color}">${cc.icon} ${HV.nm(cc).split('·')[0]}</span></div>
      <p data-b="skdesc:${id}"></p>
      ${learned ? `${sk.type === 'passive' ? `<div class="bar thin"><div class="fill" data-w="skxpw:${id}"></div><span data-b="skxp:${id}"></span></div>` : ''}
      <div class="row end"><small class="muted">💎 <span data-b="skcost:${id}"></span></small><button class="btn xs jade" data-train="${id}" data-n="1" data-dis="cantrain:${id}">${t('train')}</button><button class="btn xs" data-train="${id}" data-n="10" data-dis="cantrain:${id}">${t('train10')}</button></div>`
        : `<small class="muted">${idx >= 0 ? t('unlock_at', { n: HV.PATH_UNLOCK[idx], p: HV.nm(cc) }) : t('not_learned')}</small>`}
    </div>`;
  }
  function viewSkill() {
    const main = HV.PATHS[S.paths.main].skills, sub = S.paths.sub ? HV.PATHS[S.paths.sub].skills : [];
    const others = HV.SKILL_IDS.filter((id) => !main.includes(id) && !sub.includes(id));
    return `<section class="skills">
      <div class="panel"><b data-b="skglobal"></b><p class="muted">${t('skill_keep')}</p></div>
      <h3>${HV.PATHS[S.paths.main].icon} ${t('path_main')}: ${HV.nm(HV.PATHS[S.paths.main])}</h3><div class="grid">${main.map(skillCard).join('')}</div>
      ${sub.length ? `<h3>${HV.PATHS[S.paths.sub].icon} ${t('path_sub')}: ${HV.nm(HV.PATHS[S.paths.sub])} <small class="muted">${t('sub_note')}</small></h3><div class="grid">${sub.map(skillCard).join('')}</div>` : ''}
      <h3>${t('other_class')}</h3><div class="grid">${others.map(skillCard).join('')}</div>
    </section>`;
  }
  function wireSkill() {
    $$('[data-train]').forEach((b) => holdRepeat(b, () => { const ok = C.trainSkill(S, b.dataset.train, +b.dataset.n); if (!ok) toast(t('not_enough'), 'warn'); refresh(); return !!ok; }));
  }

  /* ---------------- TAB: ĐAN CÁC ---------------- */
  function pctMods(m) {
    const L = { atk: t('atk'), hp: t('hp'), def: t('def'), spi: t('spi'), spd: t('spd'), stones: t('stones'), crit: t('crit'), bt: t('eq_bt'), cult: t('eq_cult'), trib: t('eq_trib') };
    return Object.keys(m).map((k) => `${L[k] || k} ${m[k] >= 0 ? '+' : ''}${(m[k] * 100).toFixed(m[k] * 100 % 1 ? 1 : 0)}%`).join(' · ');
  }
  function forgeHtml() {
    const E = HV.Equip, lang = HV.lang;
    const mats = HV.MAT_IDS.map((k) => `<span class="chip mat" title="${esc(HV.ds(HV.MATS[k]))}">${HV.MATS[k].icon} ${HV.nm(HV.MATS[k])} <b>${fmt(S.mats[k] || 0)}</b></span>`).join('');
    const slots = HV.EQ_SLOT_IDS.map((k) => {
      const SL = HV.EQ_SLOTS[k], it = S.equip[k], ti = E.tierInfo(it), c = E.nextCost(S, k);
      const col = ti ? ti.color : 'var(--muted)';
      const cur = it.g ? pctMods(E.slotMods(k, it)) : t('eq_none', { s: lang === 'en' ? SL.mainEn : SL.mainVi });
      let nx = '';
      if (!c) nx = `<p class="gold-t">✦ ${t('eq_max')}</p>`;
      else {
        const nit = { g: c.g, ma: it.ma };
        const costs = Object.keys(c.mats).map((m) => `<span class="${(S.mats[m] || 0) >= c.mats[m] ? '' : 'bad-t'}">${HV.MATS[m].icon} ${fmt(S.mats[m] || 0)}/${fmt(c.mats[m])}</span>`).join(' ');
        const kn = E.known(S, c.g);
        nx = `<div class="eq-next"><small>▲ <b style="color:${kn ? E.tierInfo(nit).color : 'var(--muted)'}">${kn ? E.gradeLabel(c.g, it.ma, lang) : '？？？'}</b>${c.tierUp ? ` <span class="chip gold">${t('eq_tierup')}</span>` : ''}</small>
          <small class="muted">${kn ? pctMods(E.slotMods(k, nit)) : t('eq_hidden')}</small>
          <small>${costs} · <span class="${S.stones >= c.stones ? '' : 'bad-t'}">💎 ${fmt(c.stones)}</span></small>
          <small>${t('eq_chance', { p: Math.round(c.ch * 100) })}${it.fail ? ` · <span class="jade-t inl">${t('eq_pity', { n: it.fail })}</span>` : ''}</small>
          ${c.realmOk ? '' : `<small class="bad-t">🔒 ${reqText(c.realm)}</small>`}</div>`;
      }
      const maSw = it.g === 0 && k ? `<div class="seg eqma"><button data-eqma="${k}" data-v="0" class="${!it.ma ? 'on' : ''}">☯ ${HV.nm(HV.EQ_TIERS.linh)}</button><button data-eqma="${k}" data-v="1" class="${it.ma ? 'on' : ''}">😈 ${HV.nm(HV.EQ_TIERS.linh.ma)}</button></div><small class="muted">${t('eq_ma_desc')}</small>` : '';
      const glyph = k === 'pb' ? `<small class="${E.glyphPower(S) ? 'gold-t' : 'muted'}">✦ ${t('eq_glyph')}: ${E.glyphPower(S) ? (HV.lang === 'en' ? HV.DAO_GLYPH[S.paths.main].en : HV.DAO_GLYPH[S.paths.main].vi) + ' ×' + E.glyphPower(S) : t('eq_glyph_lock')}</small>` : '';
      return `<div class="eqslot" style="--c:${col}"><div class="eq-ic">${SL.icon}</div><div class="eq-b">
        <b style="color:${col}">${E.itemName(k, it, lang)}</b><small>${HV.nm(SL)} · ${E.gradeLabel(it.g, it.ma, lang)}</small>
        <small class="good-t">${cur}</small>${glyph}${maSw}${nx}</div>
        <div class="eq-a">${c ? `<button class="btn gold sm" data-forge="${k}" data-dis="forge:${k}">⚒ ${t('eq_forge')}</button><button class="btn sm" data-forgeloop="${k}" data-mode="one" data-dis="forge:${k}">⚒↻ ${t('q_forge_one')}</button><button class="btn ghost xs" data-forgeloop="${k}" data-mode="max" data-dis="forge:${k}">⚒∞ ${t('q_forge_max')}</button>` : ''}</div></div>`;
    }).join('');
    return `<div class="panel forge"><div class="row between"><h3>⚒ ${t('eq_title')}</h3></div><small class="muted">${t('eq_desc')}</small>
      <div class="mats">${mats}</div>${slots}</div>`;
  }
  function kbName(k) { return S.kb.own[k.id] ? HV.nm(k) : '？？？'; }
  function kbRar(r) { const R = HV.KB_RARITY[r]; return `<span class="kbr ${R.rainbow ? 'rainbow' : ''}" style="--c:${R.color}">${HV.nm(R)}</span>`; }
  function kbCard(k, eqd) {
    const n = S.kb.own[k.id] || 0, R = HV.KB_RARITY[k.r];
    if (!n) return `<div class="kbc unk" style="--c:${R.color}"><div class="kbi">？</div><small>${k.r >= 4 ? '？？？' : kbRar(k.r)}</small></div>`;
    return `<div class="kbc ${eqd ? 'eqd' : ''} ${R.rainbow ? 'rainbow' : ''}" style="--c:${R.color}" data-kb="${k.id}" title="${esc(HV.ds(k))}"><div class="kbi">${k.icon}</div><b>${HV.nm(k)}</b><small>${kbRar(k.r)} ${'★'.repeat(n)}</small>
      <small class="good-t">${pctMods(HV.KyBao.itemMods(k, n))}${k.fx.shield ? ' · ' + t('kb_fx_shield', { p: Math.round(k.fx.shield * HV.KyBao.starMul(n) * 100) }) : ''}${k.fx.dmgMul ? ' · ' + t('kb_fx_dmg', { p: Math.round(k.fx.dmgMul * HV.KyBao.starMul(n) * 100) }) : ''}${k.fx.ls ? ' · ' + t('kb_fx_ls', { p: Math.round(k.fx.ls * HV.KyBao.starMul(n) * 100) }) : ''}</small>
      ${(k.imm || []).length ? `<small class="jade-t">🛡 ${t('kb_immune')}: ${k.imm.map((a) => HV.AFFIXES[a].icon + ' ' + HV.nm(HV.AFFIXES[a])).join(', ')}</small>` : ''}${eqd ? `<span class="chip gold">${t('kb_worn')}</span>` : ''}</div>`;
  }
  function kybaoHtml() {
    const KB = HV.KyBao, eq = KB.equipped(S), own = Object.keys(S.kb.own).length;
    const odds = HV.kbRarityOdds(S);
    return `<div class="panel kbp"><div class="row between"><h3>🏺 ${t('kb_title')}</h3><span class="chip gold">${own} / ${KB.LIST.length}</span></div>
      <small class="muted">${t('kb_desc', { n: KB.slots(S) })}</small>
      <small class="muted">${t('kb_codex', { p: (KB.codexBonus(S) * 100).toFixed(1) })} · ${t('kb_odds')}: ${[1, 2, 3, 4, 5].map((r) => odds[r] > 0 ? `${r >= 4 && !KB.LIST.some((k) => k.r === r && S.kb.own[k.id]) ? '？？？' : kbRar(r)} ${(odds[r] * 100).toFixed(odds[r] < 0.1 ? 1 : 0)}%` : '').filter(Boolean).join(' · ')}</small>
      <div class="lbl">${t('kb_worn')} (${eq.length}/${KB.slots(S)})</div><div class="kbgrid">${eq.length ? eq.map((id) => kbCard(HV.KYBAO[id], true)).join('') : `<p class="muted">${t('kb_none')}</p>`}</div>
      <div class="lbl">${t('kb_codex_t')}</div><div class="kbgrid">${KB.LIST.filter((k) => !eq.includes(k.id)).sort((a, b) => (S.kb.own[b.id] ? 1 : 0) - (S.kb.own[a.id] ? 1 : 0) || b.r - a.r).map((k) => kbCard(k, false)).join('')}</div></div>`;
  }
  const kbQueue = [];
  function kbReveal(d) { kbQueue.push(Object.assign({ kind: 'kb' }, d)); if (kbQueue.length === 1) kbShow(); }
  function mtReveal(d) { kbQueue.push(Object.assign({ kind: 'mt' }, d)); if (kbQueue.length === 1) kbShow(); }
  function kbShow() {
    const d = kbQueue[0]; if (!d) return;
    const el = document.createElement('div');
    let big = false;
    if (d.kind === 'mt') {
      const b = HV.MaThu.byId(S, d.id); if (!b) { kbQueue.shift(); return kbShow(); }
      const R = HV.MT_RARITY[b.r], sp = HV.MT_SPECIES[b.sp] || {};
      el.className = 'kbreveal mt r' + Math.min(5, b.r) + (b.sh ? ' shiny' : '') + (b.vr ? ' virus' : '');
      el.style.setProperty('--c', b.vr ? '#a3ff3d' : b.sh ? '#fff27a' : R.color);
      el.innerHTML = `<div class="kbr-in"><small>${b.vr ? t('mt_virus_new') : b.sh ? t('mt_shiny_new') : t('mt_hatch_new')}</small><div class="kbr-ic">${mtPortrait(b, 150)}</div>
        <h2>${HV.nm(sp)}</h2><div><span class="kbr" style="--c:${R.color}">${HV.nm(R)}</span></div>
        <p>${b.tr.map((x) => HV.MT_TRAITS[x].icon + ' ' + HV.nm(HV.MT_TRAITS[x])).join(' · ')}</p><button class="btn gold">${t('ok')}</button></div>`;
      big = b.r >= 4 || b.sh || b.vr;
    } else {
      const k = HV.KYBAO[d.id], R = HV.KB_RARITY[k.r];
      el.className = 'kbreveal r' + k.r + (R.rainbow ? ' rainbow' : '');
      el.style.setProperty('--c', R.color);
      el.innerHTML = `<div class="kbr-in"><small>${d.maxed ? t('kb_maxed', { n: d.dh }) : d.dup ? t('kb_dup') : t('kb_new')}</small><div class="kbr-ic">${k.icon}</div>
        <h2>${HV.nm(k)}</h2><div>${kbRar(k.r)} ${d.stars ? '★'.repeat(d.stars) : ''}</div><p class="muted">${HV.ds(k)}</p><button class="btn gold">${t('ok')}</button></div>`;
      big = k.r >= 3;
    }
    document.body.appendChild(el);
    el.querySelector('button').onclick = () => { el.remove(); kbQueue.shift(); if (kbQueue.length) setTimeout(kbShow, 150); else if (tab === 'shop' || tab === 'beast') renderTab(); };
    if (big) AU.pulses && AU.pulses.push({ t: 0, d: 1.5 });
  }

  /* ---------------- TAB: MA THÚ (v1.8) ---------------- */
  let mtSel = null, mtMate = null;
  // v1.9: chân dung Ma Thú (SVG) — tiến hóa theo cấp bậc: sừng → cánh → vương miện → hào quang → lửa thần → tinh cầu
  const EL_COL = { hoa: ['#ff8a3d', '#6a1a08'], thuy: ['#5cc6ff', '#08304f'], moc: ['#5ee08a', '#0d3a1c'], kim: ['#ffe27a', '#4a3a08'], tho: ['#d6a060', '#3a2410'], null: ['#c9a0ff', '#24103f'] };
  let pid = 0;
  function mtPortrait(b, size) {
    size = size || 64;
    const sp = HV.MT_SPECIES[b.sp] || {}, R = HV.MT_RARITY[b.r], t = MT().tierOfG(b.g), id = 'mp' + (++pid);
    const [c1, c0] = EL_COL[sp.el] || EL_COL.null, rc = R.color;
    const spec = sp.boss ? (String(sp.id).startsWith('yt_') ? 2 : 1) : 0;
    let g = `<defs><radialGradient id="${id}b" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="${c1}" stop-opacity=".55"/><stop offset="1" stop-color="${c0}"/></radialGradient>
      ${b.sh ? `<linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff27a"/><stop offset=".33" stop-color="#ff9ad5"/><stop offset=".66" stop-color="#8ff0ff"/><stop offset="1" stop-color="#fff27a"/></linearGradient>` : ''}
      ${b.vr ? `<filter id="${id}v"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.5"/></filter>` : ''}</defs>`;
    if (t >= 9) g += `<g class="mpspin"><path d="${Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, r0 = i % 2 ? 44 : 49; return (i ? 'L' : 'M') + (50 + r0 * Math.cos(a)).toFixed(1) + ' ' + (50 + r0 * Math.sin(a)).toFixed(1); }).join(' ')}Z" fill="${c1}" opacity=".35"/></g>`;
    if (spec) g += `<path d="${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + 0.39, r0 = i % 2 ? 40 : 47; return (i ? 'L' : 'M') + (50 + r0 * Math.cos(a)).toFixed(1) + ' ' + (50 + r0 * Math.sin(a)).toFixed(1); }).join(' ')}Z" fill="none" stroke="${spec === 2 ? '#ff3df0' : '#ffd76a'}" stroke-width="1.6" opacity=".8"/>`;
    g += `<circle cx="50" cy="52" r="36" fill="url(#${id}b)"/>`;
    if (t >= 3) g += `<path d="M14 52 C 2 34, 6 22, 22 30 C 18 38, 20 44, 24 50 Z M86 52 C 98 34, 94 22, 78 30 C 82 38, 80 44, 76 50 Z" fill="${c1}" opacity=".75"/>`; // cánh
    if (t >= 1) g += `<path d="M34 22 L 30 8 L 40 19 Z M66 22 L 70 8 L 60 19 Z" fill="${t >= 5 ? '#ffd76a' : '#e8e2d4'}"/>`; // sừng
    if (t >= 5) g += `<path d="M36 18 L 40 8 L 45 15 L 50 5 L 55 15 L 60 8 L 64 18 Z" fill="#ffd76a" stroke="#a8781a" stroke-width=".8"/>`; // vương miện
    if (t >= 7) g += `<ellipse cx="50" cy="8" rx="17" ry="4" fill="none" stroke="#fff5c0" stroke-width="2" class="mphalo"/>`; // hào quang
    g += `<circle cx="50" cy="52" r="37" fill="none" stroke="${b.sh ? `url(#${id}s)` : rc}" stroke-width="${1.5 + b.r * 0.5}"/>`;
    if (b.r >= 5) g += `<circle cx="50" cy="52" r="42" fill="none" stroke="${rc}" stroke-width="1" stroke-dasharray="3 4" class="mpspin"/>`;
    const art = HV.MT_ART && HV.MT_ART[b.sp];
    g += art ? `<g transform="translate(8 9) scale(.84)" ${b.vr ? `filter="url(#${id}v)"` : ''}>${art}</g>` : `<text x="50" y="${52 + 13}" text-anchor="middle" font-size="36" ${b.vr ? `filter="url(#${id}v)"` : ''}>${sp.icon || '🐾'}</text>`;
    if (t >= 10) g += `<g class="mpspin">${[0, 1, 2].map((i) => `<circle cx="${50 + 44 * Math.cos(i * 2.09)}" cy="${52 + 44 * Math.sin(i * 2.09)}" r="3.5" fill="${['#ff6a5a', '#5cb6f0', '#ffd76a'][i]}"/>`).join('')}</g>`;
    if (b.sh) g += `<text x="80" y="24" font-size="14" class="mptw">✨</text><text x="16" y="86" font-size="10" class="mptw d2">✨</text>`;
    if (b.vr) g += [[20, 30], [82, 70], [74, 22], [26, 78], [50, 92]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${2 + (i % 2)}" fill="#a3ff3d" class="mptw d${i % 3}"/>`).join('');
    return `<svg class="mtp ${b.sh ? 'shiny' : ''} ${b.vr ? 'virus' : ''}" width="${size}" height="${size}" viewBox="0 0 100 100">${g}</svg>`;
  }
  const MT = () => HV.MaThu;
  function mtRar(r) { const R = HV.MT_RARITY[r]; return MT().rarityKnown(S, r) ? `<span class="kbr" style="--c:${R.color}">${HV.nm(R)}</span>` : '<span class="kbr" style="--c:#888">？？？</span>'; }
  function mtName(b) { return (b.sh ? '✨ ' : '') + (b.vr ? '🦠 ' : '') + (MT().tierKnown(S, b.g) ? MT().formName(b, HV.lang) : HV.nm(HV.MT_SPECIES[b.sp] || {})); }
  function mtCard(b) {
    const sp = HV.MT_SPECIES[b.sp] || {}, R = HV.MT_RARITY[b.r], dis = MT().disobey(S, b), act = S.mt.act.includes(b.id);
    return `<div class="mtc ${act ? 'act' : ''} ${b.sh ? 'shiny' : ''} ${b.vr ? 'virus' : ''} ${mtSel === b.id ? 'sel' : ''}" style="--c:${R.color}" data-mt="${b.id}">
      <div class="kbi">${mtPortrait(b, 64)}</div><b>${mtName(b)}</b><small>${mtRar(b.r)}${b.lock ? ' 🔒' : ''}</small><small>${MT().gradeLabel(b.g, HV.lang)}</small>
      ${dis ? `<small class="bad-t">⚠ ${t('mt_disobey', { p: Math.round(dis * 100) })}</small>` : ''}${act ? `<span class="chip gold">${t('mt_active')}</span>` : ''}${S.mt.mount === b.id ? `<span class="chip jade">🐎 ${t('mt_mounted')}</span>` : ''}</div>`;
  }
  function mtDetail(b) {
    if (!b) return `<p class="muted">${t('mt_pick')}</p>`;
    const M = MT(), sp = HV.MT_SPECIES[b.sp] || {}, need = M.xpNeed(b.g), wall = M.atWall(b) && b.xp >= need, dis = M.disobey(S, b);
    const bc = M.bloodCost(M.tierOfG(b.g) + 1);
    const pw = (M.power(b) * 0.08 * 100).toFixed(0);
    const sk = M.skillTier(b), skn = HV.MT_SKILL[sp.el] || HV.MT_SKILL.null;
    const mates = S.mt.list.filter((x) => x.id !== b.id && x.g >= M.BREED_G);
    const mate = mates.find((x) => x.id === mtMate) || mates[0];
    const bl = Math.max(M.breedLeft(b), mate ? M.breedLeft(mate) : 0);
    return `<div class="mtd"><div class="row"><div class="kbi big">${mtPortrait(b, 110)}</div><div><h3>${mtName(b)}</h3><small>${mtRar(b.r)} · ${elBadge(sp.el)} · ${HV.nm(HV.Map.region(sp.region) || {})}</small>
      <small>${M.gradeLabel(b.g, HV.lang)} (${b.g}/${HV.MT_MAXG})</small></div></div>
      <div class="bar"><i style="width:${Math.min(100, (b.xp / need) * 100)}%"></i></div><small class="muted mtxp">${b.g >= HV.MT_MAXG ? t('eq_max') : t('mt_xp', { a: fmt(b.xp), b: fmt(need) })} · 🟣 ${fmt(S.mats.yd || 0)}</small>
      <small>${t('mt_power', { p: pw })} · ${t('mt_eff', { g: M.effG(b), c: M.ctrlCap(S) })}</small>
      ${dis ? `<small class="bad-t">⚠ ${t('mt_disobey_desc', { p: Math.round(dis * 100) })}</small>` : `<small class="good-t">✓ ${t('mt_obey')}</small>`}
      <small class="muted">🐎 ${t('mt_mount_eff', { p: Math.round((1 + Math.min(0.8, (0.1 + 0.006 * b.g) * Math.sqrt(HV.MT_RARITY[b.r].m) * (b.sh ? 1.2 : 1))) * 100 - 100) })}</small>
      <div class="lbl">${t('mt_traits')}</div>${b.tr.map((x) => { const T = HV.MT_TRAITS[x]; return `<small>${T.icon} <b>${HV.nm(T)}</b> — ${(HV.lang === 'en' ? T.dEn : T.dVi).replace('{v}', M.traitVal(b, x).toFixed(1))}</small>`; }).join('')}
      ${b.vr ? `<small class="jade-t">🦠 ${t('mt_virus_desc')}</small>` : ''}${b.sh ? `<small class="gold-t sm">✨ ${t('mt_shiny_desc')}</small>` : ''}
      <small class="${sk ? 'gold-t sm' : 'muted'}">⚔ ${t('mt_skill')}: ${sk ? (HV.lang === 'en' ? skn[1] : skn[0]) + ' — ' + t(sk === 2 ? 'mt_skill2' : 'mt_skill1') : t('mt_skill_lock')}</small>
      <div class="lbl">💞 ${t('mt_breed')}</div>
      ${b.g < M.BREED_G ? `<small class="muted">${t('mt_breed_need', { g: M.BREED_G })}</small>` : !mates.length ? `<small class="muted">${t('mt_breed_nomate')}</small>` :
        `<div class="row wrap"><select class="input sm" id="mtMate">${mates.map((x) => `<option value="${x.id}" ${mate && x.id === mate.id ? 'selected' : ''}>${esc(mtName(x).replace(/<[^>]+>/g, ''))} · G${x.g}</option>`).join('')}</select>
        <button class="btn jade sm" data-mtbreed="${b.id}" ${M.canBreed(S, b.id, mate.id) ? '' : 'disabled'}>💞 ${bl > 0 ? fmtTime(bl) : '🟣 ' + fmt(M.breedCost(b, mate).yd)}</button></div><small class="muted">${t('mt_breed_desc')}</small>`}
      <div class="row wrap">
        <button class="btn gold sm" data-mtact="${b.id}">${S.mt.act.includes(b.id) ? t('mt_unset') : t('mt_set')}</button>
        <button class="btn sm" data-mtmount="${b.id}">🐎 ${S.mt.mount === b.id ? t('mt_dismount') : t('mt_mount')}</button>
        <button class="btn sm" data-mtfeed="${b.id}" data-n="1" ${wall || b.g >= HV.MT_MAXG || !(S.mats.yd > 0) ? 'disabled' : ''}>🟣 ×1</button>
        <button class="btn sm" data-mtfeed="${b.id}" data-n="10" ${wall || b.g >= HV.MT_MAXG || !(S.mats.yd > 0) ? 'disabled' : ''}>🟣 ×10</button>
        <button class="btn jade sm" data-mtfeedmax="${b.id}" ${wall || b.g >= HV.MT_MAXG || !(S.mats.yd > 0) ? 'disabled' : ''}>🟣 ${t('q_feedmax')}</button>
        <button class="btn ghost sm" data-mtlock="${b.id}">${b.lock ? '🔓' : '🔒'}</button>
        <button class="btn danger sm" data-mtrel="${b.id}" ${b.lock ? 'disabled' : ''}>${t('mt_release')}</button>
      </div>
      ${wall ? `<div class="eq-next"><small>🩸 <b>${t('mt_blood')}</b> → ${M.tierKnown(S, b.g + 1) ? M.gradeLabel(b.g + 1, HV.lang) : '？？？'}</small><small>${Object.keys(bc).map((k) => `<span class="${(S.mats[k] || 0) >= bc[k] ? '' : 'bad-t'}">${HV.MATS[k].icon} ${fmt(S.mats[k] || 0)}/${fmt(bc[k])}</span>`).join(' ')}</small>
        <button class="btn gold sm" data-mtbreak="${b.id}" ${M.canBreak(S, b.id) ? '' : 'disabled'}>${t('mt_blood_btn')}</button></div>` : ''}</div>`;
  }
  function mtIncHtml() {
    const M = MT(), now = Date.now();
    const inc = S.mt.inc.map((x) => { const left = Math.max(0, (x.end - now) / 1000), tot = M.hatchSecs(x.egg); return `<div class="inc"><span>🥚 ${HV.nm(HV.Map.region(x.egg.reg) || {})}${x.egg.sp ? ' ⭐' : ''}</span><div class="bar"><i style="width:${100 - (left / tot) * 100}%"></i></div><small>${fmtTime(left)}</small></div>`; }).join('');
    const empty = Array.from({ length: M.incSlots(S) - S.mt.inc.length }, () => `<div class="inc empty"><span>— ${t('mt_inc_empty')} —</span></div>`).join('');
    return inc + empty;
  }
  /* ---------- v2.1: bảng "Hôm Nay" ---------- */
  function todayHtml() {
    const rows = [], now = Date.now();
    const R = (icon, txt, ok, tabId) => rows.push(`<div class="trow ${ok ? 'ok' : ''}" data-goto="${tabId}"><span>${icon}</span><span>${txt}</span><b>${ok ? '●' : ''}</b></div>`);
    if (HV.Arena && S.mt && S.mt.list.length) { HV.Arena.refreshDay(S); R('⚔', t('today_arena', { n: S.ar.left, m: HV.Arena.DAILY }), S.ar.left > 0, 'beast'); }
    if (HV.Hell && HV.Hell.open(S)) { const cd = HV.Hell.cdLeft(S); R('🔥', cd > 0 ? t('today_hell_cd', { t: fmtTime(cd) }) : t('today_hell_ok'), cd <= 0, 'hunt'); }
    if (HV.QoL && HV.Tower.open(S) && (S.towerBest || 0) > 0) { const cd = HV.QoL.sweepLeft(S); R('🧹', cd > 0 ? t('today_sweep_cd', { t: fmtTime(cd) }) : t('today_sweep_ok'), cd <= 0, 'hunt'); }
    if (HV.YeuTo && HV.YeuTo.open(S)) { const av = HV.YeuTo.LIST.filter((b) => HV.YeuTo.unlocked(S, b) && HV.Combat.respawnLeft(S, b) <= 0).length; R('☠', t('today_yt', { n: av }), av > 0, 'hunt'); }
    if (S.mt) {
      const nx = S.mt.inc.length ? Math.min(...S.mt.inc.map((x) => x.end)) : 0;
      R('🥚', t('today_eggs', { a: S.mt.inc.length, b: HV.MaThu.incSlots(S), c: S.mt.eggs.length }) + (nx ? ' · ' + fmtTime(Math.max(0, (nx - now) / 1000)) : ''), S.mt.inc.length < HV.MaThu.incSlots(S) && S.mt.eggs.length > 0, 'beast');
    }
    if (S.faction && S.fq) { const d = S.fq.list.filter((q) => q.claimed).length, rd = S.fq.list.filter((q) => q.done && !q.claimed).length; R('⚑', t('today_fq', { a: d, b: S.fq.list.length }) + (rd ? ' · ' + t('today_claim', { n: rd }) : ''), rd > 0, 'world'); }
    const gb = HV.Combat.gateBossFor(S);
    if (gb && C.isBottleneck(S) && !S.gates[gb.id]) R('👹', t('today_gate', { n: HV.nm(gb) }), true, 'hunt');
    return rows.join('') || `<small class="muted">${t('today_none')}</small>`;
  }

  /* ---------- Đấu Trường Ma Thú (v2.0) ---------- */
  let arOpps = [], arOnline = null;
  function arenaHtml() {
    const A = HV.Arena; A.refreshDay(S);
    const me = MT().active(S)[0] || A.bestBeast(S), R = A.rankOf(S.ar.rating);
    if (!me) return `<div class="panel arena"><h3>⚔ ${t('ar_title')}</h3><p class="muted">${t('ar_need')}</p></div>`;
    arOpps = A.npcs(S).concat(arOnline || []);
    const myP = A.powerRating(me);
    const row = (o) => { const rp = A.powerRating(o.b), diff = rp - myP; return `<div class="bossrow"><div class="kbi">${mtPortrait(o.b, 46)}</div><div class="bi"><b>${esc(o.owner || '?')}</b><small>${o.npc ? '🤖 NPC' : '🌐 ' + t('ar_player')} · ${esc(MT().formName(o.b, HV.lang))} · G${o.b.g}</small>
      <small class="${diff > 60 ? 'bad-t' : diff < -60 ? 'good-t' : 'gold-s'}">${t('ar_power', { p: rp })}</small></div><div class="ba"><button class="btn gold xs" data-arfight="${o.id}" ${S.ar.left > 0 ? '' : 'disabled'}>${t('ar_fight')}</button></div></div>`; };
    return `<div class="panel arena"><div class="row between"><h3>⚔ ${t('ar_title')}</h3><span class="chip gold">${R.icon} ${HV.nm(R)} · ${S.ar.rating}</span></div>
      <small class="muted">${t('ar_desc', { n: A.DAILY })}</small>
      <small>${t('ar_stat', { w: S.ar.w, l: S.ar.l, left: S.ar.left, n: A.DAILY })} · ${t('ar_mine', { n: esc(MT().formName(me, HV.lang)), p: myP })}</small>
      ${arOpps.map(row).join('')}
      <div class="row center-row"><button class="btn sm" id="arOnline" ${HV.Cloud.enabled() ? '' : 'disabled'}>🌐 ${arOnline ? t('ar_refresh') : t('ar_find')}</button></div></div>`;
  }
  async function arLoadOnline() {
    try { const list = await HV.Cloud.top(50); arOnline = HV.Arena.fromLeaderboard(list, S).slice(0, 8); if (!arOnline.length) toast(t('ar_noone'), 'warn'); }
    catch (e) { toast(t('rank_offline'), 'bad'); arOnline = []; }
    if (tab === 'beast') renderTab();
  }
  function arenaFight(o) {
    const r = HV.Arena.fight(S, o); if (!r) return toast(t('not_enough'), 'warn');
    saveLocal();
    const side = (f, i) => `<div class="arf"><div class="kbi">${mtPortrait(i ? o.b : r.mine, 84)}</div><b>${esc(f.name)}</b><small>${esc(f.owner || '')}</small><div class="bar hp"><i id="arHp${i}" style="width:100%"></i></div><div class="arlog" id="arLog${i}"></div></div>`;
    modal(`<div class="arenafight"><h3>⚔ ${t('ar_title')}</h3><div class="arvs">${side(r.A, 0)}<b class="vs">VS</b>${side(r.B, 1)}</div><div id="arRes"></div></div>`);
    const L = r.res.log, dur = Math.min(9000, Math.max(3000, L.length * 120)), t0 = performance.now();
    let k = 0;
    const tick = () => {
      if (!$('#arRes')) return;
      const p = (performance.now() - t0) / dur, upto = Math.floor(p * L.length);
      for (; k < Math.min(upto, L.length); k++) {
        const e = L[k];
        $('#arHp0').style.width = e.hp[0] * 100 + '%'; $('#arHp1').style.width = e.hp[1] * 100 + '%';
        const tgt = $('#arLog' + (1 - e.i));
        if (tgt) { const sp = document.createElement('span'); sp.className = 'arhit ' + e.k; sp.textContent = (e.k === 'skill' ? '💥 ' : e.k === 'crit' ? '⚡ ' : '-') + fmt(e.d); tgt.appendChild(sp); setTimeout(() => sp.remove(), 900); }
      }
      if (k < L.length) return requestAnimationFrame(tick);
      const R2 = HV.Arena.rankOf(S.ar.rating);
      $('#arRes').innerHTML = `<div class="trib-res ${r.res.win ? 'ok' : 'fail'}"><h3>${r.res.win ? t('ar_win') : t('ar_lose')}</h3><p>${t('ar_delta', { d: (r.delta >= 0 ? '+' : '') + r.delta, r: S.ar.rating })} · 🟣 +${r.yd}</p>
        ${r.gifts.map((g) => `<p class="gold-t">${g.icon} ${t('ar_rankup', { n: HV.nm(g) })}</p>`).join('')}<small class="muted">${HV.nm(R2)}</small><div class="row center-row"><button class="btn gold" id="arClose">${t('close')}</button></div></div>`;
      $('#arClose').onclick = () => { closeModal(); renderTab(); };
    };
    requestAnimationFrame(tick);
  }
  let mtSort = localStorage.getItem('hv_mtSort') || 'r', mtFind = '';
  function herdList() {
    const f = mtFind.trim().toLowerCase();
    let L = S.mt.list.filter((b) => !f || (HV.MaThu.formName(b, HV.lang) + ' ' + HV.nm(HV.MT_SPECIES[b.sp] || {})).toLowerCase().includes(f));
    const cmp = { r: (a, b) => b.r - a.r || b.g - a.g, g: (a, b) => b.g - a.g || b.r - a.r, new: (a, b) => b.id - a.id, sp: (a, b) => String(a.sp).localeCompare(String(b.sp)) || b.r - a.r };
    return L.sort(cmp[mtSort] || cmp.r);
  }
  function viewBeast() {
    const M = MT();
    const eggs = {};
    S.mt.eggs.forEach((e, i) => { const k = e.bred ? 'bred' + i : e.reg + (e.sp ? '*' + e.sp : ''); (eggs[k] = eggs[k] || { e, idx: [] }).idx.push(i); });
    const act = M.active(S);
    return `<section class="beast">
      <div class="panel"><div class="row between"><h3>🐲 ${t('mt_title')}</h3><span class="chip gold">${t('mt_cap', { c: M.ctrlCap(S) })}</span></div>
        <small class="muted">${t('mt_desc', { n: M.actSlots(S) })}</small>
        <small>🟣 ${t('mt_yd')}: <b>${fmt(S.mats.yd || 0)}</b> · ${t('mt_stat', { a: S.mt.stat.hatched, b: S.mt.stat.shiny, c: S.mt.stat.virus })}</small></div>
      ${arenaHtml()}
      <div class="panel"><h3>🐎 ${t('mt_mount_t')}</h3>${M.mount(S) ? `<div class="kbgrid">${mtCard(M.mount(S))}</div><small class="${M.huntSpeed(S) > 1 ? 'good-t' : 'bad-t'}">${M.huntSpeed(S) > 1 ? t('mt_hunt_speed', { p: Math.round((M.huntSpeed(S) - 1) * 100) }) : t('mt_mount_dis')}</small>` : `<p class="muted">${t('mt_mount_none')}</p>`}</div>
      <div class="panel"><h3>${t('mt_active')} (${act.length}/${M.actSlots(S)})</h3><div class="kbgrid">${act.length ? act.map(mtCard).join('') : `<p class="muted">${t('mt_none')}</p>`}</div></div>
      <div class="panel"><h3>🥚 ${t('mt_hatchery')}</h3><div data-h="mtInc"></div>
        <div class="row between wrap"><label class="check sm"><input type="checkbox" id="qAutoHatch" ${S.qol.autoHatch ? 'checked' : ''}> ${t('q_autohatch')}</label><button class="btn jade xs" id="qHatchAll" ${S.mt.eggs.length && S.mt.inc.length < M.incSlots(S) ? '' : 'disabled'}>🥚 ${t('q_hatchall')}</button></div>
        <div class="lbl">${t('mt_eggs', { n: S.mt.eggs.length })}</div>
        ${Object.keys(eggs).length ? Object.values(eggs).map((g) => `<div class="row between egg"><span>🥚 ${HV.nm(HV.Map.region(g.e.reg) || {})}${g.e.bred ? ' 💞 ' + t('mt_egg_bred') : g.e.sp ? ' ⭐ ' + t('mt_egg_special') : ''} ×${g.idx.length}</span><button class="btn gold xs" data-mthatch="${g.idx[0]}" ${S.mt.inc.length >= M.incSlots(S) ? 'disabled' : ''}>${t('mt_hatch')}</button></div>`).join('') : `<p class="muted">${t('mt_no_eggs')}</p>`}</div>
      <div class="panel" id="mtDetail">${mtDetail(M.byId(S, mtSel))}</div>
      <div class="panel"><h3>${t('mt_herd', { n: S.mt.list.length })}</h3>
        <div class="row wrap herdtools"><select class="input sm" id="mtSort">${['r', 'g', 'new', 'sp'].map((k) => `<option value="${k}" ${mtSort === k ? 'selected' : ''}>${t('q_sort_' + k)}</option>`).join('')}</select>
          <input class="input sm" id="mtFind" placeholder="🔍 ${t('q_find')}" value="${esc(mtFind)}">
          <select class="input sm" id="mtRelR">${[1, 2, 3, 4].map((r) => `<option value="${r}">≤ ${HV.nm(HV.MT_RARITY[r])}</option>`).join('')}</select><button class="btn danger xs" id="mtRelBatch">${t('q_release_batch')}</button></div>
        <div class="kbgrid">${herdList().map(mtCard).join('') || `<p class="muted">${t('mt_none')}</p>`}</div></div>
    </section>`;
  }
  function wireBeast() {
    const v = $('#view');
    v.onclick = async (e) => {
      const h = e.target.closest('[data-mthatch]'); if (h && !h.disabled) { MT().startHatch(S, +h.dataset.mthatch); saveLocal(); return renderTab(); }
      const fm = e.target.closest('[data-mtfeedmax]'); if (fm && !fm.disabled) { const n = HV.QoL.feedMax(S, +fm.dataset.mtfeedmax); toast('🟣 −' + fmt(n), 'jade'); saveLocal(); return renderTab(); }
      if (e.target.closest('#qHatchAll')) { HV.QoL.hatchAll(S); saveLocal(); return renderTab(); }
      if (e.target.closest('#mtRelBatch')) { const r = +$('#mtRelR').value, n = S.mt.list.filter((b) => !b.lock && b.r <= r && !S.mt.act.includes(b.id) && S.mt.mount !== b.id).length; if (!n) return toast(t('q_release_none'), 'warn'); if (!(await confirmBox(t('q_release_confirm', { n })))) return; const o = HV.QoL.releaseBatch(S, r); toast(t('q_released', { n: o.n, y: fmt(o.yd) }), 'jade'); saveLocal(); return renderTab(); }
      const mo = e.target.closest('[data-mtmount]'); if (mo) { MT().setMount(S, +mo.dataset.mtmount); saveLocal(); return renderTab(); }
      const af = e.target.closest('[data-arfight]'); if (af && !af.disabled) { const o = arOpps.find((x) => String(x.id) === af.dataset.arfight); if (o) arenaFight(o); return; }
      if (e.target.closest('#arOnline')) { arLoadOnline(); return; }
      const a = e.target.closest('[data-mtact]'); if (a) { MT().setActive(S, +a.dataset.mtact); saveLocal(); return renderTab(); }
      const l = e.target.closest('[data-mtlock]'); if (l) { const b = MT().byId(S, +l.dataset.mtlock); b.lock = !b.lock; saveLocal(); return renderTab(); }
      const r = e.target.closest('[data-mtrel]'); if (r && !r.disabled) { if (!(await confirmBox(t('mt_release_confirm')))) return; const g = MT().release(S, +r.dataset.mtrel); mtSel = null; toast('🟣 +' + fmt(g), 'jade'); saveLocal(); return renderTab(); }
      const bk = e.target.closest('[data-mtbreak]'); if (bk && !bk.disabled) { if (MT().breakBlood(S, +bk.dataset.mtbreak)) toast(t('mt_blood_ok'), 'gold'); saveLocal(); return renderTab(); }
      const br = e.target.closest('[data-mtbreed]'); if (br && !br.disabled) { const m = +$('#mtMate').value; if (MT().breed(S, +br.dataset.mtbreed, m)) toast(t('mt_breed_ok'), 'gold'); saveLocal(); return renderTab(); }
      const c = e.target.closest('[data-mt]'); if (c) { mtSel = +c.dataset.mt; renderTab(); const d = $('#mtDetail'); d && d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    };
    const ms = $('#mtMate'); if (ms) ms.onchange = () => { mtMate = +ms.value; renderTab(); };
    $('#qAutoHatch').onchange = (e) => { S.qol.autoHatch = e.target.checked; saveLocal(); };
    $('#mtSort').onchange = (e) => { mtSort = e.target.value; localStorage.setItem('hv_mtSort', mtSort); renderTab(); };
    const mf = $('#mtFind'); mf.oninput = () => { mtFind = mf.value; const g = mf.closest('.panel').querySelector('.kbgrid'); g.innerHTML = herdList().map(mtCard).join(''); };
    $$('[data-mtfeed]').forEach((btn) => holdRepeat(btn, () => {
      const bst = MT().byId(S, +btn.dataset.mtfeed); if (!bst) return false;
      const g0 = bst.g, n = MT().feed(S, bst.id, +btn.dataset.n);
      if (!n) { renderTab(); return false; }
      if (bst.g !== g0 || MT().atWall(bst)) { setTimeout(renderTab, 0); return false; }
      const need = MT().xpNeed(bst.g); const bar = $('.mtd .bar i'), tx = $('.mtd .mtxp');
      if (bar) bar.style.width = Math.min(100, (bst.xp / need) * 100) + '%';
      if (tx) tx.textContent = t('mt_xp', { a: fmt(bst.xp), b: fmt(need) }) + ' · 🟣 ' + fmt(S.mats.yd);
      return true;
    }));
  }
  function viewShop() {
    return `<section class="shop">
      <div class="panel row between"><span>💎 ${t('stones')}: <b data-b="stones"></b> <small data-b="srate"></small></span></div>
      ${forgeHtml()}${kybaoHtml()}
      ${Object.keys(HV.PILLS).map((id) => {
        const p = HV.PILLS[id];
        return `<div class="panel pill">
          <div class="pi">${p.icon}</div>
          <div class="pb"><b>${HV.nm(p)}</b><p class="muted">${HV.ds(p)}</p><small>${t('owned')}: <b data-b="pown:${id}"></b> · 💎 <span data-b="pcost:${id}"></span></small></div>
          <div class="pa">
            <button class="btn gold sm" data-buy="${id}" data-n="1" data-dis="canbuy:${id}">${t('buy')}</button>
            ${p.max ? '' : `<button class="btn sm" data-buy="${id}" data-n="10" data-dis="canbuy:${id}">${t('buy')} ×10</button>`}
            ${id !== 'phacanh' ? `<button class="btn jade sm" data-use="${id}" data-dis="canuse:${id}">${t('use')}</button>` : ''}
          </div></div>`;
      }).join('')}
    </section>`;
  }
  function wireShop() {
    $$('[data-buy]').forEach((b) => (b.onclick = () => { C.buyPill(S, b.dataset.buy, +b.dataset.n); refresh(); }));
    $$('[data-kb]').forEach((b) => (b.onclick = () => { if (!HV.KyBao.toggle(S, b.dataset.kb)) toast(t('kb_full'), 'warn'); saveLocal(); renderTab(); }));
    $$('[data-eqma]').forEach((b) => (b.onclick = () => { const it = S.equip[b.dataset.eqma]; if (it.g === 0) { it.ma = b.dataset.v === '1'; saveLocal(); renderTab(); } }));
    $$('[data-forgeloop]').forEach((b) => (b.onclick = async () => {
      if (b.dataset.mode === 'max' && !(await confirmBox(t('q_forge_max_confirm')))) return;
      const r = HV.QoL.forgeLoop(S, b.dataset.forgeloop, b.dataset.mode);
      toast(t('q_forged', { n: r.tries, k: r.ok, g: HV.Equip.gradeLabel(r.to, S.equip[b.dataset.forgeloop].ma, HV.lang) }), r.ok ? 'gold' : 'warn');
      saveLocal(); renderTab();
    }));
    $$('[data-forge]').forEach((b) => (b.onclick = () => {
      const r = HV.Equip.forge(S, b.dataset.forge);
      if (!r) return toast(t('not_enough'), 'warn');
      const k = b.dataset.forge;
      toast(r.ok ? t('eq_ok', { n: HV.Equip.itemName(k, S.equip[k], HV.lang), g: HV.Equip.gradeLabel(r.g, S.equip[k].ma, HV.lang) }) : t('eq_fail', { p: Math.round(r.ch * 100) }), r.ok ? 'gold' : 'bad');
      saveLocal(); renderTab();
    }));
    $$('[data-use]').forEach((b) => (b.onclick = () => { C.usePill(S, b.dataset.use); refresh(); }));
  }

  /* ---------------- TAB: BẢN ĐỒ / THẾ GIỚI ---------------- */
  function viewWorld() {
    const seg = ['map', 'phe', 'realms', 'lore'].map((k) => `<button data-seg="${k}" class="${worldSeg === k ? 'on' : ''}">${t('w_' + k)}</button>`).join('');
    let body = '';
    if (worldSeg === 'map') body = viewMap();
    else if (worldSeg === 'phe') body = viewFaction();
    else if (worldSeg === 'realms') body = viewRealms();
    else body = `<div class="panel lore"><h3>${t('world_lore')}</h3>${HV.LORE[HV.lang].map((p) => `<p>${p}</p>`).join('')}</div>`;
    return `<section class="world"><div class="seg">${seg}</div>${body}</section>`;
  }

  /* ---------- Sơn Tinh – Thủy Tinh ---------- */
  function viewFaction() {
    const Fa = HV.Faction, W = HV.World;
    if (!Fa.canJoin(S)) return `<div class="panel center"><h3>⛰ ${t('fac_title')} 🌊</h3><p>${t('fac_lore')}</p><p class="muted">🔒 ${t('req', { r: realmName(HV.FACTION_REALM) })}</p></div>`;
    const tot = W.son + W.thuy, sp = tot ? (W.son / tot) * 100 : 50;
    const ws = Fa.worldState();
    const worldTxt = !HV.Cloud.enabled() ? t('fac_offline') : ws === 'son' ? t('fac_son_lead') : ws === 'thuy' ? t('fac_thuy_lead') : t('fac_even');
    let html = `<div class="panel"><h3>⛰ ${t('fac_title')} 🌊</h3><p class="muted">${t('fac_lore')}</p>
      <div class="warbar"><div class="son" style="width:${sp}%">⛰ ${fmt(W.son)}</div><div class="thuy" style="width:${100 - sp}%">${fmt(W.thuy)} 🌊</div></div>
      <small>${worldTxt}${W.n ? ' · ' + t('fac_players', { n: W.n }) : ''}</small></div>`;
    html += `<div class="facpick">${Object.keys(HV.FACTIONS).map((f) => { const D = HV.FACTIONS[f], me = S.faction === f;
      return `<div class="panel fac ${me ? 'on' : ''}" style="--c:${D.color}"><div class="row between"><b>${D.icon} ${HV.nm(D)}</b>${me ? `<span class="chip gold">${t('fac_yours')}</span>` : `<button class="btn xs gold" data-join="${f}">${S.faction ? t('fac_switch', { n: fmt(Fa.switchCost(S)) }) : t('fac_join')}</button>`}</div><small class="muted">${HV.ds(D)}</small></div>`; }).join('')}</div>`;
    if (!S.faction) return html;
    Fa.rollQuests(S);
    const D = HV.FACTIONS[S.faction], r = S.fRank[S.faction] || 0;
    html += `<div class="panel"><div class="row between"><h3>📜 ${t('fac_quests')}</h3><span class="chip gold">${t('merit')}: ${fmt(S.merit || 0)}</span></div>
      ${S.fq.list.map((q, i) => { const Q = HV.FACTION_QUESTS[q.k]; const txt = (HV.lang === 'en' ? Q.en : Q.vi).replace('{n}', Q.n).replace('{r}', D.regions.map((x) => HV.nm(HV.Map.region(x))).join(', '));
        return `<div class="quest ${q.claimed ? 'done' : ''}"><div><b>${txt}</b><small>${q.p}/${Q.n} · +${Q.merit} ${t('merit')}</small></div>
          ${q.claimed ? '✓' : q.done ? `<button class="btn xs gold" data-claim="${i}">${t('claim')}</button>` : q.k === 'donate' ? `<button class="btn xs" data-donate="1">💎 ${fmt(Fa.donateCost(S))}</button>` : ''}</div>`; }).join('')}
      <small class="muted">${t('fac_bonus')}</small></div>`;
    html += `<div class="panel"><h3>${D.icon} ${HV.lang === 'en' ? D.npcEn : D.npcVi}</h3><p>${t('fac_rank', { r })} — ${Object.keys(D.rank).map((k) => `${STAT_NAME(k)} +${Math.round(D.rank[k] * r * 100)}%`).join(' · ') || '—'}</p>
      <button class="btn gold sm" data-rank="1" ${(S.merit || 0) >= Fa.rankCost(r) ? '' : 'disabled'}>${t('fac_buy_rank', { c: fmt(Fa.rankCost(r)) })}</button></div>`;
    const mb = HV.BOSSES.find((b) => b.tier === 'mythic' && b.faction === S.faction);
    const left = HV.Combat.respawnLeft(S, mb);
    html += `<div class="panel"><h3>⚔ ${t('fac_campaign')}</h3><div class="bossrow">${bossIcon(mb)}<div class="bi"><b>${HV.nm(mb)}</b><small>${HV.ds(mb)}</small><small class="good-t">+${mb.reward.merit} ${t('merit')}${!S.firstKill[mb.id] ? ' · ' + t('first_kill') + ': ' + effPreview(mb.reward) : ''}</small>${left > 0 ? `<small class="muted">${t('respawn', { t: fmtTime(left) })}</small>` : ''}</div>
      <div class="ba"><button class="btn gold xs" data-boss="${mb.id}" ${HV.Combat.bossAvailable(S, mb) ? '' : 'disabled'}>${t('challenge')}</button></div></div></div>`;
    return html;
  }

  function affixChips(list) {
    const imm = HV.affixImmune ? HV.affixImmune(S) : {};
    return (list || []).map((a) => { const A = HV.AFFIXES[a]; return A ? `<span class="chip affix ${imm[a] ? 'immune' : ''}" title="${esc(HV.ds(A))}${imm[a] ? ' · ' + t('kb_immune') : ''}">${A.icon} ${HV.nm(A)}</span>` : ''; }).join('');
  }
  function viewMap() {
    const maps = HV.MAPS;
    let w = mapWorld || HV.Map.mapOf(S.loc);
    const M = maps.find((m) => m.id === w && m.open(S)) || maps[0];
    w = M.id;
    const sel0 = mapSel && HV.Map.mapOf(mapSel) === w ? mapSel : (HV.Map.mapOf(S.loc) === w ? S.loc : M.def);
    const tog = `<div class="seg mapsw">${maps.map((m) => { const op = m.open(S); return `<button data-mw="${m.id}" class="${w === m.id ? 'on' : ''}" ${op ? '' : 'disabled'}>${m.icon} ${HV.nm(m)}${op ? '' : ' 🔒'}</button>`; }).join('')}</div>`;
    const nextLock = maps.find((m) => !m.open(S));
    const hint = nextLock ? `<small class="muted center-block">${t('map_lock', { m: HV.nm(nextLock), r: reqText(nextLock.realm).replace(/^[^:]*:\s*/, '') })}</small>` : '';
    if (w === 1) return tog + hint + viewMap1();
    return `${tog}${hint}<div class="map-wrap">${M.svg(S, sel0)}</div><div id="mapDetail">${regionDetail(sel0)}</div>`;
  }
  function viewMap1() {
    const sel = mapSel || S.loc;
    return `<div class="map-wrap">${HV.Map.svg(S, sel, t)}</div><div id="mapDetail">${regionDetail(sel)}</div>`;
  }
  function reqText(realm) {
    // chỉ lộ tên cảnh giới kế tiếp, còn lại ẩn (tránh spoil)
    return realm <= C.realmOf(S.level) + 1 ? t('req', { r: realmName(realm) }) : t('req_high');
  }
  function regionDetail(id) {
    const r = HV.Map.region(id);
    if (!r) return `<p class="muted center">${t('tap_region')}</p>`;
    const open = HV.Map.regionOpen(S, r);
    if (!open) return `<div class="panel region locked"><h3>🔒 ???</h3><p class="muted">${reqText(r.realm)}</p></div>`;
    const here = S.loc === r.id && !S.spot;
    const match = HV.Map.matches(S, r);
    const spots = HV.SPOTS.filter((sp) => sp.region === r.id);
    return `<div class="panel region">
      <div class="row between"><h3>📍 ${HV.nm(r)}</h3>${here ? `<span class="chip gold">${t('here')}</span>` : `<button class="btn jade sm" data-travel="${r.id}">${t('travel')}</button>`}</div>
      <table class="stats">
        <tr><td>${t('feature')}</td><td class="num">${HV.lang === 'en' ? r.fEn : r.fVi}</td></tr>
        <tr><td>${t('resources')}</td><td class="num">${HV.lang === 'en' ? r.rEn : r.rVi}</td></tr>
        <tr><td>${t('cult_x')}</td><td class="num">×${r.cultX.toFixed(2)}${match ? ` <span class="good-t">(+${match * 15}%)</span>` : ''}</td></tr>
        <tr><td>${t('stone_x')}</td><td class="num">×${r.stoneX.toFixed(2)}</td></tr>
      </table>
      <div class="lbl">${t('affinity')} <small>· ${t('affinity_hint')}</small></div>
      <div class="roots left">${r.el.map((e) => { const R = HV.ROOTS[e]; const m = S.roots.includes(e); return `<span class="root ${m ? 'match' : 'dim'}" style="--c:${R.color}"><b>${R.han}</b>${HV.nm(R)}${m ? ' ✓' : ''}</span>`; }).join('')}</div>
      ${spots.length ? `<div class="lbl">${t('spots')}</div>${spots.map((sp) => {
        const so = HV.Map.spotOpen(S, sp);
        if (!so) return `<div class="spot locked"><span class="si">🔒</span><div><b>???</b><small>${reqText(sp.realm)}</small></div></div>`;
        const sh = S.loc === r.id && S.spot === sp.id;
        return `<div class="spot ${mapSpot === sp.id ? 'sel' : ''}"><span class="si">${sp.icon}</span><div><b>${HV.nm(sp)}</b><small>${HV.ds(sp)}</small><small class="good-t">${HV.lang === 'en' ? sp.bEn : sp.bVi}</small></div>${sh ? `<span class="chip gold">${t('here')}</span>` : `<button class="btn jade xs" data-travel="${r.id}" data-tspot="${sp.id}">${t('travel')}</button>`}</div>`;
      }).join('')}` : ''}
    </div>`;
  }

  function viewRealms() {
    // Ẩn spoiler: chỉ hiện các cảnh giới đã qua, hiện tại và 1 cảnh giới kế tiếp
    const cur = C.realmOf(S.level);
    const reveal = cur + 1;
    let html = '';
    HV.TIERS.forEach((tier, ti) => {
      const tierShown = HV.REALMS.some((r, ri) => r.tier === ti && ri <= reveal);
      if (!tierShown) { html += `<div class="tier-block hidden-tier"><div class="tier-h"><b>${ti}. ???</b><small>${t('hidden_tier')}</small></div></div>`; return; }
      html += `<div class="tier-block"><div class="tier-h"><b>${ti}. ${HV.nm(tier)} <small class="tn">${t('tier_n', { n: tier.n })}</small></b><small>${HV.lang === 'en' ? tier.subEn : tier.subVi}</small></div>`;
      HV.REALMS.forEach((r, ri) => {
        if (r.tier !== ti) return;
        if (ri > reveal) {
          if (r.endless && ri > reveal + 2) return;
          html += `<div class="realm-row lock"><span class="idx">${ri + 1}</span><span class="han">？？</span><div class="rb"><b>???</b><small>${t('hidden_desc')}</small></div><span class="mark"></span></div>`;
          return;
        }
        const st = ri < cur ? 'done' : ri === cur ? 'cur' : 'lock';
        const trib = HV.TRIB_REALMS.includes(ri);
        const unl = HV.UNLOCKS.filter((u) => u.realm === ri);
        html += `<div class="realm-row ${st}">
          <span class="idx">${ri + 1}</span><span class="han">${r.han}</span>
          <div class="rb"><b>${HV.nm(r)}</b>${st === 'cur' ? ` <span class="chip gold">${t('you_here')}</span>` : ''}<small>${HV.ds(r)}</small>
          ${unl.length && ri <= cur ? `<small class="unl">🔓 ${unl.map((u) => HV.nm(u)).join(' · ')}</small>` : ''}</div>
          <span class="mark ${trib ? 'trib' : ''}">${ri === 0 ? '' : trib ? '⚡ ' + t('trib_mark') : '✦ ' + t('tam_mark')}</span>
        </div>`;
      });
      html += `</div>`;
    });
    return html;
  }

  function wireWorld() {
    $$('.seg button').forEach((b) => (b.onclick = () => { worldSeg = b.dataset.seg; if (worldSeg === 'phe') HV.Faction.refreshWorld(true).then(() => tab === 'world' && worldSeg === 'phe' && renderTab()); renderTab(); }));
    if (worldSeg === 'phe') {
      $('#view').onclick = async (e) => {
        const Fa = HV.Faction;
        const j = e.target.closest('[data-join]');
        if (j) { if (!S.faction || (await confirmBox(t('fac_switch_confirm', { n: fmt(Fa.switchCost(S)) })))) { Fa.join(S, j.dataset.join); saveLocal(); renderTab(); } return; }
        const c = e.target.closest('[data-claim]'); if (c) { const m = Fa.claim(S, +c.dataset.claim); if (m) toast(`+${m} ${t('merit')}`, 'gold'); saveLocal(); renderTab(); return; }
        if (e.target.closest('[data-donate]')) { if (!Fa.donate(S)) toast(t('not_enough'), 'warn'); renderTab(); return; }
        if (e.target.closest('[data-rank]')) { Fa.buyRank(S); saveLocal(); renderTab(); return; }
        const bb = e.target.closest('[data-boss]'); if (bb && !bb.disabled) openBossIntro(bb.dataset.boss);
      };
      return;
    }
    if (worldSeg !== 'map') return;
    $$('.vnmap [data-region]').forEach((g) => (g.onclick = () => { mapSel = g.dataset.region; mapSpot = g.dataset.spot || null; renderTab(); }));
    $$('[data-mw]').forEach((b) => (b.onclick = () => { if (b.disabled) return; mapWorld = +b.dataset.mw; mapSel = null; renderTab(); }));
    $$('[data-travel]').forEach((b) => (b.onclick = () => {
      if (HV.Map.travel(S, b.dataset.travel, b.dataset.tspot || null)) { mapSel = b.dataset.travel; saveLocal(); renderTab(); }
    }));
  }

  /* ---------------- TAB: XẾP HẠNG ---------------- */
  function viewRank() {
    return `<section class="rank"><div class="row between"><h3>🏆 ${t('rank_title')}</h3><button class="btn sm" id="rkRefresh">${t('rank_refresh')}</button></div><div id="rkList" class="panel"></div></section>`;
  }
  function rankRow(i, e, me) {
    const cls = HV.CLASSES[e.cls] || HV.CLASSES.buffer;
    const lv = e.lv || e.maxLevel;
    const extra = `${e.asc ? ' · ☯' : ''}${e.boss ? ` · ⚔${+e.boss}` : ''}${e.tw ? ` · 🗼${+e.tw}` : ''}${e.mt ? ` · 🐲${(+e.mt >= 2000 ? '🦠' : '') + (+e.mt % 2000 >= 1000 ? '✨' : '')}G${+e.mt % 100 || 99}` : ''}${e.dq ? ` · ${t('dq')} ${fmt(+e.dq)}` : ''}`;
    const medal = ['🥇', '🥈', '🥉'][i] || i + 1;
    return `<div class="rk ${me ? 'me' : ''}"><span class="pos">${medal}</span><div class="rn"><b>${esc(e.name || '?')}</b>${me ? ` <span class="chip gold">${t('rank_you')}</span>` : ''}<small>${cls.icon} ${HV.nm(cls).split('·')[0]} · ${t('rank_rebirth')}: ${+e.rebirths || 0}${extra}</small></div><div class="rl"><b>${t('level')} ${+lv}</b><small>${fullRealm(Math.max(1, Math.min(HV.MAX_LEVEL, +lv)))}</small></div></div>`;
  }
  const totalBoss = () => Object.values(S.bossKills || {}).reduce((a, b) => a + b, 0);
  HV.totalBoss = totalBoss;
  async function wireRank() {
    $('#rkRefresh').onclick = wireRank;
    const box = $('#rkList');
    if (!HV.Cloud.enabled()) {
      box.innerHTML = `<p class="muted">${t('rank_offline')}</p>` + rankRow(0, Object.assign({}, S, { asc: S.ascended, boss: totalBoss(), dq: S.dq, tw: S.towerBest, mt: HV.MaThu.lbCode(S) }), true);
      return;
    }
    box.innerHTML = `<p class="muted">${t('rank_loading')}</p>`;
    try {
      const list = await HV.Cloud.top();
      if (tab !== 'rank') return;
      box.innerHTML = list.length ? list.map((e, i) => rankRow(i, e, e.uid === S.uid)).join('') : `<p class="muted">${t('rank_none')}</p>`;
    } catch (e) {
      box.innerHTML = `<p class="muted">${t('rank_err')}</p>`;
    }
  }

  /* ---------------- TAB: HỆ THỐNG ---------------- */
  function viewSys() {
    const rr = HV.REALMS[HV.REBIRTH_REALM];
    return `<section class="sys">
      <div class="panel"><h3>${t('language')}</h3><div class="lang-sw big">${langButtons()}</div></div>
      <div class="panel"><h3>${t('sys_save')}</h3><p class="muted">${t('save_local')}</p>
        <div class="lbl">${t('recovery_code')}</div>
        <div class="row"><code class="code">${S.uid}</code><button class="btn xs" id="copyCode">${t('copy')}</button></div>
        <div class="row wrap"><button class="btn jade sm" id="cSave">☁ ${t('save_cloud')}</button><button class="btn sm" id="cLoad">⇩ ${t('load_cloud')}</button></div>
        <div class="row wrap"><button class="btn ghost sm" id="exp">${t('export')}</button><button class="btn ghost sm" id="imp">${t('import')}</button></div>
        <div class="row wrap"><button class="btn jade sm" id="fileExp">💾 ${t('q_file_exp')}</button><button class="btn sm" id="fileImp">📂 ${t('q_file_imp')}</button><input type="file" id="fileInp" accept=".json,.txt" class="hidden"></div>
        <textarea id="ioBox" class="input hidden" rows="4" placeholder="${t('import_ph')}"></textarea>
      </div>
      <div class="panel reb"><h3>♻ ${t('rebirth')}</h3><p>${t('rebirth_desc')}</p><p class="muted">${t('rebirth_req', { r: HV.nm(rr), l: HV.REBIRTH_LEVEL })}</p>
        ${dqHtml()}<p class="gold-t">${t('dq_next', { n: fmt(C.dqGain(S.level)) })}</p>
        <label class="check"><input type="checkbox" id="autoGate" ${S.autoGate !== false ? 'checked' : ''}> ${t('auto_gate')}</label>
        <small class="muted">${t('auto_gate_desc', { n: Object.keys(S.gateEver || {}).length })}</small>
        <div class="qreb"><label class="check"><input type="checkbox" id="qReb" ${S.qol.autoReb.on ? 'checked' : ''}> ${t('q_autoreb')}</label>
          <label class="check sm">${t('q_autoreb_lvl')} <input type="number" class="input xs" id="qRebLvl" min="0" value="${S.qol.autoReb.lvl || 0}"></label>
          <label class="check sm"><input type="checkbox" id="qRebCrip" ${S.qol.autoReb.cripple ? 'checked' : ''}> ${t('q_autoreb_crip')}</label>
          <small class="muted">${t('q_autoreb_desc')}</small></div>
        <button class="btn gold" id="doReb" data-dis="canRebirth">♻ ${t('rebirth')}</button></div>
      <div class="panel"><h3>🌙 ${t('q_offline')}</h3><label class="check"><input type="checkbox" id="qOffHunt" ${S.qol.offHunt ? 'checked' : ''}> ${t('q_offhunt')}</label><small class="muted">${t('q_offhunt_desc', { c: S.qol.hunt.cycle.toFixed(1) })}</small></div>
      <div class="panel"><h3>${t('stats_title')}</h3><table class="stats">
        <tr><td>${t('st_max')}</td><td class="num">${S.maxLevel} · ${fullRealm(S.maxLevel)}</td></tr>
        <tr><td>${t('st_rebirths')}</td><td class="num">${S.rebirths}</td></tr>
        <tr><td>${t('st_trib')}</td><td class="num">${S.st.tribWin} / ${S.st.tribFail}</td></tr>
        <tr><td>${t('st_bt')}</td><td class="num">${S.st.btWin} / ${S.st.btFail}</td></tr>
        <tr><td>${t('st_clicks')}</td><td class="num">${fmt(S.st.clicks)}</td></tr>
        <tr><td>${t('st_play')}</td><td class="num" data-b="playtime"></td></tr>
      </table></div>
      <div class="panel"><div class="row between"><h3>📜 ${t('changelog')}</h3><span class="chip gold">v${HV.VERSION}</span></div>${changelogHtml(2)}</div>
      <div class="panel">${supportHtml(false)}</div>
      <div class="panel"><button class="btn danger sm" id="wipe">${t('reset')}</button></div>
    </section>`;
  }
  function wireSys() {
    $$('.sys .lang-sw button').forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));
    $('#copyCode').onclick = () => { navigator.clipboard && navigator.clipboard.writeText(S.uid).then(() => toast(t('copied'), 'good')); };
    $('#cSave').onclick = () => { saveLocal(); cloudSave(false); scheduleSubmit(true); };
    $('#cLoad').onclick = loadFromCode;
    $('#qReb').onchange = (e) => { S.qol.autoReb.on = e.target.checked; saveLocal(); };
    $('#qRebLvl').onchange = (e) => { S.qol.autoReb.lvl = Math.max(0, Math.floor(+e.target.value || 0)); saveLocal(); };
    $('#qRebCrip').onchange = (e) => { S.qol.autoReb.cripple = e.target.checked; saveLocal(); };
    $('#qOffHunt').onchange = (e) => { S.qol.offHunt = e.target.checked; saveLocal(); };
    $('#fileExp').onclick = () => {
      const blob = new Blob([C.serialize(S)], { type: 'application/json' }), a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'huyenviet-' + (S.name || 'save').replace(/[^\w-]+/g, '_') + '-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    };
    $('#fileImp').onclick = () => $('#fileInp').click();
    $('#fileInp').onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { const txt = (await f.text()).trim(); let s2; try { s2 = C.deserialize(txt); } catch (e1) { s2 = C.deserialize(decodeURIComponent(escape(atob(txt)))); } if (!(await confirmBox(t('q_file_confirm', { n: esc(s2.name || '?'), l: s2.level })))) return; S = s2; saveLocal(); toast(t('import_ok'), 'good'); renderShell(); }
      catch (err) { toast(t('import_fail'), 'bad'); }
    };
    $('#exp').onclick = () => { const b = $('#ioBox'); b.classList.remove('hidden'); b.value = btoa(unescape(encodeURIComponent(C.serialize(S)))); b.select(); };
    $('#imp').onclick = () => {
      const b = $('#ioBox');
      if (b.classList.contains('hidden') || !b.value.trim()) { b.classList.remove('hidden'); b.value = ''; b.focus(); return; }
      try { const s = C.deserialize(decodeURIComponent(escape(atob(b.value.trim())))); S = s; saveLocal(); toast(t('import_ok'), 'good'); renderShell(); }
      catch (e) { toast(t('import_fail'), 'bad'); }
    };
    $('#autoGate').onchange = (e) => { S.autoGate = e.target.checked; saveLocal(); };
    $('#doReb').onclick = async () => {
      if (S.crippled) { showCreate('rebirth'); return; } if (C.canRebirth(S) && (await confirmBox(t('rebirth_confirm')))) showCreate('rebirth'); };
    $('#wipe').onclick = async () => {
      if (await confirmBox(t('reset_confirm'))) { localStorage.removeItem(HV.CONFIG.SAVE_KEY); localStorage.removeItem('hv_lastsub'); S = null; location.reload(); }
    };
  }

  /* ============================================================
   * SỰ KIỆN + VÒNG LẶP
   * ============================================================ */
  function drainEvents() {
    const ev = S._ev; if (!ev || !ev.length) return;
    S._ev = [];
    let rerender = false;
    ev.forEach((e) => {
      switch (e.type) {
        case 'levelup': AU.pulses.push({ t: 0, d: 0.9 }); toast(t('ev_level', { s: fullRealm(e.data.level) })); scheduleSubmit(); break;
        case 'realmup': {
          toast(t('ev_realm', { r: realmName(e.data.realm) }), 'gold'); scheduleSubmit(); saveLocal(); rerender = true;
          realmFx(e.data.realm);
          HV.REGIONS.filter((r) => r.realm === e.data.realm).forEach((r) => toast(t('region_unlock', { n: HV.nm(r) }), 'jade'));
          HV.SPOTS.filter((r) => r.realm === e.data.realm).forEach((r) => toast(t('spot_unlock', { n: r.icon + ' ' + HV.nm(r) }), 'jade'));
          break;
        }
        case 'event': showEventResult(e.data); break;
        case 'evPending': toast(t('ev_appear', { n: HV.nm(HV.Events.byId(e.data.id)) }), 'gold'); break;
        case 'evExpire': toast(t('ev_expire')); break;
        case 'mobKill': if (e.data.elite) toast(t('elite_kill', { n: HV.nm(e.data.mob), r: effText(e.data.res) }), 'jade'); break;
        case 'mobLose': toast(t('hunt_lost', { n: HV.nm(e.data.mob) }) + `<br><small>${t('eff_loseT', { n: fmt(e.data.lost || 0) })}</small>`, 'bad'); break;
        case 'crippled': rerender = true; break;
        case 'kybao': kbReveal(e.data); break;
        case 'autoReb': toast(t('q_autoreb_done', { n: e.data.n, d: fmt(e.data.dq || 0) }), 'gold'); saveLocal(); cloudSave(true); scheduleSubmit(true); rerender = true; break;
        case 'mtHatch': mtReveal(e.data); break;
        case 'mtEgg': toast(t('mt_egg_drop', { r: HV.nm(HV.Map.region(e.data.reg) || {}) }) , e.data.sp ? 'gold' : 'jade'); break;
        case 'gateSkip': { const b = HV.Combat.BOSS[e.data.id]; toast(t('gate_skipped', { n: HV.nm(b) }) + (e.data.res && e.data.res.length ? `<br><small>${effText(e.data.res)}</small>` : ''), 'jade'); rerender = true; break; }
        case 'questDone': toast(t('quest_done'), 'gold'); break;
        case 'dgFloor': toast(t('dg_floor_up', { f: e.data.floor }), 'jade'); break;
        case 'skillup': {
          const sk = HV.SKILLS[e.data.id];
          if ((sk.type === 'active' && e.data.lvl % 5 === 0) || e.data.lvl % 10 === 0) toast(t('ev_skill', { n: HV.nm(sk), l: e.data.lvl }), 'jade');
          break;
        }
        case 'injured': toast(t('ev_injured', { t: fmt(e.data.lostT), s: fmt(e.data.lostS) }), 'bad'); break;
        case 'healed': toast(t('ev_healed'), 'good'); break;
        case 'bolt': onBolt(e.data); break;
        default: break;
      }
    });
    if (rerender && tab !== 'cult' && !S.trib) renderTab();
  }

  let lastWorld = 0, lastLogic = performance.now(), lastFrame = performance.now(), lastBind = 0, lastSave = performance.now(), lastCloud = performance.now();
  function logicLoop() {
    const now = performance.now();
    const dt = Math.min(300, (now - lastLogic) / 1000);
    lastLogic = now;
    if (!S || $('#app').classList.contains('hidden')) return;
    if (!S.trib) { try { C.tick(S, dt); } catch (e) { if (!logicLoop._err) { logicLoop._err = 1; S.hunt = false; S._hf = null; showError(e, 'tick'); } } }
    if (now - lastSave > 10000) { lastSave = now; saveLocal(); }
    if (now - lastCloud > 120000) { lastCloud = now; cloudSave(true); }
    if (now - lastWorld > 30000) { lastWorld = now; HV.Faction.pushWorld(S); HV.Faction.refreshWorld(); }
  }
  function frame() {
    const now = performance.now();
    const dt = Math.min(0.1, (now - lastFrame) / 1000);
    lastFrame = now;
    if (S && !$('#app').classList.contains('hidden')) {
      if (S.trib) tribFrame(dt);
      if (S._bf) bossFrame(dt);
      drainEvents();
      if (tab === 'cult') drawCult(dt);
      if (now - lastBind > 150) { lastBind = now; refresh(); }
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- khởi động ---------------- */
  function boot() {
    HV.lang = localStorage.getItem('hv_lang') || 'vi';
    document.documentElement.lang = HV.lang;
    S = loadLocal();
    if (S) {
      if (S.lang) HV.lang = S.lang;
      const off = C.offline(S, Date.now());
      showMain();
      if (off) toast(t('offline', { t: fmtTime(off.secs), l: off.levels, s: fmt(off.stones) }) + (off.hunt ? '<br>' + t('q_off_hunt_res', { k: fmt(off.hunt.kills), e: off.hunt.eggs }) : ''), 'gold');
      if (S.eqGift) { const g = S.eqGift; S.eqGift = null; saveLocal(); setTimeout(() => toast(t('eq_gift', { a: fmt(g.tt), b: fmt(g.th), c: fmt(g.dh) }), 'gold'), 1500); }
      if (S.migV4 && !S.migV4Shown && !S.migV3 && !S.migFrom) {
        S.migV4Shown = true; saveLocal();
        setTimeout(() => modal(`<div class="clm"><h3>🌏 ${t('mig4_title')}</h3><p>${t('mig4_desc')}</p>${changelogHtml(1)}<div class="row end"><button class="btn gold" data-res="1">${t('ok')}</button></div></div>`), 500);
        localStorage.setItem('hv_ver', HV.VERSION);
      } else if (S.migV3 && !S.migV3Shown && !S.migFrom) {
        S.migV3Shown = true; saveLocal();
        setTimeout(() => modal(`<div class="clm"><h3>🧭 ${t('mig3_title')}</h3><p>${t('mig3_desc', { p: HV.nm(HV.PATHS[S.paths.main]), n: HV.Paths.total(S) })}</p>${changelogHtml(1)}<div class="row end"><button class="btn gold" data-res="1">${t('ok')}</button></div></div>`), 500);
        localStorage.setItem('hv_ver', HV.VERSION);
      } else if (S.migFrom && !S.migShown) {
        S.migShown = true; saveLocal();
        setTimeout(() => modal(`<div class="clm"><h3>☯ ${t('mig_title')}</h3><p>${t('mig_desc', { o: S.migFrom.old, l: S.migFrom.level, r: fullRealm(S.migFrom.level), dq: fmt(S.migFrom.dq) })}</p>${changelogHtml(1)}<div class="row end"><button class="btn gold" data-res="1">${t('ok')}</button></div></div>`), 500);
        localStorage.setItem('hv_ver', HV.VERSION);
      } else if (localStorage.getItem('hv_ver') !== HV.VERSION) { localStorage.setItem('hv_ver', HV.VERSION); setTimeout(openChangelog, 600); }
      scheduleSubmit();
    } else {
      localStorage.setItem('hv_ver', HV.VERSION);
      showCreate('new');
    }
    setInterval(logicLoop, 100);
    requestAnimationFrame(frame);
    document.addEventListener('visibilitychange', () => { if (document.hidden) saveLocal(); });
    window.addEventListener('beforeunload', saveLocal);
  }

  HV.UI = { boot, toast, modal, fmt, get state() { return S; }, refresh, renderTab, renderShell };
  document.addEventListener('DOMContentLoaded', boot);
})();
