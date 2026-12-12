/* ============================================================
 * HUYỀN VIỆT — CORE LOGIC (không đụng tới DOM, test được bằng node)
 * Vòng lặp: Tu luyện → Thu linh khí → Tăng tu vi → Bình cảnh (Đỉnh Phong)
 *         → Chuẩn bị đột phá → Tâm Ma / Thiên Kiếp → Thành công? → cảnh giới mới
 *                                                   → Thất bại: thụ thương, mất tài nguyên
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const MAXL = HV.MAX_LEVEL;
  HV.TRIB_POWER = HV.TRIB_POWER || 0.42;

  /* ---------- Hook mở rộng (map.js, events.js, ... đăng ký vào đây) ----------
   * HV.MODS: f(state) -> { key: value }. Key kết thúc bằng 'X' = nhân, còn lại = cộng.
   *   cultX, stoneX, cult, stones, hp, atk, def, spd, spi, bt, trib, skillxp, eventRate
   * HV.TICKS: f(state, dt)   HV.ON_NEW / HV.ON_LOAD / HV.ON_REBIRTH: f(state) */
  HV.MODS = HV.MODS || []; HV.TICKS = HV.TICKS || []; HV.BREAK_GUARDS = HV.BREAK_GUARDS || [];
  HV.ON_NEW = HV.ON_NEW || []; HV.ON_LOAD = HV.ON_LOAD || []; HV.ON_REBIRTH = HV.ON_REBIRTH || [];
  function extMods(state) {
    const m = { cultX: 1, stoneX: 1 };
    HV.MODS.forEach((f) => {
      const o = f(state) || {};
      for (const k in o) {
        if (k.endsWith('X')) m[k] = (m[k] == null ? 1 : m[k]) * o[k];
        else m[k] = (m[k] || 0) + o[k];
      }
    });
    return m;
  }

  /* ---------- helpers ---------- */
  // cảnh giới có số trọng khác nhau → tra bảng REALM_START (tìm nhị phân)
  function realmOf(L) {
    let lo = 0, hi = HV.REALMS.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (HV.REALM_START[mid] < L) lo = mid; else hi = mid - 1; }
    return lo;
  }
  const stageOf = (L) => L - 1 - HV.REALM_START[realmOf(L)];
  const tierOf = (L) => HV.REALMS[realmOf(L)].tier;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function genId() {
    const chars = 'abcdefghijkmnpqrstuvwxyz23456789';
    let s = '';
    const arr = new Uint32Array(20);
    if (G.crypto && G.crypto.getRandomValues) G.crypto.getRandomValues(arr);
    else for (let i = 0; i < 20; i++) arr[i] = Math.floor(Math.random() * 1e9);
    for (let i = 0; i < 20; i++) s += chars[arr[i] % chars.length];
    return s;
  }

  /* ---------- đường cong ---------- */
  /* v1.2: tu vi cần tăng nhanh hơn tốc độ tu luyện → cần Trùng Sinh (Đạo Quả) để vượt qua bức tường mỗi đại tầng */
  HV.TIER_WALL = [1, 1.5, 2.5, 5, 10, 25, 60, 150, 400];
  const tuviNeed = (L) => Math.floor(15 * Math.pow(1.106, L - 1) * HV.TIER_WALL[tierOf(L)]);
  function baseStats(L) {
    const g = Math.pow(1.12, L - 1);
    return { hp: 100 * g, atk: 10 * g, def: 6 * g, spd: 10 + (L - 1) * 0.6, spi: 10 * Math.pow(1.1, L - 1) };
  }
  const priceScale = (L) => Math.pow(1.09, L - 1);
  const pillCost = (id, L) => Math.ceil(HV.PILLS[id].base * priceScale(L));
  const skillXpNeed = (l) => Math.floor(10 * Math.pow(1.01, l));
  const trainCost = (l) => Math.floor(15 * Math.pow(1.04, l));

  /* ---------- linh căn ---------- */
  function rollRoots(rng) {
    rng = rng || Math.random;
    const W = HV.ROOT_COUNT_WEIGHTS;
    let r = rng() * 100, count = 1;
    for (let i = 1; i < W.length; i++) { r -= W[i]; if (r <= 0) { count = i; break; } count = i; }
    const pool = HV.ROOT_IDS.slice();
    const out = [];
    while (out.length < count) {
      const tot = pool.reduce((s, id) => s + HV.ROOTS[id].w, 0);
      let x = rng() * tot;
      for (let i = 0; i < pool.length; i++) {
        x -= HV.ROOTS[pool[i]].w;
        if (x <= 0) { out.push(pool[i]); pool.splice(i, 1); break; }
      }
    }
    return out;
  }
  const rootGrade = (roots) => HV.ROOT_GRADES[clamp(roots.length, 1, 5)];

  function rootMods(state) {
    const m = {};
    const scale = 1.5 / state.roots.length; // ít linh căn: mỗi căn mạnh hơn
    state.roots.forEach((id) => {
      const mods = HV.ROOTS[id].mods;
      for (const k in mods) m[k] = (m[k] || 0) + mods[k] * scale;
    });
    return m;
  }

  /* ---------- kỹ năng ---------- */
  function ensureSkills(state) {
    state.skills = state.skills || {};
    if (HV.Paths) HV.Paths.init(state);
    HV.SKILL_IDS.forEach((id) => { if (!state.skills[id]) state.skills[id] = { lvl: 0, xp: 0 }; });
    // mở công pháp theo điểm Đạo Lộ
    if (HV.Paths) HV.PATH_IDS.forEach((p) => HV.Paths.unlocked(state, p).forEach((id) => { if (state.skills[id].lvl < 1) state.skills[id].lvl = 1; }));
  }
  const skillLvl = (state, id) => (state.skills[id] ? state.skills[id].lvl : 0);
  const skillVal = (state, id) => HV.SKILLS[id].v(skillLvl(state, id));
  const totalSkillLevels = (state) => HV.SKILL_IDS.reduce((s, id) => s + skillLvl(state, id), 0);
  // Yêu cầu: mỗi cấp kỹ năng +0.01% sức mạnh
  const globalMult = (state) => 1 + totalSkillLevels(state) * HV.SKILL_POWER_PER_LEVEL;
  // v1.3: cls = đạo lộ chính. Truyền state để lấy đúng công pháp đã mở.
  const classSkills = (cls) => (HV.PATHS && HV.PATHS[cls] ? HV.PATHS[cls].skills.slice() : HV.SKILL_IDS.filter((id) => HV.SKILLS[id].cls === cls));
  const passiveOf = (x) => classSkills(typeof x === 'object' ? x.cls : x).find((id) => HV.SKILLS[id].type === 'passive');
  const activesOf = (x) => (typeof x === 'object' && HV.Paths ? HV.Paths.actives(x) : classSkills(x).filter((id) => HV.SKILLS[id].type === 'active'));
  // gộp bị động: đạo lộ chính 100%, phụ 50%
  function passiveMods(state) {
    const o = {};
    const list = HV.Paths ? HV.Paths.passives(state) : [{ id: passiveOf(state), f: 1 }];
    list.forEach(({ id, f }) => {
      const v = skillVal(state, id);
      for (const k in v) if (typeof v[k] === 'number') o[k] = (o[k] || 0) + v[k] * f;
    });
    return o;
  }
  const pathMods = (state) => (HV.Paths ? HV.Paths.mods(state) : Object.assign({ cult: 0, bt: 0, crit: 0.05 }, HV.CLASSES[state.cls].mult, HV.CLASSES[state.cls]));

  function addSkillXp(state, id, x) {
    const s = state.skills[id];
    if (!s || s.lvl < 1) return 0;
    s.xp += x;
    let ups = 0;
    while (s.xp >= skillXpNeed(s.lvl)) { s.xp -= skillXpNeed(s.lvl); s.lvl++; ups++; }
    if (ups) emit(state, 'skillup', { id, lvl: s.lvl });
    return ups;
  }
  function trainSkill(state, id, times) {
    times = times || 1;
    let done = 0;
    const s = state.skills[id];
    if (!s || s.lvl < 1) return 0;
    for (let i = 0; i < times; i++) {
      const c = trainCost(s.lvl);
      if (state.stones < c) break;
      state.stones -= c; s.lvl++; done++;
    }
    if (done) emit(state, 'skillup', { id, lvl: s.lvl });
    return done;
  }

  /* ---------- chỉ số ---------- */
  function stats(state) {
    const L = state.level, b = baseStats(L), pm = pathMods(state);
    const c = { mult: pm, crit: pm.crit };
    const rm = rootMods(state);
    const pas = passiveMods(state);
    const gm = globalMult(state) * dqStat(state);
    const p = state.pts;
    const em = extMods(state);
    // điểm tiềm năng: +0,5%/điểm tới 200 điểm, sau đó giảm dần (căn bậc hai) để build không lệch quá mức
    const pb = (n) => (n <= 200 ? 0.005 * n : 1 + 0.07 * (Math.sqrt(n) - Math.sqrt(200)));
    const o = {};
    o.hp = b.hp * c.mult.hp * (1 + (rm.hp || 0) + (pas.hp || 0) + (em.hp || 0)) * (1 + pb(p.vit)) * gm;
    o.atk = b.atk * c.mult.atk * (1 + (rm.atk || 0) + (pas.atk || 0) + (em.atk || 0)) * (1 + pb(p.str)) * gm;
    o.def = b.def * c.mult.def * (1 + (rm.def || 0) + (pas.def || 0) + (em.def || 0)) * (1 + pb(p.bone)) * gm;
    o.spd = (b.spd * c.mult.spd + 0.2 * p.agi) * (1 + (rm.spd || 0) + (pas.spd || 0) + (em.spd || 0)) * gm;
    o.spi = b.spi * c.mult.spi * (1 + (rm.spi || 0) + (pas.spi || 0) + (em.spi || 0)) * (1 + pb(p.spi)) * gm;
    o.crit = clamp((c.crit || 0) + (rm.crit || 0) + (pas.crit || 0) + (em.crit || 0), 0, 0.75);
    o.regen = 0.01 + (rm.regen || 0); // %HP/giây (độ kiếp)
    o.tribRes = clamp((rm.trib || 0) + (em.trib || 0), 0, 0.7);
    o.cdr = clamp((rm.cd || 0) + Math.max(0, (o.spd / b.spd - 1) * 0.25), 0, 0.5);
    o.suppress = rm.suppress || 0;
    o.lifesteal = pm.lifesteal || 0;
    o.pill = rm.pill || 0;
    o.power = Math.floor(o.atk * 3 + o.def * 2 + o.hp * 0.3 + o.spd * 5 + o.spi);
    o.gm = gm;
    return o;
  }

  function cultRate(state) {
    const L = state.level, c = pathMods(state);
    const rm = rootMods(state);
    const pas = passiveMods(state);
    const purity = rootGrade(state.roots).purity;
    const em = extMods(state);
    let r = Math.pow(1.08, L - 1) * dqCult(state) * purity * (1 + c.cult + (rm.cult || 0) + (pas.cult || 0) + (em.cult || 0) + state.pts.spi * 0.003) * globalMult(state) * em.cultX;
    if (state.buff.tukhi > 0) r *= 2 * (1 + (rm.pill || 0) * 0.5);
    if (state.injury > 0) r *= 0.5;
    return r;
  }
  const stoneRate = (state) => {
    const em = extMods(state);
    return 0.4 * priceScale(state.level) * em.stoneX * (1 + (em.stones || 0)) * (state.injury > 0 ? 0.5 : 1);
  };

  /* ---------- Đạo Quả (thưởng Trùng Sinh, giữ vĩnh viễn) ---------- */
  const dqGain = (L, crippled) => Math.floor(3 * Math.pow(1.022, L) * (L < HV.REBIRTH_LEVEL ? 0.5 : 1));
  const dqCult = (state) => 1 + 0.05 * (state.dq || 0);
  const dqStat = (state) => 1 + 0.1 * Math.log10(1 + (state.dq || 0));

  /* ---------- trạng thái ---------- */
  function newState(name, cls, roots) {
    const s = {
      v: 4, dq: 0, uid: genId(), name: String(name || 'Đạo Hữu').slice(0, 20), cls, roots: roots || rollRoots(),
      level: 1, maxLevel: 1, tuvi: 0, stones: 0,
      pts: { vit: 0, str: 0, bone: 0, agi: 0, spi: 0 }, free: 0,
      skills: {}, pills: { tukhi: 0, phacanh: 0, hoithuong: 0 }, buff: { tukhi: 0 }, injury: 0,
      rebirths: 0, rerolls: 3, autoTrib: false,
      st: { tribWin: 0, tribFail: 0, btWin: 0, btFail: 0, clicks: 0, playSec: 0 },
      lastTs: Date.now(), created: Date.now(), lang: 'vi', trib: null, _ev: [],
    };
    ensureSkills(s);
    HV.ON_NEW.forEach((f) => f(s));
    return s;
  }
  /* Save v1.0–v1.1 (18 cảnh giới × 11) → v1.2. Giữ nguyên tên cảnh giới, trọng quy đổi theo tỉ lệ.
     Tặng Đạo Quả bồi hoàn = 50% lượng nhận được nếu trùng sinh ở cấp cao nhất. */
  function migrateV1(o) {
    const oldMax = o.maxLevel || o.level || 1;
    o.level = HV.migrateLevel(o.level || 1);
    o.maxLevel = Math.max(o.level, HV.migrateLevel(oldMax));
    o.tuvi = 0;
    o.dq = Math.floor(dqGain(o.maxLevel) * 0.5);
    const pts = o.pts || {};
    const spent = ['vit', 'str', 'bone', 'agi', 'spi'].reduce((a, k) => a + (pts[k] || 0), 0);
    const total = HV.POINTS_PER_LEVEL * (o.level - 1) + HV.POINTS_PER_REALM * realmOf(o.level);
    o.free = Math.max(o.free || 0, total - spent);
    o.migr = 'v1';
    o.migFrom = { old: oldMax, level: o.maxLevel, dq: o.dq };
    o.v = 2;
  }
  function emit(state, type, data) { (state._ev = state._ev || []).push({ type, data }); }

  function serialize(state) {
    const o = Object.assign({}, state);
    Object.keys(o).forEach((k) => { if (k[0] === '_') delete o[k]; });
    delete o.trib;
    o.lastTs = Date.now();
    return JSON.stringify(o);
  }
  function deserialize(str) {
    const o = typeof str === 'string' ? JSON.parse(str) : str;
    if (!o || !o.cls || !HV.CLASSES[o.cls] || !Array.isArray(o.roots)) throw new Error('bad save');
    if (!o.v || o.v < 2) migrateV1(o);
    if (o.v < 3) { o.v = 3; o.migV3 = true; } // v1.2 → v1.3: class → Đạo Lộ (HV.Paths.init chuyển đổi)
    if (o.v < 4) { o.v = 4; o.migV4 = true; o.ptsFreeReset = true; } // v1.4: tặng 1 lần tẩy điểm tiềm năng miễn phí
    const base = newState(o.name, o.cls, o.roots);
    const s = Object.assign(base, o);
    s.pts = Object.assign({ vit: 0, str: 0, bone: 0, agi: 0, spi: 0 }, o.pts);
    s.pills = Object.assign({ tukhi: 0, phacanh: 0, hoithuong: 0 }, o.pills);
    s.buff = Object.assign({ tukhi: 0 }, o.buff);
    s.st = Object.assign(base.st, o.st);
    s.level = clamp(s.level | 0, 1, MAXL);
    s.maxLevel = Math.max(s.maxLevel | 0, s.level);
    s._ev = []; s.trib = null;
    if (!o.paths) { delete s.paths; delete s.formation; delete s.phapEl; } // save cũ: tạo Đạo Lộ từ class + đầy đủ điểm
    ensureSkills(s);
    HV.ON_NEW.forEach((f) => f(s));
    HV.ON_LOAD.forEach((f) => f(s));
    if (s.tribPending) { s.tribPending = false; s.st.tribFail++; injure(s, true); }
    return s;
  }

  /* ---------- tu luyện ---------- */
  const isBottleneck = (state) => stageOf(state.level) === HV.stagesOf(realmOf(state.level)) - 1 || state.level >= MAXL;

  function addTuvi(state, g) {
    state.tuvi += g;
    let need = tuviNeed(state.level);
    while (state.tuvi >= need && !isBottleneck(state)) {
      state.tuvi -= need;
      state.level++;
      state.free += HV.POINTS_PER_LEVEL;
      if (state.level > state.maxLevel) state.maxLevel = state.level;
      emit(state, 'levelup', { level: state.level });
      need = tuviNeed(state.level);
    }
    if (isBottleneck(state) && state.tuvi > need) state.tuvi = need; // bình cảnh
  }

  function tick(state, dt) {
    if (state.trib) return;
    state.st.playSec += dt;
    if (state.buff.tukhi > 0) state.buff.tukhi = Math.max(0, state.buff.tukhi - dt);
    if (state.injury > 0) {
      state.injury = Math.max(0, state.injury - dt);
      if (state.injury === 0) emit(state, 'healed');
    }
    addTuvi(state, cultRate(state) * dt);
    state.stones += stoneRate(state) * dt;
    // v2.2.7: mỗi tính năng chạy riêng — một tính năng lỗi không làm đứng cả săn quái / tu luyện
    HV.TICKS.forEach((f, i) => { try { f(state, dt); } catch (e) { if (!HV._tickErr) { HV._tickErr = 1; console.error('tick', i, e); if (HV.onTickError) HV.onTickError(e); } } });
    addSkillXp(state, passiveOf(state), dt * (1 + (extMods(state).skillxp || 0))); // công pháp bị động luyện theo thời gian
  }

  function clickCultivate(state) {
    if (state.trib) return 0;
    const g = cultRate(state) * 0.6 + 1;
    addTuvi(state, g);
    state.stones += stoneRate(state) * 0.3;
    addSkillXp(state, passiveOf(state), 0.25);
    state.st.clicks++;
    return g;
  }

  function offline(state, now) {
    const secs = Math.min(8 * 3600, Math.max(0, ((now || Date.now()) - (state.lastTs || Date.now())) / 1000));
    if (secs < 30) return null;
    const L0 = state.level, s0 = state.stones;
    // mô phỏng theo từng khúc để tốc độ tăng theo cấp
    let left = secs;
    while (left > 0) {
      const step = Math.min(left, 60);
      state.buff.tukhi = Math.max(0, state.buff.tukhi - step);
      state.injury = Math.max(0, state.injury - step);
      addTuvi(state, cultRate(state) * step * 0.5);
      state.stones += stoneRate(state) * step * 0.5;
      left -= step;
    }
    addSkillXp(state, passiveOf(state), secs * 0.5);
    let hunt = null; // v2.1: săn quái khi vắng mặt
    (HV.OFFLINE_HOOKS || []).forEach((f) => { try { const r = f(state, secs); if (r) hunt = r; } catch (e) { console.error(e); } });
    state._ev = state._ev.filter((e) => e.type !== 'levelup' && e.type !== 'skillup');
    return { secs, levels: state.level - L0, stones: state.stones - s0, hunt };
  }

  /* ---------- điểm tiềm năng ---------- */
  function allocate(state, key, n) {
    n = Math.min(n || 1, state.free);
    if (n <= 0 || !(key in state.pts)) return 0;
    state.pts[key] += n; state.free -= n;
    return n;
  }
  // Tẩy Tủy: hoàn trả toàn bộ điểm tiềm năng (miễn phí 1 lần khi cập nhật v1.4, sau đó tốn 10 phút thu nhập linh thạch)
  const ptsResetCost = (state) => (state.ptsFreeReset ? 0 : Math.ceil(stoneRate(state) * 600));
  function resetPoints(state) {
    const c = ptsResetCost(state);
    if (state.stones < c) return false;
    state.stones -= c;
    const sum = Object.values(state.pts).reduce((a, b) => a + b, 0);
    state.pts = { vit: 0, str: 0, bone: 0, agi: 0, spi: 0 };
    state.free += sum;
    state.ptsFreeReset = false;
    return true;
  }
  function autoAllocate(state) {
    const w = (HV.PATHS && HV.PATHS[state.cls] ? HV.PATHS[state.cls] : HV.CLASSES[state.cls]).auto;
    const keys = Object.keys(w).filter((k) => w[k] > 0);
    const tot = keys.reduce((s, k) => s + w[k], 0);
    const f = state.free;
    let used = 0;
    keys.forEach((k) => { const n = Math.floor((f * w[k]) / tot); state.pts[k] += n; used += n; });
    let i = 0;
    while (used < f) { state.pts[keys[i % keys.length]]++; used++; i++; }
    state.free = 0;
  }

  /* ---------- đan dược ---------- */
  function buyPill(state, id, n) {
    n = n || 1;
    const P = HV.PILLS[id];
    let got = 0;
    for (let i = 0; i < n; i++) {
      if (P.max && state.pills[id] >= P.max) break;
      const c = pillCost(id, state.level);
      if (state.stones < c) break;
      state.stones -= c; state.pills[id]++; got++;
    }
    return got;
  }
  function usePill(state, id, n) {
    if (state.pills[id] <= 0) return false;
    if (id === 'tukhi') { const k = Math.max(1, Math.min(n || 1, state.pills.tukhi)); state.pills.tukhi -= k; state.buff.tukhi += 60 * k; return k; } // v2.2.6: dùng nhiều viên một lần

    if (id === 'hoithuong') { if (state.injury <= 0) return false; state.pills.hoithuong--; state.injury = 0; emit(state, 'healed'); return true; }
    return false; // phacanh dùng tự động khi đột phá
  }

  // v2.2.6: nạp Tụ Khí cho đủ `secs` giây — dùng đan có sẵn trước, thiếu thì mua thêm
  const tukhiNeed = (state, secs) => Math.max(0, Math.ceil((secs - (state.buff.tukhi || 0)) / 60));
  function tukhiPlan(state, secs) {
    const need = tukhiNeed(state, secs), own = Math.min(need, state.pills.tukhi || 0), buy = need - own;
    return { need, own, buy, cost: buy * pillCost('tukhi', state.level) };
  }
  function fillTukhi(state, secs) {
    const p = tukhiPlan(state, secs);
    if (!p.need) return { used: 0, bought: 0 };
    const bought = p.buy ? buyPill(state, 'tukhi', p.buy) : 0;
    const used = usePill(state, 'tukhi', p.own + bought) || 0;
    return { used, bought, short: bought < p.buy };
  }

  /* ---------- đột phá ---------- */
  const canBreak = (state) => !state.trib && state.level < MAXL && isBottleneck(state) && state.tuvi >= tuviNeed(state.level) && state.injury <= 0 && HV.BREAK_GUARDS.every((f) => f(state));
  const nextRealm = (state) => realmOf(state.level) + 1;
  const breakKind = (state) => (HV.TRIB_REALMS.includes(nextRealm(state)) ? 'trib' : 'tam');

  function breakChance(state) {
    const r = nextRealm(state);
    const c = pathMods(state);
    const pas = passiveMods(state);
    let ch = Math.max(0.35, 0.95 - 0.02 * r);
    ch += c.bt + (pas.bt || 0) + (extMods(state).bt || 0) + Math.min(0.15, state.pts.spi * 0.001) + 0.15 * state.pills.phacanh;
    return clamp(ch, 0.05, 0.99);
  }

  function advanceRealm(state) {
    state.tuvi = 0;
    state.level++;
    state.free += HV.POINTS_PER_REALM;
    if (state.level > state.maxLevel) state.maxLevel = state.level;
    emit(state, 'realmup', { realm: realmOf(state.level), level: state.level });
  }
  function injure(state, severe) {
    state.injury = severe ? 180 : 90;
    const lostT = state.tuvi * 0.3, lostS = state.stones * (severe ? 0.15 : 0.1);
    state.tuvi -= lostT; state.stones -= lostS;
    emit(state, 'injured', { severe, lostT, lostS });
  }

  // Vượt Tâm Ma (đột phá thường)
  function attemptTam(state, rng) {
    if (!canBreak(state) || breakKind(state) !== 'tam') return null;
    const ch = breakChance(state);
    state.pills.phacanh = 0;
    const ok = (rng || Math.random)() < ch;
    if (ok) { state.st.btWin++; advanceRealm(state); }
    else { state.st.btFail++; injure(state, false); }
    return { ok, chance: ch };
  }

  /* ---------- Thiên Kiếp ---------- */
  function tribInfo(state) {
    const r = nextRealm(state);
    const tier = HV.REALMS[r].tier;
    return { r, tier, n: r === 16 ? 15 : 5 + 2 * tier };
  }

  function startTrib(state) {
    if (!canBreak(state) || breakKind(state) !== 'trib') return null;
    const info = tribInfo(state);
    const st = stats(state), bs = baseStats(state.level + 1);
    const diff = 1 + 0.04 * info.tier;
    const T = {
      r: info.r, n: info.n, i: 0, t: 0, next: 2.5, interval: 1.7,
      hp: st.hp, max: st.hp, shield: st.hp * 0.15 * state.pills.phacanh,
      drV: 0, drT: 0, hotV: 0, hotT: 0, dodge: false, intercept: 0, cds: {},
      boltBase: (bs.hp * 0.5 + st.hp * 0.5) * HV.TRIB_POWER * diff, defK: bs.def * 3, def: st.def, res: st.tribRes,
      regen: st.regen, cdr: st.cdr, atkRatio: st.atk / bs.atk,
      done: false, win: false, last: null, uses: 0,
    };
    state.pills.phacanh = 0;
    state.trib = T;
    state.tribPending = true; // thoát giữa chừng = thất bại
    emit(state, 'tribStart', { n: T.n });
    return T;
  }

  function boltMult(T, i) {
    let m = 0.75 + (0.6 * i) / Math.max(1, T.n - 1);
    if (i === T.n - 1) m *= 1.5; // đạo lôi cuối
    return m;
  }

  function tribUse(state, id) {
    const T = state.trib;
    if (!T || T.done) return false;
    const S = HV.SKILLS[id];
    if (!S || S.type !== 'active' || !activesOf(state).includes(id) || (HV.TRIB_KINDS && !HV.TRIB_KINDS.includes(S.kind))) return false;
    if ((T.cds[id] || 0) > 0) return false;
    const v = skillVal(state, id);
    if (v.heal) T.hp = Math.min(T.max, T.hp + T.max * v.heal);
    if (v.shield) T.shield += T.max * v.shield;
    if (v.dr) { T.drV = Math.max(T.drV, v.dr); T.drT = Math.max(T.drT, v.dur); }
    if (v.hot) { T.hotV = v.hot; T.hotT = v.dur; }
    if (v.dodge) T.dodge = true;
    if (v.intercept) T.intercept = Math.min(0.95, v.intercept * clamp(0.8 + 0.2 * T.atkRatio, 0.8, 1.3));
    T.cds[id] = S.cd * (1 - T.cdr);
    T.uses++;
    addSkillXp(state, id, 3);
    emit(state, 'skillUsed', { id });
    return true;
  }

  function strike(state) {
    const T = state.trib;
    let dmg = T.boltBase * boltMult(T, T.i) * (0.85 + Math.random() * 0.3);
    const info = { i: T.i, raw: dmg, dodged: false, cut: 0, absorbed: 0, dmg: 0, last: T.i === T.n - 1 };
    dmg *= 1 - T.def / (T.def + T.defK);
    dmg *= 1 - T.res;
    if (T.dodge) { T.dodge = false; info.dodged = true; dmg = 0; }
    if (T.intercept > 0) { info.cut = T.intercept; dmg *= 1 - T.intercept; T.intercept = 0; }
    if (T.drT > 0) dmg *= 1 - T.drV;
    if (T.shield > 0) { const a = Math.min(T.shield, dmg); T.shield -= a; dmg -= a; info.absorbed = a; }
    T.hp -= dmg; info.dmg = dmg;
    T.last = info;
    T.i++;
    T.next += T.interval * Math.pow(0.97, T.i);
    emit(state, 'bolt', info);
    if (T.hp <= 0) { T.hp = 0; T.done = true; T.win = false; }
    else if (T.i >= T.n) { T.done = true; T.win = true; }
  }

  function tribTick(state, dt) {
    const T = state.trib;
    if (!T || T.done) return;
    T.t += dt;
    for (const k in T.cds) T.cds[k] = Math.max(0, T.cds[k] - dt);
    if (T.drT > 0) T.drT = Math.max(0, T.drT - dt);
    if (T.hotT > 0) { T.hp = Math.min(T.max, T.hp + T.max * T.hotV * dt); T.hotT = Math.max(0, T.hotT - dt); }
    T.hp = Math.min(T.max, T.hp + T.max * T.regen * dt);
    if (T.t >= T.next) strike(state);
  }

  // AI tự động dùng kỹ năng
  function tribAuto(state) {
    const T = state.trib;
    if (!T || T.done) return;
    const acts = activesOf(state).filter((id) => !HV.TRIB_KINDS || HV.TRIB_KINDS.includes(HV.SKILLS[id].kind));
    const ready = (id) => (T.cds[id] || 0) <= 0;
    const hpR = T.hp / T.max;
    const tt = T.next - T.t;
    const bigNext = T.i === T.n - 1;
    for (const id of acts) {
      const k = HV.SKILLS[id].kind;
      if (k === 'heal' && ready(id) && hpR < (bigNext ? 0.8 : 0.55)) { tribUse(state, id); return; }
      if (k === 'hot' && ready(id) && hpR < 0.75) { tribUse(state, id); return; }
    }
    if (tt < 0.5) {
      const guarded = T.dodge || T.intercept > 0 || T.drT > tt;
      if (!guarded) {
        const order = ['dodge', 'intercept', 'dr', 'shield'];
        for (const k of order) {
          const id = acts.find((a) => HV.SKILLS[a].kind === k && ready(a));
          if (id) { tribUse(state, id); return; }
        }
      }
      const sh = acts.find((a) => HV.SKILLS[a].kind === 'shield' && ready(a));
      if (sh && T.shield < T.max * 0.1) tribUse(state, sh);
    }
  }

  function finishTrib(state) {
    const T = state.trib;
    if (!T || !T.done) return null;
    const res = { win: T.win, r: T.r };
    state.trib = null;
    state.tribPending = false;
    if (T.win) {
      state.st.tribWin++;
      (state.tribEver = state.tribEver || {})[T.r] = 1; // v2.2: nhớ Thiên Kiếp đã vượt (giữ qua Trùng Sinh)
      advanceRealm(state);
      activesOf(state).forEach((id) => addSkillXp(state, id, 10 + T.n));
    } else {
      state.st.tribFail++;
      injure(state, true);
    }
    return res;
  }

  /* ---------- Trùng sinh ---------- */
  // v2.2: bỏ qua Thiên Kiếp đã từng vượt ở kiếp trước
  // v2.2.3: bỏ qua KHÔNG cần lành thương (Thiên Kiếp đã vượt rồi) — chỉ cần đủ tu vi ở bình cảnh
  const canSkipTrib = (state) => !state.trib && state.level < MAXL && isBottleneck(state) && state.tuvi >= tuviNeed(state.level) && HV.BREAK_GUARDS.every((f) => f(state))
    && breakKind(state) === 'trib' && !!(state.tribEver && state.tribEver[nextRealm(state)]);
  function skipTrib(state) {
    if (!canSkipTrib(state)) return false;
    const r = nextRealm(state);
    advanceRealm(state);
    emit(state, 'tribSkip', { r });
    return true;
  }
  const canRebirth = (state) => (state.level >= HV.REBIRTH_LEVEL || !!state.crippled) && !state.trib && !state._bf;
  function rebirth(state, cls, roots) {
    if (!canRebirth(state)) return false;
    const gain = dqGain(state.level);
    state.dq = (state.dq || 0) + gain;
    state.lastDq = gain;
    if (HV.Paths && HV.PATHS[cls]) HV.Paths.setMain(state, cls);
    Object.assign(state, {
      cls: state.paths ? state.paths.main : cls, roots, level: 1, tuvi: 0, stones: 0,
      pts: { vit: 0, str: 0, bone: 0, agi: 0, spi: 0 }, free: 0,
      pills: { tukhi: 0, phacanh: 0, hoithuong: 0 }, buff: { tukhi: 0 }, injury: 0,
      rerolls: 3, trib: null,
    });
    state.rebirths++;
    ensureSkills(state); // giữ cấp kỹ năng cũ, mở kỹ năng class mới
    HV.ON_REBIRTH.forEach((f) => f(state));
    emit(state, 'rebirth', { n: state.rebirths });
    return true;
  }

  HV.Core = {
    realmOf, stageOf, tierOf, dqGain, dqCult, dqStat, tuviNeed, baseStats, pillCost, skillXpNeed, trainCost, genId,
    rollRoots, rootGrade, rootMods, ensureSkills, skillLvl, skillVal, totalSkillLevels, globalMult,
    classSkills, passiveOf, activesOf, addSkillXp, trainSkill,
    extMods, passiveMods, pathMods, stats, cultRate, stoneRate, newState, serialize, deserialize, emit,
    isBottleneck, addTuvi, tick, clickCultivate, offline, allocate, autoAllocate, resetPoints, ptsResetCost,
    buyPill, usePill, tukhiPlan, fillTukhi, canBreak, nextRealm, breakKind, breakChance, attemptTam,
    FV: 3, canSkipTrib, skipTrib, tribInfo, startTrib, tribUse, tribTick, tribAuto, finishTrib, canRebirth, rebirth,
  };
})(typeof window !== 'undefined' ? window : globalThis);
