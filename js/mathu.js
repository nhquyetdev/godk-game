/* ============================================================
 * HUYỀN VIỆT — MA THÚ (v1.8)
 * Săn ở khu vực nào → có thể rơi Trứng Ma Thú của khu vực đó (loài theo yêu thú của khu vực).
 * Ấp trứng (thời gian thật) → nở ra Ma Thú: độ hiếm NGẪU NHIÊN, chỉ biết khi nở.
 *   ✨ Dị Sắc 1/4096: chỉ số ×1.5 + 1 đặc tính.  🦠 Ma Nhiễm 1/16384: mọi đặc tính ×2.
 * 99 giai (11 cấp bậc × 9 giai). Tên cấp bậc chưa đạt bị ẩn. Lên giai bằng KN (săn quái khi đang mang theo,
 * cho ăn 🔴 Yêu Đan); mỗi 9 giai phải Đột Phá Huyết Mạch (tốn vật liệu).
 * Ma Thú quá mạnh so với cảnh giới chủ nhân sẽ PHẢN CHỦ: bỏ đánh hoặc cắn chủ.
 * Ma Thú giữ qua Trùng Sinh. Thêm loài: tự sinh từ HV.MOBS của mọi khu vực + boss khu vực.
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;

  /* ---------- độ hiếm (tên bậc cao ẩn tới khi sở hữu) ---------- */
  HV.MT_RARITY = [
    null,
    { vi: 'Phàm Chủng', en: 'Common Breed', color: '#c9c3b4', m: 1, w: 5500 },
    { vi: 'Lương Chủng', en: 'Fine Breed', color: '#8ff0c6', m: 1.25, w: 2500 },
    { vi: 'Tinh Chủng', en: 'Elite Breed', color: '#5cb6f0', m: 1.6, w: 1200 },
    { vi: 'Dị Chủng', en: 'Rare Breed', color: '#b59cff', m: 2.1, w: 550 },
    { vi: 'Thánh Chủng', en: 'Holy Breed', color: '#ffd76a', m: 2.8, w: 200 },
    { vi: 'Thần Chủng', en: 'Divine Breed', color: '#ff6a5a', m: 4.0, w: 50 },
  ];
  HV.MT_SHINY = 1 / 4096;
  HV.MT_VIRUS = 1 / 16384;

  /* ---------- 99 giai ---------- */
  HV.MT_TIERS = [
    { vi: 'Phàm Thú', en: 'Mortal Beast' }, { vi: 'Linh Thú', en: 'Spirit Beast' }, { vi: 'Yêu Thú', en: 'Demon Beast' }, { vi: 'Đại Yêu', en: 'Great Demon' },
    { vi: 'Yêu Vương', en: 'Demon King' }, { vi: 'Yêu Hoàng', en: 'Demon Emperor' }, { vi: 'Yêu Đế', en: 'Demon Sovereign' }, { vi: 'Thánh Thú', en: 'Holy Beast' },
    { vi: 'Thần Thú', en: 'Divine Beast' }, { vi: 'Tổ Thú', en: 'Ancestral Beast' }, { vi: 'Hỗn Độn Thú Tổ', en: 'Chaos Beast Progenitor' },
  ];
  HV.MT_MAXG = HV.MT_TIERS.length * 9; // 99
  const GIAI = ['', 'Nhất', 'Nhị', 'Tam', 'Tứ', 'Ngũ', 'Lục', 'Thất', 'Bát', 'Cửu'];
  const tierOfG = (g) => Math.floor((g - 1) / 9);
  const xpNeed = (g) => Math.ceil(20 * Math.pow(1.09, g - 1));
  // đột phá huyết mạch: từ giai 9k → 9k+1 (t = cấp bậc mới 1…10)
  function bloodCost(t) {
    const c = { yd: 50 * t * t };
    if (t >= 4) c.th = 5 * t;
    if (t >= 7) c.dh = 6 * (t - 6);
    if (t >= 10) c.hd = 5;
    return c;
  }

  /* ---------- đặc tính ---------- */
  HV.MT_TRAITS = {
    hungbao: { icon: '💢', vi: 'Hung Bạo', en: 'Ferocious', dVi: 'Sát thương Ma Thú +{v}%', dEn: 'Beast damage +{v}%', v: 25 },
    toc: { icon: '💨', vi: 'Tật Phong', en: 'Swift', dVi: 'Tốc đánh Ma Thú +{v}%', dEn: 'Beast attack speed +{v}%', v: 25 },
    kiengiap: { icon: '🛡', vi: 'Kiên Giáp', en: 'Ironhide', dVi: 'Chủ nhân +{v}% phòng ngự', dEn: 'Owner +{v}% defense', v: 8 },
    huthuyet: { icon: '🩸', vi: 'Hút Huyết', en: 'Bloodsucker', dVi: 'Hồi cho chủ {v}% sát thương Ma Thú gây ra', dEn: 'Heals owner for {v}% of beast damage', v: 4 },
    linhduoc: { icon: '🌿', vi: 'Linh Dược', en: 'Herbal', dVi: 'Mỗi đòn hồi {v}‰ máu chủ nhân', dEn: 'Each hit heals {v}‰ of owner HP', v: 6 },
    phagiap: { icon: '🔨', vi: 'Phá Giáp', en: 'Sunder', dVi: 'Chủ nhân +{v}% xuyên giáp', dEn: 'Owner +{v}% armor pierce', v: 5 },
    baokich: { icon: '⚡', vi: 'Bạo Liệt', en: 'Savage', dVi: '{v}% đòn Ma Thú gây ×2', dEn: '{v}% of beast hits deal ×2', v: 15 },
    hoche: { icon: '🔰', vi: 'Hộ Chủ', en: 'Guardian', dVi: 'Đầu trận khiên {v}% máu chủ nhân', dEn: 'Owner starts with a {v}% HP shield', v: 8 },
    linhkhi: { icon: '☁', vi: 'Tụ Linh', en: 'Qi Gatherer', dVi: 'Chủ nhân +{v}% tu luyện', dEn: 'Owner +{v}% cultivation', v: 8 },
    thamlam: { icon: '💰', vi: 'Tham Lam', en: 'Greedy', dVi: 'Chủ nhân +{v}% linh thạch', dEn: 'Owner +{v}% spirit stones', v: 15 },
  };
  HV.MT_TRAIT_IDS = Object.keys(HV.MT_TRAITS);

  /* ---------- loài: tự sinh từ yêu thú + boss của mọi khu vực ---------- */
  HV.MT_SPECIES = {};
  HV.MT_BY_REGION = {};
  function buildSpecies() {
    HV.REGIONS.forEach((r) => {
      const pool = HV.MOBS[r.id]; if (!pool) return;
      const list = [];
      pool.list.forEach((m, i) => list.push({ id: r.id + '_' + i, region: r.id, icon: m.icon, vi: m.vi, en: m.en, el: m.el, base: 1 + 0.015 * r.realm, w: 30 }));
      if (pool.elite) list.push({ id: r.id + '_e', region: r.id, icon: pool.elite.icon, vi: pool.elite.vi, en: pool.elite.en, el: pool.elite.el, base: (1 + 0.015 * r.realm) * 1.15, w: 10 });
      list.forEach((sp) => (HV.MT_SPECIES[sp.id] = sp));
      HV.MT_BY_REGION[r.id] = list;
    });
    HV.BOSSES.forEach((b) => {
      if (b.tier !== 'regional' && b.tier !== 'mini') return;
      const reg = b.region || (HV.Map.spot(b.spot) || {}).region; const R = HV.Map.region(reg); if (!R) return;
      HV.MT_SPECIES['b_' + b.id] = { id: 'b_' + b.id, region: reg, boss: b.id, icon: b.icon, vi: b.vi, en: b.en, el: b.el, base: (1 + 0.015 * R.realm) * 1.35, w: 0 };
    });
  }
  HV.MT_EXTRA_SPECIES = HV.MT_EXTRA_SPECIES || []; // file khác thêm loài đặc biệt (Yêu Tổ…)

  /* ---------- trạng thái ---------- */
  HV.ON_NEW.push((s) => {
    if (!s.mt) s.mt = {};
    const m = s.mt;
    if (!Array.isArray(m.eggs)) m.eggs = [];
    if (!Array.isArray(m.inc)) m.inc = [];
    if (!Array.isArray(m.list)) m.list = [];
    if (!Array.isArray(m.act)) m.act = [];
    if (!m.nid) m.nid = 1;
    if (!m.seen) m.seen = {};
    if (!m.stat) m.stat = { hatched: 0, shiny: 0, virus: 0 };
    if (typeof s.mats.yd !== 'number') s.mats.yd = 0;
  });
  HV.MATS.yd = { icon: '🔴', vi: 'Yêu Đan', en: 'Demon Core', dVi: 'Rơi khi săn yêu thú; phóng sinh Ma Thú cũng nhận được. Cho Ma Thú ăn để lên giai.', dEn: 'Dropped while hunting, or by releasing beasts. Feed beasts to raise their grade.' };
  HV.MATS.yd.src = [['Săn yêu thú (Tinh Anh nhiều hơn, bản đồ cao nhiều hơn)', 'Hunting (more from elites and higher maps)'], ['Phóng sinh Ma Thú', 'Releasing beasts'],
    ['Đấu Trường Ma Thú', 'Beast Arena'], ['Vạn Lý Hành: boss Thần Thoại, Thần Thú Du Hành, Viễn Chinh', 'The Long Journey: Myth bosses, Wandering Myths, Expeditions'], ['Nhặt trứng khi túi trứng đã đầy', 'Finding an egg while the egg bag is full']];
  HV.MAT_IDS = Object.keys(HV.MATS);

  const EGG_MAX = 30, LIST_MAX = 40;
  const incSlots = (s) => 2 + (C.realmOf(s.maxLevel || s.level) >= 45 ? 1 : 0);
  const actSlots = (s) => (s.paths && s.paths.main === 'ngu' ? 2 : 1);
  const hatchSecs = (egg) => 480 * (HV.Map.tierOf(egg.reg) || 1) * (egg.sp ? 1.5 : 1);
  // ngự lực: giai cao nhất Ma Thú chịu nghe lời
  const ctrlCap = (s) => 5 + Math.floor(C.realmOf(s.maxLevel || s.level) * 1.45) + (s.paths && s.paths.main === 'ngu' ? 10 : 0); // v1.9: Ngự Linh Sư +10
  // "giai hiệu dụng" để so với ngự lực (độ hiếm / dị sắc / ma nhiễm làm Ma Thú khó thuần hơn)
  const effG = (b) => b.g + (b.r - 1) * 3 + (b.sh ? 3 : 0) + (b.vr ? 6 : 0);
  function disobey(s, b) { const over = effG(b) - ctrlCap(s); return over > 0 ? Math.min(0.85, 0.25 + 0.06 * over) : 0; }
  const byId = (s, id) => s.mt.list.find((b) => b.id === id);
  const active = (s) => s.mt.act.map((id) => byId(s, id)).filter(Boolean).slice(0, actSlots(s));

  function traitVal(b, t) { return HV.MT_TRAITS[t].v * (b.vr ? 2 : 1) * (1 + 0.01 * b.g); }
  // v1.9: nén chênh lệch (căn) để Ma Thú thường vẫn hữu dụng, Ma Thú xịn mạnh nhưng không phá game
  HV.MT_BAL = HV.MT_BAL || { k: 0.16, gr: 0.045, pas0: 0.04, pasG: 0.004, tdr0: 0.03, tdrG: 0.0012 };
  const rarM = (b) => Math.pow(HV.MT_RARITY[b.r].m, 0.7);
  function power(b) {
    const sp = HV.MT_SPECIES[b.sp] || { base: 1 };
    return Math.sqrt(sp.base) * rarM(b) * (1 + HV.MT_BAL.gr * (b.g - 1)) * (b.sh ? 1.5 : 1);
  }
  function passive(b) { return (HV.MT_BAL.pas0 + HV.MT_BAL.pasG * b.g) * rarM(b) * (b.sh ? 1.3 : 1); }
  function gradeLabel(g, lang) { const T = HV.MT_TIERS[tierOfG(g)]; const k = ((g - 1) % 9) + 1; return lang === 'en' ? T.en + ' · Grade ' + k : T.vi + ' · ' + GIAI[k] + ' Giai'; }
  function tierKnown(s, g) { const best = Math.max(0, ...s.mt.list.map((b) => tierOfG(b.g))); return tierOfG(g) <= best; }
  const rarityKnown = (s, r) => r <= 4 || !!s.mt.seen['r' + r];

  /* ---------- rơi trứng ---------- */
  function addEgg(s, egg) {
    if (s.mt.eggs.length >= EGG_MAX) { HV.Equip.addMat(s, 'yd', 10); return false; }
    s.mt.eggs.push(egg); C.emit(s, 'mtEgg', egg); return true;
  }
  const regionOf = (s) => (s.spot ? (HV.Map.spot(s.spot) || {}).region : null) || s.loc;
  HV.KILL_HOOKS = HV.KILL_HOOKS || [];
  HV.KILL_HOOKS.push((s, kind, info) => {
    if (!s.mt) return;
    if (kind === 'mob') {
      const elite = info && info.tier === 'elite';
      const mapM = HV.Map.tierOf(s.loc) || 1, dm = [1, 1.5, 2, 3][s.danger || 0] || 1;
      if (Math.random() < (elite ? 0.025 : 0.004)) addEgg(s, { reg: regionOf(s) });
      if (Math.random() < 0.3 || elite) HV.Equip.addMat(s, 'yd', (elite ? 3 : 1) * mapM);
      active(s).forEach((b) => gainXp(s, b, (elite ? 5 : 1) * mapM * dm));
    } else if (kind === 'boss' && info) {
      const b = info;
      if ((b.tier === 'regional' || b.tier === 'mini') && HV.MT_SPECIES['b_' + b.id] && Math.random() < (b.tier === 'regional' ? 0.12 : 0.06)) addEgg(s, { reg: b.region || (HV.Map.spot(b.spot) || {}).region, sp: 'b_' + b.id, min: 2 });
      if (b.mtEgg && Math.random() < b.mtEgg.ch) addEgg(s, { reg: b.mtEgg.reg, sp: b.mtEgg.sp, min: b.mtEgg.min });
      active(s).forEach((x) => gainXp(s, x, 20));
    } else if (kind === 'tower' || kind === 'hell') active(s).forEach((x) => gainXp(s, x, 10));
  });

  /* ---------- ấp & nở ---------- */
  function startHatch(s, i) {
    const egg = s.mt.eggs[i]; if (!egg || s.mt.inc.length >= incSlots(s)) return false;
    s.mt.eggs.splice(i, 1);
    s.mt.inc.push({ egg, end: Date.now() + hatchSecs(egg) * 1000 });
    return true;
  }
  function pickW(list, rng) { const t = list.reduce((a, x) => a + x.w, 0); let x = rng() * t; for (const it of list) { x -= it.w; if (x < 0) return it; } return list[list.length - 1]; }
  function rollRarity(egg, rng) {
    const map = HV.Map.tierOf(egg.reg) || 1;
    const ws = HV.MT_RARITY.map((R, i) => (R ? { i, w: R.w * (i >= 3 ? 1 + 0.3 * (map - 1) : 1) } : null)).filter(Boolean).filter((x) => x.i >= (egg.min || 1));
    return pickW(ws, rng).i;
  }
  function hatch(s, egg, rng) {
    rng = rng || Math.random;
    let sp = egg.sp;
    if (!sp) { const pool = HV.MT_BY_REGION[egg.reg] || HV.MT_BY_REGION.bacbo; sp = pickW(pool, rng).id; }
    let r = rollRarity(egg, rng);
    if (egg.up && r < HV.MT_RARITY.length - 1 && rng() < egg.up) r++; // phối giống: cơ hội thăng độ hiếm
    const sh = rng() < HV.MT_SHINY * (egg.shx || 1), vr = rng() < HV.MT_VIRUS * (egg.vrx || 1);
    const nT = 1 + (r >= 3 ? 1 : 0) + (r >= 5 ? 1 : 0) + (sh ? 1 : 0);
    const pool = HV.MT_TRAIT_IDS.slice(), tr = [];
    (egg.inh || []).forEach((x) => { if (tr.length < nT && !tr.includes(x) && rng() < 0.45) { tr.push(x); pool.splice(pool.indexOf(x), 1); } }); // phối giống: kế thừa đặc tính
    while (tr.length < nT && pool.length) tr.push(pool.splice(Math.floor(rng() * pool.length), 1)[0]);
    const b = { id: s.mt.nid++, sp, r, g: 1, xp: 0, sh, vr, tr, lock: sh || vr || r >= 5 };
    if (s.mt.list.length >= LIST_MAX) { const rel = s.mt.list.findIndex((x) => !x.lock && !s.mt.act.includes(x.id)); if (rel >= 0) release(s, s.mt.list[rel].id); }
    s.mt.list.push(b);
    s.mt.seen['r' + r] = true; s.mt.seen[sp] = true;
    s.mt.stat.hatched++; if (sh) s.mt.stat.shiny++; if (vr) s.mt.stat.virus++;
    if (!s.mt.act.length) s.mt.act.push(b.id);
    C.emit(s, 'mtHatch', { id: b.id });
    return b;
  }
  HV.TICKS.push((s) => {
    if (!s.mt || !s.mt.inc.length) return;
    const now = Date.now();
    for (let i = s.mt.inc.length - 1; i >= 0; i--) if (s.mt.inc[i].end <= now) { const e = s.mt.inc.splice(i, 1)[0].egg; hatch(s, e); }
  });

  /* ---------- lên giai ---------- */
  function atWall(b) { return b.g % 9 === 0 && b.g < HV.MT_MAXG; }
  function gainXp(s, b, n) {
    if (b.g >= HV.MT_MAXG || atWall(b) && b.xp >= xpNeed(b.g)) return;
    b.xp += n;
    while (b.g < HV.MT_MAXG && !atWall(b) && b.xp >= xpNeed(b.g)) { b.xp -= xpNeed(b.g); b.g++; }
    if (atWall(b)) b.xp = Math.min(b.xp, xpNeed(b.g));
  }
  function feed(s, id, n) {
    const b = byId(s, id); if (!b) return 0;
    n = Math.min(n, s.mats.yd || 0); if (n <= 0 || b.g >= HV.MT_MAXG) return 0;
    if (atWall(b) && b.xp >= xpNeed(b.g)) return 0;
    s.mats.yd -= n; gainXp(s, b, n * 5); return n;
  }
  function canBreak(s, id) {
    const b = byId(s, id); if (!b || !atWall(b) || b.xp < xpNeed(b.g)) return false;
    const c = bloodCost(tierOfG(b.g) + 1);
    return Object.keys(c).every((k) => (s.mats[k] || 0) >= c[k]);
  }
  function breakBlood(s, id) {
    if (!canBreak(s, id)) return false;
    const b = byId(s, id), c = bloodCost(tierOfG(b.g) + 1);
    Object.keys(c).forEach((k) => (s.mats[k] -= c[k]));
    b.xp = 0; b.g++;
    C.emit(s, 'mtTier', { id });
    return true;
  }
  function release(s, id) {
    const i = s.mt.list.findIndex((b) => b.id === id); if (i < 0) return 0;
    const b = s.mt.list[i]; if (b.lock) return 0;
    const gain = Math.round(5 * b.r * (1 + b.g / 5));
    s.mt.list.splice(i, 1); s.mt.act = s.mt.act.filter((x) => x !== id); if (s.mt.mount === id) s.mt.mount = null;
    HV.Equip.addMat(s, 'yd', gain); return gain;
  }
  function setActive(s, id) {
    const i = s.mt.act.indexOf(id);
    if (i >= 0) { s.mt.act.splice(i, 1); return true; }
    if (!byId(s, id)) return false;
    s.mt.act.push(id); if (s.mt.mount === id) s.mt.mount = null;
    while (s.mt.act.length > actSlots(s)) s.mt.act.shift();
    return true;
  }

  /* ---------- phối giống (v1.9) ----------
   * 2 Ma Thú ≥ giai 10, mỗi con hồi 6 giờ. Trứng: loài của 1 trong 2, độ hiếm ≥ thấp nhất của bố mẹ (+20% cơ hội thăng 1 bậc),
   * 45% kế thừa từng đặc tính của bố mẹ. Bố/mẹ Dị Sắc hoặc Ma Nhiễm → tăng mạnh cơ hội con cũng vậy. */
  const BREED_CD = 6 * 3600 * 1000, BREED_G = 10;
  const breedCost = (a, b) => ({ yd: 40 * (a.r + b.r) + 2 * (a.g + b.g) });
  function breedLeft(b) { return Math.max(0, ((b.bcd || 0) - Date.now()) / 1000); }
  function canBreed(s, ia, ib) {
    const a = byId(s, ia), b = byId(s, ib);
    if (!a || !b || a === b || a.g < BREED_G || b.g < BREED_G || breedLeft(a) > 0 || breedLeft(b) > 0 || s.mt.eggs.length >= EGG_MAX) return false;
    return (s.mats.yd || 0) >= breedCost(a, b).yd;
  }
  function breed(s, ia, ib, rng) {
    rng = rng || Math.random;
    if (!canBreed(s, ia, ib)) return null;
    const a = byId(s, ia), b = byId(s, ib);
    s.mats.yd -= breedCost(a, b).yd;
    a.bcd = b.bcd = Date.now() + BREED_CD;
    const p = rng() < 0.5 ? a : b, sp = HV.MT_SPECIES[p.sp] || {};
    const egg = { reg: sp.region || 'bacbo', sp: p.sp, min: Math.min(a.r, b.r), up: 0.2, inh: [...new Set(a.tr.concat(b.tr))],
      shx: (a.sh ? 4 : 1) * (b.sh ? 4 : 1), vrx: (a.vr ? 8 : 1) * (b.vr ? 8 : 1), bred: 1 };
    addEgg(s, egg);
    return egg;
  }

  /* ---------- tuyệt kỹ Ma Thú: từ Thánh Thú (giai 64), Tổ Thú (giai 82) mạnh hơn + choáng ---------- */
  HV.MT_SKILL = { thuy: ['Thủy Long Ngâm', 'Water Dragon Roar'], hoa: ['Liệt Hỏa Phần Thiên', 'Sky-Burning Blaze'], moc: ['Vạn Mộc Triền', 'Myriad Vine Bind'], kim: ['Kim Quang Trảm', 'Golden Cleave'], tho: ['Địa Chấn', 'Earthquake'], null: ['Hỗn Độn Chi Nộ', 'Wrath of Chaos'] };
  const skillTier = (b) => (tierOfG(b.g) >= 9 ? 2 : tierOfG(b.g) >= 7 ? 1 : 0);
  // danh hiệu tiến hóa theo cấp bậc
  function formName(b, lang) { const sp = HV.MT_SPECIES[b.sp] || {}, t = tierOfG(b.g); const T = HV.MT_TIERS[t]; return (lang === 'en' ? sp.en : sp.vi) + (t > 0 ? ' · ' + (lang === 'en' ? T.en : T.vi) : ''); }
  // mã cho bảng xếp hạng: Ma Thú mạnh nhất
  function lbCode(s) {
    if (!s.mt || !s.mt.list.length) return 0;
    const b = s.mt.list.slice().sort((x, y) => power(y) - power(x))[0];
    return b.g + b.r * 100 + (b.sh ? 1000 : 0) + (b.vr ? 2000 : 0);
  }

  /* ---------- tọa kỵ (v2.0): 1 Ma Thú làm thú cưỡi, tăng tốc độ săn quái ---------- */
  const mount = (s) => (s.mt && s.mt.mount ? byId(s, s.mt.mount) : null);
  function setMount(s, id) {
    if (s.mt.mount === id) { s.mt.mount = null; return true; }
    if (!byId(s, id)) return false;
    s.mt.mount = id; s.mt.act = s.mt.act.filter((x) => x !== id); // không vừa cưỡi vừa mang theo đánh
    return true;
  }
  function huntSpeed(s) {
    const b = mount(s); if (!b || disobey(s, b) > 0) return 1;
    return 1 + Math.min(0.8, (0.1 + 0.006 * b.g) * Math.sqrt(HV.MT_RARITY[b.r].m) * (b.sh ? 1.2 : 1));
  }
  HV.HUNT_SPEED = huntSpeed;

  /* ---------- chỉ số bị động (chỉ khi Ma Thú vâng lời) ---------- */
  HV.MODS.push((s) => {
    if (!s.mt) return {};
    const o = {};
    active(s).forEach((b) => {
      if (disobey(s, b) > 0) return;
      const v = passive(b);
      o.hp = (o.hp || 0) + v; o.atk = (o.atk || 0) + v; o.def = (o.def || 0) + v;
      b.tr.forEach((t) => {
        if (t === 'kiengiap') o.def = (o.def || 0) + traitVal(b, t) / 100;
        if (t === 'linhkhi') o.cult = (o.cult || 0) + traitVal(b, t) / 100;
        if (t === 'thamlam') o.stones = (o.stones || 0) + traitVal(b, t) / 100;
      });
    });
    const mb = mount(s);
    if (mb && !disobey(s, mb)) o.spd = (o.spd || 0) + 0.002 * mb.g;
    return o;
  });

  /* ---------- trong trận ---------- */
  HV.FIGHT_HOOKS = HV.FIGHT_HOOKS || [];
  HV.FIGHT_HOOKS.push((F, s) => {
    if (!s.mt || F.kind === 'trib') return;
    const P = F.P;
    F.beasts = active(s).map((b) => {
      const has = (t) => b.tr.includes(t);
      const pw = power(b) * (has('hungbao') ? 1 + traitVal(b, 'hungbao') / 100 : 1);
      if (has('phagiap')) P.pierce = Math.min(0.6, (P.pierce || 0) + traitVal(b, 'phagiap') / 100);
      if (has('hoche')) P.shield = (P.shield || 0) + P.max * traitVal(b, 'hoche') / 100;
      if (!disobey(s, b)) P.tdr = Math.min(0.45, (P.tdr || 0) + HV.MT_BAL.tdr0 + HV.MT_BAL.tdrG * b.g); // Ma Thú đỡ đòn cho chủ
      return { b, atk: P.atk * HV.MT_BAL.k * pw, itv: 1.6 / (has('toc') ? 1 + traitVal(b, 'toc') / 100 : 1), t: 1.0, dis: disobey(s, b),
        ls: has('huthuyet') ? traitVal(b, 'huthuyet') / 100 : 0, heal: has('linhduoc') ? traitVal(b, 'linhduoc') / 1000 : 0, crit: has('baokich') ? traitVal(b, 'baokich') / 100 : 0,
        sk: skillTier(b), skT: 4, el: (HV.MT_SPECIES[b.sp] || {}).el };
    });
  });
  HV.STEP_HOOKS = HV.STEP_HOOKS || [];
  HV.STEP_HOOKS.push((F, dt) => {
    if (!F.beasts || !F.beasts.length || F.done) return;
    const P = F.P, E = F.E, Cb = HV.Combat;
    F.beasts.forEach((x) => {
      x.t -= dt;
      if (x.t > 0) return;
      x.t = x.itv;
      if (x.dis && Math.random() < x.dis) {
        if (Math.random() < 0.5) { Cb._fx(F, { t: 'mtIgnore' }); return; }
        Cb._dmgP(F, x.atk * 0.35, true); Cb._fx(F, { t: 'mtBetray' }); return;
      }
      const before = E.hp;
      let mul = x.crit && Math.random() < x.crit ? 2 : 1;
      if (x.sk) { x.skT -= x.itv; if (x.skT <= 0) { x.skT = 8; mul *= x.sk === 2 ? 8 : 5; if (x.sk === 2) E.staggerT = Math.max(E.staggerT || 0, 1.5); Cb._fx(F, { t: 'mtSkill', n: HV.MT_SKILL[x.el] || HV.MT_SKILL.null }); } }
      Cb._hit(F, 1, false, { petAtk: x.atk * mul });
      const d = Math.max(0, before - E.hp);
      if (x.ls) P.hp = Math.min(P.max, P.hp + d * x.ls);
      if (x.heal) P.hp = Math.min(P.max, P.hp + P.max * x.heal);
    });
  });

  // khởi tạo loài sau khi mọi bản đồ đã nạp (file này nạp sau sea/tamgioi)
  buildSpecies();
  HV.MT_EXTRA_SPECIES.forEach((sp) => (HV.MT_SPECIES[sp.id] = sp));

  HV.MaThu = { mount, setMount, huntSpeed, breed, canBreed, breedCost, breedLeft, BREED_G, skillTier, formName, lbCode, passive, incSlots, actSlots, hatchSecs, ctrlCap, effG, disobey, active, byId, power, traitVal, gradeLabel, tierKnown, rarityKnown, xpNeed, atWall, bloodCost, tierOfG,
    startHatch, hatch, feed, canBreak, breakBlood, release, setActive, addEgg, gainXp, buildSpecies };
})(typeof window !== 'undefined' ? window : globalThis);
