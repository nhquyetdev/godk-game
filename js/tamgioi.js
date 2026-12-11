/* ============================================================
 * HUYỀN VIỆT — BẢN ĐỒ 3: TAM GIỚI (v1.5)
 * Thiên Đình · Thủy Phủ · Âm Phủ theo thần thoại Việt.
 * Mở từ Vô Cực tầng 7 (Hỗn Nguyên Nhị Cảnh). Tu luyện ×6 → ×12.
 * Thêm khu vực: thêm vào cuối mảng REG (map: 3).
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const sk = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});
  const P2 = (vi, en, env) => ({ at: 0.75, vi, en, env });
  const P3 = (vi, en, atk, cast) => ({ at: 0.5, vi, en, power: { atk: atk || 1.6, cast: cast || 1.4 } });
  const P4 = (vi, en, ult) => ({ at: 0.25, vi, en, ult });

  HV.MAP3_REALM = 31; // Vô Cực tầng 7

  /* ---------- 10 khu vực (pos = tọa độ trên SVG 612×492) ---------- */
  const REG = [
    { id: 'thuyte', short: 'Thủy Phủ', shortEn: 'Water Palace', vi: 'Thủy Phủ – Long Cung Thủy Tề', en: 'The Water Palace of Thủy Tề', fVi: 'Cung điện dưới đáy biển của vua Thủy Tề', fEn: 'The undersea palace of the Water King', rVi: 'Dạ minh châu, long cốt', rEn: 'Night pearls, dragon bones',
      el: ['thuy', 'long'], realm: 31, cultX: 6.0, stoneX: 6.0, pos: [110, 300], lbl: [0, 22] },
    { id: 'vumon', short: 'Vũ Môn', shortEn: 'Dragon Gate', vi: 'Vũ Môn – Ba Đợt Sóng', en: 'Dragon Gate – The Three Waves', fVi: 'Nơi cá chép vượt sóng hóa rồng', fEn: 'Where carp leap the waves and become dragons', rVi: 'Long lân, thủy linh tinh', rEn: 'Dragon scales, water crystals',
      el: ['thuy', 'phong'], realm: 33, cultX: 6.6, stoneX: 6.6, pos: [215, 262], lbl: [0, 22] },
    { id: 'namthienmon', short: 'Nam Thiên Môn', shortEn: 'South Gate', vi: 'Nam Thiên Môn', en: 'The Southern Heaven Gate', fVi: 'Cổng trời phương Nam, thiên binh canh giữ', fEn: 'The southern gate of heaven, guarded by heavenly soldiers', rVi: 'Thiên kim, mây ngũ sắc', rEn: 'Heavenly gold, five-colour clouds',
      el: ['kim', 'duong'], realm: 34, cultX: 7.0, stoneX: 7.0, pos: [306, 170], lbl: [0, 24] },
    { id: 'amphu', short: 'Âm Phủ', shortEn: 'Underworld', vi: 'Cửa Âm Phủ – Phong Đô', en: 'Gate of the Underworld', fVi: 'Thành của người chết, gió âm thổi không ngừng', fEn: 'City of the dead, where cold winds never stop', rVi: 'Âm hồn thạch, hắc liên', rEn: 'Soul stones, black lotus',
      el: ['am', 'thuy'], realm: 35, cultX: 7.4, stoneX: 7.4, pos: [180, 400], lbl: [0, 22] },
    { id: 'nganha', short: 'Sông Ngân', shortEn: 'Milky Way', vi: 'Sông Ngân – Cầu Ô Thước', en: 'The Milky Way – Magpie Bridge', fVi: 'Dòng sông sao chia cách Ngưu Lang Chức Nữ', fEn: 'The river of stars between the Cowherd and the Weaver', rVi: 'Tinh sa, lông quạ thần', rEn: 'Star sand, magpie feathers',
      el: ['thuy', 'duong'], realm: 37, cultX: 8.0, stoneX: 8.0, pos: [460, 120], lbl: [0, 24] },
    { id: 'cungtrang', short: 'Cung Trăng', shortEn: 'Moon Palace', vi: 'Cung Quảng Hàn – Cung Trăng', en: 'The Moon Palace', fVi: 'Cung điện của chị Hằng, có cây đa chú Cuội', fEn: 'The palace of the Moon Lady, home of Cuội\'s banyan tree', rVi: 'Nguyệt quế, nguyệt hoa', rEn: 'Moon laurel, moon blossoms',
      el: ['am', 'thuy'], realm: 39, cultX: 8.6, stoneX: 8.6, pos: [548, 60], lbl: [-14, 4] },
    { id: 'naiha', short: 'Cầu Nại Hà', shortEn: 'Nại Hà Bridge', vi: 'Cầu Nại Hà – Sông Vong Xuyên', en: 'Nại Hà Bridge – River of Forgetting', fVi: 'Uống bát canh Mạnh Bà là quên hết kiếp trước', fEn: "One bowl of Lady Mạnh's soup and the past life is forgotten", rVi: 'Bỉ ngạn hoa, vong xuyên thủy', rEn: 'Spider lilies, forgetting water',
      el: ['am', 'moc'], realm: 41, cultX: 9.2, stoneX: 9.2, pos: [320, 420], lbl: [0, 22] },
    { id: 'thiendinh', short: 'Thiên Đình', shortEn: 'Heaven Court', vi: 'Thiên Đình – Lăng Tiêu Bảo Điện', en: 'The Heavenly Court', fVi: 'Triều đình của Ngọc Hoàng trên chín tầng mây', fEn: 'The Jade Emperor\'s court above nine layers of cloud', rVi: 'Tiên đào, ngọc dịch', rEn: 'Immortal peaches, jade nectar',
      el: ['kim', 'loi', 'duong'], realm: 43, cultX: 10.0, stoneX: 10.0, pos: [306, 62], lbl: [0, 24] },
    { id: 'diemla', short: 'Thập Điện', shortEn: 'Ten Courts', vi: 'Thập Điện Diêm La', en: 'The Ten Courts of Hell', fVi: 'Mười điện phán xử tội lỗi của mọi linh hồn', fEn: 'Ten courts that judge every soul', rVi: 'Phán quan bút, sổ sinh tử', rEn: 'Judges\' brushes, the Book of Life and Death',
      el: ['am', 'hoa'], realm: 46, cultX: 11.0, stoneX: 11.0, pos: [470, 410], lbl: [0, 22] },
    { id: 'honmang', short: 'Hỗn Mang', shortEn: 'Outer Chaos', vi: 'Hỗn Mang Thiên Ngoại', en: 'The Chaos Beyond Heaven', fVi: 'Ngoài rìa Tam Giới, nơi trời đất chưa thành hình', fEn: 'Beyond the Three Realms, where the world has no shape yet', rVi: 'Hỗn độn thạch, hư không tinh', rEn: 'Chaos stones, void crystals',
      el: ['loi', 'am', 'duong'], realm: 50, cultX: 12.0, stoneX: 12.0, pos: [560, 250], lbl: [-14, 4] },
  ];
  REG.forEach((r) => (r.map = 3));
  HV.REGIONS.push(...REG);

  /* ---------- địa danh ---------- */
  const SP = [
    { id: 'caydacuoi', region: 'cungtrang', icon: '🌳', vi: 'Cây Đa Chú Cuội', en: "Cuội's Banyan Tree", dVi: 'Cây đa thần chữa bách bệnh, bay lên cung trăng cùng chú Cuội.', dEn: 'The magic banyan that cures all ills, which flew to the moon with Cuội.',
      realm: 40, mods: { hp: 0.3 }, bVi: '+30% sinh lực, hồi phục ×2 khi bị thương', bEn: '+30% HP, injuries heal twice as fast', pos: [520, 82] },
    { id: 'banco', region: 'namthienmon', icon: '♟', vi: 'Bàn Cờ Nam Tào Bắc Đẩu', en: 'The Chessboard of the Star Lords', dVi: 'Hai vị thần giữ sổ sinh tử ngồi đánh cờ. Ai xem cờ sẽ ngộ ra thiên cơ.', dEn: 'The two star lords who keep the books of life and death play chess here.',
      realm: 42, mods: { spi: 0.4, bt: 0.12, skillxp: 1.5 }, bVi: '+40% thần thức, +12% đột phá, công pháp bị động ×2.5', bEn: '+40% spirit, +12% breakthrough, passive XP ×2.5', pos: [350, 190] },
    { id: 'vonghuong', region: 'amphu', icon: '🏮', vi: 'Vọng Hương Đài', en: 'Homeward Terrace', dVi: 'Đài cao nơi hồn người chết nhìn về quê lần cuối.', dEn: 'The terrace where the dead look home for the last time.',
      realm: 44, mods: { atk: 0.25, trib: 0.12 }, bVi: '+25% công kích, -12% sát thương thiên lôi', bEn: '+25% attack, -12% lightning damage', pos: [140, 420] },
    { id: 'daotien', region: 'thiendinh', icon: '🍑', vi: 'Vườn Đào Tiên', en: 'Garden of Immortal Peaches', dVi: 'Đào ba nghìn năm mới chín một lần.', dEn: 'Peaches that ripen once every three thousand years.',
      realm: 47, mods: { cultX: 1.5, eventRate: 1.0 }, bVi: 'Tu luyện ×1.5, cơ duyên ×2', bEn: 'Cultivation ×1.5, encounters ×2', pos: [250, 50] },
    { id: 'trutroi', region: 'honmang', icon: '🗻', vi: 'Cột Chống Trời', en: 'The Sky Pillar', dVi: 'Cột đất đá mà Thần Trụ Trời đắp lên để tách trời khỏi đất.', dEn: 'The pillar the Sky-Pillar God raised to part heaven from earth.',
      realm: 52, mods: { hp: 0.25, atk: 0.25, def: 0.25 }, bVi: '+25% sinh lực, công, thủ', bEn: '+25% HP, attack, defense', pos: [585, 210] },
  ];
  HV.SPOTS.push(...SP);
  // Cây Đa: chữa thương nhanh gấp đôi
  HV.TICKS.push((s, dt) => { if (s.spot === 'caydacuoi' && s.injury > 0) s.injury = Math.max(0, s.injury - dt); });

  [...REG, ...SP].forEach((x) => HV.UNLOCKS.push({ realm: x.realm, vi: (x.icon || '☁') + ' ' + x.vi, en: (x.icon || '☁') + ' ' + x.en }));

  /* ---------- yêu thú ---------- */
  const mob = (icon, vi, en, el, skill) => ({ icon, vi, en, el, skill });
  Object.assign(HV.MOBS, {
    thuyte: { list: [mob('🦀', 'Cua Tướng Thủy Tề', 'Crab General', 'thuy'), mob('🐢', 'Rùa Thừa Tướng', 'Tortoise Minister', 'thuy'), mob('🦈', 'Dạ Xoa Biển', 'Sea Yaksha', 'thuy')],
      elite: mob('🐙', 'Bạch Tuộc Hộ Cung', 'Palace Kraken', 'thuy', sk('Vòi Quấn', 'Tentacle Bind', 'bind', 1.8, 1.4, { dur: 1.6 })) },
    vumon: { list: [mob('🐟', 'Lý Ngư Tinh', 'Carp Spirit', 'thuy'), mob('🌊', 'Sóng Dữ Thành Tinh', 'Living Wave', 'thuy'), mob('🐍', 'Giao Non', 'Young Jiao', 'moc')],
      elite: mob('🐲', 'Bán Long', 'Half-Dragon', 'thuy', sk('Vượt Vũ Môn', 'Dragon Leap', 'hit', 3.2, 1.3)) },
    namthienmon: { list: [mob('💂', 'Thiên Binh', 'Heavenly Soldier', 'kim'), mob('🐕', 'Thiên Khuyển', 'Heavenly Hound', 'kim'), mob('☁', 'Vân Linh', 'Cloud Spirit', 'moc')],
      elite: mob('🛡', 'Thiên Tướng Gác Cổng', 'Gate Captain', 'kim', sk('Thiên Thương', 'Heaven Spear', 'hit', 3.2, 1.4)) },
    amphu: { list: [mob('👻', 'Cô Hồn', 'Wandering Soul', 'thuy'), mob('💀', 'Quỷ Sứ', 'Hell Imp', 'hoa'), mob('⛓', 'Quỷ Câu Hồn', 'Soul Reaper', 'thuy')],
      elite: mob('🐂', 'Ngưu Đầu Quỷ Tốt', 'Ox-Head Warden', 'tho', sk('Xích Câu Hồn', 'Soul Chain', 'bind', 2.0, 1.4, { dur: 1.8 })) },
    nganha: { list: [mob('⭐', 'Tinh Linh', 'Star Sprite', 'kim'), mob('🐦', 'Ô Thước Thần Điểu', 'Bridge Magpie', 'moc'), mob('🐄', 'Thiên Ngưu', 'Sky Ox', 'tho')],
      elite: mob('🌠', 'Lưu Tinh Thú', 'Meteor Beast', 'hoa', sk('Sao Rơi', 'Falling Star', 'hit', 3.4, 1.4)) },
    cungtrang: { list: [mob('🐇', 'Thỏ Ngọc', 'Jade Rabbit', 'thuy'), mob('🌙', 'Nguyệt Linh', 'Moon Spirit', 'thuy'), mob('🐸', 'Thiềm Thừ Ba Chân', 'Three-Legged Toad', 'thuy')],
      elite: mob('❄', 'Quảng Hàn Băng Linh', 'Frost Spirit of the Moon', 'thuy', sk('Hàn Băng', 'Moon Frost', 'seal', 1.6, 1.4, { dur: 5 })) },
    naiha: { list: [mob('🌺', 'Bỉ Ngạn Hoa Yêu', 'Spider-Lily Fiend', 'moc'), mob('👤', 'Vong Hồn', 'Forgotten Soul', 'thuy'), mob('🐍', 'Thủy Quỷ Vong Xuyên', 'River Ghoul', 'thuy')],
      elite: mob('🐴', 'Mã Diện Quỷ Tốt', 'Horse-Face Warden', 'hoa', sk('Đinh Ba', 'Trident', 'hit', 3.4, 1.4)) },
    thiendinh: { list: [mob('⚡', 'Lôi Bộ Thiên Binh', 'Thunder Soldier', 'kim'), mob('🦚', 'Khổng Tước Tiên', 'Immortal Peacock', 'hoa'), mob('🐯', 'Bạch Hổ Thần Thú', 'White Tiger', 'kim')],
      elite: mob('🔨', 'Lôi Công Phó Tướng', 'Thunder Lieutenant', 'kim', sk('Búa Sét', 'Thunder Hammer', 'bind', 2.0, 1.4, { dur: 1.8 })) },
    diemla: { list: [mob('📜', 'Phán Quan', 'Hell Judge', 'hoa'), mob('🔥', 'Hỏa Ngục Quỷ', 'Fire-Hell Demon', 'hoa'), mob('🧊', 'Hàn Băng Ngục Quỷ', 'Ice-Hell Demon', 'thuy')],
      elite: mob('👹', 'Dạ Xoa Hình Phạt', 'Torment Yaksha', 'hoa', sk('Vạc Dầu', 'Boiling Cauldron', 'dot', 1.6, 1.4, { v: 0.65, dur: 5 })) },
    honmang: { list: [mob('🌑', 'Hỗn Độn Ảnh', 'Chaos Shade', null), mob('🌀', 'Hư Không Trùng', 'Void Worm', 'thuy'), mob('🪨', 'Thái Cổ Thạch Nhân', 'Primeval Golem', 'tho')],
      elite: mob('👁', 'Thiên Ngoại Chi Nhãn', 'Eye Beyond Heaven', null, sk('Hỗn Độn Quang', 'Chaos Ray', 'hit', 3.6, 1.3)) },
  });

  /* ---------- boss (có Ác Tính) ---------- */
  const B = (o) => Object.assign({ tier: 'regional', castEvery: 4.0, hpM: 7.5, atkM: 0.75 }, o);
  const NEW = [
    B({ id: 'thuytedv', region: 'thuyte', icon: '🐉', el: 'thuy', hVi: 'Thủy / Long', hEn: 'Water / Dragon', vi: 'Thủy Tề Đại Vương', en: 'The Water King', affixes: ['kientri', 'hutmau'],
      dVi: 'Vua của Thủy Phủ trong truyện cổ Việt, cai quản mọi loài dưới nước.', dEn: 'The Water King of Vietnamese folk tales, lord of everything below the sea.',
      skills: [sk('Thủy Long Ngâm', 'Water Dragon Roar', 'bind', 1.8, 1.4, { dur: 1.6 }), sk('Hải Triều Áp Đỉnh', 'Crushing Tide', 'hit', 3.4, 1.4), sk('Long Cung Hồi Xuân', 'Palace Renewal', 'heal', 0, 1.8, { v: 0.07 })],
      phases: [P2('Biển sâu khép lại', 'The deep closes in', { slow: 0.3 }), P3('Thủy Tề hiện long thân', 'The Water King takes dragon form')],
      reward: { perm: { hp: 0.12, def: 0.08 }, stones: 3000 }, items: { vi: 'Thủy Tề Long Châu', en: "Water King's Pearl" } }),
    B({ id: 'lyngu', region: 'vumon', icon: '🐟', el: 'thuy', trial: true, hVi: 'Thủy / Long', hEn: 'Water / Dragon', vi: 'Lý Ngư Hóa Long', en: 'The Carp Becoming Dragon', affixes: ['thantoc', 'aoanh'],
      dVi: 'Con cá chép đang vượt đợt sóng thứ ba. Không phải kẻ thù — vượt qua nó là cùng nó hóa rồng.', dEn: 'A carp leaping the third wave. Not an enemy: pass its trial and rise with it.',
      skills: [sk('Vượt Sóng', 'Leap the Wave', 'hit', 3.2, 1.3), sk('Long Môn Thủy Trận', 'Dragon Gate Torrent', 'dot', 1.4, 1.3, { v: 0.6, dur: 5 }), sk('Hóa Long', 'Transform', 'buff', 0, 1.4, { v: 0.6, dur: 6 })],
      phases: [P2('Đợt sóng thứ nhất', 'The first wave', { slow: 0.25 }), P3('Đợt sóng thứ hai', 'The second wave'), P4('Đợt sóng thứ ba — hóa rồng', 'The third wave: the dragon', sk('Thiên Long Hiện', 'Heaven Dragon', 'ult', 5.6, 1.9, { unint: true }))],
      reward: { perm: { spd: 0.12, atk: 0.1 }, stones: 3500 }, items: { vi: 'Long Môn Lân', en: 'Dragon Gate Scale' } }),
    B({ id: 'thienmontuong', region: 'namthienmon', icon: '🛡', el: 'kim', defM: 1.5, hVi: 'Kim / Thiên', hEn: 'Metal / Heaven', vi: 'Nam Thiên Môn Trấn Thủ', en: 'Warden of the Southern Gate', affixes: ['phandon', 'kientri'],
      dVi: 'Thiên tướng trấn giữ cổng trời, không cho kẻ phàm vượt qua.', dEn: 'The heavenly general who lets no mortal through the gate of heaven.',
      skills: [sk('Thiên Môn Khóa', 'Gate Lock', 'seal', 1.6, 1.4, { dur: 5 }), sk('Kim Giáp Xung', 'Golden Charge', 'hit', 3.4, 1.4), sk('Định Thân Phù', 'Binding Charm', 'bind', 1.8, 1.4, { dur: 1.8 })],
      phases: [P2('Mây trời khép cổng', 'Clouds seal the gate', { fog: 1 }), P3('Thiên tướng xuất trận', 'The general takes the field', 1.65)],
      reward: { perm: { def: 0.15, hp: 0.08 }, stones: 3500 }, items: { vi: 'Thiên Môn Lệnh', en: 'Gate Token' } }),
    B({ id: 'nguudau', region: 'amphu', icon: '🐂', el: 'tho', hVi: 'Âm / Thổ', hEn: 'Yin / Earth', vi: 'Ngưu Đầu Mã Diện', en: 'Ox-Head and Horse-Face', affixes: ['trieuhoi', 'cuongbao'],
      dVi: 'Hai quỷ sứ đầu trâu mặt ngựa chuyên bắt hồn người chết về Âm Phủ.', dEn: 'The ox-headed and horse-faced wardens who drag the dead to the underworld.',
      skills: [sk('Xích Câu Hồn', 'Soul Chain', 'bind', 2.0, 1.4, { dur: 1.8 }), sk('Song Quỷ Kích', 'Twin Strike', 'hit', 3.6, 1.4), sk('Âm Phong', 'Yin Wind', 'dot', 1.4, 1.3, { v: 0.6, dur: 5 })],
      phases: [P2('Âm phong gào thét', 'The yin wind howls', { dot: 0.005 }), P3('Song quỷ hợp lực', 'The twin wardens unite', 1.7, 1.4)],
      reward: { perm: { atk: 0.12, hp: 0.08 }, stones: 4000 }, items: { vi: 'Câu Hồn Xích', en: 'Soul Chain' } }),
    B({ id: 'ngantinh', region: 'nganha', icon: '🌌', el: 'thuy', hVi: 'Thủy / Tinh', hEn: 'Water / Star', vi: 'Ngân Hà Tinh Kình', en: 'Star Whale of the Milky Way', affixes: ['kientri', 'trieuhoi', 'hutmau'],
      dVi: 'Con cá voi sao bơi trong dòng Ngân Hà, nuốt cả cầu Ô Thước.', dEn: 'A whale of stars swimming in the Milky Way, swallowing the Magpie Bridge.',
      skills: [sk('Nuốt Sao', 'Swallow Stars', 'seal', 1.6, 1.4, { dur: 6 }), sk('Tinh Lãng', 'Star Wave', 'hit', 3.6, 1.4), sk('Ngân Hà Cuộn', 'Galactic Tide', 'dot', 1.4, 1.3, { v: 0.6, dur: 5 })],
      phases: [P2('Sông sao cuộn sóng', 'The star river churns', { slow: 0.3 }), P3('Tinh kình trồi lên', 'The star whale rises', 1.7, 1.45), P4('Ngân Hà Đảo Ngược', 'The Milky Way Overturns', sk('Đảo Ngân Hà', 'Overturn', 'ult', 5.8, 1.9, { unint: true }))],
      reward: { perm: { hp: 0.12, cult: 0.06 }, stones: 4500 }, items: { vi: 'Tinh Kình Cốt', en: 'Star Whale Bone' } }),
    B({ id: 'thiencau', region: 'cungtrang', icon: '🐺', el: 'hoa', hVi: 'Hỏa / Thú', hEn: 'Fire / Beast', vi: 'Thiên Cẩu Thực Nguyệt', en: 'The Moon-Eating Heaven Dog', affixes: ['cuongbao', 'hutmau', 'aoanh'],
      dVi: 'Con chó trời muốn ăn mặt trăng — dân gian gõ mõ khua chiêng mỗi lần nguyệt thực để đuổi nó.', dEn: 'The heaven dog that bites the moon; folk bang gongs at every eclipse to drive it away.',
      skills: [sk('Thực Nguyệt', 'Moon Bite', 'seal', 1.6, 1.4, { dur: 6 }), sk('Thiên Cẩu Trảo', 'Heaven Claw', 'hit', 3.8, 1.3), sk('Hắc Hỏa', 'Black Fire', 'dot', 1.4, 1.3, { v: 0.65, dur: 5 })],
      phases: [P2('Nguyệt thực toàn phần', 'Total eclipse', { fog: 1, dot: 0.004 }), P3('Thiên Cẩu cuồng nộ', 'The Heaven Dog rages', 1.75, 1.45), P4('Nuốt Trọn Trăng', 'Swallow the Moon Whole', sk('Thôn Nguyệt', 'Moon Devour', 'ult', 6.0, 1.9, { unint: true }))],
      reward: { perm: { atk: 0.14, spd: 0.08 }, stones: 5000 }, items: { vi: 'Thiên Cẩu Nha', en: 'Heaven Dog Fang' } }),
    B({ id: 'manhba', region: 'naiha', icon: '🍵', el: 'thuy', trial: true, hVi: 'Âm / Thủy', hEn: 'Yin / Water', vi: 'Mạnh Bà – Bát Canh Lãng Quên', en: 'Lady Mạnh and the Soup of Forgetting', affixes: ['thantoc', 'hondon', 'nguyenkhien'],
      dVi: 'Bà lão bên cầu Nại Hà. Thử thách của bà: giữ được tâm trí khi mọi ký ức muốn tan biến.', dEn: 'The old woman of the bridge. Her trial: keep your mind while every memory tries to fade.',
      skills: [sk('Canh Lãng Quên', 'Soup of Forgetting', 'seal', 1.8, 1.4, { dur: 6 }), sk('Vong Xuyên Thủy', 'Forgetting Water', 'dot', 1.4, 1.3, { v: 0.65, dur: 5 }), sk('Định Hồn', 'Soul Bind', 'bind', 1.8, 1.4, { dur: 2 })],
      phases: [P2('Sương Vong Xuyên', 'Mist of Forgetting', { fog: 1 }), P3('Ký ức tan rã', 'Memories crumble', 1.7, 1.5), P4('Bát Canh Cuối Cùng', 'The Last Bowl', sk('Quên Hết', 'Forget All', 'ult', 5.6, 2.0, { unint: true }))],
      reward: { perm: { spi: 0.2, bt: 0.04 }, stones: 5000 }, items: { vi: 'Bỉ Ngạn Hoa', en: 'Spider Lily' } }),
    B({ id: 'loicong', region: 'thiendinh', icon: '⚡', el: 'kim', hVi: 'Kim / Lôi', hEn: 'Metal / Thunder', vi: 'Lôi Công Điện Mẫu', en: 'Lord Thunder and Lady Lightning', affixes: ['thantoc', 'cuongbao', 'phandon'],
      dVi: 'Hai vị thần sấm sét của Thiên Đình, thử thách kẻ dám bước vào Lăng Tiêu Bảo Điện.', dEn: 'The thunder gods of the Heavenly Court, testing any who enter the Jade Palace.',
      skills: [sk('Ngũ Lôi Oanh Đỉnh', 'Five Thunders', 'hit', 3.8, 1.3), sk('Điện Quang Phong Tỏa', 'Lightning Lock', 'seal', 1.6, 1.4, { dur: 5 }), sk('Lôi Võng', 'Thunder Net', 'bind', 1.8, 1.3, { dur: 1.8 })],
      phases: [P2('Mây sấm vần vũ', 'Thunderclouds gather', { dot: 0.006 }), P3('Lôi Điện song hành', 'Thunder and lightning as one', 1.8, 1.5), P4('Cửu Thiên Thần Lôi', 'Nine-Heaven Thunder', sk('Cửu Thiên Lôi', 'Nine Heavens', 'ult', 6.2, 1.9, { unint: true }))],
      reward: { perm: { atk: 0.15, trib: 0.06 }, stones: 6000 }, items: { vi: 'Lôi Công Chùy', en: 'Thunder Hammer' } }),
    B({ id: 'diemvuong', region: 'diemla', icon: '👺', el: 'hoa', trial: true, defM: 1.3, hVi: 'Âm / Hỏa', hEn: 'Yin / Fire', vi: 'Diêm La Thiên Tử', en: 'King Yama of the Ten Courts', affixes: ['kientri', 'batkhuat', 'hondon', 'trieuhoi'],
      dVi: 'Vua của Âm Phủ không thể bị giết — ngài phán xét. Vượt qua phán xét, tên bạn bị xóa khỏi sổ sinh tử.', dEn: 'The king of the underworld cannot be slain; he judges. Pass his judgement and your name leaves the Book of Death.',
      skills: [sk('Sổ Sinh Tử', 'Book of Death', 'seal', 1.8, 1.4, { dur: 6 }), sk('Phán Quyết', 'Judgement', 'hit', 4.0, 1.4), sk('Thập Điện Hình', 'Ten Torments', 'dot', 1.6, 1.3, { v: 0.7, dur: 5 }), sk('Âm Binh', 'Ghost Army', 'buff', 0, 1.4, { v: 0.5, dur: 6 })],
      phases: [P2('Thập Điện mở cửa', 'The ten courts open', { dot: 0.006, fog: 1 }), P3('Diêm La phán quyết', 'Yama passes judgement', 1.8, 1.5), P4('Xóa Tên Sổ Sinh', 'Strike the Name', sk('Xóa Tên', 'Erase', 'ult', 6.4, 2.0, { unint: true }))],
      reward: { perm: { hp: 0.18, atk: 0.12, def: 0.12 }, stones: 8000 }, items: { vi: 'Trang Sổ Sinh Tử', en: 'Page of the Book of Death' } }),
    B({ id: 'trutroithan', spot: 'trutroi', icon: '🗿', el: 'tho', trial: true, defM: 1.5, hVi: 'Thổ / Thần', hEn: 'Earth / God', vi: 'Thần Trụ Trời', en: 'The Sky-Pillar God', affixes: ['kientri', 'phandon', 'batkhuat'],
      dVi: 'Vị thần khổng lồ trong thần thoại Việt đã đắp cột chống trời, tách trời khỏi đất. Ngài muốn biết ai đủ sức đứng cạnh mình.', dEn: 'The giant of Vietnamese myth who raised the pillar that parted heaven from earth. He wants to know who can stand beside him.',
      skills: [sk('Đội Trời', 'Hold Up Heaven', 'buff', 0, 1.4, { v: 0.6, dur: 6 }), sk('Đạp Đất', 'Stamp the Earth', 'bind', 2.0, 1.5, { dur: 2 }), sk('Đất Đá Trời Sập', 'Falling Sky', 'hit', 4.0, 1.5), sk('Nặn Núi', 'Shape Mountains', 'heal', 0, 1.8, { v: 0.06 })],
      phases: [P2('Trời đất rung chuyển', 'Heaven and earth shake', { slow: 0.3, dot: 0.005 }), P3('Thần đứng dậy', 'The god rises', 1.8, 1.5), P4('Phá Cột Trời', 'Break the Pillar', sk('Sập Trời', 'Sky Falls', 'ult', 6.6, 2.0, { unint: true }))],
      reward: { perm: { hp: 0.2, def: 0.15 }, stones: 9000 }, items: { vi: 'Đá Cột Trời', en: 'Sky Pillar Stone' } }),
    B({ id: 'honmangthan', region: 'honmang', icon: '🌑', el: null, hpM: 9.0, hVi: 'Hỗn Độn', hEn: 'Chaos', vi: 'Hỗn Mang Cổ Thần', en: 'Ancient God of Chaos', affixes: ['nguyenkhien', 'hondon', 'aoanh', 'batkhuat'],
      dVi: 'Thứ tồn tại ngoài Tam Giới từ trước khi có trời đất. Nó không có hình dạng, chỉ có đói khát.', dEn: 'Something that lived beyond the Three Realms before the world began. It has no form, only hunger.',
      skills: [sk('Hư Vô Thôn Phệ', 'Devour', 'hit', 4.2, 1.4), sk('Hỗn Độn Phong Ấn', 'Chaos Seal', 'seal', 1.8, 1.4, { dur: 6 }), sk('Hỗn Mang Khí', 'Chaos Mist', 'dot', 1.6, 1.3, { v: 0.7, dur: 5 }), sk('Tái Tạo', 'Reform', 'heal', 0, 1.8, { v: 0.06 })],
      phases: [P2('Tam Giới nứt vỡ', 'The Three Realms crack', { dot: 0.007, fog: 1 }), P3('Cổ thần mở mắt', 'The old god opens its eyes', 1.9, 1.5), P4('Quy Về Hỗn Độn', 'Return to Chaos', sk('Hỗn Độn', 'Chaos', 'ult', 6.8, 1.9, { unint: true }))],
      reward: { perm: { hp: 0.2, atk: 0.2, def: 0.15 }, stones: 12000 }, items: { vi: 'Hỗn Độn Tâm', en: 'Heart of Chaos' } }),
  ];
  HV.BOSSES.push(...NEW);
  NEW.forEach((b) => (HV.Combat.BOSS[b.id] = b));

  /* ---------- cơ duyên ---------- */
  const o = (w, eff, vi, en) => ({ w, eff, vi, en });
  HV.Events.register([
    { id: 'tg_tiec', where: ['thuyte'], w: 6, kind: 'auto', vi: 'Tiệc Long Cung', en: 'Feast at the Dragon Palace', dVi: 'Thủy Tề mở tiệc, mời bạn một chén rượu biển.', dEn: 'The Water King holds a feast and offers you sea wine.', out: [o(1, { tuvi: 600, buff: 300 }, 'Rượu biển ngàn năm, tu luyện ×1.5.', 'Thousand-year sea wine; cultivation ×1.5.')] },
    { id: 'tg_vumon', where: ['vumon'], w: 6, kind: 'choice', vi: 'Thi Vũ Môn', en: 'The Dragon Gate Contest', dVi: 'Hôm nay là ngày thi Vũ Môn. Bạn có muốn cùng đàn cá vượt sóng?', dEn: 'Today the carp leap the Dragon Gate. Will you leap with them?',
      ch: [{ vi: 'Cùng vượt sóng', en: 'Leap', out: [o(2, { perm: { atk: 0.06, spd: 0.04 }, tuvi: 500 }, 'Vượt ba đợt sóng! Công +6%, tốc +4% vĩnh viễn.', 'You clear all three waves! Attack +6%, speed +4% permanently.'), o(1, { injury: 120 }, 'Sóng đánh văng bạn.', 'The waves throw you back.')] },
        { vi: 'Đứng xem', en: 'Watch', out: [o(1, { sxp: 80 }, 'Ngộ ra đạo lý kiên trì.', 'You learn the way of perseverance.')] }] },
    { id: 'tg_cuoi', where: ['cungtrang'], w: 6, kind: 'auto', vi: 'Gặp chú Cuội', en: 'Meeting Cuội', dVi: 'Chú Cuội ngồi gốc cây đa kể chuyện tào lao, nhưng lại chỉ cho bạn chỗ có nguyệt quế.', dEn: 'Cuội sits under the banyan telling tall tales, but he does show you where the moon laurel grows.', out: [o(1, { pill: { tukhi: 3, hoithuong: 2 }, stones: 800 }, 'Thu được đan dược và linh thạch.', 'You gain pills and spirit stones.')] },
    { id: 'tg_hang', where: ['cungtrang'], w: 4, kind: 'auto', vi: 'Chị Hằng múa', en: 'The Moon Lady Dances', dVi: 'Chị Hằng múa dưới ánh trăng, nguyệt hoa rơi như tuyết.', dEn: 'The Moon Lady dances; moon blossoms fall like snow.', out: [o(1, { perm: { spi: 0.06, cult: 0.04 } }, 'Thần thức +6%, tu luyện +4% vĩnh viễn.', 'Spirit +6%, cultivation +4% permanently.')] },
    { id: 'tg_othuoc', where: ['nganha'], w: 5, kind: 'choice', vi: 'Cầu Ô Thước', en: 'The Magpie Bridge', dVi: 'Mùng 7 tháng 7, đàn quạ bắc cầu cho Ngưu Lang Chức Nữ gặp nhau. Mưa ngâu rơi.', dEn: 'On the seventh night of the seventh month, magpies form a bridge for the lovers. The rain falls.',
      ch: [{ vi: 'Giúp giữ cầu', en: 'Help hold the bridge', out: [o(1, { perm: { hp: 0.08, def: 0.05 } }, 'Đôi tình nhân cảm tạ. Sinh lực +8%, thủ +5% vĩnh viễn.', 'The lovers thank you. HP +8%, defense +5% permanently.')] },
        { vi: 'Hứng nước mưa ngâu', en: 'Catch the rain', out: [o(1, { tuvi: 700 }, 'Nước mắt tiên tràn linh khí.', 'Immortal tears overflow with qi.')] }] },
    { id: 'tg_phanquan', where: ['amphu', 'diemla'], w: 5, kind: 'choice', vi: 'Phán quan xem sổ', en: 'The Judge Reads the Book', dVi: 'Một phán quan lật sổ sinh tử, thấy tên bạn. Ông ta nháy mắt.', dEn: 'A judge flips the Book of Life and Death and finds your name. He winks.',
      ch: [{ vi: 'Hối lộ', en: 'Bribe him', cost: { stones: 2000 }, out: [o(2, { perm: { hp: 0.1 } }, 'Ông ta cộng thêm tuổi thọ. Sinh lực +10% vĩnh viễn.', 'He adds years to your life. HP +10% permanently.'), o(1, { injury: 180 }, 'Diêm Vương phát hiện!', 'King Yama finds out!')] },
        { vi: 'Lắc đầu đi tiếp', en: 'Shake your head and walk on', out: [o(1, { perm: { bt: 0.03 } }, 'Tâm chính trực. Đột phá +3% vĩnh viễn.', 'An upright heart. Breakthrough +3% permanently.')] }] },
    { id: 'tg_canh', where: ['naiha'], w: 5, kind: 'choice', vi: 'Bát canh Mạnh Bà', en: "Lady Mạnh's Soup", dVi: 'Mạnh Bà đưa bạn bát canh. "Uống đi, quên hết phiền muộn."', dEn: 'Lady Mạnh offers you a bowl. "Drink, and forget your sorrows."',
      ch: [{ vi: 'Uống một ngụm', en: 'Take a sip', out: [o(1, { tuvi: 900, injury: 60 }, 'Đầu óc mơ hồ nhưng linh khí tràn đầy.', 'Your head spins, but qi fills you.')] },
        { vi: 'Đổ xuống sông', en: 'Pour it in the river', out: [o(1, { sxp: 120 }, 'Bạn giữ được ký ức — công pháp tinh tiến.', 'You keep your memories; your arts improve.')] }] },
    { id: 'tg_dao', where: ['thiendinh'], w: 5, kind: 'auto', vi: 'Đào tiên rụng', en: 'A Fallen Peach', dVi: 'Một quả đào tiên rơi khỏi vườn ngự.', dEn: 'An immortal peach falls from the imperial garden.', out: [o(1, { perm: { hp: 0.06, atk: 0.06, def: 0.06 } }, 'Ba nghìn năm mới có một quả! Chỉ số +6% vĩnh viễn.', 'Once in three thousand years! Stats +6% permanently.')] },
    { id: 'tg_thienbinh', where: ['namthienmon', 'thiendinh'], w: 6, kind: 'auto', vi: 'Thiên binh luyện trận', en: 'Heavenly Drill', dVi: 'Thiên binh diễn trận, bạn đứng xem học được cách bày binh.', dEn: 'Heavenly soldiers drill; you learn by watching.', out: [o(1, { sxp: 150, stones: 1500 }, 'Kinh nghiệm công pháp và linh thạch.', 'Art experience and spirit stones.')] },
    { id: 'tg_honmang', where: ['honmang'], w: 5, kind: 'choice', vi: 'Vết nứt Hỗn Mang', en: 'A Crack of Chaos', dVi: 'Một vết nứt mở ra ngoài rìa Tam Giới.', dEn: 'A crack opens at the edge of the Three Realms.',
      ch: [{ vi: 'Nhìn vào', en: 'Look inside', out: [o(1, { perm: { atk: 0.1, spi: 0.08 } }, 'Bạn thấy hình dạng của thế giới trước khi có trời đất. Công +10%, thần thức +8%.', 'You see the shape of the world before it began. Attack +10%, spirit +8%.'), o(1, { loseT: 0.15, injury: 180 }, 'Hỗn mang cắn ngược!', 'The chaos bites back!')] },
        { vi: 'Lấp lại', en: 'Seal it', out: [o(1, { stones: 3000, perm: { def: 0.05 } }, 'Thiên Đình ban thưởng.', 'The Heavenly Court rewards you.')] }] },
  ]);

  /* ---------- SVG bản đồ Tam Giới (cách điệu) ---------- */
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" class="tgcloud"><ellipse cx="0" cy="0" rx="34" ry="13"/><ellipse cx="-20" cy="-6" rx="18" ry="12"/><ellipse cx="18" cy="-9" rx="20" ry="14"/></g>`;
  function svg3(state, sel) {
    const M = HV.Map, en = HV.lang === 'en';
    let s = `<svg class="vnmap tg" viewBox="0 0 612 492" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2452"/><stop offset="0.42" stop-color="#18233f"/><stop offset="0.62" stop-color="#0c2a3c"/><stop offset="0.78" stop-color="#1a0f1f"/><stop offset="1" stop-color="#080308"/></linearGradient>
        <radialGradient id="tgmoon" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff8d8"/><stop offset="1" stop-color="#d8c27a" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="612" height="492" fill="url(#tgsky)"/>
      ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 612}" cy="${(i * 53) % 200}" r="${i % 3 ? 0.8 : 1.4}" fill="#fff" opacity="0.6"/>`).join('')}
      <circle cx="548" cy="56" r="40" fill="url(#tgmoon)" opacity="0.6"/>
      <path d="M380 40 Q 470 110 600 150" stroke="#cfd8ff" stroke-width="14" fill="none" opacity="0.12"/>
      ${cloud(306, 82, 2.2)}${cloud(250, 66, 1.2)}${cloud(306, 188, 1.6)}${cloud(470, 140, 1.1)}${cloud(560, 260, 1.2)}
      <path d="M0 250 Q 150 230 300 262 T 612 250 L 612 340 L 0 340 Z" fill="#0f3c55" opacity="0.65"/>
      ${[0, 1, 2].map((i) => `<path d="M0 ${262 + i * 22} Q 80 ${252 + i * 22} 160 ${262 + i * 22} T 320 ${262 + i * 22} T 480 ${262 + i * 22} T 640 ${262 + i * 22}" stroke="#5cb6f0" stroke-width="1" fill="none" opacity="0.3"/>`).join('')}
      <path d="M0 360 L 80 350 L 150 372 L 230 356 L 320 380 L 410 362 L 500 384 L 612 366 L 612 492 L 0 492 Z" fill="#200a16" stroke="#7a2a3a" stroke-width="1"/>
      <path d="M250 420 Q 320 400 390 420" stroke="#d8b56a" stroke-width="2" fill="none" opacity="0.7"/>
      <text x="16" y="24" class="isl">${en ? 'HEAVEN' : 'THIÊN GIỚI'}</text>
      <text x="16" y="248" class="isl">${en ? 'WATER REALM' : 'THỦY GIỚI'}</text>
      <text x="16" y="476" class="isl">${en ? 'UNDERWORLD' : 'ÂM GIỚI'}</text>`;
    REG.forEach((r) => {
      const [x, y] = r.pos;
      const open = M.regionOpen(state, r), isCur = state.loc === r.id, isSel = sel === r.id;
      s += `<g class="rg ${open ? 'open' : 'lock'} ${isCur ? 'cur' : ''} ${isSel ? 'sel' : ''}" data-region="${r.id}">
        <circle cx="${x}" cy="${y}" r="16" fill="transparent"/>${isCur ? `<circle cx="${x}" cy="${y}" r="13" class="pulse"/>` : ''}
        <circle cx="${x}" cy="${y}" r="8" class="dot"/>
        <text x="${x + r.lbl[0]}" y="${y + r.lbl[1]}" text-anchor="${r.lbl[0] < 0 ? 'end' : r.lbl[0] > 0 ? 'start' : 'middle'}" class="lb">${open ? (en ? r.shortEn : r.short) : '???'}</text></g>`;
    });
    SP.forEach((sp) => {
      if (!M.spotOpen(state, sp)) return;
      const [x, y] = sp.pos;
      s += `<g class="sp ${state.spot === sp.id ? 'cur' : ''}" data-region="${sp.region}" data-spot="${sp.id}"><rect x="${x - 5}" y="${y - 5}" width="10" height="10" transform="rotate(45 ${x} ${y})"/><circle cx="${x}" cy="${y}" r="11" fill="transparent"/></g>`;
    });
    return s + '</svg>';
  }
  HV.Map.svg3 = svg3;
  HV.Map.map3Open = (state) => HV.Core.realmOf(state.maxLevel || state.level) >= HV.MAP3_REALM;
  HV.Map.mapOf = (id) => (HV.Map.region(id) || {}).map || 1;
  // v2.2: 'bậc' bản đồ dùng cho thưởng/độ khó (bản đồ 5 Vạn Lý Hành tự theo bản đồ cao nhất đã mở)
  HV.Map.tierOf = (id) => { const r = HV.Map.region(id) || {}; return r.tierOf ? r.tierOf() : r.map || 1; };
  // danh sách bản đồ cho UI
  HV.MAPS = [
    { id: 1, icon: '🇻🇳', vi: 'Việt Nam', en: 'Vietnam', open: () => true, svg: (s, sel) => HV.Map.svg(s, sel), def: 'bacbo' },
    { id: 2, icon: '🌏', vi: 'Đông Nam Á', en: 'Southeast Asia', open: (s) => HV.Map.map2Open(s), realm: HV.MAP2_REALM, svg: (s, sel) => HV.Map.svg2(s, sel), def: 'lao' },
    { id: 3, icon: '☁', vi: 'Tam Giới', en: 'Three Realms', open: (s) => HV.Map.map3Open(s), realm: HV.MAP3_REALM, svg: (s, sel) => HV.Map.svg3(s, sel), def: 'thuyte' },
  ];
})(typeof window !== 'undefined' ? window : globalThis);
