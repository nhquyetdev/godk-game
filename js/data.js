/* ============================================================
 * HUYỀN VIỆT (玄越) — DATA
 * Cảnh giới, linh căn, class, công pháp, đan dược.
 * Phần 2 (map / quái / boss) sẽ thêm file mới, không cần sửa file này.
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});

  /* ---------- 6 Đại tầng ---------- */
  HV.TIERS = [
    { vi: 'Phàm Nhân', en: 'Mortal', subVi: 'Thân xác phàm trần', subEn: 'Flesh of the mortal world' },
    { vi: 'Tu Sĩ', en: 'Cultivator', subVi: 'Siêu phàm thoát tục', subEn: 'Transcending the mundane' },
    { vi: 'Địa Tiên', en: 'Earth Immortal', subVi: 'Làm chủ một phương', subEn: 'Master of a land' },
    { vi: 'Thiên Tiên', en: 'Heavenly Immortal', subVi: 'Chạm tới thiên đạo', subEn: 'Touching the Heavenly Dao' },
    { vi: 'Thần Cảnh', en: 'Divine Realm', subVi: 'Thần linh phương Nam', subEn: 'Gods of the South' },
    { vi: 'Tối Thượng', en: 'Supreme', subVi: 'Vượt khỏi thiên địa', subEn: 'Beyond heaven and earth' },
  ];

  /* ---------- 18 Đại cảnh giới ---------- */
  HV.REALMS = [
    { tier: 0, han: '凡體', vi: 'Phàm Thể', en: 'Mortal Body', dVi: 'Cơ thể người bình thường', dEn: 'An ordinary human body' },
    { tier: 0, han: '煉體', vi: 'Luyện Thể', en: 'Body Tempering', dVi: 'Cường hóa da, thịt, xương, tạng phủ', dEn: 'Tempering skin, flesh, bone and organs' },
    { tier: 0, han: '開脈', vi: 'Khai Mạch', en: 'Meridian Opening', dVi: 'Khai thông kinh mạch, dẫn linh khí', dEn: 'Opening the meridians to let spirit qi flow' },
    { tier: 1, han: '引氣', vi: 'Dẫn Khí', en: 'Qi Guiding', dVi: 'Hấp thu và vận chuyển linh khí', dEn: 'Absorbing and circulating spirit qi' },
    { tier: 1, han: '聚靈', vi: 'Tụ Linh', en: 'Spirit Gathering', dVi: 'Tích tụ linh lực thành dòng', dEn: 'Gathering spirit power into a current' },
    { tier: 1, han: '築基', vi: 'Trúc Cơ', en: 'Foundation Building', dVi: 'Xây dựng nền móng tu luyện', dEn: 'Laying the foundation of cultivation' },
    { tier: 1, han: '金丹', vi: 'Kim Đan', en: 'Golden Core', dVi: 'Ngưng tụ linh lực thành Kim Đan', dEn: 'Condensing spirit power into a Golden Core' },
    { tier: 1, han: '元嬰', vi: 'Nguyên Anh', en: 'Nascent Soul', dVi: 'Hình thành Nguyên Anh, thần thức độc lập', dEn: 'Forming a Nascent Soul with an independent mind' },
    { tier: 2, han: '化神', vi: 'Hóa Thần', en: 'Spirit Transformation', dVi: 'Thần thức và linh hồn tiến hóa', dEn: 'Mind and soul evolve' },
    { tier: 2, han: '煉虛', vi: 'Luyện Hư', en: 'Void Refining', dVi: 'Tiếp xúc với không gian và hư vô', dEn: 'Touching space and the void' },
    { tier: 2, han: '合道', vi: 'Hợp Đạo', en: 'Dao Union', dVi: 'Hợp nhất bản thân với một quy luật', dEn: 'Becoming one with a law of the world' },
    { tier: 3, han: '大乘', vi: 'Đại Thừa', en: 'Great Ascension', dVi: 'Hoàn thiện con đường tu luyện', dEn: 'Perfecting the path of cultivation' },
    { tier: 3, han: '渡劫', vi: 'Độ Kiếp', en: 'Tribulation Crossing', dVi: 'Vượt qua thiên kiếp', dEn: 'Crossing the heavenly tribulation' },
    { tier: 3, han: '真仙', vi: 'Chân Tiên', en: 'True Immortal', dVi: 'Thoát khỏi giới hạn sinh tử phàm nhân', dEn: 'Free from mortal life and death' },
    { tier: 4, han: '地神', vi: 'Địa Thần', en: 'Earth God', dVi: 'Được một vùng đất công nhận, nắm giữ địa mạch', dEn: 'Recognised by a land, holding its ley lines' },
    { tier: 4, han: '天神', vi: 'Thiên Thần', en: 'Heaven God', dVi: 'Nắm giữ quyền năng thiên địa', dEn: 'Wielding the power of heaven and earth' },
    { tier: 4, han: '神君', vi: 'Thần Quân', en: 'Divine Sovereign', dVi: 'Cai quản một hệ thống thần quyền', dEn: 'Ruling an order of divine authority' },
    { tier: 5, han: '太初', vi: 'Thái Sơ', en: 'Primordial Origin', dVi: 'Trở về trạng thái nguyên thủy, vượt khỏi quy luật thông thường', dEn: 'Return to the primordial state, beyond all ordinary laws' },
  ];

  /* ---------- 11 cấp bậc mỗi cảnh giới ---------- */
  HV.STAGES = {
    vi: ['Nhất Trọng', 'Nhị Trọng', 'Tam Trọng', 'Tứ Trọng', 'Ngũ Trọng', 'Lục Trọng', 'Thất Trọng', 'Bát Trọng', 'Cửu Trọng', 'Thập Trọng', 'Đỉnh Phong'],
    en: ['1st Layer', '2nd Layer', '3rd Layer', '4th Layer', '5th Layer', '6th Layer', '7th Layer', '8th Layer', '9th Layer', '10th Layer', 'Peak'],
  };
  HV.SPR = 11; // stages per realm
  HV.MAX_LEVEL = HV.REALMS.length * HV.SPR; // 198

  /* Cảnh giới phải Độ Thiên Kiếp khi bước vào (index 0-based).
     Bước sang đại tầng mới + bước vào Chân Tiên. Còn lại: vượt Tâm Ma (tỉ lệ). */
  HV.TRIB_REALMS = [3, 8, 11, 13, 14, 17];

  /* Trùng sinh: cần đạt Trúc Cơ Nhất Trọng */
  HV.REBIRTH_REALM = 5;
  HV.REBIRTH_LEVEL = HV.REBIRTH_REALM * HV.SPR + 1; // 56

  /* ---------- Linh căn ---------- */
  // mods: hp/atk/def/spd/spi = % chỉ số; cult = % tốc độ tu luyện;
  // regen = hồi HP %/giây khi độ kiếp; trib = giảm sát thương thiên lôi;
  // pill = hiệu quả đan dược; crit = bạo kích; suppress = áp chế (dùng ở Phần 2)
  HV.ROOTS = {
    kim:   { han: '金', vi: 'Kim',   en: 'Metal',   color: '#e9d48a', w: 1,   mods: { atk: 0.12, def: 0.18 },               tVi: 'Sắc bén, luyện khí, phòng ngự', tEn: 'Sharpness, artifact forging, defense' },
    moc:   { han: '木', vi: 'Mộc',   en: 'Wood',    color: '#6fcf7a', w: 1,   mods: { hp: 0.15, regen: 0.012 },             tVi: 'Sinh trưởng, hồi phục, độc', tEn: 'Growth, healing, poison' },
    thuy:  { han: '水', vi: 'Thủy',  en: 'Water',   color: '#5cb6f0', w: 1,   mods: { cult: 0.25, spi: 0.08 },              tVi: 'Biến hóa, điều khiển nước', tEn: 'Transformation, water control' },
    hoa:   { han: '火', vi: 'Hỏa',   en: 'Fire',    color: '#f07a4a', w: 1,   mods: { atk: 0.25, pill: 0.30 },              tVi: 'Hủy diệt, luyện đan', tEn: 'Destruction, alchemy' },
    tho:   { han: '土', vi: 'Thổ',   en: 'Earth',   color: '#c9a26b', w: 1,   mods: { def: 0.22, hp: 0.12 },                tVi: 'Phòng ngự, địa mạch', tEn: 'Defense, ley lines' },
    phong: { han: '風', vi: 'Phong', en: 'Wind',    color: '#9fe3d0', w: 1,   mods: { spd: 0.30, cd: 0.08 },                tVi: 'Tốc độ, không gian di chuyển', tEn: 'Speed, spatial movement' },
    loi:   { han: '雷', vi: 'Lôi',   en: 'Thunder', color: '#b59cff', w: 1,   mods: { atk: 0.18, trib: 0.18, crit: 0.05 },  tVi: 'Sấm sét, sát thương, thiên kiếp', tEn: 'Lightning, damage, tribulation' },
    am:    { han: '陰', vi: 'Âm',    en: 'Yin',     color: '#8f8fb8', w: 1,   mods: { spi: 0.30, cult: 0.08 },              tVi: 'Linh hồn, tử khí, âm giới', tEn: 'Soul, death qi, the underworld' },
    duong: { han: '陽', vi: 'Dương', en: 'Yang',    color: '#ffd76a', w: 1,   mods: { hp: 0.10, regen: 0.008, trib: 0.10 }, tVi: 'Sinh khí, ánh sáng, thanh tẩy', tEn: 'Vitality, light, purification' },
    long:  { han: '龍', vi: 'Long',  en: 'Dragon',  color: '#ff5d6c', w: 0.3, mods: { hp: 0.10, atk: 0.10, def: 0.10, spd: 0.10, spi: 0.10, cult: 0.10, suppress: 0.10 }, tVi: 'Huyết mạch rồng, áp chế sinh linh', tEn: 'Dragon bloodline, suppresses all living things' },
  };
  HV.ROOT_IDS = Object.keys(HV.ROOTS);

  // số linh căn -> phẩm chất, hệ số tu luyện (càng thuần càng nhanh)
  HV.ROOT_GRADES = [
    null,
    { vi: 'Thiên Linh Căn', en: 'Heavenly Root', purity: 2.0, color: '#ffd76a' },
    { vi: 'Địa Linh Căn', en: 'Earthly Root', purity: 1.6, color: '#c58cff' },
    { vi: 'Chân Linh Căn', en: 'True Root', purity: 1.3, color: '#5cb6f0' },
    { vi: 'Tạp Linh Căn', en: 'Mixed Root', purity: 1.1, color: '#9aa4b2' },
    { vi: 'Ngụy Linh Căn', en: 'Pseudo Root', purity: 1.0, color: '#7b8490' },
  ];
  HV.ROOT_COUNT_WEIGHTS = [0, 5, 20, 40, 25, 10]; // %

  /* ---------- Class ---------- */
  HV.CLASSES = {
    buffer: {
      icon: '☯', vi: 'Buffer · Hộ Pháp', en: 'Buffer · Dharma Guardian', color: '#ffd76a',
      dVi: 'Thần thức mạnh, tu luyện nhanh, tỉ lệ đột phá cao. Hồi phục và giảm sát thương.',
      dEn: 'Strong mind, fast cultivation, high breakthrough chance. Heals and damage reduction.',
      mult: { hp: 1.0, atk: 0.85, def: 0.95, spd: 1.0, spi: 1.6 }, cult: 0.25, bt: 0.10, crit: 0.05,
      auto: { vit: 2, str: 0, bone: 1, agi: 0, spi: 2 },
    },
    tanker: {
      icon: '⛰', vi: 'Tanker · Thiết Vệ', en: 'Tanker · Iron Warden', color: '#c9a26b',
      dVi: 'Sinh lực và phòng ngự cực cao. Khiên chắn và ấn trấn áp, chịu thiên lôi giỏi nhất.',
      dEn: 'Huge HP and defense. Shields and suppression seals: the best at enduring lightning.',
      mult: { hp: 1.6, atk: 0.8, def: 1.6, spd: 0.8, spi: 0.9 }, cult: 0, bt: 0, crit: 0.05,
      auto: { vit: 2, str: 0, bone: 2, agi: 0, spi: 1 },
    },
    ranger: {
      icon: '➶', vi: 'Ranger · Du Hiệp', en: 'Ranger · Wandering Archer', color: '#5cb6f0',
      dVi: 'Công kích và tốc độ cao, bạo kích. Né tránh và bắn hạ thiên lôi.',
      dEn: 'High attack and speed, critical hits. Dodges and shoots down lightning.',
      mult: { hp: 0.8, atk: 1.6, def: 0.8, spd: 1.4, spi: 1.0 }, cult: 0, bt: 0, crit: 0.15,
      auto: { vit: 1, str: 2, bone: 0, agi: 2, spi: 0 },
    },
  };
  HV.CLASS_IDS = Object.keys(HV.CLASSES);

  /* ---------- Điểm tiềm năng (reset khi trùng sinh) ---------- */
  HV.POINTS = {
    vit:  { vi: 'Thể Chất', en: 'Vitality', stat: 'hp' },
    str:  { vi: 'Lực Đạo', en: 'Strength', stat: 'atk' },
    bone: { vi: 'Cốt Cách', en: 'Bone', stat: 'def' },
    agi:  { vi: 'Thân Pháp', en: 'Agility', stat: 'spd' },
    spi:  { vi: 'Thần Thức', en: 'Spirit', stat: 'spi' },
  };
  HV.POINTS_PER_LEVEL = 3;
  HV.POINTS_PER_REALM = 10;

  /* ---------- Công pháp / kỹ năng ----------
   * Cấp kỹ năng GIỮ LẠI khi trùng sinh.
   * Mỗi 1 cấp kỹ năng (mọi kỹ năng, mọi class) = +0.01% toàn bộ sức mạnh.
   * v(l): giá trị hiệu ứng theo cấp. cd: hồi chiêu (giây) khi độ kiếp.
   */
  const sc = (base, l, k) => base * (1 + l * k);
  HV.SKILLS = {
    // ---- Buffer ----
    b_pas: { cls: 'buffer', type: 'passive', vi: 'Âu Cơ Dưỡng Mạch Quyết', en: 'Âu Cơ Vein-Nurturing Art',
      dVi: 'Bị động: +{a}% tốc độ tu luyện, +{b}% tỉ lệ đột phá.', dEn: 'Passive: +{a}% cultivation speed, +{b}% breakthrough chance.',
      v: (l) => ({ cult: sc(0.15, l, 0.01), bt: Math.min(0.15, 0.03 + l * 0.0002) }), show: (x) => ({ a: x.cult * 100, b: x.bt * 100 }) },
    b_heal: { cls: 'buffer', type: 'active', cd: 6, kind: 'heal', vi: 'Linh Quang Hộ Thể', en: 'Spirit Light Ward',
      dVi: 'Hồi {a}% sinh lực tối đa.', dEn: 'Heal {a}% of max HP.',
      v: (l) => ({ heal: Math.min(0.8, sc(0.30, l, 0.002)) }), show: (x) => ({ a: x.heal * 100 }) },
    b_calm: { cls: 'buffer', type: 'active', cd: 7, kind: 'dr', vi: 'Thanh Tâm Chú', en: 'Clear Heart Mantra',
      dVi: 'Giảm {a}% sát thương trong 5 giây.', dEn: 'Reduce damage taken by {a}% for 5s.',
      v: (l) => ({ dr: Math.min(0.8, sc(0.40, l, 0.002)), dur: 5 }), show: (x) => ({ a: x.dr * 100 }) },
    b_hot: { cls: 'buffer', type: 'active', cd: 12, kind: 'hot', vi: 'Hùng Vương Thiên Mệnh', en: "Hùng King's Mandate",
      dVi: 'Mỗi giây hồi {a}% sinh lực, kéo dài 5 giây.', dEn: 'Heal {a}% max HP per second for 5s.',
      v: (l) => ({ hot: Math.min(0.2, sc(0.08, l, 0.002)), dur: 5 }), show: (x) => ({ a: x.hot * 100 }) },

    // ---- Tanker ----
    t_pas: { cls: 'tanker', type: 'passive', vi: 'Sơn Tinh Bất Diệt Thể', en: 'Sơn Tinh Undying Body',
      dVi: 'Bị động: +{a}% sinh lực và phòng ngự.', dEn: 'Passive: +{a}% HP and defense.',
      v: (l) => ({ hp: sc(0.12, l, 0.01), def: sc(0.12, l, 0.01) }), show: (x) => ({ a: x.hp * 100 }) },
    t_shield: { cls: 'tanker', type: 'active', cd: 7, kind: 'shield', vi: 'Kim Cương Hộ Thể', en: 'Diamond Body Ward',
      dVi: 'Tạo khiên bằng {a}% sinh lực tối đa.', dEn: 'Gain a shield equal to {a}% max HP.',
      v: (l) => ({ shield: Math.min(1, sc(0.35, l, 0.002)) }), show: (x) => ({ a: x.shield * 100 }) },
    t_mount: { cls: 'tanker', type: 'active', cd: 10, kind: 'dr', vi: 'Trấn Sơn Ấn', en: 'Mountain-Suppressing Seal',
      dVi: 'Giảm {a}% sát thương trong 3 giây.', dEn: 'Reduce damage taken by {a}% for 3s.',
      v: (l) => ({ dr: Math.min(0.9, sc(0.60, l, 0.002)), dur: 3 }), show: (x) => ({ a: x.dr * 100 }) },
    t_blood: { cls: 'tanker', type: 'active', cd: 11, kind: 'heal', vi: 'Huyết Khí Phục Hồi', en: 'Blood Qi Recovery',
      dVi: 'Hồi {a}% sinh lực và nhận khiên {b}%.', dEn: 'Heal {a}% max HP and gain a {b}% shield.',
      v: (l) => ({ heal: Math.min(0.6, sc(0.20, l, 0.002)), shield: Math.min(0.5, sc(0.10, l, 0.002)) }), show: (x) => ({ a: x.heal * 100, b: x.shield * 100 }) },

    // ---- Ranger ----
    r_pas: { cls: 'ranger', type: 'passive', vi: 'Lạc Long Phá Không Quyết', en: 'Lạc Long Void-Breaking Art',
      dVi: 'Bị động: +{a}% công kích và tốc độ, +{b}% bạo kích.', dEn: 'Passive: +{a}% attack and speed, +{b}% crit chance.',
      v: (l) => ({ atk: sc(0.12, l, 0.01), spd: sc(0.12, l, 0.01), crit: Math.min(0.25, 0.05 + l * 0.0005) }), show: (x) => ({ a: x.atk * 100, b: x.crit * 100 }) },
    r_step: { cls: 'ranger', type: 'active', cd: 5, kind: 'dodge', vi: 'Lôi Ảnh Bộ', en: 'Thunder Shadow Step',
      dVi: 'Né hoàn toàn đòn thiên lôi kế tiếp.', dEn: 'Fully dodge the next lightning strike.',
      v: () => ({ dodge: 1 }), show: () => ({}) },
    r_arrow: { cls: 'ranger', type: 'active', cd: 6, kind: 'intercept', vi: 'Phá Thiên Tiễn', en: 'Sky-Piercing Arrow',
      dVi: 'Bắn tan {a}% đòn thiên lôi kế tiếp (mạnh hơn theo công kích).', dEn: 'Shatter {a}% of the next strike (scales with attack).',
      v: (l) => ({ intercept: Math.min(0.9, sc(0.60, l, 0.002)) }), show: (x) => ({ a: x.intercept * 100 }) },
    r_tide: { cls: 'ranger', type: 'active', cd: 9, kind: 'heal', vi: 'Thủy Tinh Hồi Lưu', en: "Thủy Tinh's Returning Tide",
      dVi: 'Hồi {a}% sinh lực tối đa.', dEn: 'Heal {a}% of max HP.',
      v: (l) => ({ heal: Math.min(0.7, sc(0.25, l, 0.002)) }), show: (x) => ({ a: x.heal * 100 }) },
  };
  HV.SKILL_IDS = Object.keys(HV.SKILLS);
  HV.SKILL_POWER_PER_LEVEL = 0.0001; // 0.01%

  /* ---------- Đan dược ---------- */
  HV.PILLS = {
    tukhi: { icon: '💊', base: 30, vi: 'Tụ Khí Đan', en: 'Qi Gathering Pill',
      dVi: 'Tốc độ tu luyện x2 trong 60 giây (cộng dồn thời gian).', dEn: 'Cultivation speed x2 for 60s (duration stacks).' },
    phacanh: { icon: '🔮', base: 80, max: 3, vi: 'Phá Cảnh Đan', en: 'Realm-Breaking Pill',
      dVi: 'Đột phá kế tiếp: +15% tỉ lệ vượt Tâm Ma, hoặc +15% khiên khi Độ Kiếp. Tối đa 3.', dEn: 'Next breakthrough: +15% Heart Demon chance, or +15% shield in a Tribulation. Max 3.' },
    hoithuong: { icon: '🌿', base: 25, vi: 'Hồi Thương Đan', en: 'Wound-Mending Pill',
      dVi: 'Chữa khỏi thụ thương ngay lập tức.', dEn: 'Instantly cures injury.' },
  };

  /* ---------- Truyền thuyết ---------- */
  HV.LORE = {
    vi: [
      'Huyền Việt (玄越) là thế giới nơi linh khí tồn tại từ thời khai thiên lập địa. Đất Việt nằm trên long mạch đặc biệt, nơi giao thoa giữa trời, đất, biển và âm giới.',
      'Thần Nông khai mở nền văn minh phương Nam. Lạc Long Quân trấn giữ long mạch biển Đông. Âu Cơ bảo hộ huyết mạch Bách Việt.',
      'Sơn Tinh cai quản núi non, Thủy Tinh cai quản thủy vực. Hùng Vương là những vị quân chủ đầu tiên sở hữu thiên mệnh nhân tộc.',
      'Ở nơi đây, con người không chỉ tu luyện để thành tiên mà còn có thể trở thành Sơn Thần, Thủy Thần, Long Thần, Thành Hoàng, hoặc những tồn tại vượt khỏi luân hồi.',
    ],
    en: [
      'Huyền Việt (玄越) is a world where spirit qi has existed since heaven and earth were split. The land of Việt lies on a special dragon vein where heaven, earth, sea and the underworld meet.',
      'Thần Nông opened the civilisation of the South. Lạc Long Quân guards the dragon vein of the Eastern Sea. Âu Cơ protects the bloodline of the Hundred Việt.',
      'Sơn Tinh rules the mountains and Thủy Tinh rules the waters. The Hùng Kings were the first rulers to hold the Mandate of Heaven for humankind.',
      'Here, people cultivate not only to become immortals, but also to become Mountain Gods, Water Gods, Dragon Gods, City Gods, or beings beyond the cycle of rebirth.',
    ],
  };

  /* ---------- Hook cho Phần 2 ----------
   * map.js / monsters.js sẽ push vào đây: { realm: <index>, vi, en, type: 'area'|'art'|'secret' } */
  HV.UNLOCKS = HV.UNLOCKS || [];
})(typeof window !== 'undefined' ? window : globalThis);
