/* ============================================================
 * HUYỀN VIỆT — BẢN ĐỒ 7: VẠN GIỚI HÀNH (v2.3)
 * Nối tiếp Vạn Lý Hành: con cháu Lạc Hồng rời châu Á, đi khắp thế gian.
 *  - Mở khi đã diệt Thủ Hộ cuối của Vạn Lý Hành (Hỗn Độn · Bất Chu Sơn).
 *  - 13 khu vực mở LẦN LƯỢT, khu chưa mở bị SƯƠNG MÙ che: diệt Thủ Hộ Thần Thoại khu trước mới đi tiếp.
 *  - Thủ Hộ tier 'legend', sức mạnh theo kỷ lục tháp (k.ratio 0.88 → 0.93) → luôn là thử thách cuối game.
 *  - Tu luyện/linh thạch = khu tốt nhất đã mở ở bản đồ thường × 1.00 → 1.24.
 *  - Thần Thú Du Hành riêng (s.wd.w), Viễn Chinh gửi được tới các khu đã mở.
 * Nạp SAU vanly.js + thaico.js, TRƯỚC mathu.js. Thêm khu: thêm cuối REG + GUARD (cùng thứ tự).
 * Boss: id 'wg_<khu>' (Thủ Hộ) / 'ww_<tên>' (Du Hành), cờ b.world = true (vanly.js bỏ qua).
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;
  const sk = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});
  const now = () => Date.now();
  const LAST_VL = 'vg_batchu';

  /* ---------- khu vực (pos = [kinh độ, vĩ độ]) ---------- */
  const R = (id, short, shortEn, vi, en, fVi, fEn, rVi, rEn, el, pos, lbl) => ({ id: 'wd_' + id, short, shortEn, vi, en, fVi, fEn, rVi, rEn, el, pos, lbl: lbl || [0, 18], realm: HV.MAP5_REALM || 28, map: 7 });
  const REG = [
    R('luongha', 'Lưỡng Hà', 'Mesopotamia', 'Lưỡng Hà · Cổ Thành Babylon', 'Mesopotamia · Babylon', 'Đất giữa hai dòng sông, nơi có những thành trì đầu tiên', 'The land between two rivers, home of the first cities', 'Đất sét khắc chữ', 'Cuneiform clay', ['thuy', 'tho'], [44, 33], [12, 4]),
    R('hylap', 'Hy Lạp', 'Greece', 'Hy Lạp · Núi Olympus', 'Greece · Mount Olympus', 'Đền đá trắng giữa biển xanh, núi của các vị thần', 'White temples by a blue sea, the mountain of the gods', 'Cẩm thạch thần', 'Divine marble', ['kim', 'moc'], [22, 39], [-8, 14]),
    R('anhquoc', 'Anh Quốc', 'British Isles', 'Anh Quốc · Vòng Đá Cổ', 'British Isles · Standing Stones', 'Đảo sương mù với vòng đá không ai biết ai dựng', 'Misty isles with stone circles no one knows who raised', 'Đá vòng cổ', 'Ring stone', ['tho', 'moc'], [-3, 54], [-10, 4]),
    R('bacau', 'Bắc Âu', 'Scandinavia', 'Bắc Âu · Vịnh Băng', 'Scandinavia · Fjords of Ice', 'Vịnh hẹp băng giá dưới cực quang', 'Frozen fjords under the northern lights', 'Băng tinh cực quang', 'Aurora ice', ['thuy', 'kim'], [14, 63], [0, -12]),
    R('nga', 'Nga La Tư', 'Russia', 'Nga La Tư · Rừng Taiga', 'Russia · The Taiga', 'Rừng thông vô tận, mùa đông dài nửa năm', 'Endless pine forests and a winter half the year long', 'Tùng hổ phách', 'Pine amber', ['moc', 'thuy'], [44, 58], [0, -12]),
    R('arap', 'Ả Rập', 'Arabia', 'Ả Rập · Biển Cát Rub\' al Khali', 'Arabia · The Empty Quarter', 'Biển cát lớn nhất thế gian, nơi đêm lạnh như băng', 'The greatest sea of sand, where nights freeze', 'Cát vàng huyễn ảnh', 'Mirage sand', ['hoa', 'tho'], [47, 22], [14, 6]),
    R('aicap', 'Ai Cập', 'Egypt', 'Ai Cập · Sông Nile & Kim Tự Tháp', 'Egypt · The Nile & Pyramids', 'Kim tự tháp đứng canh dòng sông dài nhất', 'Pyramids keeping watch over the longest river', 'Thạch anh Nile', 'Nile quartz', ['tho', 'kim'], [31, 26], [-10, 8]),
    R('tayphi', 'Tây Phi', 'West Africa', 'Tây Phi · Đầm Lầy Niger', 'West Africa · The Niger Swamps', 'Châu thổ đầm lầy mênh mông và những đế chế vàng xưa', 'Vast delta swamps and the golden empires of old', 'Vàng sa khoáng', 'River gold', ['moc', 'thuy'], [2, 10], [-10, 6]),
    R('namphi', 'Nam Phi', 'South Africa', 'Nam Phi · Hang Kim Cương', 'South Africa · Diamond Caves', 'Cao nguyên đá đỏ, dưới lòng đất là hang kim cương', 'Red-rock highlands above caverns of diamonds', 'Kim cương thô', 'Rough diamond', ['kim', 'tho'], [25, -29], [0, 18]),
    R('amazon', 'Amazon', 'Amazon', 'Amazon · Rừng Mưa Vĩ Đại', 'Amazon · The Great Rainforest', 'Lá phổi của thế gian, sông lớn chảy giữa rừng già', 'The lungs of the world, a great river through ancient jungle', 'Mộc tinh Amazon', 'Amazon wood essence', ['moc', 'thuy'], [-60, -5], [0, 18]),
    R('mexico', 'Mễ Tây Cơ', 'Mexico', 'Mễ Tây Cơ · Kim Tự Tháp Mặt Trời', 'Mexico · Pyramid of the Sun', 'Đền tháp bậc thang của các đế quốc cổ trong rừng', 'Stepped temples of ancient empires in the jungle', 'Ngọc thạch lông vũ', 'Feathered jade', ['hoa', 'moc'], [-100, 20], [-12, 4]),
    R('bacmy', 'Bắc Mỹ', 'North America', 'Bắc Mỹ · Đại Hẻm Núi', 'North America · The Great Canyon', 'Hẻm núi đỏ và đồng cỏ lớn dưới bầu trời giông bão', 'Red canyons and great plains under stormy skies', 'Lôi thạch đồng cỏ', 'Prairie thunder stone', ['kim', 'moc'], [-103, 40], [0, -12]),
    R('uc', 'Úc Châu', 'Australia', 'Úc Châu · Mộng Thời', 'Australia · The Dreaming', 'Đá đỏ giữa hoang mạc, nơi thời gian còn đang được mơ', 'Red rock in the outback, where time is still being dreamed', 'Đất đỏ Mộng Thời', 'Dreamtime ochre', ['tho', 'thuy', 'hoa'], [134, -25], [0, 18]),
  ];
  const gid = (r) => 'wg_' + r.id.slice(3);
  const killed = (s, id) => ((s.bossKills || {})[id] || 0) > 0;
  const open = (s) => !!(HV.VanLy && HV.VanLy.open(s)) && killed(s, LAST_VL);
  const BEST_T = (s) => Math.min(5, Math.max(2, ...HV.MAPS.filter((m) => m.id !== 5 && m.id !== 7 && m.open(s)).map((m) => m.id)));
  let LS = null;
  const bestOpen = (s) => { let b = 1; HV.REGIONS.forEach((r) => { if (r.map !== 5 && r.map !== 7 && r.cultX > b && HV.Map.regionOpen(s, r)) b = r.cultX; }); return b; };
  REG.forEach((r, i) => {
    r.idx = 12 + i; // nối tiếp chỉ số Vạn Lý Hành (thưởng Viễn Chinh tăng theo idx)
    r.wi = i;
    r.open = (s) => open(s) && (i === 0 || killed(s, gid(REG[i - 1])));
    r.mobP = 1.66 + 0.02 * i;
    r.tierOf = () => (LS ? BEST_T(LS) : 2);
    Object.defineProperty(r, 'cultX', { get: () => (LS ? bestOpen(LS) : 3) * (1 + 0.02 * i), enumerable: true });
    Object.defineProperty(r, 'stoneX', { get: () => (LS ? bestOpen(LS) : 3) * (1 + 0.02 * i), enumerable: true });
  });
  HV.REGIONS.push(...REG);

  /* ---------- yêu thú (→ loài Ma Thú) ---------- */
  const mob = (icon, vi, en, el, skill) => ({ icon, vi, en, el, skill });
  Object.assign(HV.MOBS, {
    wd_luongha: { list: [mob('🦁', 'Sư Tử Babylon', 'Babylon Lion', 'kim'), mob('🐂', 'Thần Ngưu Có Cánh', 'Winged Bull', 'tho'), mob('🦂', 'Hạt Nhân Cổ', 'Ancient Scorpion-Man', 'tho')], elite: mob('🐲', 'Mushhushshu', 'Mushhushshu', 'thuy', sk('Long Vảy Lam', 'Azure Scales', 'hit', 3.8, 1.3)) },
    wd_hylap: { list: [mob('🐗', 'Lợn Rừng Erymanthos', 'Erymanthian Boar', 'tho'), mob('🦅', 'Điểu Stymphalos', 'Stymphalian Bird', 'kim'), mob('🐴', 'Nhân Mã', 'Centaur', 'moc')], elite: mob('🐂', 'Minotaur', 'Minotaur', 'tho', sk('Mê Cung Xung Kích', 'Labyrinth Charge', 'hit', 3.9, 1.3)) },
    wd_anhquoc: { list: [mob('🐕', 'Hắc Khuyển', 'Black Shuck', 'thuy'), mob('🧚', 'Tiên Sương', 'Mist Fae', 'moc'), mob('🦌', 'Hươu Trắng', 'White Hart', 'kim')], elite: mob('🐉', 'Hồng Long Xứ Wales', 'Red Dragon of Wales', 'hoa', sk('Hỏa Long Tức', 'Dragon Breath', 'dot', 1.8, 1.3, { v: 0.75, dur: 5 })) },
    wd_bacau: { list: [mob('🐺', 'Sói Băng', 'Frost Wolf', 'thuy'), mob('🐻', 'Gấu Berserker', 'Berserker Bear', 'kim'), mob('🦌', 'Tuần Lộc Cực Quang', 'Aurora Reindeer', 'thuy')], elite: mob('🧌', 'Cự Nhân Băng', 'Frost Giant', 'thuy', sk('Băng Chùy', 'Ice Maul', 'bind', 2.0, 1.4, { dur: 2 })) },
    wd_nga: { list: [mob('🐻', 'Gấu Nâu Taiga', 'Taiga Bear', 'tho'), mob('🐯', 'Hổ Siberia', 'Siberian Tiger', 'kim'), mob('🦉', 'Cú Tuyết', 'Snow Owl', 'thuy')], elite: mob('🔥', 'Hỏa Điểu Zhar-Ptitsa', 'Firebird', 'hoa', sk('Lông Lửa', 'Burning Plume', 'dot', 1.8, 1.3, { v: 0.75, dur: 5 })) },
    wd_arap: { list: [mob('🐫', 'Lạc Đà Sa Mạc Lớn', 'Great Camel', 'tho'), mob('🦂', 'Bọ Cạp Vàng', 'Golden Scorpion', 'tho'), mob('🧞', 'Djinn Cát', 'Sand Djinn', 'hoa')], elite: mob('🦅', 'Đại Bằng Rukh', 'Great Roc', 'kim', sk('Cánh Che Trời', 'Sky-Shadow Wings', 'seal', 1.8, 1.3, { dur: 5 })) },
    wd_aicap: { list: [mob('🐊', 'Cá Sấu Nile', 'Nile Crocodile', 'thuy'), mob('🪲', 'Bọ Hung Thánh', 'Sacred Scarab', 'tho'), mob('🐍', 'Rắn Hổ Mang Vương Miện', 'Uraeus Cobra', 'hoa')], elite: mob('🧟', 'Xác Ướp Pharaoh', 'Pharaoh Mummy', 'tho', sk('Lời Nguyền Lăng Mộ', 'Tomb Curse', 'seal', 1.9, 1.3, { dur: 5 })) },
    wd_tayphi: { list: [mob('🐊', 'Ngạc Niger', 'Niger Crocodile', 'thuy'), mob('🦛', 'Hà Mã Đầm Lầy', 'Swamp Hippo', 'thuy'), mob('🕷', 'Nhện Anansi', 'Anansi Spider', 'moc')], elite: mob('🦍', 'Khỉ Đột Rừng Thiêng', 'Sacred Grove Gorilla', 'moc', sk('Đấm Ngực', 'Chest Beat', 'buff', 0, 1.4, { v: 0.5, dur: 6 })) },
    wd_namphi: { list: [mob('🐘', 'Voi Savanna', 'Savanna Elephant', 'tho'), mob('🦏', 'Tê Giác Trắng', 'White Rhino', 'kim'), mob('🦁', 'Sư Tử Đồng Cỏ', 'Grassland Lion', 'kim')], elite: mob('⚡', 'Impundulu · Lôi Điểu', 'Impundulu, Lightning Bird', 'kim', sk('Sét Đánh', 'Lightning Strike', 'hit', 4.0, 1.3)) },
    wd_amazon: { list: [mob('🐆', 'Báo Đốm', 'Jaguar', 'moc'), mob('🐍', 'Trăn Anaconda', 'Anaconda', 'thuy'), mob('🐟', 'Cá Răng Đỏ', 'Piranha Swarm', 'thuy')], elite: mob('👣', 'Curupira · Thần Rừng', 'Curupira, Forest Guardian', 'moc', sk('Chân Ngược', 'Backward Tracks', 'seal', 1.8, 1.3, { dur: 5 })) },
    wd_mexico: { list: [mob('🐆', 'Chiến Binh Báo Đốm', 'Jaguar Warrior', 'moc'), mob('🦎', 'Kỳ Nhông Lửa', 'Fire Salamander', 'hoa'), mob('🦅', 'Đại Bàng Mặt Trời', 'Sun Eagle', 'kim')], elite: mob('🐕', 'Ahuizotl', 'Ahuizotl', 'thuy', sk('Bàn Tay Đuôi', 'Tail Hand', 'bind', 2.0, 1.3, { dur: 2 })) },
    wd_bacmy: { list: [mob('🦬', 'Bò Rừng Bison', 'Bison', 'tho'), mob('🐺', 'Sói Đồng Cỏ', 'Coyote', 'kim'), mob('🐻', 'Gấu Xám Grizzly', 'Grizzly Bear', 'tho')], elite: mob('🦶', 'Bigfoot · Đại Túc', 'Bigfoot', 'moc', sk('Bước Chân Khổng Lồ', 'Giant Stomp', 'bind', 2.0, 1.4, { dur: 2 })) },
    wd_uc: { list: [mob('🦘', 'Chuột Túi Đỏ', 'Red Kangaroo', 'tho'), mob('🐊', 'Cá Sấu Nước Mặn', 'Saltwater Croc', 'thuy'), mob('🦎', 'Thằn Lằn Gai', 'Thorny Devil', 'hoa')], elite: mob('🌊', 'Bunyip', 'Bunyip', 'thuy', sk('Tiếng Gầm Đầm Lầy', 'Billabong Howl', 'seal', 1.9, 1.3, { dur: 5 })) },
  });

  /* ---------- 13 Thủ Hộ Thần Thoại thế gian ---------- */
  const ph = (ult) => [
    { at: 0.8, vi: 'Thần thoại thức tỉnh', en: 'The myth awakens', env: { dot: 0.007 } },
    { at: 0.55, vi: 'Hiện nguyên hình', en: 'True form revealed', power: { atk: 1.75, cast: 1.45 } },
    { at: 0.32, vi: 'Thần lực thế gian', en: 'Power of the world', power: { atk: 1.2, cast: 1.15 }, env: { slow: 0.25 } },
    { at: 0.12, vi: 'Tuyệt Kỹ', en: 'Ultimate', ult },
  ];
  const U = (vi, en, m) => sk(vi, en, 'ult', m, 1.9, { unint: true });
  const GUARD = [
    { icon: '🐲', el: 'thuy', vi: 'Tiamat · Mẹ Của Rồng', en: 'Tiamat, Mother of Dragons', hVi: 'Hỗn Mang Hải', hEn: 'Primordial Sea',
      dVi: 'Biển mặn nguyên thủy của Babylon, sinh ra mười một quái vật để chống lại các thần trẻ.', dEn: 'The primordial salt sea of Babylon, who bore eleven monsters to fight the younger gods.',
      skills: [sk('Biển Mặn Cuộn', 'Salt Tide', 'bind', 2.2, 1.4, { dur: 2.2 }), sk('Mười Một Quái', 'Eleven Spawn', 'dot', 1.9, 1.3, { v: 0.8, dur: 5 }), sk('Long Trảo Nguyên Thủy', 'Primeval Claw', 'hit', 4.6, 1.3)], ult: U('Hỗn Mang Khai Thế', 'Chaos Before Creation', 7.0) },
    { icon: '🌪', el: 'moc', vi: 'Typhon · Cha Của Quái Vật', en: 'Typhon, Father of Monsters', hVi: 'Bão Tố', hEn: 'Tempest',
      dVi: 'Trăm đầu rắn trên vai, cao chạm sao; ngay cả các thần Olympus cũng từng bỏ chạy.', dEn: 'A hundred serpent heads on his shoulders, tall as the stars; even the Olympians once fled.',
      skills: [sk('Trăm Đầu Rít', 'Hundred Hisses', 'seal', 2.0, 1.3, { dur: 6 }), sk('Cuồng Phong', 'Hurricane', 'bind', 2.2, 1.4, { dur: 2.2 }), sk('Ném Núi', 'Hurl Mountain', 'hit', 4.7, 1.4)], ult: U('Bão Diệt Thần', 'God-Breaking Storm', 7.1) },
    { icon: '👁', el: 'hoa', vi: 'Balor · Ma Nhãn', en: 'Balor of the Evil Eye', hVi: 'Cự Nhân', hEn: 'Giant',
      dVi: 'Vua khổng lồ của tộc Fomorian, một con mắt mở ra là cả đạo quân hóa tro.', dEn: 'Giant king of the Fomorians; when his single eye opens, whole armies turn to ash.',
      skills: [sk('Ma Nhãn Hé', 'Eye Opens', 'dot', 2.0, 1.3, { v: 0.85, dur: 5 }), sk('Chùy Cự Nhân', 'Giant Club', 'hit', 4.7, 1.3), sk('Nhìn Thấu', 'Piercing Gaze', 'seal', 2.0, 1.3, { dur: 6 })], ult: U('Ma Nhãn Toàn Khai', 'The Eye Fully Open', 7.2) },
    { icon: '🐺', el: 'kim', vi: 'Fenrir · Cự Lang', en: 'Fenrir, the Great Wolf', hVi: 'Tận Thế', hEn: 'Ragnarök',
      dVi: 'Sói khổng lồ bị trói bằng sợi xích Gleipnir; ngày nó thoát ra là ngày tận thế.', dEn: 'The giant wolf bound by the chain Gleipnir; the day it breaks free, the world ends.',
      skills: [sk('Nanh Nuốt Trời', 'Sky-Swallowing Fang', 'hit', 4.8, 1.3), sk('Đứt Xích', 'Chain Breaks', 'buff', 0, 1.4, { v: 0.7, dur: 6 }), sk('Tru Băng', 'Frost Howl', 'bind', 2.2, 1.4, { dur: 2.2 })], ult: U('Ragnarök', 'Ragnarök', 7.3) },
    { icon: '💀', el: 'thuy', vi: 'Koschei · Kẻ Bất Tử', en: 'Koschei the Deathless', hVi: 'Bất Tử Vương', hEn: 'Deathless King',
      dVi: 'Linh hồn hắn giấu trong cây kim, trong quả trứng, trong con vịt, trong con thỏ, trong rương sắt dưới gốc sồi.', dEn: 'His soul hides in a needle, in an egg, in a duck, in a hare, in an iron chest under an oak.',
      skills: [sk('Linh Hồn Ẩn', 'Hidden Soul', 'heal', 0, 1.8, { v: 0.05 }), sk('Gió Đông Lạnh', 'Winter Wind', 'dot', 1.9, 1.3, { v: 0.8, dur: 6 }), sk('Kiếm Xương', 'Bone Sword', 'hit', 4.7, 1.3)], ult: U('Bất Tử Vạn Kiếp', 'Deathless Forever', 7.3) },
    { icon: '🔥', el: 'hoa', vi: 'Ifrit Vương', en: 'Ifrit King', hVi: 'Hỏa Tinh Linh', hEn: 'Fire Djinn',
      dVi: 'Chúa tể loài tinh linh lửa không khói trong Nghìn Lẻ Một Đêm, giận lên là sa mạc bốc cháy.', dEn: 'Lord of the smokeless-fire spirits of the Thousand and One Nights; his rage sets the desert ablaze.',
      skills: [sk('Lửa Không Khói', 'Smokeless Fire', 'dot', 2.0, 1.3, { v: 0.85, dur: 5 }), sk('Bão Cát Đỏ', 'Red Sandstorm', 'seal', 2.0, 1.3, { dur: 6 }), sk('Quyền Hỏa Ngục', 'Inferno Fist', 'hit', 4.8, 1.3)], ult: U('Sa Mạc Thiêu Rụi', 'Desert Aflame', 7.4) },
    { icon: '🐍', el: 'tho', vi: 'Apep · Xà Hỗn Mang', en: 'Apep, Serpent of Chaos', hVi: 'Bóng Tối', hEn: 'Darkness',
      dVi: 'Mãng xà bóng tối mỗi đêm chặn thuyền Mặt Trời dưới âm giới; nếu nó thắng, ngày mai không còn bình minh.', dEn: 'Every night the dark serpent ambushes the Sun barque in the underworld; if it wins, there is no dawn.',
      skills: [sk('Nuốt Mặt Trời', 'Swallow the Sun', 'seal', 2.1, 1.3, { dur: 6 }), sk('Cuộn Âm Giới', 'Underworld Coil', 'bind', 2.3, 1.4, { dur: 2.3 }), sk('Nọc Hỗn Mang', 'Chaos Venom', 'dot', 2.0, 1.3, { v: 0.85, dur: 5 })], ult: U('Đêm Không Bình Minh', 'Night Without Dawn', 7.5) },
    { icon: '🐉', el: 'moc', vi: 'Ninki Nanka · Long Đầm', en: 'Ninki Nanka, Swamp Dragon', hVi: 'Đầm Lầy', hEn: 'Swamp',
      dVi: 'Rồng đầm lầy Tây Phi có mào như ngọn lửa; người ta nói ai thấy nó sẽ không sống quá vài ngày.', dEn: 'The West African swamp dragon with a crest like flame; it is said whoever sees it will not live long.',
      skills: [sk('Mào Lửa', 'Flame Crest', 'seal', 2.0, 1.3, { dur: 6 }), sk('Bùn Nuốt', 'Swallowing Mud', 'bind', 2.3, 1.4, { dur: 2.3 }), sk('Long Vĩ Đầm', 'Swamp Tail', 'hit', 4.9, 1.3)], ult: U('Ai Thấy Đều Chết', 'To See Is To Die', 7.5) },
    { icon: '🐘', el: 'kim', defM: 1.35, vi: 'Grootslang · Tượng Xà', en: 'Grootslang', hVi: 'Hang Kim Cương', hEn: 'Diamond Cave',
      dVi: 'Thân rắn đầu voi, canh giữ hang kim cương không đáy; kẻ tham lam bước vào không ai trở ra.', dEn: 'Serpent body, elephant head, guarding a bottomless cave of diamonds; the greedy never come back out.',
      skills: [sk('Da Kim Cương', 'Diamond Hide', 'buff', 0, 1.4, { v: 0.7, dur: 6 }), sk('Vòi Quấn', 'Trunk Coil', 'bind', 2.3, 1.4, { dur: 2.3 }), sk('Ngà Xuyên', 'Tusk Pierce', 'hit', 4.9, 1.3)], ult: U('Hang Không Lối Về', 'The Cave of No Return', 7.6) },
    { icon: '🦥', el: 'tho', vi: 'Mapinguari · Cự Thú Rừng', en: 'Mapinguari', hVi: 'Rừng Già', hEn: 'Deep Jungle',
      dVi: 'Cự thú lông đỏ một mắt của Amazon, miệng mở giữa bụng; tiếng gầm của nó làm rừng im bặt.', dEn: 'The red-furred, one-eyed giant of the Amazon with a mouth in its belly; its roar silences the jungle.',
      skills: [sk('Miệng Bụng', 'Belly Maw', 'hit', 5.0, 1.3), sk('Gầm Im Rừng', 'Silencing Roar', 'seal', 2.1, 1.3, { dur: 6 }), sk('Hôi Thối', 'Foul Stench', 'dot', 2.0, 1.3, { v: 0.85, dur: 6 })], ult: U('Rừng Nuốt Người', 'The Jungle Devours', 7.7) },
    { icon: '🪶', el: 'moc', vi: 'Quetzalcoatl · Xà Lông Vũ', en: 'Quetzalcoatl, the Feathered Serpent', hVi: 'Thần Gió', hEn: 'Wind Lord',
      dVi: 'Rắn thần phủ lông chim quetzal, mang gió và sao mai; các kim tự tháp mặt trời dựng lên để thờ ngài.', dEn: 'The serpent covered in quetzal plumes, bringer of wind and the morning star; sun pyramids rose in its honour.',
      skills: [sk('Gió Lông Vũ', 'Feather Gale', 'bind', 2.3, 1.4, { dur: 2.3 }), sk('Sao Mai', 'Morning Star', 'hit', 5.0, 1.3), sk('Lông Ngọc Hồi Sinh', 'Jade Renewal', 'heal', 0, 1.8, { v: 0.05 })], ult: U('Mặt Trời Thứ Năm', 'The Fifth Sun', 7.8) },
    { icon: '⛈', el: 'kim', vi: 'Thunderbird · Lôi Điểu', en: 'Thunderbird', hVi: 'Giông Bão', hEn: 'Thunderstorm',
      dVi: 'Thần điểu đồng cỏ Bắc Mỹ: vỗ cánh thành sấm, chớp mắt thành sét, bắt cá voi như bắt cá suối.', dEn: 'The great bird of the North American plains: its wingbeats are thunder, its blinks are lightning; it hunts whales.',
      skills: [sk('Cánh Sấm', 'Thunder Wings', 'seal', 2.1, 1.3, { dur: 6 }), sk('Mắt Sét', 'Lightning Gaze', 'hit', 5.1, 1.3), sk('Mưa Giông', 'Storm Rain', 'dot', 2.0, 1.3, { v: 0.9, dur: 5 })], ult: U('Trời Sập Giông', 'Sky of Thunder', 7.9) },
    { icon: '🌈', el: null, hpX: 1.45, vi: 'Xà Cầu Vồng · Mộng Thời', en: 'The Rainbow Serpent', hVi: 'Đấng Tạo Hình', hEn: 'Shaper of the Land',
      dVi: 'Trong Mộng Thời, con rắn cầu vồng trườn qua mặt đất trống và để lại sông, núi, hồ nước. Kẻ cuối của Vạn Giới Hành.', dEn: 'In the Dreaming, the rainbow serpent crawled across the empty land and left rivers, mountains and waterholes. The last of the World Journey.',
      skills: [sk('Bảy Sắc', 'Seven Colours', 'seal', 2.2, 1.3, { dur: 6 }), sk('Tạo Sông', 'Carve the River', 'bind', 2.4, 1.4, { dur: 2.4 }), sk('Mộng Thời Triều', 'Dreaming Tide', 'dot', 2.1, 1.3, { v: 0.9, dur: 5 }), sk('Cầu Vồng Giáng', 'Rainbow Strike', 'hit', 5.3, 1.4)], ult: U('Mộng Tạo Thế Gian', 'Dreaming the World', 8.2) },
  ];
  const gK = (i) => ({ min: 30 + i, ratio: 0.88 + 0.004 * i });
  const LEG = [];
  GUARD.forEach((d, i) => {
    const r = REG[i], id = gid(r);
    const b = { id, tier: 'legend', world: true, region: r.id, wi: i, icon: d.icon, el: d.el, defM: d.defM, hVi: d.hVi, hEn: d.hEn, vi: d.vi, en: d.en, dVi: d.dVi, dEn: d.dEn,
      affixes: HV.pickAffixes(9100 + i * 23, 3 + Math.floor(i / 6)), castEvery: 3.0, skills: d.skills, phases: ph(d.ult), hpM: 1, atkM: 1, hpX: d.hpX || 1.25 + 0.01 * i, atkX: 1,
      k: gK(i), reward: { tuvi: 2500 + 300 * i, stones: 20000 + 4000 * i, perm: { hp: 0.1 + 0.01 * i, atk: 0.1 + 0.01 * i } }, items: { vi: 'Thế Giới Thần Ấn', en: 'World Myth Seal' },
      mtEgg: { ch: 0.12, min: 3, sp: 'vl_' + id, reg: r.id } };
    LEG.push(b);
    HV.MT_EXTRA_SPECIES = HV.MT_EXTRA_SPECIES || [];
    HV.MT_EXTRA_SPECIES.push({ id: 'vl_' + id, region: r.id, boss: id, icon: d.icon, vi: d.vi.split(' · ')[0], en: d.en.split(',')[0], el: d.el, base: 3.3 + 0.08 * i, w: 0 });
  });

  /* ---------- Thần Thú Du Hành thế gian ---------- */
  const WANDER = [
    { id: 'medusa', home: 'wd_hylap', icon: '🐍', el: 'tho', vi: 'Medusa · Xà Phát', en: 'Medusa', dVi: 'Tóc là trăm con rắn sống; ai nhìn thẳng vào mắt nàng đều hóa đá.', dEn: 'Her hair is a hundred living snakes; whoever meets her gaze turns to stone.',
      skills: [sk('Ánh Mắt Hóa Đá', 'Petrifying Gaze', 'bind', 2.4, 1.4, { dur: 2.4 }), sk('Xà Phát Cắn', 'Serpent Hair', 'dot', 1.9, 1.3, { v: 0.8, dur: 5 }), sk('Cung Đồng', 'Bronze Bow', 'hit', 4.6, 1.3)], ult: U('Vườn Tượng Đá', 'Garden of Statues', 7.4) },
    { id: 'kraken', home: 'wd_bacau', icon: '🦑', el: 'thuy', vi: 'Kraken · Hải Quái', en: 'Kraken', dVi: 'Hải quái Bắc Hải to như một hòn đảo, kéo cả chiến thuyền xuống đáy biển.', dEn: 'The North Sea monster as large as an island, dragging warships to the seabed.',
      skills: [sk('Xúc Tu Quấn', 'Tentacle Grip', 'bind', 2.4, 1.4, { dur: 2.4 }), sk('Xoáy Nước', 'Whirlpool', 'dot', 1.9, 1.3, { v: 0.8, dur: 5 }), sk('Đập Thuyền', 'Hull Smash', 'hit', 4.7, 1.3)], ult: U('Kéo Xuống Vực', 'Drag to the Abyss', 7.4) },
    { id: 'babayaga', home: 'wd_nga', icon: '🧙', el: 'moc', vi: 'Baba Yaga', en: 'Baba Yaga', dVi: 'Mụ phù thủy rừng sâu, sống trong căn nhà đứng trên chân gà, bay bằng cối giã.', dEn: 'The witch of the deep forest who lives in a hut on chicken legs and flies in a mortar.',
      skills: [sk('Cối Bay', 'Flying Mortar', 'hit', 4.5, 1.3), sk('Nhà Chân Gà', 'Chicken-Leg Hut', 'buff', 0, 1.4, { v: 0.6, dur: 6 }), sk('Bùa Rừng', 'Forest Hex', 'seal', 2.0, 1.3, { dur: 6 })], ult: U('Rừng Không Lối Ra', 'Forest of No Exit', 7.3) },
    { id: 'sphinx', home: 'wd_aicap', icon: '🦁', el: 'kim', vi: 'Nhân Sư · Sphinx', en: 'The Sphinx', dVi: 'Thân sư tử, đầu người, canh cổng kim tự tháp; trả lời sai câu đố là bị nuốt chửng.', dEn: 'Lion body, human head, guarding the pyramid gate; answer its riddle wrong and be devoured.',
      skills: [sk('Câu Đố', 'The Riddle', 'seal', 2.2, 1.3, { dur: 6 }), sk('Vuốt Sư', 'Lion Claw', 'hit', 4.7, 1.3), sk('Cát Thời Gian', 'Sands of Time', 'bind', 2.2, 1.4, { dur: 2 })], ult: U('Đáp Án Cuối', 'The Final Answer', 7.4) },
    { id: 'boitata', home: 'wd_amazon', icon: '🔥', el: 'hoa', vi: 'Boitatá · Hỏa Xà', en: 'Boitatá, the Fire Serpent', dVi: 'Rắn lửa với đôi mắt khổng lồ của rừng Brazil, thiêu rụi kẻ phá rừng.', dEn: 'The fire serpent with enormous eyes of the Brazilian forest, burning those who harm the woods.',
      skills: [sk('Thân Lửa', 'Body of Flame', 'dot', 2.0, 1.3, { v: 0.85, dur: 5 }), sk('Mắt Sáng', 'Blazing Eyes', 'seal', 2.0, 1.3, { dur: 5 }), sk('Quấn Lửa', 'Fire Coil', 'hit', 4.6, 1.3)], ult: U('Rừng Hộ Vệ', 'Wrath of the Forest', 7.4) },
    { id: 'chupacabra', home: 'wd_mexico', icon: '🦇', el: 'kim', vi: 'Chupacabra · Hút Huyết Thú', en: 'Chupacabra', dVi: 'Quái thú gai lưng chuyên hút máu dê trong đêm; dân làng chỉ thấy dấu răng.', dEn: 'The spiny-backed beast that drains goats of blood by night; villagers find only fang marks.',
      skills: [sk('Hút Máu', 'Blood Drain', 'heal', 0, 1.8, { v: 0.05 }), sk('Gai Lưng', 'Spine Burst', 'hit', 4.6, 1.3), sk('Rình Đêm', 'Night Stalk', 'buff', 0, 1.4, { v: 0.6, dur: 6 })], ult: U('Đêm Không Trăng', 'Moonless Night', 7.3) },
    { id: 'wendigo', home: 'wd_bacmy', icon: '🦌', el: 'thuy', vi: 'Wendigo · Quỷ Đói', en: 'Wendigo', dVi: 'Linh hồn mùa đông đói khát với gạc nai trên đầu, càng ăn càng đói, càng đói càng cao.', dEn: 'The starving spirit of winter with antlers on its head; the more it eats, the hungrier and taller it grows.',
      skills: [sk('Đói Khát', 'Endless Hunger', 'heal', 0, 1.8, { v: 0.05 }), sk('Bão Tuyết Đêm', 'Night Blizzard', 'dot', 1.9, 1.3, { v: 0.8, dur: 6 }), sk('Gạc Băng', 'Ice Antlers', 'hit', 4.7, 1.3)], ult: U('Mùa Đông Đói', 'The Starving Winter', 7.4) },
  ];
  const WK = { min: 34, ratio: 0.93 };
  const WLIST = WANDER.map((d, i) => {
    const b = { id: 'ww_' + d.id, tier: 'legend', world: true, wwd: true, home: d.home, region: d.home, icon: d.icon, el: d.el, hVi: 'Thần Thú Du Hành', hEn: 'Wandering Myth', vi: d.vi, en: d.en, dVi: d.dVi, dEn: d.dEn,
      affixes: HV.pickAffixes(9500 + i * 31, 4), castEvery: 2.9, skills: d.skills, phases: ph(d.ult), hpM: 1, atkM: 1, hpX: 1.45, atkX: 1, k: WK,
      reward: { tuvi: 6000, stones: 30000 }, items: { vi: 'Thế Giới Tinh Hồn', en: 'World Myth Soul' }, mtEgg: { ch: 0.3, min: 3, sp: 'vl_ww_' + d.id, reg: d.home } };
    HV.MT_EXTRA_SPECIES.push({ id: 'vl_ww_' + d.id, region: d.home, boss: b.id, icon: d.icon, vi: d.vi.split(' · ')[0], en: d.en.split(',')[0], el: d.el, base: 3.6, w: 0 });
    return b;
  });
  LEG.push(...WLIST);
  HV.BOSSES.push(...LEG);
  LEG.forEach((b) => (HV.Combat.BOSS[b.id] = b));
  // sức mạnh theo tháp: dùng chung BOSS_PREP của vanly.js (tier 'legend' + b.k)

  /* ---------- trạng thái ---------- */
  const W_LIFE = 15 * 60 * 1000;
  const nextGap = () => (30 + Math.random() * 25) * 60 * 1000;
  function init(s) { LS = s; if (!s.wd) s.wd = { w: null, next: now() + 15 * 60 * 1000, wk: 0 }; }
  HV.ON_NEW.push(init); HV.ON_LOAD.push(init);
  const openRegs = (s) => REG.filter((r) => HV.Map.regionOpen(s, r));
  const wActive = (s, b) => !!(s.wd && s.wd.w && s.wd.w.id === b.id && now() < s.wd.w.until);
  const curW = (s) => (s.wd && s.wd.w && now() < s.wd.w.until ? HV.Combat.BOSS[s.wd.w.id] : null);
  function spawn(s, id) {
    const regs = openRegs(s); if (!regs.length) return null;
    const b = id ? HV.Combat.BOSS[id] : WLIST[Math.floor(Math.random() * WLIST.length)];
    const home = regs.find((r) => r.id === b.home);
    const reg = home && Math.random() < 0.6 ? home : regs[Math.floor(Math.random() * regs.length)];
    b.region = reg.id;
    s.wd.w = { id: b.id, region: reg.id, until: now() + W_LIFE };
    C.emit(s, 'mythSpawn', { id: b.id, region: reg.id });
    return s.wd.w;
  }
  HV.TICKS.push((s) => {
    LS = s;
    if (!s.wd || !open(s)) return;
    const w = s.wd.w;
    if (w) {
      const b = HV.Combat.BOSS[w.id]; if (b) b.region = w.region;
      if (now() >= w.until && !(s._bf && s._bf.boss && s._bf.boss.id === w.id)) { s.wd.w = null; C.emit(s, 'mythGone', { id: w.id }); }
    } else if (now() >= s.wd.next) { s.wd.next = now() + nextGap(); spawn(s); }
  });
  const avail0 = HV.Combat.bossAvailable;
  HV.Combat.bossAvailable = (s, b) => (b.wwd && !wActive(s, b) ? false : avail0(s, b));
  const lb0 = HV.Combat.localBosses;
  HV.Combat.localBosses = (s) => lb0(s).concat(LEG.filter((b) => (b.wwd ? wActive(s, b) && s.wd.w.region === s.loc : b.region === s.loc)));

  HV.KILL_HOOKS.push((s, kind, b) => {
    if (kind !== 'boss' || !b || !b.world) return;
    const E = HV.Equip;
    if (b.wwd) {
      E.addMat(s, 'dh', 25); E.addMat(s, 'hd', 4); E.addMat(s, 'th', 40); E.addMat(s, 'yd', 200);
      if (HV.KyBao) HV.KyBao.roll(s, 0.4, 2, 'myth');
      s.dq = (s.dq || 0) + Math.floor((s.dq || 0) * 0.004);
      s.wd.wk = (s.wd.wk || 0) + 1; s.wd.w = null;
      delete s.bossCd[b.id];
    } else {
      E.addMat(s, 'th', 12 + b.wi); E.addMat(s, 'dh', 6 + Math.floor(b.wi / 2)); E.addMat(s, 'hd', 1 + Math.floor(b.wi / 4)); E.addMat(s, 'yd', 60);
      if (HV.KyBao) HV.KyBao.roll(s, 0.1, 1, b.id);
      const nx = REG[b.wi + 1];
      if (nx && (s.bossKills[b.id] || 0) === 1) C.emit(s, 'vlOpen', { region: nx.id });
    }
  });
  // mở bản đồ: thông báo một lần khi vừa diệt Thủ Hộ cuối Vạn Lý Hành
  HV.KILL_HOOKS.push((s, kind, b) => { if (kind === 'boss' && b && b.id === LAST_VL && (s.bossKills[b.id] || 0) === 1) C.emit(s, 'vlOpen', { region: REG[0].id }); });

  /* ---------- SVG bản đồ thế giới + sương mù ---------- */
  const PX = (lon, lat) => [((lon + 170) * 2).toFixed(1), ((78 - lat) * 2.6).toFixed(1)];
  const poly = (pts) => 'M' + pts.map(([a, b]) => PX(a, b).join(' ')).join(' L ') + ' Z';
  const LAND = [
    [[-168, 66], [-162, 70], [-140, 70], [-125, 72], [-95, 72], [-80, 73], [-62, 66], [-56, 52], [-66, 45], [-70, 42], [-76, 35], [-81, 31], [-80, 25], [-82, 28], [-84, 30], [-90, 29], [-97, 27], [-97, 21], [-92, 18], [-88, 21], [-87, 16], [-83, 10], [-79, 9], [-80, 8], [-86, 12], [-92, 15], [-105, 20], [-110, 24], [-112, 30], [-117, 32], [-121, 35], [-124, 40], [-124, 46], [-130, 54], [-138, 59], [-150, 61], [-158, 57], [-165, 60], [-166, 64]],
    [[-79, 9], [-75, 11], [-63, 11], [-52, 5], [-50, 0], [-44, -2], [-35, -5], [-35, -9], [-39, -15], [-41, -22], [-48, -26], [-53, -33], [-58, -38], [-63, -41], [-65, -45], [-68, -50], [-69, -53], [-74, -52], [-73, -45], [-73, -37], [-71, -30], [-70, -18], [-76, -14], [-81, -6], [-80, -1], [-77, 4]],
    [[-17, 21], [-16, 28], [-10, 30], [-6, 35], [10, 37], [11, 33], [20, 31], [32, 31], [34, 28], [43, 12], [51, 12], [44, 2], [40, -3], [39, -10], [40, -16], [35, -24], [33, -29], [27, -34], [20, -35], [18, -32], [12, -18], [13, -10], [9, -1], [9, 4], [5, 6], [-4, 5], [-8, 4], [-13, 8], [-17, 14]],
    [[49, -12], [50, -16], [47, -25], [44, -23], [44, -17]],
    [[-9, 37], [-9, 43], [-2, 43], [-1, 46], [-5, 48], [2, 51], [8, 54], [9, 57], [11, 55], [14, 54], [21, 55], [24, 59], [28, 60], [22, 61], [21, 64], [25, 66], [18, 63], [17, 60], [11, 59], [5, 58], [5, 62], [14, 67], [20, 70], [30, 70], [40, 67], [44, 68], [60, 69], [70, 73], [80, 73], [100, 77], [115, 74], [140, 72], [160, 70], [180, 68], [190, 66], [180, 64], [172, 61], [163, 58], [156, 51], [160, 61], [150, 59], [142, 59], [136, 54], [140, 48], [133, 43], [129, 41], [127, 39], [129, 35], [126, 35], [125, 38], [121, 40], [118, 38], [122, 37], [120, 33], [122, 30], [120, 26], [116, 23], [110, 21], [108, 22], [106, 20], [106, 17], [109, 12], [105, 9], [105, 11], [100, 13], [102, 6], [103, 1], [100, 4], [98, 9], [98, 16], [94, 17], [92, 22], [88, 22], [85, 20], [80, 15], [80, 9], [77, 8], [73, 17], [72, 21], [67, 25], [61, 25], [57, 26], [56, 24], [59, 22], [52, 17], [44, 13], [43, 16], [39, 22], [35, 28], [34, 29], [33, 31], [35, 36], [30, 37], [27, 37], [26, 40], [29, 41], [41, 41], [40, 44], [36, 45], [33, 46], [30, 46], [28, 45], [24, 40], [22, 37], [21, 40], [19, 42], [13, 46], [13, 44], [18, 40], [16, 38], [12, 41], [9, 44], [3, 43], [-1, 37], [-6, 36]],
    [[-5, 50], [1, 51], [2, 53], [-1, 55], [-2, 58], [-5, 58], [-6, 56], [-3, 54], [-5, 52]], [[-10, 52], [-6, 52], [-6, 55], [-9, 55]],
    [[-55, 60], [-43, 60], [-22, 70], [-18, 77], [-60, 78], [-70, 77], [-55, 70]],
    [[130, 31], [135, 34], [140, 35], [142, 40], [141, 45], [144, 44], [140, 41], [136, 37], [131, 34]],
    [[95, 5], [106, -6], [103, -5], [98, 1]], [[109, 1], [117, 7], [119, 1], [116, -4], [110, -3]], [[106, -6], [114, -8], [106, -7.5]], [[131, -1], [141, -3], [150, -10], [141, -9], [135, -4]], [[120, 18], [122, 14], [126, 7], [122, 8]],
    [[114, -22], [122, -18], [130, -12], [136, -12], [137, -16], [141, -11], [146, -19], [153, -26], [150, -37], [141, -38], [135, -35], [131, -31], [116, -35], [114, -26]],
    [[173, -35], [178, -38], [175, -41], [168, -46], [170, -43]],
  ];
  const LAND_D = LAND.map(poly).join(' ');
  // vùng châu Á đã đi (Vạn Lý Hành + Đông Nam Á): luôn sáng
  const ASIA = [[100, 32], [118, 28], [80, 30], [105, 12], [138, 38], [60, 32], [105, 48]];
  function svg7(state, sel) {
    const en = HV.lang === 'en', M = HV.Map;
    const regs = REG.map((r) => ({ r, op: M.regionOpen(state, r) }));
    const nextI = regs.findIndex((x) => !x.op);
    let s = `<svg class="vnmap wd" viewBox="0 0 720 360" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wdsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14263e"/><stop offset="1" stop-color="#0a1322"/></linearGradient>
        <filter id="wdblur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
        <filter id="wdfogt" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .78  0 0 0 0 .82  0 0 0 0 .9  0 0 0 1.1 -.15"/></filter>
        <mask id="wdmask"><rect width="720" height="360" fill="#fff"/><g filter="url(#wdblur)" fill="#000">
          ${ASIA.map(([a, b]) => { const [x, y] = PX(a, b); return `<circle cx="${x}" cy="${y}" r="58"/>`; }).join('')}
          ${regs.map((x, i) => { const [cx, cy] = PX(...x.r.pos); return x.op ? `<circle cx="${cx}" cy="${cy}" r="62"/>` : i === nextI ? `<circle cx="${cx}" cy="${cy}" r="26" fill="#555"/>` : ''; }).join('')}
        </g></mask>
      </defs>
      <rect width="720" height="360" fill="url(#wdsea)"/>
      <g stroke="#ffffff10" stroke-width=".6">${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M0 ${k * 65 + 10} H720"/>`).join('')}${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => `<path d="M${k * 90} 0 V360"/>`).join('')}</g>
      <path d="${LAND_D}" fill="#2c2a1e" stroke="#d8b56a" stroke-width=".9" stroke-linejoin="round"/>
      <path d="M${REG.slice(0, nextI < 0 ? REG.length : nextI + 1).map((r) => PX(...r.pos).join(' ')).join(' L ')}" stroke="#ffcf6a" stroke-width="1.3" stroke-dasharray="5 5" fill="none" opacity=".5"/>
      <g mask="url(#wdmask)"><rect width="720" height="360" filter="url(#wdfogt)"/><rect width="720" height="360" fill="#9aa6b8" opacity=".35"/></g>
      ${(() => { const [x, y] = PX(108, 30); return `<text x="${x}" y="${y}" class="isl" text-anchor="middle" opacity=".8">🏮 ${en ? 'Long Journey ✓' : 'Vạn Lý Hành ✓'}</text>`; })()}
      <text x="12" y="20" class="isl" text-anchor="start">${en ? 'THE WORLD JOURNEY' : 'VẠN GIỚI HÀNH · THẾ GIAN'}</text>`;
    const w = curW(state);
    regs.forEach(({ r, op }, i) => {
      if (!op && i !== nextI) return; // dưới sương mù: không lộ
      const [x, y] = PX(...r.pos).map(Number);
      const isCur = state.loc === r.id, isSel = sel === r.id, beat = killed(state, gid(r));
      s += `<g class="rg ${op ? 'open' : 'lock'} ${isCur ? 'cur' : ''} ${isSel ? 'sel' : ''}" data-region="${r.id}">
        <circle cx="${x}" cy="${y}" r="15" fill="transparent"/>${isCur ? `<circle cx="${x}" cy="${y}" r="12" class="pulse"/>` : ''}
        <circle cx="${x}" cy="${y}" r="7" class="dot"/>${beat ? `<text x="${x}" y="${y + 3}" font-size="8" text-anchor="middle">✓</text>` : ''}
        ${w && state.wd.w.region === r.id ? `<text x="${x + 9}" y="${y - 7}" font-size="15">${w.icon}</text>` : ''}
        <text x="${x + r.lbl[0]}" y="${y + r.lbl[1]}" text-anchor="${r.lbl[0] < 0 ? 'end' : r.lbl[0] > 0 ? 'start' : 'middle'}" class="lb">${op ? (en ? r.shortEn : r.short) : '???'}</text></g>`;
    });
    return s + '</svg>';
  }
  HV.Map.svg7 = svg7;
  HV.MAPS.push({ id: 7, icon: '🌍', vi: 'Vạn Giới Hành', en: 'World Journey', open, realm: HV.MAP5_REALM || 28, svg: (s, sel) => HV.Map.svg7(s, sel), def: 'wd_luongha',
    lock: () => (HV.lang === 'en' ? '🌍 World Journey: defeat the last Myth Guardian of the Long Journey to set out across the world.' : '🌍 Vạn Giới Hành: diệt Thủ Hộ Thần Thoại cuối cùng của Vạn Lý Hành để lên đường ra thế gian.') });
  HV.UNLOCKS.push({ realm: HV.MAP5_REALM || 28, vi: '🌍 Vạn Giới Hành (sau Vạn Lý Hành)', en: '🌍 World Journey (after the Long Journey)' });

  HV.VanGioi = { REG, GUARD: LEG.filter((b) => !b.wwd), WLIST, open, openRegs, curW, wActive, spawn, gid };
})(typeof window !== 'undefined' ? window : globalThis);
