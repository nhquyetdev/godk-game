/* ============================================================
 * HUYỀN VIỆT — LUYỆN KHÍ CÁC: TRANG BỊ TỰ RÈN (v1.6)
 * 3 ô: Vũ Khí / Hộ Giáp / Pháp Bảo. Trang bị GIỮ QUA TRÙNG SINH.
 * Bậc (g = 0…25):
 *   Linh Binh / Ma Bảo   Nhất → Thập Nhị Phẩm   (g 1–12)
 *   Thánh Binh           Nhất → Lục Phẩm        (g 13–18)
 *   Đế Binh              Nhất → Tam Phẩm        (g 19–21)
 *   Tiên Thiên Linh Bảo  Thượng / Cực Phẩm      (g 22–23)
 *   Hỗn Độn Chí Bảo      Sơ Khai / Viên Mãn     (g 24–25)
 * Vật liệu: ⛓ Tinh Thiết (săn quái) · 💠 Thánh Tinh (boss khu vực, tháp) · 🔱 Đế Hồn (boss chặn đường Vô Cực+, tầng chủ tháp)
 *           · 🌑 Hỗn Độn Thạch (Hồng Hoang, Hỗn Mang, tháp 100+)
 * Thêm bậc: thêm vào CUỐI mảng GRADES.
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;

  HV.MATS = {
    tt: { icon: '⛓', vi: 'Tinh Thiết', en: 'Spirit Iron', dVi: 'Rơi khi săn yêu thú (Tinh Anh ×5). Càng hiểm địa, bản đồ càng cao càng nhiều.', dEn: 'Dropped while hunting (elites ×5). More on dangerous ground and higher maps.' },
    th: { icon: '💠', vi: 'Thánh Tinh', en: 'Holy Crystal', dVi: 'Boss khu vực / mini, Thông Thiên Tháp (mỗi 5 tầng), bí cảnh.', dEn: 'Regional / mini bosses, Heaven Tower (every 5 floors), dungeons.' },
    dh: { icon: '🔱', vi: 'Đế Hồn', en: 'Emperor Soul', dVi: 'Boss chặn đường từ Vô Cực, Đạo Cảnh Chủ, tầng chủ tháp, boss thử thách Tam Giới.', dEn: 'Limitless gate bosses, Stage Lords, tower floor lords, Three-Realms trial bosses.' },
    hd: { icon: '🌑', vi: 'Hỗn Độn Thạch', en: 'Chaos Stone', dVi: 'Boss Hồng Hoang, Hỗn Mang Cổ Thần, tầng chủ tháp từ tầng 100.', dEn: 'Primeval bosses, the Ancient God of Chaos, tower floor lords from floor 100.' },
  };
  // v2.2.6: danh sách nguồn đầy đủ (hiện khi bấm vào vật liệu / nút 📖 Nguồn vật phẩm)
  const SRC = {
    tt: [['Săn yêu thú — Tinh Anh rơi ×5; vùng Hiểm Địa và bản đồ càng cao càng nhiều', 'Hunting — elites drop ×5; more in dangerous zones and higher maps'],
      ['Boss chặn đường (trước Vô Cực): +40', 'Gate bosses (before Limitless): +40'], ['Thông Thiên Tháp: mỗi tầng thắng', 'Heaven Tower: every floor cleared'], ['Thập Bát Địa Ngục: mỗi tầng', 'Eighteen Hells: every floor']],
    th: [['Boss khu vực, boss mini, Thủy Tinh · Sơn Tinh', 'Regional bosses, mini bosses, Thủy Tinh · Sơn Tinh'], ['Thông Thiên Tháp: lần đầu mỗi 5 tầng; đánh lại các tầng gần kỷ lục', 'Heaven Tower: first clear of every 5th floor; replaying floors near your record'],
      ['Thập Bát Địa Ngục', 'Eighteen Hells'], ['Bí cảnh', 'Secret realms'], ['Vạn Lý Hành: boss Thần Thoại, Thần Thú Du Hành, Viễn Chinh', 'The Long Journey: Myth bosses, Wandering Myths, Expeditions'], ['Yêu Tổ', 'Demon Ancestors']],
    dh: [['Boss chặn đường từ Vô Cực trở đi (Đạo Cảnh Chủ ×2); bỏ qua boss đã thắng vẫn nhận một phần', 'Gate bosses from Limitless on (Stage Lords ×2); skipping a beaten gate still gives some'],
      ['Thông Thiên Tháp: mỗi 10 tầng', 'Heaven Tower: every 10th floor'], ['Thập Bát Địa Ngục', 'Eighteen Hells'], ['Boss thử thách Tam Giới', 'Three Realms trial bosses'],
      ['Vạn Lý Hành: boss Thần Thoại, Thần Thú Du Hành, Viễn Chinh', 'The Long Journey: Myth bosses, Wandering Myths, Expeditions'], ['Yêu Tổ', 'Demon Ancestors'], ['Kỳ Bảo trùng khi đã tối đa', 'Duplicate Rare Treasures already at max']],
    hd: [['Boss Hồng Hoang và Thái Cổ', 'Primeval and Ancient Divine bosses'], ['Hỗn Mang Cổ Thần', 'Ancient God of Chaos'], ['Thông Thiên Tháp: mỗi 10 tầng từ tầng 100', 'Heaven Tower: every 10th floor from floor 100'],
      ['Thập Bát Địa Ngục: từ tầng 18', 'Eighteen Hells: from floor 18'], ['Thần Thú Du Hành (Vạn Lý Hành)', 'Wandering Myths (The Long Journey)'], ['Yêu Tổ', 'Demon Ancestors']],
  };
  Object.keys(SRC).forEach((k) => (HV.MATS[k].src = SRC[k]));
  HV.MAT_IDS = Object.keys(HV.MATS);

  const NUM_VI = ['', 'Nhất', 'Nhị', 'Tam', 'Tứ', 'Ngũ', 'Lục', 'Thất', 'Bát', 'Cửu', 'Thập', 'Thập Nhất', 'Thập Nhị'];
  // [tierKey, phẩm, giá trị chỉ số (cộng %), tỉ lệ thành công, vật liệu]
  const GRADES = [null];
  for (let r = 1; r <= 12; r++) GRADES.push({ t: 'linh', p: r, val: 0.03 * r, ch: Math.max(0.42, 1 - 0.05 * (r - 1)), cost: { tt: Math.round(20 * Math.pow(1.35, r - 1)) } });
  for (let r = 1; r <= 6; r++) GRADES.push({ t: 'thanh', p: r, val: 0.36 + 0.1 * r, ch: 0.42 - 0.03 * r, cost: { tt: 600 * r, th: 6 + 6 * r } });
  for (let r = 1; r <= 3; r++) GRADES.push({ t: 'de', p: r, val: 0.96 + 0.3 * r, ch: 0.28 - 0.04 * r, cost: { tt: 3000 * r, th: 40 * r, dh: 12 * Math.pow(2, r - 1) } });
  for (let r = 1; r <= 2; r++) GRADES.push({ t: 'tien', p: r, val: 1.86 + 0.45 * r, ch: 0.14 - 0.03 * r, cost: { tt: 12000 * r, th: 150 * r, dh: 60 * r } });
  for (let r = 1; r <= 2; r++) GRADES.push({ t: 'hondon', p: r, val: 2.76 + 0.8 * r, ch: 0.09 - 0.03 * r, cost: { tt: 30000 * r, th: 300 * r, dh: 150 * r, hd: 8 * r } });
  HV.EQ_GRADES = GRADES;
  HV.EQ_MAX = GRADES.length - 1;

  HV.EQ_TIERS = {
    linh: { color: '#8ff0c6', vi: 'Linh Binh', en: 'Spirit Weapon', ma: { vi: 'Ma Bảo', en: 'Demon Treasure', color: '#ff7d8a' }, realm: 0 },
    thanh: { color: '#5cb6f0', vi: 'Thánh Binh', en: 'Holy Weapon', realm: 17 },
    de: { color: '#ffd76a', vi: 'Đế Binh', en: 'Emperor Weapon', realm: 25 },
    tien: { color: '#c08bff', vi: 'Tiên Thiên Linh Bảo', en: 'Innate Spirit Treasure', realm: 35 },
    hondon: { color: '#ffffff', vi: 'Hỗn Độn Chí Bảo', en: 'Supreme Chaos Treasure', realm: 55 },
  };

  /* ---------- 3 ô trang bị ---------- */
  HV.EQ_SLOTS = {
    wp: { icon: '🗡', vi: 'Vũ Khí', en: 'Weapon', mainVi: 'công kích', mainEn: 'attack',
      names: { linh: ['Linh Kiếm', 'Spirit Sword'], ma: ['Huyết Ma Đao', 'Blood Demon Blade'], thanh: ['Thánh Kiếm Long Tuyền', 'Holy Dragon-Spring Sword'], de: ['Thuận Thiên Kiếm', 'Heaven-Obeying Sword'], tien: ['Lạc Long Thần Thương', 'Lạc Long Divine Spear'], hondon: ['Khai Thiên Phủ', 'Sky-Cleaving Axe'] } },
    ar: { icon: '🛡', vi: 'Hộ Giáp', en: 'Armor', mainVi: 'sinh lực & phòng ngự', mainEn: 'HP & defense',
      names: { linh: ['Linh Giáp', 'Spirit Armor'], ma: ['Cốt Ma Giáp', 'Bone Demon Armor'], thanh: ['Thánh Giáp Kim Lân', 'Holy Golden-Scale Armor'], de: ['Kim Quy Đế Giáp', 'Golden Turtle Emperor Armor'], tien: ['Sơn Tinh Bất Hoại Y', 'Indestructible Mountain Robe'], hondon: ['Hỗn Độn Thiên Y', 'Chaos Heaven Robe'] } },
    pb: { icon: '🔮', vi: 'Pháp Bảo', en: 'Treasure', mainVi: 'thần thức + mọi chỉ số + Đạo Văn', mainEn: 'spirit + all stats + Dao Glyph',
      names: { linh: ['Linh Ấn', 'Spirit Seal'], ma: ['Ma Hồn Linh', 'Demon Soul Bell'], thanh: ['Thánh Đỉnh Cửu Long', 'Holy Nine-Dragon Cauldron'], de: ['Truyền Quốc Ngọc Tỷ', 'Imperial Jade Seal'], tien: ['Âu Cơ Bách Noãn Bào', 'Âu Cơ\'s Hundred-Egg Sac'], hondon: ['Hồng Mông Thiên Thư', 'Primordial Book of Heaven'] } },
  };
  HV.EQ_SLOT_IDS = Object.keys(HV.EQ_SLOTS);

  // Đạo Văn trên Pháp Bảo (từ Thánh Binh): cường hóa cơ chế của Đạo Lộ CHÍNH
  HV.DAO_GLYPH = {
    kiem: { vi: '+2 combo tối đa, +5% xuyên giáp', en: '+2 max combo, +5% armor pierce' },
    the: { vi: 'Phá tư thế +30%, giảm sát thương +4%', en: 'Poise damage +30%, damage reduction +4%' },
    phap: { vi: 'Tỉ lệ hiệu ứng +8%, sát thương +10%', en: 'Status chance +8%, damage +10%' },
    ngu: { vi: 'Linh thú +30% sinh lực & công', en: 'Spirit beast +30% HP & attack' },
    phu: { vi: 'Phù Lục +40% sát thương, ném nhanh hơn 20%', en: 'Talismans +40% damage, thrown 20% faster' },
  };

  /* ---------- trạng thái ---------- */
  const blank = () => ({ g: 0, ma: false, fail: 0 });
  HV.ON_NEW.push((s) => {
    if (!s.equip) s.equip = {};
    HV.EQ_SLOT_IDS.forEach((k) => { if (!s.equip[k]) s.equip[k] = blank(); });
    if (!s.mats) s.mats = {};
    HV.MAT_IDS.forEach((k) => { if (typeof s.mats[k] !== 'number') s.mats[k] = 0; });
  });
  // save cũ: bồi hoàn vật liệu theo thành tích đã có (1 lần)
  HV.ON_LOAD.push((s) => {
    if (s.eqInit) return;
    s.eqInit = true;
    const kills = s.bossKills || {};
    let reg = 0, gate = 0;
    Object.keys(kills).forEach((id) => { const b = HV.Combat.BOSS[id]; if (!b) return; if (b.tier === 'regional' || b.tier === 'mini') reg += kills[id]; });
    Object.keys(s.gateEver || {}).forEach((id) => { const b = HV.Combat.BOSS[id]; if (b && /^(vocuc|hh|tc)/.test(id)) gate += b.lord ? 5 : 2; });
    const tw = s.towerBest || 0;
    s.mats.tt += Math.floor(Math.min(8000, (s.hk || 0) * 0.04));
    s.mats.th += Math.min(400, reg + Math.floor(tw / 5) * 2);
    s.mats.dh += Math.min(300, gate + Math.floor(tw / 10) * 3);
    if (s.hk || tw || reg) s.eqGift = { tt: Math.floor(Math.min(8000, (s.hk || 0) * 0.04)), th: Math.min(400, reg + Math.floor(tw / 5) * 2), dh: Math.min(300, gate + Math.floor(tw / 10) * 3) };
  });

  /* ---------- tên / chỉ số ---------- */
  const tierOf = (g) => (g ? GRADES[g].t : null);
  function tierInfo(it) { const t = tierOf(it.g); if (!t) return null; const T = HV.EQ_TIERS[t]; return t === 'linh' && it.ma ? Object.assign({}, T, T.ma) : T; }
  function gradeLabel(g, ma, lang) {
    if (!g) return lang === 'en' ? 'Not forged' : 'Chưa rèn';
    const G0 = GRADES[g], T = HV.EQ_TIERS[G0.t];
    const tn = G0.t === 'linh' && ma ? T.ma : T;
    if (G0.t === 'tien') return lang === 'en' ? tn.en + (G0.p === 1 ? ' · Superior' : ' · Supreme') : tn.vi + (G0.p === 1 ? ' · Thượng Phẩm' : ' · Cực Phẩm');
    if (G0.t === 'hondon') return lang === 'en' ? tn.en + (G0.p === 1 ? ' · Nascent' : ' · Perfected') : tn.vi + (G0.p === 1 ? ' · Sơ Khai' : ' · Viên Mãn');
    return lang === 'en' ? tn.en + ' · Grade ' + G0.p : tn.vi + ' · ' + NUM_VI[G0.p] + ' Phẩm';
  }
  function itemName(slot, it, lang) {
    const S0 = HV.EQ_SLOTS[slot];
    if (!it.g) return lang === 'en' ? S0.en : S0.vi;
    const t = tierOf(it.g), key = t === 'linh' && it.ma ? 'ma' : t;
    const nm = S0.names[key];
    return (it.ma && t !== 'linh' ? (lang === 'en' ? 'Demon ' : 'Ma ') : '') + (lang === 'en' ? nm[1] : nm[0]);
  }
  function slotMods(slot, it) {
    if (!it.g) return {};
    const v = GRADES[it.g].val, m = it.ma ? 1.25 : 1, g = it.g;
    let o;
    if (slot === 'wp') o = { atk: v * m, crit: Math.min(0.12, 0.005 * g) };
    else if (slot === 'ar') o = { hp: v * m, def: v * 0.8 * m };
    else o = { spi: v * m, hp: v * 0.25 * m, atk: v * 0.25 * m, def: v * 0.25 * m, bt: 0.002 * g, cult: v * 0.5 };
    if (it.ma) { o.trib = (o.trib || 0) - 0.03; o.bt = (o.bt || 0) - 0.01; }
    return o;
  }
  function allMods(s) {
    const o = {};
    if (!s.equip) return o;
    HV.EQ_SLOT_IDS.forEach((k) => { const m = slotMods(k, s.equip[k]); for (const x in m) o[x] = (o[x] || 0) + m[x]; });
    return o;
  }
  HV.MODS.push(allMods);

  // Đạo Văn: Pháp Bảo từ Thánh Binh — hệ số 1 / 1.5 (Đế) / 2 (Tiên) / 2.5 (Hỗn Độn)
  function glyphPower(s) {
    const it = s.equip && s.equip.pb; if (!it || it.g < 13) return 0;
    const t = tierOf(it.g); return { thanh: 1, de: 1.5, tien: 2, hondon: 2.5 }[t];
  }
  HV.FIGHT_HOOKS = HV.FIGHT_HOOKS || [];
  HV.FIGHT_HOOKS.push((F, state) => {
    const g = glyphPower(state); if (!g || !state.paths) return;
    const P = F.P, main = state.paths.main;
    if (main === 'kiem' && P.comboMax) { P.comboMax += Math.round(2 * g); P.pierce = Math.min(0.5, P.pierce + 0.05 * g); }
    if (main === 'the') { P.poiseMul *= 1 + 0.3 * g; P.tdr = Math.min(0.35, (P.tdr || 0) + 0.04 * g); }
    if (main === 'phap') { P.statusCh = Math.min(0.8, P.statusCh + 0.08 * g); P.dmgMul *= 1 + 0.1 * g; }
    if (main === 'ngu' && P.pet) { const k = 1 + 0.3 * g; P.pet.hp *= k; P.pet.max *= k; P.pet.atk *= k; }
    if (main === 'phu' && P.tali) { P.tali.m *= 1 + 0.4 * g; P.taliItv = 3 / (1 + 0.2 * g); }
  });

  /* ---------- rèn ---------- */
  const realmOk = (s, g) => { const T = HV.EQ_TIERS[GRADES[g].t]; return C.realmOf(s.maxLevel || s.level) >= T.realm; };
  function nextCost(s, slot) {
    const it = s.equip[slot], g = it.g + 1;
    if (g > HV.EQ_MAX) return null;
    const Gd = GRADES[g];
    const stones = Math.ceil(C.stoneRate(s) * (20 + 8 * g));
    // tỉ lệ: cơ bản + 5% (Linh) / 8% (cao hơn) mỗi lần thất bại liên tiếp (bảo hiểm)
    const pity = (Gd.t === 'linh' ? 0.05 : 0.08) * it.fail;
    return { g, mats: Gd.cost, stones, ch: Math.min(1, Gd.ch + pity), realm: HV.EQ_TIERS[Gd.t].realm, realmOk: realmOk(s, g), tierUp: g > 1 && GRADES[g - 1].t !== Gd.t };
  }
  function canForge(s, slot) {
    const c = nextCost(s, slot); if (!c || !c.realmOk) return false;
    if (s.stones < c.stones) return false;
    return Object.keys(c.mats).every((k) => (s.mats[k] || 0) >= c.mats[k]);
  }
  // thất bại: mất linh thạch + 50% vật liệu, không tụt bậc
  function forge(s, slot, ma, rng) {
    if (!canForge(s, slot)) return null;
    const it = s.equip[slot], c = nextCost(s, slot);
    if (it.g === 0 && ma !== undefined) it.ma = !!ma;
    s.stones -= c.stones;
    const ok = (rng || Math.random)() < c.ch;
    Object.keys(c.mats).forEach((k) => (s.mats[k] -= ok ? c.mats[k] : Math.ceil(c.mats[k] * 0.5)));
    if (ok) { it.g = c.g; it.fail = 0; } else it.fail++;
    C.emit(s, 'forge', { slot, ok, g: it.g });
    return { ok, g: it.g, ch: c.ch };
  }
  function switchMa(s, slot) { const it = s.equip[slot]; if (it.g !== 0) return false; it.ma = !it.ma; return true; }

  /* ---------- rơi vật liệu ---------- */
  function addMat(s, k, n) { n = Math.floor(n); if (n <= 0) return; s.mats[k] = (s.mats[k] || 0) + n; s._matLog = s._matLog || {}; s._matLog[k] = (s._matLog[k] || 0) + n; }
  HV.KILL_HOOKS = HV.KILL_HOOKS || [];
  HV.KILL_HOOKS.push((s, kind, info) => {
    if (!s.mats) return;
    if (kind === 'mob') {
      const mapM = [1, 1, 2, 3, 4, 5][HV.Map.tierOf(s.loc)] || 1;
      const dm = [1, 1.5, 2, 3][s.danger || 0] || 1;
      const base = (info && info.tier === 'elite' ? 5 : 1) * mapM * dm;
      addMat(s, 'tt', base + (Math.random() < base % 1 ? 1 : 0));
    } else if (kind === 'boss' && info) {
      const b = info, id = b.id || '';
      const mapM = b.region || b.spot ? HV.Map.tierOf(b.region || (HV.Map.spot(b.spot) || {}).region) : 1;
      if (b.tier === 'regional') addMat(s, 'th', (1 + Math.floor(Math.random() * 2)) * mapM);
      if (b.tier === 'mini') addMat(s, 'th', 1);
      if (b.tier === 'mythic') addMat(s, 'th', 3);
      if (b.trial && mapM === 3) addMat(s, 'dh', 2);
      if ((b.tier === 'gate' || b.tier === 'final') && /^(vocuc|hh|tc)/.test(id)) addMat(s, 'dh', b.lord ? 6 : 3);
      if (/^(hh|tc)/.test(id)) addMat(s, 'hd', b.lord ? 4 : 2);
      if (id === 'honmangthan') addMat(s, 'hd', 1);
      if ((b.tier === 'gate' || b.tier === 'final') && !/^(vocuc|hh|tc)/.test(id)) addMat(s, 'tt', 40);
    } else if (kind === 'tower' && info) {
      const f = info.floor, near = f >= (s.towerBest || 0) - 5;
      if (info.first) {
        if (f % 5 === 0) addMat(s, 'th', 2 + Math.floor(f / 25));
        if (f % 10 === 0) addMat(s, 'dh', 2 + Math.floor(f / 50));
        if (f % 10 === 0 && f >= 100) addMat(s, 'hd', 1);
      } else if (near) {
        addMat(s, 'th', 1);
        if (f % 10 === 0) addMat(s, 'dh', 1);
      }
      addMat(s, 'tt', 5 + f);
    } else if (kind === 'gateSkip' && info && /^(vocuc|hh|tc)/.test(info.id)) {
      addMat(s, 'dh', info.lord ? 3 : 1); // v1.7: bỏ qua boss vẫn nhận ~1/3 Đế Hồn
    } else if (kind === 'hell' && info) {
      addMat(s, 'dh', 1 + Math.floor(info.floor / 6));
      addMat(s, 'th', 2);
      addMat(s, 'tt', 40 * info.floor);
      if (info.floor >= 18) addMat(s, 'hd', 1);
    } else if (kind === 'dungeon') addMat(s, 'th', 1);
  });

  // v1.7: tên giai chưa đạt bị ẩn (bất kỳ ô nào đã đạt giai đó thì hiện)
  const TORDER = ['linh', 'thanh', 'de', 'tien', 'hondon'];
  function known(s, g) {
    if (!g) return true;
    const best = Math.max(0, ...HV.EQ_SLOT_IDS.map((k) => (s.equip[k].g ? TORDER.indexOf(GRADES[s.equip[k].g].t) : -1)));
    return TORDER.indexOf(GRADES[g].t) <= Math.max(0, best);
  }
  HV.Equip = { known, nextCost, canForge, forge, switchMa, slotMods, allMods, itemName, gradeLabel, tierInfo, glyphPower, addMat };
})(typeof window !== 'undefined' ? window : globalThis);
