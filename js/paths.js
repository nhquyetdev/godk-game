/* ============================================================
 * HUYỀN VIỆT — ĐẠO LỘ (v1.3): tự do xây dựng nhân vật
 * 5 đạo lộ. Người chơi chọn 1 CHÍNH (100% hiệu quả) + 1 PHỤ (50%),
 * phân Điểm Đạo Lộ (giữ vĩnh viễn, phân lại miễn phí khi Trùng Sinh).
 * Điểm Đạo Lộ = 3 + số cảnh giới cao nhất từng đạt + số lần Trùng Sinh.
 * Mốc điểm mở công pháp: 1 bị động · 2 / 3 / 6 chủ động · 10 tuyệt học
 * 20 Tiểu Thành (cơ chế mạnh hơn) · 35 Đại Thành (cơ chế ×1.3)
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const sc = (base, l, k) => base * (1 + l * k);

  HV.PATHS = {
    kiem: {
      icon: '🗡', color: '#5cb6f0', vi: 'Kiếm Tu', en: 'Sword Cultivator', sVi: 'DPS / Bộc phát', sEn: 'DPS / Burst',
      dVi: 'Đánh nhanh, combo liên hoàn: mỗi đòn liên tiếp mạnh hơn. Kiếm khí và xuyên giáp, hút máu khi chiến đấu.',
      dEn: 'Fast strikes and combos: each consecutive hit is stronger. Sword qi, armor piercing, lifesteal in combat.',
      mVi: 'Combo · Kiếm khí · Xuyên giáp', mEn: 'Combo · Sword qi · Armor pierce',
      base: { atk: 0.45, spd: 0.3, hp: -0.05, def: -0.05, crit: 0.12, lifesteal: 0.12 }, per: { atk: 0.004, spd: 0.002, crit: 0.001 },
      auto: { vit: 2, str: 2, bone: 1, agi: 1, spi: 0 }, legacy: 'ranger',
      skills: ['r_pas', 'r_step', 'r_arrow', 'r_tide', 'k_wanjian'],
    },
    the: {
      icon: '⛰', color: '#c9a26b', vi: 'Thể Tu', en: 'Body Cultivator', sVi: 'Bruiser / Tank', sEn: 'Bruiser / Tank',
      dVi: 'Cận chiến, đòn đánh nặng, chịu đòn cực tốt. Mỗi đòn đánh làm đầy thanh Tư Thế của boss: đầy thì boss bị phá thế, choáng dài.',
      dEn: 'Heavy melee blows and huge endurance. Each hit fills the boss Poise bar; when full the boss is broken and stunned.',
      mVi: 'Đòn nặng · Phá tư thế · Giảm sát thương', mEn: 'Heavy blows · Poise break · Damage reduction',
      base: { hp: 0.4, def: 0.4, atk: -0.05, spd: -0.15 }, per: { hp: 0.007, def: 0.006 },
      auto: { vit: 2, str: 1, bone: 2, agi: 0, spi: 0 }, legacy: 'tanker',
      skills: ['t_pas', 't_shield', 't_mount', 't_blood', 't_quake'],
    },
    phap: {
      icon: '🔥', color: '#f07a4a', vi: 'Pháp Tu', en: 'Spell Cultivator', sVi: 'Mage / Khống chế', sEn: 'Mage / Control',
      dVi: 'Điều khiển nguyên tố tự chọn theo ngũ hành, hấp thụ sinh lực khi đánh. Đòn đánh gây hiệu ứng: Hỏa thiêu đốt, Thủy đóng băng, Kim phá giáp, Mộc hút sinh lực, Thổ ngắt chiêu.',
      dEn: 'Wields a Five Elements element of your choice and absorbs life on hit. Hits apply effects: Fire burns, Water freezes, Metal shreds armor, Wood drains life, Earth interrupts.',
      mVi: 'Nguyên tố tự chọn · Hiệu ứng · Ngắt chiêu', mEn: 'Chosen element · Status effects · Interrupts',
      base: { atk: 0.4, spi: 0.4, def: 0.1, hp: 0.15, lifesteal: 0.08 }, per: { atk: 0.014, spi: 0.01, hp: 0.006 },
      auto: { vit: 2, str: 2, bone: 1, agi: 0, spi: 1 },
      skills: ['p_pas', 'p_barrier', 'p_freeze', 'p_thunder', 'p_meteor'],
    },
    ngu: {
      icon: '🐾', color: '#6fcf7a', vi: 'Ngự Linh Sư', en: 'Beast Tamer', sVi: 'Triệu hồi', sEn: 'Summoner',
      dVi: 'Triệu hồi linh thú chiến đấu bên cạnh: linh thú đánh phụ và đỡ đòn thay. Càng nhiều điểm, linh thú tiến hóa: Linh Hồ → Bạch Hổ → Kỳ Lân → Thanh Long.',
      dEn: 'Summons a spirit beast that fights beside you and takes hits for you. With more points it evolves: Fox → White Tiger → Qilin → Azure Dragon.',
      mVi: 'Linh thú · Đỡ đòn thay · Nhiều mục tiêu', mEn: 'Spirit beast · Takes hits · Two attackers',
      base: { hp: 0.15, spi: 0.2, atk: -0.05 }, per: { hp: 0.005, atk: 0.004, spi: 0.005 },
      auto: { vit: 2, str: 1, bone: 1, agi: 0, spi: 1 },
      skills: ['n_pas', 'n_guard', 'n_heal', 'n_roar', 'n_rage'],
    },
    phu: {
      icon: '☯', color: '#ffd76a', vi: 'Phù Tu', en: 'Talisman Cultivator', sVi: 'Chiến thuật / Hỗ trợ', sEn: 'Tactical / Support',
      dVi: 'Phù lục và trận pháp đặt trước trận: cứ 3 giây ném một lá bùa xuyên giáp; trận pháp tạo khiên, bẫy hủy chiêu boss, tăng sát thương, nguyền rủa. Tu luyện nhanh, đột phá dễ.',
      dEn: 'Talismans and arrays set before battle: a piercing talisman every 3s; arrays give shields, traps that cancel boss skills, damage boosts, curses. Fast cultivation, easy breakthroughs.',
      mVi: 'Phù lục · Trận pháp · Bẫy · Nguyền rủa', mEn: 'Talismans · Arrays · Traps · Curses',
      base: { spi: 0.5, atk: 0.05, def: 0, hp: 0.05, cult: 0.25, bt: 0.1 }, per: { spi: 0.01, cult: 0.01, bt: 0.002 },
      auto: { vit: 2, str: 2, bone: 1, agi: 0, spi: 1 }, legacy: 'buffer',
      skills: ['b_pas', 'b_heal', 'b_calm', 'b_hot', 'f_seal'],
    },
  };
  HV.PATH_IDS = Object.keys(HV.PATHS);
  HV.PATH_UNLOCK = [1, 2, 3, 6, 10];   // mốc mở 5 công pháp của đạo lộ
  HV.PATH_SMALL = 20; HV.PATH_GREAT = 35; HV.PATH_PERFECT = 50; // v1.6: Viên Mãn // Tiểu Thành / Đại Thành
  HV.LEGACY_PATH = { buffer: 'phu', tanker: 'the', ranger: 'kiem' };

  // Lớp tương thích: HV.CLASSES[pathId] hoạt động như class cũ (icon, tên, màu, auto…)
  HV.PATH_IDS.forEach((id) => { HV.CLASSES[id] = HV.PATHS[id]; });

  /* ---------- công pháp mới (giữ 12 công pháp cũ, gán vào đạo lộ) ---------- */
  const S = HV.SKILLS;
  [['b_', 'phu'], ['t_', 'the'], ['r_', 'kiem']].forEach(([pre, p]) => Object.keys(S).forEach((id) => { if (id.startsWith(pre)) { S[id].cls = p; S[id].path = p; } }));
  Object.assign(S, {
    k_wanjian: { cls: 'kiem', path: 'kiem', type: 'active', cd: 10, kind: 'strike', vi: 'Vạn Kiếm Quy Tông', en: 'Ten Thousand Swords',
      dVi: 'Chiến đấu: vạn kiếm giáng xuống, gây {a}% công kích (tính cả combo).', dEn: 'Combat: ten thousand swords fall for {a}% attack (combo applies).',
      v: (l) => ({ strike: sc(4, l, 0.002) }), show: (x) => ({ a: x.strike * 100 }) },
    t_quake: { cls: 'the', path: 'the', type: 'active', cd: 11, kind: 'strike', vi: 'Băng Sơn Quyền', en: 'Mountain-Shattering Fist',
      dVi: 'Chiến đấu: cú đấm gây {a}% công kích và +40 Tư Thế cho boss.', dEn: 'Combat: a punch for {a}% attack and +40 boss Poise.',
      v: (l) => ({ strike: sc(3, l, 0.002), poise: 40 }), show: (x) => ({ a: x.strike * 100 }) },
    f_seal: { cls: 'phu', path: 'phu', type: 'active', cd: 12, kind: 'intercept', vi: 'Phong Ma Phù', en: 'Demon-Sealing Talisman',
      dVi: 'Hủy chiêu boss đang niệm và phong ấn boss 4 giây (không niệm chiêu). Thiên kiếp: tan {a}% đạo lôi kế tiếp.', dEn: 'Cancels the boss cast and seals it for 4s. Tribulation: dissolves {a}% of the next bolt.',
      v: (l) => ({ intercept: Math.min(0.9, sc(0.7, l, 0.002)), sealE: 4 }), show: (x) => ({ a: x.intercept * 100 }) },
    // Pháp tu
    p_pas: { cls: 'phap', path: 'phap', type: 'passive', vi: 'Ngũ Hành Chân Quyết', en: 'True Five Elements Art',
      dVi: 'Bị động: +{a}% công kích và thần thức, +{b}% tỉ lệ gây hiệu ứng nguyên tố.', dEn: 'Passive: +{a}% attack and spirit, +{b}% elemental effect chance.',
      v: (l) => ({ atk: sc(0.12, l, 0.01), spi: sc(0.12, l, 0.01), status: Math.min(0.25, 0.05 + l * 0.0005) }), show: (x) => ({ a: x.atk * 100, b: x.status * 100 }) },
    p_barrier: { cls: 'phap', path: 'phap', type: 'active', cd: 7, kind: 'shield', vi: 'Ngũ Hành Kết Giới', en: 'Five Elements Barrier',
      dVi: 'Tạo kết giới bằng {a}% sinh lực tối đa.', dEn: 'Barrier equal to {a}% of max HP.',
      v: (l) => ({ shield: Math.min(1, sc(0.3, l, 0.002)) }), show: (x) => ({ a: x.shield * 100 }) },
    p_freeze: { cls: 'phap', path: 'phap', type: 'active', cd: 9, kind: 'dr', vi: 'Băng Phong Thuật', en: 'Frost Seal',
      dVi: 'Giảm {a}% sát thương nhận vào trong 3 giây.', dEn: 'Reduce damage taken by {a}% for 3s.',
      v: (l) => ({ dr: Math.min(0.85, sc(0.5, l, 0.002)), dur: 3 }), show: (x) => ({ a: x.dr * 100 }) },
    p_thunder: { cls: 'phap', path: 'phap', type: 'active', cd: 6, kind: 'intercept', vi: 'Chưởng Tâm Lôi', en: 'Palm Thunder',
      dVi: 'Ngắt chiêu boss; thiên kiếp: phá tan {a}% đạo lôi kế tiếp.', dEn: 'Interrupts the boss; tribulation: shatters {a}% of the next bolt.',
      v: (l) => ({ intercept: Math.min(0.9, sc(0.65, l, 0.002)) }), show: (x) => ({ a: x.intercept * 100 }) },
    p_meteor: { cls: 'phap', path: 'phap', type: 'active', cd: 12, kind: 'strike', vi: 'Thiên Hỏa Lưu Tinh', en: 'Heavenly Meteor',
      dVi: 'Chiến đấu: thiên thạch gây {a}% công kích và chắc chắn gây hiệu ứng nguyên tố.', dEn: 'Combat: a meteor for {a}% attack that always applies your element effect.',
      v: (l) => ({ strike: sc(4.5, l, 0.002), status: 1 }), show: (x) => ({ a: x.strike * 100 }) },
    // Ngự linh sư
    n_pas: { cls: 'ngu', path: 'ngu', type: 'passive', vi: 'Ngự Linh Tâm Kinh', en: 'Beast Heart Sutra',
      dVi: 'Bị động: linh thú mạnh thêm {a}%, +{b}% sinh lực.', dEn: 'Passive: spirit beast +{a}% stronger, +{b}% HP.',
      v: (l) => ({ pet: sc(0.2, l, 0.01), hp: sc(0.08, l, 0.01) }), show: (x) => ({ a: x.pet * 100, b: x.hp * 100 }) },
    n_guard: { cls: 'ngu', path: 'ngu', type: 'active', cd: 6, kind: 'dodge', vi: 'Linh Thú Hộ Chủ', en: 'Beast Guard',
      dVi: 'Linh thú lao ra đỡ trọn đòn kế tiếp.', dEn: 'Your beast leaps in to take the next blow entirely.',
      v: () => ({ dodge: 1 }), show: () => ({}) },
    n_heal: { cls: 'ngu', path: 'ngu', type: 'active', cd: 8, kind: 'heal', vi: 'Linh Tuyền', en: 'Spirit Spring',
      dVi: 'Hồi {a}% sinh lực tối đa (và hồi cho linh thú).', dEn: 'Heal {a}% of max HP (also heals the beast).',
      v: (l) => ({ heal: Math.min(0.7, sc(0.25, l, 0.002)) }), show: (x) => ({ a: x.heal * 100 }) },
    n_roar: { cls: 'ngu', path: 'ngu', type: 'active', cd: 9, kind: 'dr', vi: 'Thú Hống', en: 'Beast Roar',
      dVi: 'Giảm {a}% sát thương nhận vào trong 3 giây.', dEn: 'Reduce damage taken by {a}% for 3s.',
      v: (l) => ({ dr: Math.min(0.85, sc(0.45, l, 0.002)), dur: 3 }), show: (x) => ({ a: x.dr * 100 }) },
    n_rage: { cls: 'ngu', path: 'ngu', type: 'active', cd: 12, kind: 'strike', vi: 'Vạn Thú Cuồng Bạo', en: 'Beast Frenzy',
      dVi: 'Chiến đấu: linh thú cuồng bạo gây {a}% công kích của linh thú.', dEn: 'Combat: your beast rampages for {a}% of its attack.',
      v: (l) => ({ strike: sc(6, l, 0.002), pet: true }), show: (x) => ({ a: x.strike * 100 }) },
  });
  HV.SKILL_IDS = Object.keys(HV.SKILLS);
  HV.TRIB_KINDS = ['heal', 'shield', 'dr', 'hot', 'dodge', 'intercept'];

  /* ---------- Trận pháp (Phù tu) ---------- */
  HV.FORMATIONS = {
    kimcuong: { icon: '💠', vi: 'Kim Cương Trận', en: 'Diamond Array', dVi: 'Bắt đầu trận với khiên {a}% sinh lực.', dEn: 'Start each fight with a {a}% HP shield.', v: 0.3 },
    khonlong: { icon: '🕸', vi: 'Khốn Long Trận', en: 'Dragon-Trapping Array', dVi: 'Bẫy: {a} lần đầu boss niệm chiêu (trừ tuyệt kỹ) bị hủy và choáng 1.5 giây.', dEn: 'Trap: the first {a} boss casts (except ultimates) are cancelled and stun it 1.5s.', v: 2 },
    tulinh: { icon: '✴', vi: 'Tụ Linh Sát Trận', en: 'Gathering Kill Array', dVi: '+{a}% sát thương gây ra.', dEn: '+{a}% damage dealt.', v: 0.25 },
    nguyen: { icon: '☠', vi: 'Nguyền Rủa Trận', en: 'Curse Array', dVi: 'Kẻ địch -{a}% công kích và phòng ngự.', dEn: 'Enemies -{a}% attack and defense.', v: 0.15 },
  };
  HV.FORMATION_IDS = Object.keys(HV.FORMATIONS);

  /* ---------- Linh thú (Ngự linh sư) ---------- */
  HV.PETS = [
    { min: 0, icon: '🦊', vi: 'Linh Hồ', en: 'Spirit Fox' },
    { min: 10, icon: '🐯', vi: 'Bạch Hổ', en: 'White Tiger' },
    { min: 20, icon: '🦄', vi: 'Hỏa Kỳ Lân', en: 'Fire Qilin' },
    { min: 35, icon: '🐉', vi: 'Thanh Long', en: 'Azure Dragon' },
  ];

  /* ---------- tính toán ---------- */
  const P = {
    total(s) { return 3 + HV.Core.realmOf(s.maxLevel || s.level || 1) + (s.rebirths || 0) + Math.floor((s.towerBest || 0) / 25); }, // v1.5: +1 điểm mỗi 25 tầng Tháp
    used(s) { return HV.PATH_IDS.reduce((a, id) => a + (s.paths.pts[id] || 0), 0); },
    free(s) { return Math.max(0, P.total(s) - P.used(s)); },
    eff(s, id) { return s.paths.main === id ? 1 : s.paths.sub === id ? 0.5 : 0; },
    pts(s, id) { return s.paths.pts[id] || 0; },
    // mức thành tựu của đạo lộ chính: 1 / 1.15 (Tiểu Thành) / 1.3 (Đại Thành)
    mastery(s, id) { const n = P.pts(s, id); return n >= HV.PATH_PERFECT ? 1.45 : n >= HV.PATH_GREAT ? 1.3 : n >= HV.PATH_SMALL ? 1.15 : 1; },
    // hệ số chỉ số tổng hợp từ đạo lộ (thay cho class cũ)
    mods(s) {
      const o = { hp: 1, atk: 1, def: 1, spd: 1, spi: 1, cult: 0, bt: 0, crit: 0.05, lifesteal: 0 };
      HV.PATH_IDS.forEach((id) => {
        const e = P.eff(s, id); if (!e) return;
        const D = HV.PATHS[id], n = P.pts(s, id);
        for (const k in D.base) o[k] += D.base[k] * e;
        for (const k in D.per) o[k] += D.per[k] * n * e;
      });
      ['hp', 'atk', 'def', 'spd', 'spi'].forEach((k) => (o[k] = Math.max(0.5, o[k])));
      return o;
    },
    // công pháp đã mở của một đạo lộ (theo điểm)
    unlocked(s, id) { const n = P.pts(s, id); return HV.PATHS[id].skills.filter((_, i) => n >= HV.PATH_UNLOCK[i]); },
    actives(s) { return P.unlocked(s, s.paths.main).filter((k) => HV.SKILLS[k].type === 'active'); },
    passives(s) {
      const out = [];
      [s.paths.main, s.paths.sub].forEach((id) => { if (!id) return; const k = HV.PATHS[id].skills[0]; if (P.pts(s, id) >= 1 || id === s.paths.main) out.push({ id: k, f: P.eff(s, id) }); });
      return out;
    },
    pet(s) {
      const n = P.pts(s, 'ngu'); let p = HV.PETS[0];
      HV.PETS.forEach((x) => { if (n >= x.min) p = x; });
      return p;
    },
    formSlots(s) { return s.paths.main === 'phu' ? (P.pts(s, 'phu') >= HV.PATH_PERFECT ? 4 : P.pts(s, 'phu') >= HV.PATH_SMALL ? 3 : 2) : P.eff(s, 'phu') > 0 ? 1 : 0; },
    add(s, id, n) { n = Math.min(n || 1, P.free(s)); if (n <= 0) return 0; s.paths.pts[id] = (s.paths.pts[id] || 0) + n; HV.Core.ensureSkills(s); return n; },
    reset(s) { HV.PATH_IDS.forEach((id) => (s.paths.pts[id] = 0)); },
    setMain(s, id) { if (!HV.PATHS[id]) return; if (s.paths.sub === id) s.paths.sub = s.paths.main; s.paths.main = id; s.cls = id; HV.Core.ensureSkills(s); },
    setSub(s, id) { if (id && (!HV.PATHS[id] || id === s.paths.main)) return; s.paths.sub = id || null; },
    // khởi tạo/chuyển đổi save
    init(s) {
      if (!s.paths) {
        const main = HV.PATHS[s.cls] ? s.cls : HV.LEGACY_PATH[s.cls] || 'kiem';
        s.paths = { main, sub: null, pts: {} };
        HV.PATH_IDS.forEach((id) => (s.paths.pts[id] = 0));
        s.cls = main;
        // đổ toàn bộ điểm vào đạo lộ chính; cho phân lại miễn phí 1 lần
        s.paths.pts[main] = P.total(s);
        s.pathFreeReset = true;
      }
      HV.PATH_IDS.forEach((id) => { if (s.paths.pts[id] == null) s.paths.pts[id] = 0; });
      if (!s.formation) s.formation = ['kimcuong'];
      if (!s.phapEl) s.phapEl = HV.ROOT_EL && HV.ROOT_EL[s.roots[0]] ? HV.ROOT_EL[s.roots[0]] : 'hoa';
    },
  };
  HV.Paths = P;
})(typeof window !== 'undefined' ? window : globalThis);
