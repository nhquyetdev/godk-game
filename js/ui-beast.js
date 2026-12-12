/* ============================================================
 * HUYỀN VIỆT — GIAO DIỆN · ui-beast.js
 * Tab Ma Thú, bảng Hôm Nay, Vạn Lý Hành, Đấu Trường
 * Giao diện tách thành 9 file ui-*.js (v2.2.1). Các file KHÔNG bọc IIFE: biến/hàm cấp cao
 * dùng chung qua phạm vi toàn cục của trang → nạp đúng thứ tự trong index.html,
 * ui-core.js đầu tiên, ui-sys.js cuối cùng. Không đặt trùng tên giữa các file.
 * ============================================================ */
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
    <div class="kbi">${mtPortrait(b, 64)}</div><b>${mtName(b)}</b><small>${mtRar(b.r)}${b.lock ? ' 🔒' : ''}${HV.VanLy.away(S, b.id) ? ' 🏮' : ''}</small><small>${MT().gradeLabel(b.g, HV.lang)}</small>
    ${dis ? `<small class="bad-t">⚠ ${t('mt_disobey', { p: Math.round(dis * 100) })}</small>` : ''}${act ? `<span class="chip gold">${t('mt_active')}</span>` : ''}${S.mt.mount === b.id ? `<span class="chip jade">🐎 ${t('mt_mounted')}</span>` : ''}</div>`;
}
function mtDetail(b) {
  if (!b) return `<p class="muted">${t('mt_pick')}</p>`;
  const M = MT(), sp = HV.MT_SPECIES[b.sp] || {}, need = M.xpNeed(b.g), wall = M.atWall(b) && b.xp >= need, dis = M.disobey(S, b);
  const bc = M.bloodCost(M.tierOfG(b.g) + 1);
  const pw = (M.power(b) * 0.08 * 100).toFixed(0);
  if (HV.VanLy.away(S, b.id)) return `<h3>${mtName(b)}</h3><p class="gold-s">🏮 ${t('vl_exp_away')}</p>`;
  const sk = M.skillTier(b), skn = HV.MT_SKILL[sp.el] || HV.MT_SKILL.null;
  const mates = S.mt.list.filter((x) => x.id !== b.id && x.g >= M.BREED_G);
  const mate = mates.find((x) => x.id === mtMate) || mates[0];
  const bl = Math.max(M.breedLeft(b), mate ? M.breedLeft(mate) : 0);
  return `<div class="mtd"><div class="row"><div class="kbi big">${mtPortrait(b, 110)}</div><div><h3>${mtName(b)}</h3><small>${mtRar(b.r)} · ${elBadge(sp.el)} · ${HV.nm(HV.Map.region(sp.region) || {})}</small>
    <small>${M.gradeLabel(b.g, HV.lang)} (${b.g}/${HV.MT_MAXG})</small></div></div>
    <div class="bar"><i style="width:${Math.min(100, (b.xp / need) * 100)}%"></i></div><small class="muted mtxp">${b.g >= HV.MT_MAXG ? t('eq_max') : t('mt_xp', { a: fmt(b.xp), b: fmt(need) })} · 🔴 ${fmt(S.mats.yd || 0)}</small> <span class="chip tap" data-matinfo="yd">📖</span>
    <small>${t('mt_power', { p: pw })} · ${t('mt_eff', { g: M.effG(b), c: M.ctrlCap(S) })}</small>
    ${dis ? `<small class="bad-t">⚠ ${t('mt_disobey_desc', { p: Math.round(dis * 100) })}</small>` : `<small class="good-t">✓ ${t('mt_obey')}</small>`}
    <small class="muted">🐎 ${t('mt_mount_eff', { p: Math.round((1 + Math.min(0.8, (0.1 + 0.006 * b.g) * Math.sqrt(HV.MT_RARITY[b.r].m) * (b.sh ? 1.2 : 1))) * 100 - 100) })}</small>
    <div class="lbl">${t('mt_traits')}</div>${b.tr.map((x) => { const T = HV.MT_TRAITS[x]; return `<small>${T.icon} <b>${HV.nm(T)}</b> — ${(HV.lang === 'en' ? T.dEn : T.dVi).replace('{v}', M.traitVal(b, x).toFixed(1))}</small>`; }).join('')}
    ${b.vr ? `<small class="jade-t">🦠 ${t('mt_virus_desc')}</small>` : ''}${b.sh ? `<small class="gold-t sm">✨ ${t('mt_shiny_desc')}</small>` : ''}
    <small class="${sk ? 'gold-t sm' : 'muted'}">⚔ ${t('mt_skill')}: ${sk ? (HV.lang === 'en' ? skn[1] : skn[0]) + ' — ' + t(sk === 2 ? 'mt_skill2' : 'mt_skill1') : t('mt_skill_lock')}</small>
    <div class="lbl">💞 ${t('mt_breed')}</div>
    ${b.g < M.BREED_G ? `<small class="muted">${t('mt_breed_need', { g: M.BREED_G })}</small>` : !mates.length ? `<small class="muted">${t('mt_breed_nomate')}</small>` :
      `<div class="row wrap"><select class="input sm" id="mtMate">${mates.map((x) => `<option value="${x.id}" ${mate && x.id === mate.id ? 'selected' : ''}>${esc(mtName(x).replace(/<[^>]+>/g, ''))} · G${x.g}</option>`).join('')}</select>
      <button class="btn jade sm" data-mtbreed="${b.id}" ${M.canBreed(S, b.id, mate.id) ? '' : 'disabled'}>💞 ${bl > 0 ? fmtTime(bl) : '🔴 ' + fmt(M.breedCost(b, mate).yd)}</button></div><small class="muted">${t('mt_breed_desc')}</small>`}
    <div class="row wrap">
      <button class="btn gold sm" data-mtact="${b.id}">${S.mt.act.includes(b.id) ? t('mt_unset') : t('mt_set')}</button>
      <button class="btn sm" data-mtmount="${b.id}">🐎 ${S.mt.mount === b.id ? t('mt_dismount') : t('mt_mount')}</button>
      <button class="btn sm" data-mtfeed="${b.id}" data-n="1" ${wall || b.g >= HV.MT_MAXG || !(S.mats.yd > 0) ? 'disabled' : ''}>🔴 ×1</button>
      <button class="btn sm" data-mtfeed="${b.id}" data-n="10" ${wall || b.g >= HV.MT_MAXG || !(S.mats.yd > 0) ? 'disabled' : ''}>🔴 ×10</button>
      <button class="btn jade sm" data-mtfeedmax="${b.id}" ${wall || b.g >= HV.MT_MAXG || !(S.mats.yd > 0) ? 'disabled' : ''}>🔴 ${t('q_feedmax')}</button>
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
/* ---------- v2.2 Vạn Lý Hành ---------- */
function vlHuntHtml() {
  const V = HV.VanLy; if (!V || !V.open(S)) return '';
  const done = V.GUARD.filter((b) => (S.bossKills[b.id] || 0) > 0).length, w = V.curW(S);
  const wr = w ? HV.Map.region(S.vl.w.region) : null, here = w && S.loc === S.vl.w.region;
  return `<div class="panel vlbox"><div class="row between"><h3>🏮 ${t('vl_title')}</h3><span class="chip gold">${t('vl_prog', { a: done, b: V.GUARD.length })}</span></div>
    <small class="muted">${t('vl_desc')}</small>
    ${w ? `<div class="bossrow">${bossIcon(w)}<div class="bi"><b>${HV.nm(w)}</b> <span class="tier-tag" style="--c:${HV.BOSS_TIER.legend.color}">${HV.lang === 'en' ? w.hEn : w.hVi}</span>
      <small>📍 ${HV.nm(wr)} · ⏳ ${fmtTime((S.vl.w.until - Date.now()) / 1000)} · ${t('yt_eq', { f: V.eqFloor(S, w) })}</small>${affixChips(w.affixes)}</div>
      <div class="ba">${here ? `<button class="btn gold xs" data-boss="${w.id}" ${HV.Combat.bossAvailable(S, w) ? '' : 'disabled'}>${t('challenge')}</button>` : `<button class="btn gold xs" data-vlgo="1" ${S.trib || S._bf ? 'disabled' : ''}>${t('vl_go')}</button>`}</div></div>`
      : `<small class="muted">🌫 ${t('vl_none')}</small>`}
    <small class="muted">${t('vl_wk', { n: S.vl.wk || 0 })}</small></div>`;
}
function vlExpHtml() {
  const V = HV.VanLy; if (!V || !V.open(S)) return '';
  const M = MT(), pets = S.mt.list.filter((b) => !S.mt.act.includes(b.id) && S.mt.mount !== b.id && !V.away(S, b.id)).sort((a, b) => M.power(b) - M.power(a));
  const regs = (V.expRegs || V.openRegs)(S), full = S.vl.exp.length >= V.slots(S);
  return `<div class="panel vlexp"><div class="row between"><h3>🧭 ${t('vl_exp_t')}</h3><span class="chip">${S.vl.exp.length}/${V.slots(S)}</span></div>
    <small class="muted">${t('vl_exp_desc')}</small>
    ${S.vl.exp.some((e) => V.left(e) <= 0) ? `<div class="row wrap"><button class="btn gold xs" data-vlall="0">${t('vl_exp_all')}</button><button class="btn jade xs" data-vlall="1">${t('vl_exp_again')}</button></div>` : ''}
    <label class="check"><input type="checkbox" id="vlAuto" ${S.qol.expAuto ? 'checked' : ''}> ${t('vl_exp_auto')}</label>
    ${S.vl.exp.map((e, i) => { const b = M.byId(S, e.pid), lf = V.left(e); return `<div class="row between egg"><span>${b ? mtName(b) : '?'} → ${HV.nm(HV.Map.region(e.reg) || {})} (${e.h}h)</span>${lf > 0 ? `<small class="muted">⏳ ${fmtTime(lf)}</small>` : `<button class="btn gold xs" data-vlclaim="${i}">${t('vl_exp_claim')}</button>`}</div>`; }).join('')}
    ${!full && pets.length ? `<div class="row wrap herdtools"><select class="input sm" id="vlPet">${pets.slice(0, 60).map((b) => `<option value="${b.id}">${esc(mtName(b))} · ${M.gradeLabel(b.g, HV.lang)}</option>`).join('')}</select>
      <select class="input sm" id="vlReg">${regs.map((r) => `<option value="${r.id}">${esc(HV.nm(r))}</option>`).join('')}</select>
      <select class="input sm" id="vlH">${V.EXP_H.map((h) => `<option value="${h}">${h}h</option>`).join('')}</select><button class="btn jade xs" id="vlSend">${t('vl_exp_send')}</button></div>`
      : `<small class="muted">${full ? t('vl_exp_full') : t('vl_exp_nopet')}</small>`}</div>`;
}
function todayHtml() {
  const rows = [], now = Date.now();
  const R = (icon, txt, ok, tabId) => rows.push(`<div class="trow ${ok ? 'ok' : ''}" data-goto="${tabId}"><span>${icon}</span><span>${txt}</span><b>${ok ? '●' : ''}</b></div>`);
  if (HV.Arena && S.mt && S.mt.list.length) { HV.Arena.refreshDay(S); R('⚔', t('today_arena', { n: S.ar.left, m: HV.Arena.DAILY }), S.ar.left > 0, 'beast'); }
  if (HV.Hell && HV.Hell.open(S)) { const cd = HV.Hell.cdLeft(S); R('🔥', cd > 0 ? t('today_hell_cd', { t: fmtTime(cd) }) : t('today_hell_ok'), cd <= 0, 'hunt'); }
  if (HV.QoL && HV.Tower.open(S) && (S.towerBest || 0) > 0) { const cd = HV.QoL.sweepLeft(S); R('🧹', cd > 0 ? t('today_sweep_cd', { t: fmtTime(cd) }) : t('today_sweep_ok'), cd <= 0, 'hunt'); }
  if (HV.VanLy && HV.VanLy.open(S)) { const w = HV.VanLy.curW(S); if (w) R('🏮', t('today_myth', { n: HV.nm(w), r: HV.nm(HV.Map.region(S.vl.w.region)), t: fmtTime((S.vl.w.until - now) / 1000) }), true, 'hunt'); if (HV.VanGioi && HV.VanGioi.open(S)) { const w2 = HV.VanGioi.curW(S); if (w2) R('🌍', t('today_myth', { n: HV.nm(w2), r: HV.nm(HV.Map.region(S.wd.w.region)), t: fmtTime((S.wd.w.until - now) / 1000) }), true, 'hunt'); } const xr = S.vl.exp.filter((e) => HV.VanLy.left(e) <= 0).length; if (S.vl.exp.length) R('🧭', t('today_exp', { a: S.vl.exp.length, b: HV.VanLy.slots(S) }) + (xr ? ' · ' + t('today_claim', { n: xr }) : ''), xr > 0, 'beast'); }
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
    $('#arRes').innerHTML = `<div class="trib-res ${r.res.win ? 'ok' : 'fail'}"><h3>${r.res.win ? t('ar_win') : t('ar_lose')}</h3><p>${t('ar_delta', { d: (r.delta >= 0 ? '+' : '') + r.delta, r: S.ar.rating })} · 🔴 +${r.yd}</p>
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
      <button class="btn jade xs" id="mtFeedTeam">🍖 ${t('mt_feedteam')}</button> <small>🔴 ${t('mt_yd')}: <b>${fmt(S.mats.yd || 0)}</b> · ${t('mt_stat', { a: S.mt.stat.hatched, b: S.mt.stat.shiny, c: S.mt.stat.virus })}</small></div>
    ${arenaHtml()}
    ${vlExpHtml()}
    <div class="panel"><h3>🐎 ${t('mt_mount_t')}</h3>${M.mount(S) ? `<div class="kbgrid">${mtCard(M.mount(S))}</div><small class="${M.huntSpeed(S) > 1 ? 'good-t' : 'bad-t'}">${M.huntSpeed(S) > 1 ? t('mt_hunt_speed', { p: Math.round((M.huntSpeed(S) - 1) * 100) }) : t('mt_mount_dis')}</small>` : `<p class="muted">${t('mt_mount_none')}</p>`}</div>
    <div class="panel"><h3>${t('mt_active')} (${act.length}/${M.actSlots(S)})</h3><div class="kbgrid">${act.length ? act.map(mtCard).join('') : `<p class="muted">${t('mt_none')}</p>`}</div></div>
    <div class="panel"><h3>🥚 ${t('mt_hatchery')}</h3><div data-h="mtInc"></div>
      <div class="row between wrap"><label class="check sm"><input type="checkbox" id="qAutoHatch" ${S.qol.autoHatch ? 'checked' : ''}> ${t('q_autohatch')}</label><button class="btn jade xs" id="qHatchAll" ${S.mt.eggs.length && S.mt.inc.length < M.incSlots(S) ? '' : 'disabled'}>🥚 ${t('q_hatchall')}</button></div>
      <div class="lbl">${t('mt_eggs', { n: S.mt.eggs.length })} <span class="chip tap" data-matinfo="egg">📖 ${t('src_where')}</span></div>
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
    const fm = e.target.closest('[data-mtfeedmax]'); if (fm && !fm.disabled) { const n = HV.QoL.feedMax(S, +fm.dataset.mtfeedmax); toast('🔴 −' + fmt(n), 'jade'); saveLocal(); return renderTab(); }
    if (e.target.closest('#qHatchAll')) { HV.QoL.hatchAll(S); saveLocal(); return renderTab(); }
    if (e.target.closest('#mtRelBatch')) { const r = +$('#mtRelR').value, n = S.mt.list.filter((b) => !b.lock && b.r <= r && !S.mt.act.includes(b.id) && S.mt.mount !== b.id && !HV.VanLy.away(S, b.id)).length; if (!n) return toast(t('q_release_none'), 'warn'); if (!(await confirmBox(t('q_release_confirm', { n })))) return; const o = HV.QoL.releaseBatch(S, r); toast(t('q_released', { n: o.n, y: fmt(o.yd) }), 'jade'); saveLocal(); return renderTab(); }
    const mo = e.target.closest('[data-mtmount]'); if (mo) { MT().setMount(S, +mo.dataset.mtmount); saveLocal(); return renderTab(); }
    const af = e.target.closest('[data-arfight]'); if (af && !af.disabled) { const o = arOpps.find((x) => String(x.id) === af.dataset.arfight); if (o) arenaFight(o); return; }
    if (e.target.closest('#arOnline')) { arLoadOnline(); return; }
    const xc = e.target.closest('[data-vlclaim]'); if (xc && !xc.disabled) { const o = HV.VanLy.claim(S, +xc.dataset.vlclaim); if (o) toast(t('vl_exp_back', { yd: fmt(o.yd), th: o.th, dh: o.dh }) + (o.egg ? ' · 🥚' : '') + (o.kb ? ' · ✦' : ''), 'gold'); saveLocal(); return renderTab(); }
    const va = e.target.closest('[data-vlall]'); if (va) { const r = HV.VanLy.claimAll(S, va.dataset.vlall === '1'); toast(t('vl_exp_allres', { n: r.n, yd: fmt(r.yd), b: r.back }) + (r.egg ? ' · 🥚' + r.egg : '') + (r.kb ? ' · ✦' : ''), 'gold'); saveLocal(); return renderTab(); }
    if (e.target.closest('#vlAuto')) { S.qol.expAuto = e.target.closest('#vlAuto').checked; saveLocal(); return; }
    if (e.target.closest('#mtFeedTeam')) { const n = HV.QoL.feedTeam(S); toast(n ? t('mt_feedteam_ok', { n: fmt(n) }) : t('not_enough'), n ? 'jade' : 'warn'); saveLocal(); return renderTab(); }
    if (e.target.closest('#vlSend')) { const ok = HV.VanLy.send(S, +$('#vlPet').value, $('#vlReg').value, +$('#vlH').value); toast(ok ? t('vl_exp_sent') : t('vl_exp_cant'), ok ? 'jade' : 'warn'); saveLocal(); return renderTab(); }
    const a = e.target.closest('[data-mtact]'); if (a) { MT().setActive(S, +a.dataset.mtact); saveLocal(); return renderTab(); }
    const l = e.target.closest('[data-mtlock]'); if (l) { const b = MT().byId(S, +l.dataset.mtlock); b.lock = !b.lock; saveLocal(); return renderTab(); }
    const r = e.target.closest('[data-mtrel]'); if (r && !r.disabled) { if (!(await confirmBox(t('mt_release_confirm')))) return; const g = MT().release(S, +r.dataset.mtrel); mtSel = null; toast('🔴 +' + fmt(g), 'jade'); saveLocal(); return renderTab(); }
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
    if (tx) tx.textContent = t('mt_xp', { a: fmt(bst.xp), b: fmt(need) }) + ' · 🔴 ' + fmt(S.mats.yd);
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
          ${id === 'tukhi' ? `<button class="btn jade sm" data-use="tukhi" data-n="10" data-dis="canuse:tukhi">${t('use')} ×10</button><button class="btn jade sm" data-use="tukhi" data-n="9999" data-dis="canuse:tukhi">${t('pill_useall')}</button>` : ''}
        </div>
        ${id === 'tukhi' ? `<div class="pfill"><small>${t('pill_fill')}</small>${[1, 2, 4, 8].map((h) => `<button class="btn gold xs" data-tkfill="${h}">${h}h<small data-b="tkcost:${h}"></small></button>`).join('')}</div>` : ''}
      </div>`;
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
  $$('[data-use]').forEach((b) => (b.onclick = () => { C.usePill(S, b.dataset.use, +(b.dataset.n || 1)); refresh(); }));
  $$('[data-tkfill]').forEach((b) => (b.onclick = () => {
    const h = +b.dataset.tkfill, r = C.fillTukhi(S, h * 3600);
    if (!r.used && !r.bought) return toast(r.short === undefined ? t('pill_already', { t: fmtTime(S.buff.tukhi) }) : t('not_enough'), 'warn');
    toast(t('pill_filled', { n: r.used, b: r.bought, t: fmtTime(S.buff.tukhi) }) + (r.short ? ' · ' + t('not_enough') : ''), r.short ? 'warn' : 'jade');
    saveLocal(); refresh();
  }));
}
