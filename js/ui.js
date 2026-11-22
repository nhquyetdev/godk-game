/* ============================================================
 * HUYỀN VIỆT — GIAO DIỆN
 * ============================================================ */
(function () {
  const HV = window.HV, C = HV.Core, t = HV.t;
  let S = null;                 // state người chơi
  let tab = 'cult';
  let worldSeg = 'map', mapSel = null, mapSpot = null;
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
  const stageName = (st) => HV.STAGES[HV.lang][st];
  const fullRealm = (L) => `${realmName(C.realmOf(L))} · ${stageName(C.stageOf(L))}`;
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
    create.cls = mode === 'rebirth' ? S.cls : 'buffer';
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
        ${reb ? `<div class="panel center"><h2>${t('rebirth_start')}</h2><p>${esc(S.name)} · ${t('st_rebirths')}: ${S.rebirths} → ${S.rebirths + 1}</p><p class="muted">${t('rebirth_desc')}</p></div>`
              : `<div class="panel lore">${HV.LORE[HV.lang].slice(0, 2).map((p) => `<p>${p}</p>`).join('')}</div>`}
        ${reb ? '' : `<label class="lbl">${t('create_name')}</label><input id="cname" class="input" maxlength="20" placeholder="${t('create_name_ph')}" value="${esc(create.name || '')}">`}
        <label class="lbl">${t('create_class')}</label>
        <div class="class-pick">${HV.CLASS_IDS.map((id) => {
          const c = HV.CLASSES[id];
          return `<button class="class-card ${create.cls === id ? 'on' : ''}" data-cls="${id}" style="--c:${c.color}"><div class="ci">${c.icon}</div><b>${HV.nm(c)}</b><small>${HV.ds(c)}</small></button>`;
        }).join('')}</div>
        <label class="lbl">${t('create_root')}</label>
        <div class="panel center">${rootBadges(create.roots, true)}<div class="root-detail">${rootDetail(create.roots)}</div>
          <button class="btn ghost" id="reroll" ${create.rerolls <= 0 ? 'disabled' : ''}>🜂 ${t('reroll', { n: create.rerolls })}</button></div>
        <button class="btn gold big" id="cstart">${reb ? t('rebirth_start') : t('start')}</button>
        ${!reb && HV.Cloud.enabled() ? `<button class="link" id="cload">${t('load_code')}</button>` : ''}
        ${reb ? `<button class="link" id="cback">${t('cancel')}</button>` : ''}
        ${reb ? '' : `<div class="panel center">${supportHtml(false)}</div>`}
      </div>`;
    $$('.class-card').forEach((b) => (b.onclick = () => { create.name = $('#cname') ? $('#cname').value : ''; create.cls = b.dataset.cls; renderCreate(); }));
    $('#reroll').onclick = () => { if (create.rerolls > 0) { create.name = $('#cname') ? $('#cname').value : ''; create.rerolls--; create.roots = C.rollRoots(); renderCreate(); } };
    $$('.lang-sw button', $('#create')).forEach((b) => (b.onclick = () => { create.name = $('#cname') ? $('#cname').value : ''; setLang(b.dataset.lang); renderCreate(); }));
    $('#cstart').onclick = () => {
      if (reb) {
        C.rebirth(S, create.cls, create.roots);
        saveLocal(); cloudSave(true); scheduleSubmit(true);
        toast(t('rebirth_done', { n: S.rebirths }), 'gold');
        showMain();
        return;
      }
      const name = $('#cname').value.trim();
      if (!name) { toast(t('name_required'), 'warn'); return; }
      S = C.newState(name, create.cls, create.roots);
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
    ['cult', '☯'], ['char', '人'], ['skill', '📜'], ['shop', '⚗'], ['world', '🗺'], ['rank', '🏆'], ['sys', '⚙'],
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
      <button class="heart" id="supBtn" title="${t('support')}">♥</button>
      <div class="lang-sw">${langButtons()}</div>`;
    $('#supBtn').onclick = openSupport;
    $$('#top .lang-sw button').forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));
    $('#tabs').innerHTML = TABS.map(([id, ic]) => `<button data-tab="${id}" class="${tab === id ? 'on' : ''}"><span>${ic}</span><small>${t('tab_' + id)}</small></button>`).join('');
    $$('#tabs button').forEach((b) => (b.onclick = () => { tab = b.dataset.tab; renderShell(); }));
    renderTab();
  }

  function renderTab() {
    const v = $('#view');
    v.className = 'tab-' + tab;
    v.innerHTML = ({ cult: viewCult, char: viewChar, skill: viewSkill, shop: viewShop, world: viewWorld, rank: viewRank, sys: viewSys }[tab])();
    ({ cult: wireCult, char: wireChar, skill: wireSkill, shop: wireShop, world: wireWorld, rank: wireRank, sys: wireSys }[tab])();
    refresh(true);
  }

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
      case 'stage': return stageName(C.stageOf(S.level)) + ' · ' + t('level') + ' ' + S.level;
      case 'realmDesc': return HV.ds(HV.REALMS[C.realmOf(S.level)]);
      case 'tuviTxt': return fmt(S.tuvi) + ' / ' + fmt(C.tuviNeed(S.level));
      case 'tuviPct': return Math.min(100, (S.tuvi / C.tuviNeed(S.level)) * 100);
      case 'rate': return '+' + fmt(C.cultRate(S)) + t('per_sec');
      case 'stones': return fmt(S.stones);
      case 'srate': return '+' + fmt(C.stoneRate(S)) + t('per_sec');
      case 'status': {
        if (S.level >= HV.MAX_LEVEL) return t('max_realm');
        if (S.injury > 0) return t('injured') + ' ' + fmtTime(S.injury) + ' — ' + t('injured_desc');
        if (C.isBottleneck(S)) return S.tuvi >= C.tuviNeed(S.level) ? t('bottleneck') : t('bottleneck_wait');
        return HV.ds(HV.REALMS[C.realmOf(S.level)]);
      }
      case 'breakLbl': {
        if (S.level >= HV.MAX_LEVEL) return '—';
        if (C.breakKind(S) === 'trib') return '⚡ ' + t('trib_btn') + ' (' + C.tribInfo(S).n + ')';
        return '✦ ' + t('breakthrough') + ' · ' + pct(C.breakChance(S), 0);
      }
      case 'canBreak': return C.canBreak(S);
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
        const cur = C.stageOf(S.level);
        return HV.STAGES[HV.lang].map((n, i) => `<i class="${i < cur ? 'done' : i === cur ? 'cur' : ''}" title="${n}"></i>`).join('');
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
    $$('[data-h]', v).forEach((e) => { const x = String(val(e.dataset.h)); if (force || e._h !== x) { e.innerHTML = x; e._h = x; } });
    $$('[data-w]', v).forEach((e) => { e.style.width = val(e.dataset.w) + '%'; });
    $$('[data-dis]', v).forEach((e) => { e.disabled = !val(e.dataset.dis); });
    $$('[data-show]', v).forEach((e) => { e.style.display = val(e.dataset.show) ? '' : 'none'; });
  }

  /* ---------------- TAB: TU LUYỆN ---------------- */
  function viewCult() {
    return `
    <section class="cult">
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
        <button class="btn gold big" id="btnBreak" data-dis="canBreak"><span data-b="breakLbl"></span></button>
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
    drawMeditator(ctx, cx, cy, Math.min(w, h) * 0.2, col, glow);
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
    const acts = C.activesOf(S.cls);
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
      $('#tbResult').innerHTML = `<div class="trib-res ${win ? 'ok' : 'fail'}"><h3>${win ? '⚡ ' + t('trib_win') : '✕ ' + t('trib_lose')}</h3>${win ? `<p class="gold-t">${realmName(T.r)} · ${stageName(0)}</p>` : ''}<button class="btn gold" id="tbClose">${t('ok')}</button></div>`;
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

  /* ---------------- TAB: NHÂN VẬT ---------------- */
  function viewChar() {
    const c = HV.CLASSES[S.cls];
    const row = (k, ptKey) => `<tr><td>${t(k)}</td><td class="num" data-b="stat:${k}"></td>${ptKey ? `<td class="num pt" data-b="pt:${ptKey}"></td><td><button class="btn xs" data-alloc="${ptKey}" data-n="1" data-dis="hasFree">+1</button><button class="btn xs" data-alloc="${ptKey}" data-n="10" data-dis="hasFree">+10</button></td>` : '<td></td><td></td>'}</tr>`;
    return `
    <section class="char">
      <div class="panel class-box" style="--c:${c.color}"><div class="ci">${c.icon}</div><div><b>${HV.nm(c)}</b><p class="muted">${HV.ds(c)}</p></div></div>
      <div class="panel center"><div class="lbl">${t('roots')}</div>${rootBadges(S.roots)}<div class="root-detail">${rootDetail(S.roots)}</div></div>
      <div class="panel">
        <div class="row between"><div><div class="lbl">${t('power')}</div><div class="power" data-b="power"></div></div><div class="muted right">${fullRealm(S.level)}<br><small>${t('skill_global', { n: C.totalSkillLevels(S), p: (C.totalSkillLevels(S) * 0.01).toFixed(2) }).split('→')[1] || ''}</small></div></div>
        <table class="stats">
          <tr class="head"><th></th><th></th><th>◆</th><th><span class="chip gold">${t('free_pts')}: <b data-b="free"></b></span></th></tr>
          ${row('hp', 'vit')}${row('atk', 'str')}${row('def', 'bone')}${row('spd', 'agi')}${row('spi', 'spi')}
          ${row('crit')}${row('regen')}${row('tribRes')}${row('cdr')}
        </table>
        ${permHtml()}
        <div class="row between"><small class="muted">${t('pts_hint')}<br>${Object.values(HV.POINTS).map((p) => HV.nm(p)).join(' · ')}</small><button class="btn gold sm" id="autoAlloc" data-dis="hasFree">${t('auto_alloc')}</button></div>
      </div>
    </section>`;
  }
  function permHtml() {
    const p = HV.Events.permEff(S);
    const keys = Object.keys(p).filter((k) => p[k] > 0);
    const em = HV.Map.locMods(S);
    return `<div class="perm"><div class="lbl">${t('loc_bonus')}</div><small>${t('cult_x')} ×${em.cultX.toFixed(2)} · ${t('stone_x')} ×${(em.stoneX || 1).toFixed(2)}${['atk', 'def', 'spi', 'bt', 'trib'].filter((k) => em[k]).map((k) => ` · ${k === 'trib' ? t('tribRes') : STAT_NAME(k)} +${Math.round(em[k] * 100)}%`).join('')}</small>
      <div class="lbl">${t('perm_title')}</div><small>${keys.length ? keys.map((k) => `${STAT_NAME(k)} +${(p[k] * 100).toFixed(1)}%`).join(' · ') : '—'}</small></div>`;
  }
  function wireChar() {
    $$('[data-alloc]').forEach((b) => (b.onclick = () => { C.allocate(S, b.dataset.alloc, +b.dataset.n); refresh(); }));
    $('#autoAlloc').onclick = () => { C.autoAllocate(S); refresh(); };
  }

  /* ---------------- TAB: CÔNG PHÁP ---------------- */
  function skillCard(id) {
    const sk = HV.SKILLS[id];
    const learned = C.skillLvl(S, id) > 0;
    const cc = HV.CLASSES[sk.cls];
    return `<div class="skill ${learned ? '' : 'locked'}" style="--c:${cc.color}">
      <div class="row between"><b>${HV.nm(sk)}</b><span class="lv" data-b="skl:${id}"></span></div>
      <div class="tags"><span class="tag">${sk.type === 'passive' ? t('passive') : t('active')}</span>${sk.cd ? `<span class="tag">${t('cd')} ${sk.cd}s</span>` : ''}<span class="tag" style="color:${cc.color}">${cc.icon} ${HV.nm(cc).split('·')[0]}</span></div>
      <p data-b="skdesc:${id}"></p>
      ${learned ? `${sk.type === 'passive' ? `<div class="bar thin"><div class="fill" data-w="skxpw:${id}"></div><span data-b="skxp:${id}"></span></div>` : ''}
      <div class="row end"><small class="muted">💎 <span data-b="skcost:${id}"></span></small><button class="btn xs jade" data-train="${id}" data-n="1" data-dis="cantrain:${id}">${t('train')}</button><button class="btn xs" data-train="${id}" data-n="10" data-dis="cantrain:${id}">${t('train10')}</button></div>`
        : `<small class="muted">${t('not_learned')}</small>`}
    </div>`;
  }
  function viewSkill() {
    const mine = C.classSkills(S.cls);
    const others = HV.SKILL_IDS.filter((id) => !mine.includes(id));
    return `<section class="skills">
      <div class="panel"><b data-b="skglobal"></b><p class="muted">${t('skill_keep')}</p></div>
      <h3>${t('current_class')}</h3><div class="grid">${mine.map(skillCard).join('')}</div>
      <h3>${t('other_class')}</h3><div class="grid">${others.map(skillCard).join('')}</div>
    </section>`;
  }
  function wireSkill() {
    $$('[data-train]').forEach((b) => (b.onclick = () => { if (!C.trainSkill(S, b.dataset.train, +b.dataset.n)) toast(t('not_enough'), 'warn'); refresh(); }));
  }

  /* ---------------- TAB: ĐAN CÁC ---------------- */
  function viewShop() {
    return `<section class="shop">
      <div class="panel row between"><span>💎 ${t('stones')}: <b data-b="stones"></b> <small data-b="srate"></small></span></div>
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
    $$('[data-use]').forEach((b) => (b.onclick = () => { C.usePill(S, b.dataset.use); refresh(); }));
  }

  /* ---------------- TAB: BẢN ĐỒ / THẾ GIỚI ---------------- */
  function viewWorld() {
    const seg = ['map', 'realms', 'lore'].map((k) => `<button data-seg="${k}" class="${worldSeg === k ? 'on' : ''}">${t('w_' + k)}</button>`).join('');
    let body = '';
    if (worldSeg === 'map') body = viewMap();
    else if (worldSeg === 'realms') body = viewRealms();
    else body = `<div class="panel lore"><h3>${t('world_lore')}</h3>${HV.LORE[HV.lang].map((p) => `<p>${p}</p>`).join('')}</div>`;
    return `<section class="world"><div class="seg">${seg}</div>${body}</section>`;
  }

  function viewMap() {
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
      if (!tierShown) { html += `<div class="tier-block hidden-tier"><div class="tier-h"><b>${ti + 1}. ???</b><small>${t('hidden_tier')}</small></div></div>`; return; }
      html += `<div class="tier-block"><div class="tier-h"><b>${ti + 1}. ${HV.nm(tier)}</b><small>${HV.lang === 'en' ? tier.subEn : tier.subVi}</small></div>`;
      HV.REALMS.forEach((r, ri) => {
        if (r.tier !== ti) return;
        if (ri > reveal) {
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
    $$('.seg button').forEach((b) => (b.onclick = () => { worldSeg = b.dataset.seg; renderTab(); }));
    if (worldSeg !== 'map') return;
    $$('.vnmap [data-region]').forEach((g) => (g.onclick = () => { mapSel = g.dataset.region; mapSpot = g.dataset.spot || null; renderTab(); }));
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
    const medal = ['🥇', '🥈', '🥉'][i] || i + 1;
    return `<div class="rk ${me ? 'me' : ''}"><span class="pos">${medal}</span><div class="rn"><b>${esc(e.name || '?')}</b>${me ? ` <span class="chip gold">${t('rank_you')}</span>` : ''}<small>${cls.icon} ${HV.nm(cls).split('·')[0]} · ${t('rank_rebirth')}: ${+e.rebirths || 0}</small></div><div class="rl"><b>${t('level')} ${+e.maxLevel}</b><small>${fullRealm(Math.max(1, Math.min(HV.MAX_LEVEL, +e.maxLevel)))}</small></div></div>`;
  }
  async function wireRank() {
    $('#rkRefresh').onclick = wireRank;
    const box = $('#rkList');
    if (!HV.Cloud.enabled()) {
      box.innerHTML = `<p class="muted">${t('rank_offline')}</p>` + rankRow(0, S, true);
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
        <textarea id="ioBox" class="input hidden" rows="4" placeholder="${t('import_ph')}"></textarea>
      </div>
      <div class="panel reb"><h3>♻ ${t('rebirth')}</h3><p>${t('rebirth_desc')}</p><p class="muted">${t('rebirth_req', { r: HV.nm(rr), l: HV.REBIRTH_LEVEL })}</p>
        <button class="btn gold" id="doReb" data-dis="canRebirth">♻ ${t('rebirth')}</button></div>
      <div class="panel"><h3>${t('stats_title')}</h3><table class="stats">
        <tr><td>${t('st_max')}</td><td class="num">${S.maxLevel} · ${fullRealm(S.maxLevel)}</td></tr>
        <tr><td>${t('st_rebirths')}</td><td class="num">${S.rebirths}</td></tr>
        <tr><td>${t('st_trib')}</td><td class="num">${S.st.tribWin} / ${S.st.tribFail}</td></tr>
        <tr><td>${t('st_bt')}</td><td class="num">${S.st.btWin} / ${S.st.btFail}</td></tr>
        <tr><td>${t('st_clicks')}</td><td class="num">${fmt(S.st.clicks)}</td></tr>
        <tr><td>${t('st_play')}</td><td class="num" data-b="playtime"></td></tr>
      </table></div>
      <div class="panel">${supportHtml(false)}</div>
      <div class="panel"><button class="btn danger sm" id="wipe">${t('reset')}</button></div>
    </section>`;
  }
  function wireSys() {
    $$('.sys .lang-sw button').forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));
    $('#copyCode').onclick = () => { navigator.clipboard && navigator.clipboard.writeText(S.uid).then(() => toast(t('copied'), 'good')); };
    $('#cSave').onclick = () => { saveLocal(); cloudSave(false); scheduleSubmit(true); };
    $('#cLoad').onclick = loadFromCode;
    $('#exp').onclick = () => { const b = $('#ioBox'); b.classList.remove('hidden'); b.value = btoa(unescape(encodeURIComponent(C.serialize(S)))); b.select(); };
    $('#imp').onclick = () => {
      const b = $('#ioBox');
      if (b.classList.contains('hidden') || !b.value.trim()) { b.classList.remove('hidden'); b.value = ''; b.focus(); return; }
      try { const s = C.deserialize(decodeURIComponent(escape(atob(b.value.trim())))); S = s; saveLocal(); toast(t('import_ok'), 'good'); renderShell(); }
      catch (e) { toast(t('import_fail'), 'bad'); }
    };
    $('#doReb').onclick = async () => { if (C.canRebirth(S) && (await confirmBox(t('rebirth_confirm')))) showCreate('rebirth'); };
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
        case 'levelup': toast(t('ev_level', { s: fullRealm(e.data.level) })); scheduleSubmit(); break;
        case 'realmup': {
          toast(t('ev_realm', { r: realmName(e.data.realm) }), 'gold'); scheduleSubmit(); saveLocal(); rerender = true;
          HV.REGIONS.filter((r) => r.realm === e.data.realm).forEach((r) => toast(t('region_unlock', { n: HV.nm(r) }), 'jade'));
          HV.SPOTS.filter((r) => r.realm === e.data.realm).forEach((r) => toast(t('spot_unlock', { n: r.icon + ' ' + HV.nm(r) }), 'jade'));
          break;
        }
        case 'event': showEventResult(e.data); break;
        case 'evPending': toast(t('ev_appear', { n: HV.nm(HV.Events.byId(e.data.id)) }), 'gold'); break;
        case 'evExpire': toast(t('ev_expire')); break;
        case 'skillup': {
          const sk = HV.SKILLS[e.data.id];
          if (sk.type === 'active' || e.data.lvl % 10 === 0) toast(t('ev_skill', { n: HV.nm(sk), l: e.data.lvl }), 'jade');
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

  let lastLogic = performance.now(), lastFrame = performance.now(), lastBind = 0, lastSave = performance.now(), lastCloud = performance.now();
  function logicLoop() {
    const now = performance.now();
    const dt = Math.min(300, (now - lastLogic) / 1000);
    lastLogic = now;
    if (!S || $('#app').classList.contains('hidden')) return;
    if (!S.trib) C.tick(S, dt);
    if (now - lastSave > 10000) { lastSave = now; saveLocal(); }
    if (now - lastCloud > 120000) { lastCloud = now; cloudSave(true); }
  }
  function frame() {
    const now = performance.now();
    const dt = Math.min(0.1, (now - lastFrame) / 1000);
    lastFrame = now;
    if (S && !$('#app').classList.contains('hidden')) {
      if (S.trib) tribFrame(dt);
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
      if (off) toast(t('offline', { t: fmtTime(off.secs), l: off.levels, s: fmt(off.stones) }), 'gold');
      scheduleSubmit();
    } else {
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
