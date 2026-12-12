/* ============================================================
 * HUYỀN VIỆT — GIAO DIỆN · ui-sys.js
 * Tab Hệ Thống, xử lý sự kiện, vòng lặp, khởi động (NẠP CUỐI)
 * Giao diện tách thành 9 file ui-*.js (v2.2.1). Các file KHÔNG bọc IIFE: biến/hàm cấp cao
 * dùng chung qua phạm vi toàn cục của trang → nạp đúng thứ tự trong index.html,
 * ui-core.js đầu tiên, ui-sys.js cuối cùng. Không đặt trùng tên giữa các file.
 * ============================================================ */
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
      <label class="check"><input type="checkbox" id="qAutoBest" ${S.qol.autoBest ? 'checked' : ''}> ${t('q_autobest')}</label>
      <label class="check"><input type="checkbox" id="qAutoTrib" ${S.qol.autoTrib ? 'checked' : ''}> ${t('q_autotrib')}</label>
      <small class="muted">${t('q_autotrib_desc', { n: Object.keys(S.tribEver || {}).length })}</small>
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
  $('#qAutoBest').onchange = (e) => { S.qol.autoBest = e.target.checked; saveLocal(); };
  $('#qAutoTrib').onchange = (e) => { S.qol.autoTrib = e.target.checked; saveLocal(); };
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
      case 'mythSpawn': toast(t('vl_spawn', { n: HV.nm(HV.Combat.BOSS[e.data.id]), r: HV.nm(HV.Map.region(e.data.region)) }), 'gold'); rerender = true; break;
      case 'mythGone': toast(t('vl_gone', { n: HV.nm(HV.Combat.BOSS[e.data.id]) }), 'warn'); rerender = true; break;
      case 'vlOpen': toast(t('vl_open', { r: HV.nm(HV.Map.region(e.data.region)) }), 'jade'); rerender = true; break;
      case 'ach': { const a = HV.Ach.BY[e.data.id]; toast(`🏆 ${HV.lang === 'en' ? a.en : a.vi} ${'★'.repeat(e.data.t)}` + (e.data.t >= 5 ? ' · 🎖 ' + HV.Ach.titleName(a.id, HV.lang) : ''), 'gold'); break; }
      case 'autoBest': toast('🧭 ' + t('q_autobest_go', { r: HV.nm(HV.Map.region(e.data.id)) }), 'jade'); rerender = true; break;
      case 'expAuto': toast(t('vl_exp_allres', { n: e.data.n, yd: fmt(e.data.yd), b: e.data.back }), 'gold'); rerender = true; break;
      case 'tongIn': toast(t('tg_in', { n: e.data.name }), 'gold'); rerender = true; break;
      case 'tongOut': toast(t('tg_out_' + e.data.why), 'warn'); rerender = true; break;
      case 'tribSkip': toast(t('trib_skipped', { r: realmName(e.data.r) }), 'jade'); rerender = true; break;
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
    // v2.2.7: trận boss / Thiên Kiếp dùng chung cửa sổ với các hộp thoại khác — nếu bị hộp khác che rồi đóng mất,
    // trận đứng yên mãi và săn quái chờ theo ("Đang tìm con mồi…"). Tự mở lại khi không còn hộp nào.
    const mFree = $('#modal').classList.contains('hidden');
    if (S._bf && mFree && !$('#bfArena')) openBossFight();
    if (S.trib && mFree && !$('#tbHp')) openTrib();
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
  // v2.2.3: báo ngay nếu thiếu file / file cũ chưa cập nhật (trước chỉ hiện khi tab bị lỗi)
  setTimeout(() => { const m = missingFiles(); if (!m.length) return; const d = document.createElement('div'); d.className = 'missbar';
    d.innerHTML = `⚠ ${t('err_missing')}: <b>${m.join(', ')}</b> <button class="btn xs" onclick="this.parentNode.remove()">✕</button>`; document.body.appendChild(d); }, 1200);
  HV.onTickError = (e) => toast('⚠ ' + t('err_title') + ': ' + (e && e.message ? e.message : e), 'bad');
  setInterval(logicLoop, 100);
  requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => { if (document.hidden) saveLocal(); });
  window.addEventListener('beforeunload', saveLocal);
}

HV.UI = { boot, toast, modal, fmt, get state() { return S; }, refresh, renderTab, renderShell };
document.addEventListener('DOMContentLoaded', boot);
