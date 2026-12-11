/* ============================================================
 * HUYỀN VIỆT (玄越) — DATA
 * Cảnh giới, linh căn, class, công pháp, đan dược.
 * Phần 2 (map / quái / boss) sẽ thêm file mới, không cần sửa file này.
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  // v2.1.1: cấu hình mặc định — game vẫn chạy (offline) nếu thiếu js/config.js
  HV.CONFIG = Object.assign({ FIREBASE_DB_URL: '', LEADERBOARD_SIZE: 50, SAVE_KEY: 'huyenviet_save_v1',
    SUPPORT_LINKS: [{ icon: '☕', label: 'Ko-fi', url: 'https://ko-fi.com/lichstream', cls: 'kofi' }, { icon: '▶', label: 'YouTube · LichStream', url: 'https://www.youtube.com/@LichStream', cls: 'yt' }] }, HV.CONFIG || {});

  /* ---------- Đại tầng (v1.2) ----------
   * n = số trọng mỗi cảnh giới. Mỗi cảnh giới có n trọng + 1 Đỉnh Phong.
   * Muốn thêm cảnh giới ở bản sau: thêm vào HV.REALMS (hoặc tăng ENDLESS_COUNT). */
  HV.TIERS = [
    { n: 10, vi: 'Phàm Nhân', en: 'Mortal', subVi: 'Xây dựng thể chất, khai mở khả năng tu luyện', subEn: 'Building the body, opening the way to cultivation', aura: '#e8e2d4' },
    { n: 12, vi: 'Tu Sĩ', en: 'Cultivator', subVi: 'Hình thành và phát triển linh lực', subEn: 'Forming and growing spirit power', aura: '#3fb68b' },
    { n: 15, vi: 'Đại Tu Sĩ', en: 'Great Cultivator', subVi: 'Can thiệp vào linh hồn, không gian và đại đạo', subEn: 'Touching soul, space and the Great Dao', aura: '#5cb6f0' },
    { n: 20, vi: 'Độ Kiếp', en: 'Tribulation', subVi: 'Vượt giới hạn phàm nhân, bước vào tiên đạo', subEn: 'Beyond mortal limits, into the immortal path', aura: '#b59cff' },
    { n: 40, vi: 'Thần Đạo', en: 'Divine Path', subVi: 'Nắm giữ quyền năng và thần quyền', subEn: 'Wielding power and divine authority', aura: '#ffd76a' },
    { n: 50, vi: 'Bản Nguyên', en: 'Origin', subVi: 'Tiếp cận bản nguyên và nguồn gốc của vạn vật', subEn: 'Approaching the origin of all things', aura: '#ff7d8a' },
    { n: 50, vi: 'Vô Cực', en: 'Limitless', subVi: 'Vượt khỏi Đạo Tổ — con đường không có điểm cuối', subEn: 'Beyond the Dao Ancestor: a road without end', aura: '#ffffff', endless: true },
  ];

  HV.REALMS = [
    // Tier 0 · Phàm Nhân
    { tier: 0, han: '凡體', vi: 'Phàm Thể', en: 'Mortal Body', dVi: 'Cơ thể người bình thường', dEn: 'An ordinary human body' },
    { tier: 0, han: '煉體', vi: 'Luyện Thể', en: 'Body Tempering', dVi: 'Cường hóa da, thịt, xương, tạng phủ', dEn: 'Tempering skin, flesh, bone and organs' },
    { tier: 0, han: '開脈', vi: 'Khai Mạch', en: 'Meridian Opening', dVi: 'Khai thông kinh mạch', dEn: 'Opening the meridians' },
    { tier: 0, han: '引氣', vi: 'Dẫn Khí', en: 'Qi Guiding', dVi: 'Dẫn linh khí trời đất vào cơ thể', dEn: 'Drawing the qi of heaven and earth into the body' },
    // Tier 1 · Tu Sĩ
    { tier: 1, han: '煉氣', vi: 'Luyện Khí', en: 'Qi Refining', dVi: 'Tinh luyện linh khí thành linh lực', dEn: 'Refining qi into spirit power' },
    { tier: 1, han: '聚靈', vi: 'Tụ Linh', en: 'Spirit Gathering', dVi: 'Tích tụ linh lực thành dòng', dEn: 'Gathering spirit power into a current' },
    { tier: 1, han: '築基', vi: 'Trúc Cơ', en: 'Foundation Building', dVi: 'Xây dựng nền móng tu luyện', dEn: 'Laying the foundation of cultivation' },
    { tier: 1, han: '金丹', vi: 'Kim Đan', en: 'Golden Core', dVi: 'Ngưng tụ linh lực thành Kim Đan', dEn: 'Condensing spirit power into a Golden Core' },
    { tier: 1, han: '元嬰', vi: 'Nguyên Anh', en: 'Nascent Soul', dVi: 'Hình thành Nguyên Anh, thần thức độc lập', dEn: 'Forming a Nascent Soul with an independent mind' },
    // Tier 2 · Đại Tu Sĩ
    { tier: 2, han: '化神', vi: 'Hóa Thần', en: 'Spirit Transformation', dVi: 'Thần thức và linh hồn tiến hóa', dEn: 'Mind and soul evolve' },
    { tier: 2, han: '煉虛', vi: 'Luyện Hư', en: 'Void Refining', dVi: 'Tiếp xúc với không gian và hư vô', dEn: 'Touching space and the void' },
    { tier: 2, han: '合體', vi: 'Hợp Thể', en: 'Body Integration', dVi: 'Hợp nhất nhục thân, linh hồn và hư không', dEn: 'Uniting body, soul and void' },
    { tier: 2, han: '悟道', vi: 'Ngộ Đạo', en: 'Dao Enlightenment', dVi: 'Lĩnh ngộ đại đạo của riêng mình', dEn: 'Comprehending a Great Dao of your own' },
    // Tier 3 · Độ Kiếp
    { tier: 3, han: '合道', vi: 'Hợp Đạo', en: 'Dao Union', dVi: 'Hợp nhất bản thân với một quy luật', dEn: 'Becoming one with a law of the world' },
    { tier: 3, han: '大乘', vi: 'Đại Thừa', en: 'Great Ascension', dVi: 'Hoàn thiện con đường tu luyện', dEn: 'Perfecting the path of cultivation' },
    { tier: 3, han: '渡劫', vi: 'Độ Kiếp', en: 'Tribulation Crossing', dVi: 'Vượt qua thiên kiếp', dEn: 'Crossing the heavenly tribulation' },
    { tier: 3, han: '真仙', vi: 'Chân Tiên', en: 'True Immortal', dVi: 'Thoát khỏi giới hạn sinh tử phàm nhân', dEn: 'Free from mortal life and death' },
    // Tier 4 · Thần Đạo
    { tier: 4, han: '金仙', vi: 'Kim Tiên', en: 'Golden Immortal', dVi: 'Tiên thể bất hoại, kim quang hộ thân', dEn: 'An indestructible immortal body wrapped in golden light' },
    { tier: 4, han: '太乙金仙', vi: 'Thái Ất Kim Tiên', en: 'Taiyi Golden Immortal', dVi: 'Thấu hiểu thái ất, một niệm hóa vạn pháp', dEn: 'Grasping the Taiyi: one thought becomes a myriad laws' },
    { tier: 4, han: '大羅金仙', vi: 'Đại La Kim Tiên', en: 'Daluo Golden Immortal', dVi: 'Siêu thoát thời gian, không còn bị nhân quả trói buộc', dEn: 'Beyond time, free from karma' },
    { tier: 4, han: '地神', vi: 'Địa Thần', en: 'Earth God', dVi: 'Được một vùng đất công nhận, nắm giữ địa mạch', dEn: 'Recognised by a land, holding its ley lines' },
    { tier: 4, han: '天神', vi: 'Thiên Thần', en: 'Heaven God', dVi: 'Nắm giữ quyền năng thiên địa', dEn: 'Wielding the power of heaven and earth' },
    { tier: 4, han: '神君', vi: 'Thần Quân', en: 'Divine Sovereign', dVi: 'Cai quản một hệ thống thần quyền', dEn: 'Ruling an order of divine authority' },
    // Tier 5 · Bản Nguyên
    { tier: 5, han: '太初', vi: 'Thái Sơ', en: 'Primordial Origin', dVi: 'Trở về trạng thái nguyên thủy, vượt khỏi quy luật thông thường', dEn: 'Return to the primordial state, beyond ordinary laws' },
    { tier: 5, han: '道祖', vi: 'Đạo Tổ', en: 'Dao Ancestor', dVi: 'Trở thành cội nguồn của đạo, khai sinh quy luật mới', dEn: 'Become the source of the Dao and give birth to new laws' },
  ];
  HV.MAIN_REALMS = HV.REALMS.length; // 25

  /* Tier 6 · Vô Cực — cảnh giới vô tận sau Đạo Tổ (sinh tự động). Tăng số này ở bản cập nhật sau. */
  HV.ENDLESS_COUNT = 40;
  const HAN_NUM = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  const hanNum = (n) => (n <= 10 ? HAN_NUM[n] : n < 20 ? '十' + HAN_NUM[n - 10] : HAN_NUM[Math.floor(n / 10)] + '十' + (n % 10 ? HAN_NUM[n % 10] : ''));
  /* v1.5: 40 tầng Vô Cực chia thành 8 Đạo Cảnh (mỗi Đạo Cảnh 5 cảnh giới). Chỉ đổi tên — cấp độ giữ nguyên. */
  HV.VC_LINES = [
    { han: '無極', vi: 'Vô Cực', en: 'Limitless', dVi: 'Bước qua Đạo Tổ, con đường không còn điểm cuối.', dEn: 'Past the Dao Ancestor, the road has no end.' },
    { han: '混元', vi: 'Hỗn Nguyên', en: 'Primal Unity', dVi: 'Âm dương hợp nhất, vạn pháp quy về một.', dEn: 'Yin and yang merge; every law returns to one.' },
    { han: '鴻蒙', vi: 'Hồng Mông', en: 'Primordial Mist', dVi: 'Màn sương nguyên thủy trước khi trời đất phân chia.', dEn: 'The first mist, before heaven and earth parted.' },
    { han: '太虛', vi: 'Thái Hư', en: 'Great Void', dVi: 'Hư không vô tận — nơi thời gian không chảy.', dEn: 'An endless void where time does not flow.' },
    { han: '造化', vi: 'Tạo Hóa', en: 'Creation', dVi: 'Nắm quyền tạo hóa, một niệm sinh ra thế giới.', dEn: 'Holding creation: one thought births a world.' },
    { han: '輪迴', vi: 'Luân Hồi', en: 'Samsara', dVi: 'Đứng trên vòng luân hồi, nhìn sinh tử như bọt nước.', dEn: 'Standing above the wheel of rebirth.' },
    { han: '永恆', vi: 'Vĩnh Hằng', en: 'Eternity', dVi: 'Bất diệt cùng thời gian.', dEn: 'Undying alongside time itself.' },
    { han: '至尊', vi: 'Chí Tôn', en: 'Supreme', dVi: 'Đỉnh cao của Vô Cực — chỉ một người được đứng ở đây.', dEn: 'The summit of the Limitless: room for one alone.' },
  ];
  const SUB_VI = ['Nhất', 'Nhị', 'Tam', 'Tứ', 'Ngũ'], SUB_HAN = ['一', '二', '三', '四', '五'];
  for (let i = 1; i <= HV.ENDLESS_COUNT; i++) {
    const ln = HV.VC_LINES[Math.floor((i - 1) / 5)] || HV.VC_LINES[HV.VC_LINES.length - 1], k = (i - 1) % 5;
    HV.REALMS.push({ tier: 6, endless: i, line: Math.floor((i - 1) / 5), han: ln.han + SUB_HAN[k] + '境',
      vi: ln.vi + ' · ' + SUB_VI[k] + ' Cảnh', en: ln.en + ' · Realm ' + (k + 1),
      dVi: 'Vô Cực tầng ' + i + ' — ' + ln.dVi, dEn: 'Limitless layer ' + i + ': ' + ln.dEn });
  }
  void hanNum;

  /* v1.5 · Tier 7 · Hồng Hoang — sau Vô Cực 40. Thêm cảnh giới mới: thêm vào CUỐI mảng này. */
  HV.TIERS.push({ n: 60, vi: 'Hồng Hoang', en: 'Primeval', subVi: 'Thời hồng hoang trước khi có trời đất — tự tay khai mở thế giới', subEn: 'The age before heaven and earth: opening a world by your own hand', aura: '#c08bff' });
  [
    ['開天', 'Khai Thiên', 'Sky-Opening', 'Chém mở bầu trời đầu tiên', 'Cleaving open the first sky'],
    ['闢地', 'Tịch Địa', 'Earth-Parting', 'Tách mặt đất khỏi hỗn mang', 'Parting the earth from chaos'],
    ['柱天', 'Trụ Thiên', 'Heaven Pillar', 'Như Thần Trụ Trời, đội trời đứng giữa đất', 'Like the Sky-Pillar God, holding up the heavens'],
    ['定海', 'Định Hải', 'Sea-Calming', 'Trấn định tứ hải, sóng dữ phải lặng', 'Calming the four seas'],
    ['日月', 'Nhật Nguyệt', 'Sun and Moon', 'Thắp mặt trời, treo mặt trăng', 'Lighting the sun, hanging the moon'],
    ['星河', 'Tinh Hà', 'Star River', 'Rải sao thành sông Ngân', 'Scattering stars into the Milky Way'],
    ['萬界', 'Vạn Giới', 'Myriad Worlds', 'Một thân xuyên qua vạn giới', 'One body crossing ten thousand worlds'],
    ['聖人', 'Thánh Nhân', 'Sage', 'Lời nói thành pháp tắc', 'Words become law'],
    ['不朽', 'Bất Hủ', 'Undying', 'Không gì có thể bào mòn', 'Nothing can wear you away'],
    ['混沌', 'Hỗn Độn', 'Chaos', 'Trở về hỗn độn, rồi vượt lên nó', 'Returning to chaos, then rising above it'],
    ['超脫', 'Siêu Thoát', 'Transcendence', 'Thoát khỏi mọi ràng buộc của Tam Giới', 'Free of every bond of the Three Realms'],
    ['玄越始祖', 'Huyền Việt Thủy Tổ', 'First Ancestor of Huyền Việt', 'Trở thành tổ của cả thế giới Huyền Việt', 'Become the ancestor of the whole Huyền Việt world'],
  ].forEach(([han, vi, en, dVi, dEn], k) => HV.REALMS.push({ tier: 7, primeval: k + 1, han, vi, en, dVi, dEn }));
  HV.HH_START = HV.MAIN_REALMS + HV.ENDLESS_COUNT; // index cảnh giới đầu tiên của Hồng Hoang (65)

  /* v1.8 · Tier 8 · Thái Cổ Thần Vực — sau Huyền Việt Thủy Tổ. Thêm cảnh giới mới: thêm vào CUỐI. */
  HV.TIERS.push({ n: 80, vi: 'Thái Cổ Thần Vực', en: 'Primordial Divine Domain', subVi: 'Vượt khỏi thế giới Huyền Việt — nơi các vị tổ của vạn giới tranh đạo', subEn: 'Beyond the world of Huyền Việt: where the ancestors of all worlds contend for the Dao', aura: '#7ef9ff' });
  [
    ['太古', 'Thái Cổ', 'Primordial Age', 'Bước ra khỏi Huyền Việt, đối mặt thời Thái Cổ', 'Step out of Huyền Việt and face the Primordial Age'],
    ['神域', 'Thần Vực', 'Divine Domain', 'Mở ra thần vực của riêng mình', 'Open a divine domain of your own'],
    ['道君', 'Đạo Quân', 'Dao Lord', 'Một lời ban ra, đạo tắc vạn giới phải nghe', 'One word, and the laws of all worlds obey'],
    ['天帝', 'Thiên Đế', 'Heaven Emperor', 'Ngồi trên ngai của chư thiên', 'Seated on the throne of all heavens'],
    ['聖祖', 'Thánh Tổ', 'Sage Ancestor', 'Tổ của các thánh nhân', 'Ancestor of all sages'],
    ['無量', 'Vô Lượng', 'Immeasurable', 'Sức mạnh không còn đo đếm được', 'Power beyond measure'],
    ['寂滅', 'Tịch Diệt', 'Extinction', 'Đi qua cái chết của vạn vật', 'Walking through the death of all things'],
    ['涅槃', 'Niết Bàn', 'Nirvana', 'Từ tro tàn tái sinh', 'Reborn from the ashes'],
    ['永劫', 'Vĩnh Kiếp', 'Eternal Kalpa', 'Sống qua vô số kiếp trời đất', 'Living through countless kalpas'],
    ['萬界之主', 'Vạn Giới Chi Chủ', 'Lord of Myriad Worlds', 'Chủ nhân của mọi thế giới', 'Master of every world'],
  ].forEach(([han, vi, en, dVi, dEn], k) => HV.REALMS.push({ tier: 8, taico: k + 1, han, vi, en, dVi, dEn }));
  HV.TC_START = HV.HH_START + 12; // 77

  /* ---------- trọng (cấp nhỏ) ---------- */
  const VN_NUM = ['', 'Nhất', 'Nhị', 'Tam', 'Tứ', 'Ngũ', 'Lục', 'Thất', 'Bát', 'Cửu', 'Thập'];
  HV.hanViet = function (n) {
    if (n <= 10) return VN_NUM[n];
    if (n < 20) return 'Thập ' + VN_NUM[n - 10];
    const t = Math.floor(n / 10), u = n % 10;
    return VN_NUM[t] + ' Thập' + (u ? ' ' + VN_NUM[u] : '');
  };
  const ord = (n) => n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th');
  HV.stagesOf = (r) => HV.TIERS[HV.REALMS[r].tier].n + 1;
  HV.REALM_START = [];
  let acc = 0;
  HV.REALMS.forEach((r, i) => { HV.REALM_START[i] = acc; acc += HV.stagesOf(i); });
  HV.MAX_LEVEL = acc;                                                              // tổng (kể cả Vô Cực)
  HV.MAIN_MAX = HV.REALM_START[HV.MAIN_REALMS - 1] + HV.stagesOf(HV.MAIN_REALMS - 1); // 605 = Đạo Tổ Đỉnh Phong
  HV.stageLabel = function (r, st, lang) {
    const N = HV.stagesOf(r) - 1;
    if (st >= N) return lang === 'en' ? 'Peak' : 'Đỉnh Phong';
    return lang === 'en' ? ord(st + 1) + ' Layer' : HV.hanViet(st + 1) + ' Trọng';
  };

  /* Cảnh giới phải Độ Thiên Kiếp khi bước vào (index). Bước sang đại tầng mới + Chân Tiên + mỗi 5 tầng Vô Cực */
  HV.TRIB_REALMS = [4, 9, 13, 16, 17, 23, 25];
  for (let i = 30; i < HV.REALMS.length; i += 5) HV.TRIB_REALMS.push(i);

  /* Trùng sinh: cần đạt Trúc Cơ Nhất Trọng (hoặc bị Đạo cơ tổn hại) */
  HV.REBIRTH_REALM = 6;
  HV.REBIRTH_LEVEL = HV.REALM_START[HV.REBIRTH_REALM] + 1;

  /* Chuyển save cũ (v1.0–v1.1: 18 cảnh giới × 11 cấp) sang hệ mới — giữ nguyên tên cảnh giới */
  HV.OLD_REALM_MAP = [0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 13, 14, 15, 16, 20, 21, 22, 23];
  HV.migrateLevel = function (oldL) {
    oldL = Math.max(1, Math.min(198, oldL | 0));
    const or = Math.floor((oldL - 1) / 11), os = (oldL - 1) % 11;
    const nr = HV.OLD_REALM_MAP[or];
    const N = HV.stagesOf(nr) - 1;
    const ns = os >= 10 ? N : Math.round((os / 10) * N);
    return HV.REALM_START[nr] + ns + 1;
  };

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
      dVi: 'Công kích và tốc độ cao, bạo kích, hút máu khi chiến đấu. Né tránh và bắn hạ thiên lôi.',
      dEn: 'High attack and speed, critical hits, lifesteal in combat. Dodges and shoots down lightning.',
      mult: { hp: 0.8, atk: 1.6, def: 0.8, spd: 1.4, spi: 1.0 }, cult: 0, bt: 0, crit: 0.15, lifesteal: 0.12,
      auto: { vit: 2, str: 2, bone: 1, agi: 1, spi: 0 },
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
