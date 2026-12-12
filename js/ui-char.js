/* ============================================================
 * HUYỀN VIỆT — GIAO DIỆN · ui-char.js
 * Tab Nhân Vật, Đạo Lộ, Công Pháp, Rèn & Đan
 * Giao diện tách thành 9 file ui-*.js (v2.2.1). Các file KHÔNG bọc IIFE: biến/hàm cấp cao
 * dùng chung qua phạm vi toàn cục của trang → nạp đúng thứ tự trong index.html,
 * ui-core.js đầu tiên, ui-sys.js cuối cùng. Không đặt trùng tên giữa các file.
 * ============================================================ */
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
    ${typeof achHtml === 'function' ? achHtml() : ''}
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
  const mats = HV.MAT_IDS.map((k) => `<span class="chip mat tap" data-matinfo="${k}" title="${esc(t('src_tap'))}">${HV.MATS[k].icon} ${HV.nm(HV.MATS[k])} <b>${fmt(S.mats[k] || 0)}</b></span>`).join('') + `<span class="chip tap" data-matinfo="tt">📖 ${t('src_title')}</span>`;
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
  return `<div class="panel kbp"><div class="row between"><h3>🏺 ${t('kb_title')}</h3><span><span class="chip tap" data-matinfo="kb">📖</span> <span class="chip gold">${own} / ${KB.LIST.length}</span></span></div>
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
