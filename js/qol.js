/* ============================================================
 * HUYỀN VIỆT — TIỆN ÍCH CHO NGƯỜI CHƠI LÂU NĂM (v2.1)
 * - Tự phân điểm tiềm năng theo tỉ lệ riêng (áp dụng mỗi khi có điểm mới, kể cả sau Trùng Sinh)
 * - 3 bộ build (Đạo Lộ chính/phụ + điểm Đạo Lộ + trận pháp + hành Pháp Tu + tỉ lệ tiềm năng)
 * - Tự Trùng Sinh (đạt cấp X / khi Đạo cơ tổn hại), giữ đạo lộ + linh căn
 * - Quét Tháp (thưởng lặp 10 tầng gần kỷ lục, hồi 4 giờ)
 * - Ma Thú: tự ấp, ấp tất cả, phóng sinh hàng loạt, cho ăn tối đa
 * - Rèn liên tục
 * - Săn quái khi vắng mặt (offline) — tính theo tốc độ săn thật gần nhất, 50% hiệu suất
 * Mọi trường lưu trong state.qol (giữ qua Trùng Sinh).
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;
  const POT = ['vit', 'str', 'bone', 'agi', 'spi'];

  HV.ON_NEW.push((s) => {
    if (!s.qol) s.qol = {};
    const q = s.qol;
    if (!q.potW) q.potW = Object.assign({ vit: 0, str: 0, bone: 0, agi: 0, spi: 0 }, (HV.PATHS[s.cls] || {}).auto || { vit: 1, str: 1 });
    if (q.autoPot === undefined) q.autoPot = false;
    if (!Array.isArray(q.presets)) q.presets = [null, null, null];
    if (!q.autoReb) q.autoReb = { on: false, lvl: 0, cripple: true };
    if (q.autoHatch === undefined) q.autoHatch = true;
    if (!q.sweepCd) q.sweepCd = 0;
    if (!q.hunt) q.hunt = { cycle: 6 };
    if (q.offHunt === undefined) q.offHunt = true;
    if (q.autoTrib === undefined) q.autoTrib = true;
    if (q.autoBest === undefined) q.autoBest = false;
    if (q.expAuto === undefined) q.expAuto = false;
    if (!s.tribEver) s.tribEver = {};
  });

  /* ---------- 1. tự phân điểm tiềm năng ---------- */
  function allocW(s, w) {
    const keys = POT.filter((k) => (w[k] || 0) > 0); if (!keys.length || s.free <= 0) return 0;
    const tot = keys.reduce((a, k) => a + w[k], 0), f = s.free;
    let used = 0;
    keys.forEach((k) => { const n = Math.floor((f * w[k]) / tot); s.pts[k] += n; used += n; });
    // phần dư: cộng vào chỉ số đang thiếu nhất so với tỉ lệ
    while (used < f) {
      const sum = POT.reduce((a, k) => a + s.pts[k], 0) || 1;
      const k = keys.slice().sort((a, b) => (s.pts[a] / sum - w[a] / tot) - (s.pts[b] / sum - w[b] / tot))[0];
      s.pts[k]++; used++;
    }
    s.free = 0;
    return f;
  }
  HV.TICKS.push((s) => { if (s.qol && s.qol.autoPot && s.free > 0) allocW(s, s.qol.potW); });

  /* ---------- 2. bộ build ---------- */
  function savePreset(s, i, name) {
    s.qol.presets[i] = { name: name || (HV.nm(HV.PATHS[s.paths.main]) + (s.paths.sub ? ' + ' + HV.nm(HV.PATHS[s.paths.sub]) : '')),
      main: s.paths.main, sub: s.paths.sub, pts: Object.assign({}, s.paths.pts), formation: (s.formation || []).slice(), phapEl: s.phapEl, potW: Object.assign({}, s.qol.potW) };
    return s.qol.presets[i];
  }
  const presetCost = (s) => (s.pathFreeReset ? 0 : Math.ceil(C.stoneRate(s) * 600));
  function applyPreset(s, i) {
    const p = s.qol.presets[i]; if (!p) return false;
    const cost = presetCost(s); if (s.stones < cost) return false;
    s.stones -= cost; s.pathFreeReset = false;
    const P = HV.Paths;
    P.setMain(s, p.main); P.setSub(s, p.sub && p.sub !== p.main ? p.sub : null); P.reset(s);
    // chia lại theo tỉ lệ đã lưu (tổng điểm có thể đã tăng/giảm)
    const tot = P.total(s), want = HV.PATH_IDS.reduce((a, id) => a + (p.pts[id] || 0), 0) || 1;
    let used = 0;
    HV.PATH_IDS.forEach((id) => { const n = Math.floor(((p.pts[id] || 0) * tot) / want); s.paths.pts[id] = n; used += n; });
    s.paths.pts[p.main] += Math.max(0, tot - used);
    C.ensureSkills(s);
    s.formation = (p.formation || []).slice(0, P.formSlots ? P.formSlots(s) : 2);
    if (p.phapEl) s.phapEl = p.phapEl;
    if (p.potW) s.qol.potW = Object.assign({}, p.potW);
    return true;
  }

  /* ---------- 3. tự trùng sinh ---------- */
  HV.TICKS.push((s) => {
    const a = s.qol && s.qol.autoReb; if (!a || !a.on || s._bf || s.trib || s._hell) return;
    if (!C.canRebirth(s)) return;
    const hit = (a.lvl > 0 && s.level >= a.lvl) || (a.cripple && s.crippled);
    if (!hit) return;
    const sub = s.paths ? s.paths.sub : null, main = s.cls;
    if (!C.rebirth(s, main, s.roots)) return;
    if (HV.Paths) { HV.Paths.setSub(s, sub); s.pathFreeReset = true; }
    s.hunt = false; s._hf = null;
    C.emit(s, 'autoReb', { n: s.rebirths, dq: s.lastDq });
  });

  /* ---------- 3b. Thiên Kiếp đã vượt (v2.2) ---------- */
  // save cũ: mọi Thiên Kiếp ở cảnh giới ≤ cảnh giới cao nhất từng đạt coi như đã vượt
  HV.ON_LOAD.push((s) => {
    if (s.tribEverInit) return;
    s.tribEver = s.tribEver || {};
    const rm = C.realmOf(s.maxLevel || s.level);
    (HV.TRIB_REALMS || []).forEach((r) => { if (r <= rm) s.tribEver[r] = 1; });
    s.tribEverInit = true;
  });
  HV.TICKS.push((s) => { if (s.qol && s.qol.autoTrib && !s._bf && C.canSkipTrib(s)) C.skipTrib(s); });
  HV.FV = Object.assign(HV.FV || {}, { 'qol.js': 3 }); // phiên bản file (ui kiểm tra khi thiếu cập nhật)

  /* ---------- 3c. v2.3: tự chuyển tới khu săn tốt nhất (sau Trùng Sinh leo lại cấp, đỡ phải đổi tay) ---------- */
  function bestRegion(s) {
    let best = null;
    HV.REGIONS.forEach((r) => { if (HV.Map.regionOpen(s, r) && (!best || r.cultX > best.cultX)) best = r; });
    return best;
  }
  let abT = 0;
  HV.TICKS.push((s, dt) => {
    abT += dt; if (abT < 5) return; abT = 0;
    if (!s.qol || !s.qol.autoBest || s._bf || s.trib || s._hell || s.spot) return;
    const b = bestRegion(s); if (b && b.id !== s.loc && HV.Map.travel(s, b.id, null)) C.emit(s, 'autoBest', { id: b.id });
  });
  // v2.3: cho cả đội Ma Thú đang mang theo ăn tối đa
  function feedTeam(s) { let n = 0; (s.mt.act || []).forEach((id) => (n += feedMax(s, id))); return n; }

  /* ---------- 4. quét tháp ---------- */
  const SWEEP_CD = 4 * 3600 * 1000, SWEEP_N = 10;
  const sweepLeft = (s) => Math.max(0, ((s.qol.sweepCd || 0) - Date.now()) / 1000);
  const canSweep = (s) => (s.towerBest || 0) >= 1 && HV.Tower.open(s) && sweepLeft(s) <= 0;
  function sweepTower(s) {
    if (!canSweep(s)) return null;
    s.qol.sweepCd = Date.now() + SWEEP_CD;
    const best = s.towerBest, from = Math.max(1, best - SWEEP_N + 1);
    let stones = 0;
    for (let f = from; f <= best; f++) {
      const r = HV.Events.apply(s, { stones: 60 + 10 * f });
      r.forEach((x) => { if (x.k === 'stones') stones += x.v; });
      (HV.KILL_HOOKS || []).forEach((h) => h(s, 'boss', { tier: 'mini', reward: {} }));
      (HV.KILL_HOOKS || []).forEach((h) => h(s, 'tower', { floor: f, first: false }));
    }
    return { from, to: best, stones };
  }

  /* ---------- 5. Ma Thú ---------- */
  function hatchAll(s) {
    const M = HV.MaThu; let n = 0;
    // trứng đặc biệt / phối giống trước
    s.mt.eggs.sort((a, b) => (b.sp ? 1 : 0) + (b.bred ? 1 : 0) - ((a.sp ? 1 : 0) + (a.bred ? 1 : 0)));
    while (s.mt.eggs.length && s.mt.inc.length < M.incSlots(s)) { if (!M.startHatch(s, 0)) break; n++; }
    return n;
  }
  HV.TICKS.push((s) => { if (s.mt && s.qol && s.qol.autoHatch && s.mt.eggs.length && s.mt.inc.length < HV.MaThu.incSlots(s)) hatchAll(s); });
  function releaseBatch(s, maxR) {
    const keep = new Set([...(s.mt.act || []), s.mt.mount].filter(Boolean));
    const ids = s.mt.list.filter((b) => !b.lock && !keep.has(b.id) && b.r <= maxR && !(HV.VanLy && HV.VanLy.away(s, b.id))).map((b) => b.id);
    let yd = 0; ids.forEach((id) => (yd += HV.MaThu.release(s, id)));
    return { n: ids.length, yd };
  }
  function feedMax(s, id) {
    const M = HV.MaThu, b = M.byId(s, id); if (!b) return 0;
    let used = 0;
    for (let i = 0; i < 2000; i++) {
      if (M.atWall(b) && b.xp >= M.xpNeed(b.g)) break;
      const need = Math.max(1, Math.ceil((M.xpNeed(b.g) - b.xp) / 5));
      const n = M.feed(s, id, need); if (!n) break; used += n;
    }
    return used;
  }

  /* ---------- 6. rèn liên tục ---------- */
  // mode 'one': tới khi thành công 1 lần · 'max': tới khi hết vật liệu / chạm giới hạn cảnh giới
  function forgeLoop(s, slot, mode) {
    const E = HV.Equip; let tries = 0, ok = 0;
    const g0 = s.equip[slot].g;
    while (tries < 500 && E.canForge(s, slot)) {
      const r = E.forge(s, slot); tries++;
      if (r && r.ok) { ok++; if (mode === 'one') break; }
    }
    return { tries, ok, from: g0, to: s.equip[slot].g };
  }

  /* ---------- 7. săn quái khi vắng mặt ---------- */
  // ghi lại nhịp săn thật (trung bình trượt) để ước lượng offline
  HV.KILL_HOOKS.push((s, kind) => { if (kind === 'mob' && s.qol) s.qol._lastKill = Date.now(); });
  HV.TICKS.push((s) => {
    const q = s.qol; if (!q || !s.hunt || !q._lastKill) return;
    if (q._lk && q._lastKill !== q._lk) { const c = Math.min(60, Math.max(0.8, (q._lastKill - q._lk) / 1000)); q.hunt.cycle = q.hunt.cycle * 0.9 + c * 0.1; }
    q._lk = q._lastKill;
  });
  HV.OFFLINE_HOOKS = HV.OFFLINE_HOOKS || [];
  HV.OFFLINE_HOOKS.push((s, secs) => {
    if (!s.qol || !s.qol.offHunt || !s.hunt || s.crippled || s.trib) return null;
    const h = s.qol.hunt, win = (s.hk || 0) / Math.max(1, (s.hk || 0) + (s.hd || 0)), kills = Math.min(6000, Math.floor(((secs * 0.5) / Math.max(1, h.cycle)) * win));
    if (kills <= 0) return null;
    const hk0 = s.hk || 0, eggs0 = s.mt ? s.mt.eggs.length : 0;
    for (let i = 0; i < kills; i++) {
      const elite = Math.random() < 0.1, mob = { tier: elite ? 'elite' : 'mob' };
      HV.Combat.mobReward(s, elite, Math.max(1, h.cycle - 1.2));
      s.hk = (s.hk || 0) + 1;
      (HV.KILL_HOOKS || []).forEach((f) => f(s, 'mob', mob));
    }
    s._ev = (s._ev || []).filter((e) => e.type !== 'mtEgg' && e.type !== 'levelup' && e.type !== 'skillup');
    return { kills: s.hk - hk0, eggs: (s.mt ? s.mt.eggs.length : 0) - eggs0 };
  });

  HV.QoL = { allocW, savePreset, applyPreset, presetCost, sweepTower, canSweep, sweepLeft, SWEEP_N, hatchAll, releaseBatch, feedMax, feedTeam, bestRegion, forgeLoop };
})(typeof window !== 'undefined' ? window : globalThis);
