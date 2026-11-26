/* ============================================================
 * HUYỀN VIỆT — KỲ BẢO (v1.7)
 * Bảo vật siêu hiếm, RƠI NGẪU NHIÊN (không rèn được). Tên ẩn "？？？" cho tới khi nhặt được.
 * 5 độ hiếm: Hiếm · Trân Phẩm · Truyền Thuyết · Thần Thoại · Vô Thượng.
 * Ngay cả ở cảnh giới cao nhất, xác suất ra Vô Thượng khi có Kỳ Bảo rơi ≈ 2–4% (≤ 5%).
 * Nhặt trùng → +1 sao (tối đa 5★, mỗi sao +20% hiệu lực). Giữ qua Trùng Sinh.
 * Đeo: 2 ô (+1 khi cả 3 trang bị rèn đạt Thánh Binh). Thêm Kỳ Bảo: thêm vào CUỐI mảng LIST.
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;

  HV.KB_RARITY = [
    null,
    { vi: 'Hiếm', en: 'Rare', color: '#5cb6f0' },
    { vi: 'Trân Phẩm', en: 'Precious', color: '#b59cff' },
    { vi: 'Truyền Thuyết', en: 'Legendary', color: '#ffd76a' },
    { vi: 'Thần Thoại', en: 'Mythic', color: '#ff6a5a' },
    { vi: 'Vô Thượng', en: 'Supreme', color: '#ffffff', rainbow: true },
  ];

  // mods: chỉ số cộng (all = sinh lực/công/thủ) · fx: hiệu ứng chiến đấu · imm: miễn nhiễm Ác Tính · src: boss đặc trưng (Thần Thoại)
  const K = (id, r, icon, vi, en, dVi, dEn, mods, fx, extra) => Object.assign({ id, r, icon, vi, en, dVi, dEn, mods: mods || {}, fx: fx || {} }, extra || {});
  const LIST = [
    // ---- Hiếm ----
    K('ngoctrai', 1, '🦪', 'Ngọc Trai Biển Đông', 'East Sea Pearl', 'Ngọc trai nuôi bằng linh khí biển.', 'A pearl grown on sea qi.', { hp: 0.06 }),
    K('kiemdao', 1, '🗡', 'Kiếm Gỗ Đào', 'Peachwood Sword', 'Kiếm gỗ đào trừ tà của thầy pháp làng.', "A village exorcist's peachwood sword.", { atk: 0.06 }),
    K('daythung', 1, '🪢', 'Dây Thừng Trói Quỷ', 'Demon-Binding Rope', 'Dây bện từ tóc của trăm người.', 'A rope braided from a hundred people\'s hair.', { def: 0.06 }),
    K('quatmo', 1, '🪭', 'Quạt Mo Thằng Bờm', 'Bờm\'s Palm Fan', 'Phú ông đổi cả gia tài mà Bờm không đổi.', 'The rich man offered his fortune; Bờm would not trade.', { spd: 0.06, stones: 0.2 }),
    K('nonla', 1, '👒', 'Nón Lá Thần', 'Spirit Leaf Hat', 'Che mưa, che nắng, che cả thiên lôi.', 'Shields rain, sun and even lightning.', { hp: 0.04, def: 0.03, trib: 0.02 }),
    K('trongdongnho', 1, '🥁', 'Trống Đồng Nhỏ', 'Small Bronze Drum', 'Tiếng trống gọi linh khí về.', 'Its beat calls qi to you.', { spi: 0.08, cult: 0.05 }),
    K('hoalo', 1, '🍶', 'Hồ Lô Rượu Tiên', 'Immortal Wine Gourd', 'Uống một ngụm, tu vi tăng một bậc.', 'One sip and cultivation leaps.', { cult: 0.1 }),
    K('longhac', 1, '🪶', 'Lông Vũ Tiên Hạc', 'Immortal Crane Feather', 'Nhẹ như mây, vững như núi.', 'Light as cloud, steady as mountain.', { bt: 0.02, spd: 0.03 }),
    // ---- Trân Phẩm ----
    K('guongyeu', 2, '🪞', 'Gương Chiếu Yêu', 'Demon-Revealing Mirror', 'Mọi ảo ảnh đều hiện nguyên hình.', 'Every illusion shows its true form.', { spi: 0.1 }, {}, { imm: ['aoanh'] }),
    K('maiquy', 2, '🐢', 'Mai Rùa Thần', 'Sacred Turtle Shell', 'Mảnh mai của Rùa Vàng.', 'A shard of the Golden Turtle\'s shell.', { def: 0.1 }, {}, { imm: ['phandon'] }),
    K('chuongtran', 2, '🔔', 'Chuông Đồng Trấn Hồn', 'Soul-Calming Bell', 'Tiếng chuông dẹp yên hỗn loạn.', 'Its toll stills all chaos.', { hp: 0.08 }, {}, { imm: ['hondon'] }),
    K('ngocbachho', 2, '🐯', 'Ngọc Bội Bạch Hổ', 'White Tiger Jade', 'Sát khí của Bạch Hổ phong ấn trong ngọc.', 'The White Tiger\'s killing intent sealed in jade.', { atk: 0.1, crit: 0.02 }),
    K('huyetsam', 2, '🌱', 'Huyết Sâm Vạn Năm', 'Myriad-Year Blood Ginseng', 'Một rễ sâm nuôi cả đời người.', 'One root sustains a lifetime.', { hp: 0.12 }),
    K('longphuong', 2, '🔥', 'Lông Phượng Hoàng', 'Phoenix Feather', 'Đầu trận được một lớp hỏa khiên.', 'Start each fight with a fire shield.', { hp: 0.05 }, { shield: 0.12 }),
    K('dathuvang', 2, '🪨', 'Đá Thử Vàng', 'Touchstone', 'Chạm vào là biết thật giả.', 'One touch tells true from false.', { stones: 0.5, bt: 0.02 }),
    // ---- Truyền Thuyết ----
    K('laynothan', 3, '🏹', 'Lẫy Nỏ Thần', 'Trigger of the Divine Crossbow', 'Lẫy nỏ làm từ móng Rùa Vàng — một phát bắn ra ngàn mũi tên.', "A trigger from the Golden Turtle's claw: one shot, a thousand arrows.", { atk: 0.2 }, { dmgMul: 0.1 }),
    K('roisat', 3, '🐎', 'Roi Sắt Thánh Gióng', 'Saint Gióng\'s Iron Staff', 'Cây roi sắt quét sạch giặc Ân.', 'The iron staff that swept away the invaders.', { atk: 0.15, hp: 0.05 }, {}, { imm: ['cuongbao'] }),
    K('tredangnga', 3, '🎋', 'Tre Đằng Ngà', 'Ivory Bamboo', 'Roi sắt gãy, Gióng nhổ tre đánh tiếp.', 'When the staff broke, Gióng fought on with bamboo.', { hp: 0.12, atk: 0.08 }, {}, { imm: ['trieuhoi'] }),
    K('ngocminhchau', 3, '🔮', 'Dạ Minh Châu Long Vương', 'Dragon King\'s Night Pearl', 'Sáng như ban ngày dưới đáy biển sâu.', 'As bright as day at the bottom of the sea.', { spi: 0.2, cult: 0.15 }, {}, { imm: ['thantoc'] }),
    K('butphanquan', 3, '🖌', 'Bút Phán Quan', 'Judge\'s Brush', 'Một nét gạch tên khỏi cõi sống.', 'One stroke strikes a name from the living.', { atk: 0.12, crit: 0.03 }, {}, { imm: ['batkhuat'] }),
    K('chieudoido', 3, '📜', 'Chiếu Dời Đô', 'Edict on Moving the Capital', 'Long khí Thăng Long hội tụ trong cuộn chiếu.', 'The dragon qi of Thăng Long gathers in the scroll.', { cult: 0.3, bt: 0.05 }),
    K('khiennguyen', 3, '🛡', 'Ngũ Hành Hộ Tâm Kính', 'Five-Element Heart Mirror', 'Phá giải mọi lá chắn ngũ hành.', 'Breaks every elemental shield.', { def: 0.15 }, {}, { imm: ['nguyenkhien'] }),
    // ---- Thần Thoại (có boss đặc trưng) ----
    K('sosinhtu', 4, '📕', 'Sổ Sinh Tử', 'Book of Life and Death', 'Ai giữ cuốn sổ này, sinh tử do mình định.', 'Whoever holds it decides life and death.', { all: 0.2 }, { ls: 0.05 }, { imm: ['batkhuat', 'hutmau'], src: ['diemvuong', 'nguudau', 'manhba'] }),
    K('ngochoangan', 4, '💮', 'Ngọc Hoàng Ấn', 'Jade Emperor\'s Seal', 'Ấn tín của Thiên Đình, vạn thần cúi đầu.', 'The seal of Heaven; all gods bow.', { atk: 0.3 }, { dmgMul: 0.2 }, { imm: ['phandon'], src: ['loicong', 'thienmontuong'] }),
    K('caydathan', 4, '🌳', 'Rễ Cây Đa Thần', 'Root of the Sacred Banyan', 'Cây đa chữa bách bệnh của chú Cuội.', "Cuội's banyan that cures every ill.", { hp: 0.35 }, { shield: 0.2 }, { imm: ['hondon'], src: ['thiencau', 'ngantinh'] }),
    K('bocTramTrung', 4, '🥚', 'Bọc Trăm Trứng', 'Sac of a Hundred Eggs', 'Âu Cơ sinh bọc trăm trứng, nở trăm người con.', 'Âu Cơ bore a sac of a hundred eggs.', { all: 0.15, cult: 0.5 }, {}, { imm: ['trieuhoi'], src: ['lord'] }),
    K('ngusat', 4, '🐴', 'Ngựa Sắt Phun Lửa', 'Fire-Breathing Iron Horse', 'Ngựa sắt của Thánh Gióng bay về trời.', "Saint Gióng's iron horse that flew to heaven.", { spd: 0.3, atk: 0.2 }, {}, { imm: ['aoanh', 'cuongbao'], src: ['lord', 'tower'] }),
    // ---- Vô Thượng (chỉ từ cảnh giới 45+) ----
    K('hongmong', 5, '🌌', 'Hồng Mông Tử Khí', 'Primordial Violet Qi', 'Luồng khí tím đầu tiên khi trời đất chưa phân.', 'The first violet qi, from before heaven and earth.', { all: 0.5, spi: 0.5 }, { dmgMul: 0.15 }, { imm: ['nguyenkhien', 'hondon'] }),
    K('cottrutroi', 5, '🗻', 'Xương Thần Trụ Trời', 'Bone of the Sky-Pillar God', 'Một khúc xương của vị thần đội trời.', 'A bone of the god who held up the sky.', { hp: 0.8, def: 0.6 }, { shield: 0.3 }, { imm: ['cuongbao', 'phandon'] }),
    K('daotam', 5, '☯', 'Huyền Việt Đạo Tâm', 'Dao Heart of Huyền Việt', 'Trái tim của chính thế giới này.', 'The heart of this world itself.', { atk: 0.6, cult: 1.0 }, { dmgMul: 0.3, ls: 0.05 }, { imm: ['aoanh', 'batkhuat'] }),
  ];
  HV.KYBAO = {};
  LIST.forEach((k) => (HV.KYBAO[k.id] = k));
  HV.KB_IDS = LIST.map((k) => k.id);
  HV.KB_SUPREME_REALM = 45;

  /* ---------- trạng thái ---------- */
  HV.ON_NEW.push((s) => {
    if (!s.kb) s.kb = { own: {}, eq: [], n: 0 };
    if (!s.kb.own) s.kb.own = {};
    if (!Array.isArray(s.kb.eq)) s.kb.eq = [];
  });
  const stars = (s, id) => s.kb.own[id] || 0;
  const starMul = (n) => 1 + 0.2 * (Math.max(1, n) - 1);
  function slots(s) {
    const all13 = s.equip && HV.EQ_SLOT_IDS.every((k) => s.equip[k].g >= 13);
    return 2 + (all13 ? 1 : 0);
  }
  function equipped(s) { return (s.kb.eq || []).filter((id) => HV.KYBAO[id] && stars(s, id) > 0).slice(0, slots(s)); }
  function toggle(s, id) {
    if (!stars(s, id)) return false;
    const i = s.kb.eq.indexOf(id);
    if (i >= 0) { s.kb.eq.splice(i, 1); return true; }
    if (equipped(s).length >= slots(s)) return false;
    s.kb.eq.push(id); return true;
  }
  // Bách Bảo Đồ: mỗi Kỳ Bảo khác nhau đã có +0.5% sinh lực/công/thủ (Thần Thoại +2%, Vô Thượng +4%)
  function codexBonus(s) {
    let v = 0;
    Object.keys(s.kb.own).forEach((id) => { const k = HV.KYBAO[id]; if (k) v += k.r >= 5 ? 0.04 : k.r === 4 ? 0.02 : 0.005; });
    return v;
  }
  function itemMods(k, n) {
    const m = starMul(n), o = {};
    for (const x in k.mods) {
      if (x === 'all') ['hp', 'atk', 'def'].forEach((y) => (o[y] = (o[y] || 0) + k.mods[x] * m));
      else o[x] = (o[x] || 0) + k.mods[x] * m;
    }
    return o;
  }
  HV.MODS.push((s) => {
    if (!s.kb) return {};
    const o = {};
    equipped(s).forEach((id) => { const m = itemMods(HV.KYBAO[id], stars(s, id)); for (const x in m) o[x] = (o[x] || 0) + m[x]; });
    const cb = codexBonus(s);
    if (cb) ['hp', 'atk', 'def'].forEach((y) => (o[y] = (o[y] || 0) + cb));
    return o;
  });
  // miễn nhiễm Ác Tính + hiệu ứng chiến đấu
  HV.affixImmune = (s) => { const out = {}; if (s && s.kb) equipped(s).forEach((id) => (HV.KYBAO[id].imm || []).forEach((a) => (out[a] = true))); return out; };
  HV.FIGHT_HOOKS = HV.FIGHT_HOOKS || [];
  HV.FIGHT_HOOKS.push((F, s) => {
    if (!s.kb) return;
    const P = F.P;
    equipped(s).forEach((id) => {
      const k = HV.KYBAO[id], m = starMul(stars(s, id)), fx = k.fx;
      if (fx.shield) P.shield = (P.shield || 0) + P.max * fx.shield * m;
      if (fx.dmgMul) P.dmgMul *= 1 + fx.dmgMul * m;
      if (fx.ls) P.ls = (P.ls || 0) + fx.ls * m;
    });
  });

  /* ---------- rơi đồ ---------- */
  // q: 0…1 theo cảnh giới cao nhất. Trọng số độ hiếm (Vô Thượng tối đa ~2–4% khi đã có Kỳ Bảo rơi)
  function rarityWeights(s, bonus) {
    const r = C.realmOf(s.maxLevel || s.level), q = Math.min(1, r / (HV.REALMS.length - 1));
    const b = bonus || 1;
    return [0, 100, 40 * (0.5 + q), (2 + 12 * q) * b, 4 * Math.pow(q, 1.5) * b, r >= HV.KB_SUPREME_REALM ? 4 * Math.min(1, (r - HV.KB_SUPREME_REALM + 4) / 36) * b : 0];
  }
  HV.kbRarityOdds = (s, bonus) => { const w = rarityWeights(s, bonus), t = w.reduce((a, b) => a + b, 0); return w.map((x) => x / t); };
  function pickRarity(s, bonus, rng) {
    const w = rarityWeights(s, bonus), t = w.reduce((a, b) => a + b, 0);
    let x = rng() * t;
    for (let i = 1; i < w.length; i++) { x -= w[i]; if (x < 0) return i; }
    return 1;
  }
  // src: id boss, 'lord', 'tower', 'hell'
  function roll(s, chance, bonus, src, rng) {
    rng = rng || Math.random;
    if (!s.kb || rng() >= chance) return null;
    const r = pickRarity(s, bonus, rng);
    let pool = LIST.filter((k) => k.r === r);
    if (r === 4) { const sig = pool.filter((k) => k.src && src && k.src.includes(src)); if (sig.length && rng() < 0.6) pool = sig; }
    const k = pool[Math.floor(rng() * pool.length)];
    const had = stars(s, k.id);
    if (had >= 5) { HV.Equip.addMat(s, 'dh', 5 * r); C.emit(s, 'kybao', { id: k.id, dup: true, maxed: true, dh: 5 * r }); return { id: k.id, maxed: true }; }
    s.kb.own[k.id] = had + 1;
    s.kb.n = (s.kb.n || 0) + 1;
    if (!had && equipped(s).length < slots(s)) s.kb.eq.push(k.id);
    C.emit(s, 'kybao', { id: k.id, dup: had > 0, stars: had + 1 });
    return { id: k.id, stars: had + 1 };
  }

  HV.KILL_HOOKS = HV.KILL_HOOKS || [];
  HV.KILL_HOOKS.push((s, kind, info) => {
    if (!s.kb) return;
    if (kind === 'mob') { if (info && info.tier === 'elite') roll(s, 0.0015, 1, null); }
    else if (kind === 'boss' && info) {
      const b = info, id = b.id || '';
      if (b.tier === 'regional') roll(s, 0.04, 1, id);
      else if (b.tier === 'mini') roll(s, 0.01, 1, id);
      else if (b.tier === 'mythic') roll(s, 0.05, 1, id);
      else if (b.tier === 'gate' || b.tier === 'final') roll(s, b.lord ? 0.3 : 0.1, b.lord ? 1.5 : 1, b.lord ? 'lord' : id);
    } else if (kind === 'tower' && info && info.first) {
      roll(s, info.floor % 10 === 0 ? 0.15 : 0.02, 1, 'tower');
    }
  });

  HV.KyBao = { LIST, slots, equipped, toggle, roll, stars, codexBonus, itemMods, starMul };
})(typeof window !== 'undefined' ? window : globalThis);
