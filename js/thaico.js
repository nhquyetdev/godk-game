/* ============================================================
 * HUYỀN VIỆT — BẢN ĐỒ 6: THÁI CỔ THẦN VỰC (v2.3)
 * Cho người chơi từ cấp 3378 (cảnh giới 77, Thái Cổ). 10 khu vực, mỗi khu mở theo một cảnh giới Thái Cổ (77 → 86).
 * Boss khu vực mạnh hơn Hồng Hoang (hpM 34 → 52, atkM 1.75 → 2.2, 4–5 Ác Tính).
 * Bậc bản đồ = 5 (Yêu Đan, KN Ma Thú, trứng hiếm, vật liệu) qua region.tierOf. Nạp TRƯỚC mathu.js.
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const sk = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});
  const R0 = HV.TC_START || 77;
  HV.MAP6_REALM = R0;
  const REG = [
    { id: 'tc_thanhmon', short: 'Thần Môn', shortEn: 'Divine Gate', vi: 'Cổng Thần Vực', en: 'Gate of the Divine Realm', fVi: 'Cánh cổng đá cao chạm sao, khắc tên vạn vị thần đã khuất', fEn: 'A stone gate as tall as the stars, carved with the names of fallen gods', rVi: 'Thần tinh', rEn: 'Divine essence', el: ['tho', 'kim'], pos: [80, 400], lbl: [0, 24], realm: R0 + 0, cultX: 24, stoneX: 14, map: 6, mobP: 1.45, tierOf: () => 5 },
    { id: 'tc_thienlo', short: 'Thần Lộ', shortEn: 'Star Road', vi: 'Thiên Hà Thần Lộ', en: 'Star River Road', fVi: 'Con đường lát bằng sao dẫn vào thần vực', fEn: 'A road paved with stars leading into the divine realm', rVi: 'Thần tinh', rEn: 'Divine essence', el: ['kim', 'thuy'], pos: [150, 300], lbl: [0, 24], realm: R0 + 1, cultX: 26, stoneX: 15, map: 6, mobP: 1.47, tierOf: () => 5 },
    { id: 'tc_thanlo', short: 'Thần Lò', shortEn: 'World Forge', vi: 'Thần Lò Luyện Thế', en: 'The World Forge', fVi: 'Lò lửa nơi các thần đúc ra núi sông', fEn: 'The furnace where the gods forged mountains and rivers', rVi: 'Thần tinh', rEn: 'Divine essence', el: ['hoa', 'kim'], pos: [110, 180], lbl: [0, 24], realm: R0 + 2, cultX: 28, stoneX: 16, map: 6, mobP: 1.49, tierOf: () => 5 },
    { id: 'tc_kienmoc', short: 'Kiến Mộc', shortEn: 'World Tree', vi: 'Kiến Mộc Thông Thiên', en: 'Jianmu, the Sky Ladder', fVi: 'Cây thang trời nối nhân gian với thần vực', fEn: 'The tree-ladder linking the mortal world to the divine', rVi: 'Thần tinh', rEn: 'Divine essence', el: ['moc', 'thuy'], pos: [250, 90], lbl: [0, 24], realm: R0 + 3, cultX: 30, stoneX: 17, map: 6, mobP: 1.51, tierOf: () => 5 },
    { id: 'tc_huyethai', short: 'Huyết Hải', shortEn: 'Blood Sea', vi: 'Huyết Hải Thần Chiến', en: 'Blood Sea of the God War', fVi: 'Biển máu còn lại sau trận chiến của các thần', fEn: 'The sea of blood left by the war of the gods', rVi: 'Thần tinh', rEn: 'Divine essence', el: ['hoa', 'thuy'], pos: [380, 70], lbl: [0, 24], realm: R0 + 4, cultX: 32, stoneX: 18, map: 6, mobP: 1.53, tierOf: () => 5 },
    { id: 'tc_thoiquang', short: 'Thời Quang', shortEn: 'Time River', vi: 'Thời Quang Trường Hà', en: 'The River of Time', fVi: 'Dòng sông chảy cả về quá khứ lẫn tương lai', fEn: 'A river flowing into both past and future', rVi: 'Thần tinh', rEn: 'Divine essence', el: ['thuy', 'kim'], pos: [520, 140], lbl: [0, 24], realm: R0 + 5, cultX: 34, stoneX: 19, map: 6, mobP: 1.55, tierOf: () => 5 },
    { id: 'tc_luanhoi', short: 'Luân Hồi', shortEn: 'Rebirth Wheel', vi: 'Luân Hồi Thần Bàn', en: 'The Wheel of Rebirth', fVi: 'Bánh xe quay vạn kiếp, nghiền nát mọi linh hồn', fEn: 'The wheel that turns through ten thousand lives', rVi: 'Thần tinh', rEn: 'Divine essence', el: ['thuy', 'tho'], pos: [560, 280], lbl: [0, 24], realm: R0 + 6, cultX: 36, stoneX: 20, map: 6, mobP: 1.57, tierOf: () => 5 },
    { id: 'tc_mothan', short: 'Mộ Thần', shortEn: 'God Grave', vi: 'Táng Thần Cốc', en: 'Valley of Buried Gods', fVi: 'Nơi chôn những vị thần đã chết lần thứ hai', fEn: 'Where gods who died a second time are buried', rVi: 'Thần tinh', rEn: 'Divine essence', el: ['tho', 'kim'], pos: [470, 400], lbl: [0, 24], realm: R0 + 7, cultX: 38, stoneX: 21, map: 6, mobP: 1.59, tierOf: () => 5 },
    { id: 'tc_hukhong', short: 'Hư Không', shortEn: 'Void Hall', vi: 'Hư Không Thần Điện', en: 'The Void Palace', fVi: 'Cung điện treo giữa hư vô, không có lối vào', fEn: 'A palace hanging in nothingness, with no entrance', rVi: 'Thần tinh', rEn: 'Divine essence', el: ['kim', 'moc'], pos: [330, 450], lbl: [0, 24], realm: R0 + 8, cultX: 40, stoneX: 22, map: 6, mobP: 1.61, tierOf: () => 5 },
    { id: 'tc_thandinh', short: 'Thần Đình', shortEn: 'Divine Court', vi: 'Thái Cổ Thần Đình', en: 'The Ancient Divine Court', fVi: 'Triều đình của thời đại các thần, nay chỉ còn tàn ảnh', fEn: 'The court of the age of gods, now only echoes', rVi: 'Thần tinh', rEn: 'Divine essence', el: ['hoa', 'tho'], pos: [320, 260], lbl: [0, 24], realm: R0 + 9, cultX: 42, stoneX: 23, map: 6, mobP: 1.63, tierOf: () => 5 },
  ];
  HV.REGIONS.push(...REG);
  REG.forEach((x) => HV.UNLOCKS.push({ realm: x.realm, vi: '🌌 ' + x.vi, en: '🌌 ' + x.en }));
  const mob = (icon, vi, en, el, skill) => ({ icon, vi, en, el, skill });
  Object.assign(HV.MOBS, {
    tc_thanhmon: { list: [mob('🗿', 'Thạch Tượng Canh Cổng', 'Gate Statue', 'tho'), mob('🦅', 'Thần Ưng Giữ Cửa', 'Gate Eagle', 'kim'), mob('🐕', 'Thần Khuyển', 'Divine Hound', 'kim')], elite: mob('🧱', 'Thần Thạch Cự Vệ', 'Divine Stone Guard', 'tho', sk('Thần Uy', 'Divine Might', 'hit', 3.8, 1.3)) },
    tc_thienlo: { list: [mob('🌟', 'Tinh Linh Lạc Lối', 'Lost Star Spirit', 'kim'), mob('🐠', 'Ngân Ngư', 'Silver Star Fish', 'thuy'), mob('🦢', 'Tinh Hạc', 'Star Crane', 'kim')], elite: mob('🌠', 'Tinh Hà Cự Thú', 'Star River Behemoth', 'thuy', sk('Thần Uy', 'Divine Might', 'hit', 3.8, 1.3)) },
    tc_thanlo: { list: [mob('🔨', 'Hỏa Bộc', 'Fire Servant', 'hoa'), mob('🐗', 'Đồng Trư', 'Bronze Boar', 'kim'), mob('🦎', 'Nham Tích', 'Magma Lizard', 'hoa')], elite: mob('🤖', 'Thần Khôi Đồng', 'Bronze God-Golem', 'kim', sk('Thần Uy', 'Divine Might', 'hit', 3.8, 1.3)) },
    tc_kienmoc: { list: [mob('🐿', 'Thụ Thử Thần', 'Divine Squirrel', 'moc'), mob('🦉', 'Kiến Mộc Hào', 'Jianmu Owl', 'moc'), mob('🐛', 'Thần Tằm', 'Divine Silkworm', 'moc')], elite: mob('🦌', 'Bạch Lộc Kiến Mộc', 'White Stag of Jianmu', 'moc', sk('Thần Uy', 'Divine Might', 'hit', 3.8, 1.3)) },
    tc_huyethai: { list: [mob('🦈', 'Huyết Sa', 'Blood Shark', 'thuy'), mob('🧟', 'Thần Binh Tử Trận', 'Fallen God-Soldier', 'hoa'), mob('🦀', 'Huyết Giải', 'Blood Crab', 'thuy')], elite: mob('🐊', 'Huyết Hải Cự Ngạc', 'Blood Sea Crocodile', 'hoa', sk('Thần Uy', 'Divine Might', 'hit', 3.8, 1.3)) },
    tc_thoiquang: { list: [mob('🐌', 'Thời Ốc', 'Time Snail', 'thuy'), mob('🦋', 'Quá Khứ Điệp', 'Butterfly of the Past', 'kim'), mob('🐢', 'Vạn Niên Quy', 'Ageless Tortoise', 'thuy')], elite: mob('🐉', 'Thời Quang Long', 'Dragon of Time', 'kim', sk('Thần Uy', 'Divine Might', 'hit', 3.8, 1.3)) },
    tc_luanhoi: { list: [mob('👻', 'Oan Hồn Luân Hồi', 'Restless Soul', 'thuy'), mob('🐈', 'Âm Miêu', 'Nether Cat', 'tho'), mob('🦇', 'U Minh Bức', 'Nether Bat', 'thuy')], elite: mob('🐂', 'Luân Hồi Ngưu', 'Wheel Ox', 'tho', sk('Thần Uy', 'Divine Might', 'hit', 3.8, 1.3)) },
    tc_mothan: { list: [mob('💀', 'Thần Cốt', 'God Bones', 'tho'), mob('🕷', 'Táng Chu', 'Grave Spider', 'kim'), mob('🐍', 'Mộ Xà', 'Tomb Serpent', 'tho')], elite: mob('🧌', 'Thủ Mộ Cự Nhân', 'Tomb Giant', 'tho', sk('Thần Uy', 'Divine Might', 'hit', 3.8, 1.3)) },
    tc_hukhong: { list: [mob('🌀', 'Hư Linh', 'Void Wisp', 'kim'), mob('🐙', 'Hư Không Chương', 'Void Octopus', 'moc'), mob('🪼', 'Hư Mẫu', 'Void Jelly', 'moc')], elite: mob('👾', 'Hư Không Dị Thú', 'Void Aberration', 'kim', sk('Thần Uy', 'Divine Might', 'hit', 3.8, 1.3)) },
    tc_thandinh: { list: [mob('🦚', 'Thần Tước', 'Divine Peacock', 'hoa'), mob('🦁', 'Thần Sư Gác Điện', 'Court Lion', 'tho'), mob('🐎', 'Thần Mã Thiên Đình', 'Celestial Steed', 'hoa')], elite: mob('🦄', 'Thần Đình Kỳ Lân', 'Court Qilin', 'hoa', sk('Thần Uy', 'Divine Might', 'hit', 3.8, 1.3)) },
  });
  // kỹ năng chung theo hành + phase; mỗi boss có tuyệt kỹ riêng
  const SK = {
    kim: [sk('Thần Kiếm', 'Divine Sword', 'hit', 4.6, 1.3), sk('Kim Ngục', 'Golden Prison', 'seal', 2.0, 1.4, { dur: 6 })],
    moc: [sk('Vạn Căn', 'Myriad Roots', 'bind', 2.4, 1.4, { dur: 2.4 }), sk('Sinh Cơ', 'Life Spring', 'heal', 0, 1.8, { v: 0.06 })],
    thuy: [sk('Thần Triều', 'Divine Tide', 'dot', 2.0, 1.3, { v: 0.85, dur: 5 }), sk('Hàn Ngục', 'Frost Prison', 'seal', 2.0, 1.4, { dur: 6 })],
    hoa: [sk('Thần Diễm', 'Divine Flame', 'dot', 2.1, 1.3, { v: 0.9, dur: 5 }), sk('Liệt Dương', 'Blazing Sun', 'hit', 4.8, 1.3)],
    tho: [sk('Thần Sơn Áp', 'Divine Mountain', 'hit', 4.8, 1.4), sk('Thạch Giáp', 'Stone Armour', 'buff', 0, 1.4, { v: 0.6, dur: 6 })],
  };
  const NEW = [
    { id: 'tc_b0', tier: 'regional', region: 'tc_thanhmon', icon: '🚪', el: 'tho', hVi: 'Thần Thạch', hEn: 'Stone God', vi: 'Thủ Môn Cự Thần', en: 'Colossus of the Gate', dVi: 'Vị thần cuối cùng còn đứng canh cổng, đã quên mình canh cho ai.', dEn: 'The last god still guarding the gate, who has forgotten for whom.',
      castEvery: 3.4, hpM: 34, atkM: 1.75, affixes: ['kientri', 'batkhuat', 'phandon', 'nguyenkhien'], skills: SK.tho.concat([sk('Thần Vực Kích', 'Divine Realm Strike', 'hit', 4.4, 1.3)]),
      phases: [{ at: 0.75, vi: 'Thần uy giáng xuống', en: 'Divine pressure descends', env: { dot: 0.008 } }, { at: 0.5, vi: 'Thần thể hiện hình', en: 'The divine body manifests', power: { atk: 1.9, cast: 1.55 } }, { at: 0.25, vi: 'Tuyệt Kỹ', en: 'Ultimate', ult: sk('Thủ Thần Phạt', 'Divine Judgement', 'ult', 7.0, 1.9, { unint: true }) }],
      reward: { perm: { hp: 0.20, atk: 0.20 }, stones: 45000 }, items: { vi: 'Thần Vực Tinh Hạch', en: 'Divine Realm Core' } },
    { id: 'tc_b1', tier: 'regional', region: 'tc_thienlo', icon: '🛶', el: 'thuy', hVi: 'Tinh / Thủy', hEn: 'Star / Water', vi: 'Thiên Hà Độ Hồn Sứ', en: 'Ferryman of the Star River', dVi: 'Người chèo đò đưa linh hồn các thần qua sông sao.', dEn: 'The ferryman who rows the souls of gods across the river of stars.',
      castEvery: 3.4, hpM: 36, atkM: 1.79, affixes: ['aoanh', 'hondon', 'thantoc', 'hutmau'], skills: SK.thuy.concat([sk('Thần Vực Kích', 'Divine Realm Strike', 'hit', 4.4, 1.3)]),
      phases: [{ at: 0.75, vi: 'Thần uy giáng xuống', en: 'Divine pressure descends', env: { dot: 0.008 } }, { at: 0.5, vi: 'Thần thể hiện hình', en: 'The divine body manifests', power: { atk: 1.9, cast: 1.55 } }, { at: 0.25, vi: 'Tuyệt Kỹ', en: 'Ultimate', ult: sk('Thiên Thần Phạt', 'Divine Judgement', 'ult', 7.1, 1.9, { unint: true }) }],
      reward: { perm: { hp: 0.21, atk: 0.21 }, stones: 50000 }, items: { vi: 'Thần Vực Tinh Hạch', en: 'Divine Realm Core' } },
    { id: 'tc_b2', tier: 'regional', region: 'tc_thanlo', icon: '⚒', el: 'hoa', hVi: 'Hỏa / Kim', hEn: 'Fire / Metal', vi: 'Luyện Thế Thần Tượng', en: 'Smith-God of the World Forge', dVi: 'Kẻ đã đúc ra núi sông, nay muốn nung chảy cả bạn.', dEn: 'The one who forged mountains and rivers now wants to melt you down.',
      castEvery: 3.4, hpM: 38, atkM: 1.83, affixes: ['cuongbao', 'kientri', 'phandon', 'batkhuat'], skills: SK.hoa.concat([sk('Thần Vực Kích', 'Divine Realm Strike', 'hit', 4.4, 1.3)]),
      phases: [{ at: 0.75, vi: 'Thần uy giáng xuống', en: 'Divine pressure descends', env: { dot: 0.008 } }, { at: 0.5, vi: 'Thần thể hiện hình', en: 'The divine body manifests', power: { atk: 1.9, cast: 1.55 } }, { at: 0.25, vi: 'Tuyệt Kỹ', en: 'Ultimate', ult: sk('Luyện Thần Phạt', 'Divine Judgement', 'ult', 7.2, 1.9, { unint: true }) }],
      reward: { perm: { hp: 0.22, atk: 0.22 }, stones: 55000 }, items: { vi: 'Thần Vực Tinh Hạch', en: 'Divine Realm Core' } },
    { id: 'tc_b3', tier: 'regional', region: 'tc_kienmoc', icon: '🌿', el: 'moc', hVi: 'Mộc / Thần', hEn: 'Wood / Divine', vi: 'Kiến Mộc Thủ Linh', en: 'Warden of the World Tree', dVi: 'Linh hồn của cây thang trời, không cho kẻ phàm leo lên.', dEn: 'The spirit of the sky-ladder, letting no mortal climb.',
      castEvery: 3.4, hpM: 40, atkM: 1.87, affixes: ['trieuhoi', 'hutmau', 'kientri', 'nguyenkhien'], skills: SK.moc.concat([sk('Thần Vực Kích', 'Divine Realm Strike', 'hit', 4.4, 1.3)]),
      phases: [{ at: 0.75, vi: 'Thần uy giáng xuống', en: 'Divine pressure descends', env: { dot: 0.008 } }, { at: 0.5, vi: 'Thần thể hiện hình', en: 'The divine body manifests', power: { atk: 1.9, cast: 1.55 } }, { at: 0.25, vi: 'Tuyệt Kỹ', en: 'Ultimate', ult: sk('Kiến Thần Phạt', 'Divine Judgement', 'ult', 7.3, 1.9, { unint: true }) }],
      reward: { perm: { hp: 0.23, atk: 0.23 }, stones: 60000 }, items: { vi: 'Thần Vực Tinh Hạch', en: 'Divine Realm Core' } },
    { id: 'tc_b4', tier: 'regional', region: 'tc_huyethai', icon: '🩸', el: 'hoa', hVi: 'Hỏa / Huyết', hEn: 'Fire / Blood', vi: 'Huyết Hải Chiến Thần', en: 'War God of the Blood Sea', dVi: 'Chiến thần không chịu ngừng trận chiến đã kết thúc vạn năm.', dEn: 'A war god who refuses to end a battle that ended ages ago.',
      castEvery: 3.4, hpM: 42, atkM: 1.91, affixes: ['cuongbao', 'hutmau', 'batkhuat', 'thantoc'], skills: SK.hoa.concat([sk('Thần Vực Kích', 'Divine Realm Strike', 'hit', 4.4, 1.3)]),
      phases: [{ at: 0.75, vi: 'Thần uy giáng xuống', en: 'Divine pressure descends', env: { dot: 0.008 } }, { at: 0.5, vi: 'Thần thể hiện hình', en: 'The divine body manifests', power: { atk: 1.9, cast: 1.55 } }, { at: 0.25, vi: 'Tuyệt Kỹ', en: 'Ultimate', ult: sk('Huyết Thần Phạt', 'Divine Judgement', 'ult', 7.4, 1.9, { unint: true }) }],
      reward: { perm: { hp: 0.24, atk: 0.24 }, stones: 65000 }, items: { vi: 'Thần Vực Tinh Hạch', en: 'Divine Realm Core' } },
    { id: 'tc_b5', tier: 'regional', region: 'tc_thoiquang', icon: '⏱', el: 'kim', hVi: 'Kim / Thời', hEn: 'Metal / Time', vi: 'Thời Quang Thú', en: 'Beast of Time', dVi: 'Nó nuốt từng khoảnh khắc — đánh nó là đánh với chính quá khứ của bạn.', dEn: 'It devours moments; fighting it means fighting your own past.',
      castEvery: 3.4, hpM: 44, atkM: 1.95, affixes: ['thantoc', 'aoanh', 'hondon', 'phandon'], skills: SK.kim.concat([sk('Thần Vực Kích', 'Divine Realm Strike', 'hit', 4.4, 1.3)]),
      phases: [{ at: 0.75, vi: 'Thần uy giáng xuống', en: 'Divine pressure descends', env: { dot: 0.008 } }, { at: 0.5, vi: 'Thần thể hiện hình', en: 'The divine body manifests', power: { atk: 1.9, cast: 1.55 } }, { at: 0.25, vi: 'Tuyệt Kỹ', en: 'Ultimate', ult: sk('Thời Thần Phạt', 'Divine Judgement', 'ult', 7.5, 1.9, { unint: true }) }],
      reward: { perm: { hp: 0.25, atk: 0.25 }, stones: 70000 }, items: { vi: 'Thần Vực Tinh Hạch', en: 'Divine Realm Core' } },
    { id: 'tc_b6', tier: 'regional', region: 'tc_luanhoi', icon: '🎡', el: 'thuy', hVi: 'Thủy / Luân Hồi', hEn: 'Water / Rebirth', vi: 'Luân Hồi Chấp Pháp', en: 'Executor of the Wheel', dVi: 'Kẻ giữ luật của bánh xe luân hồi, không tha ai trốn khỏi vòng.', dEn: 'The keeper of the wheel\'s law, sparing none who flee the cycle.',
      castEvery: 3.4, hpM: 46, atkM: 1.99, affixes: ['batkhuat', 'hondon', 'kientri', 'trieuhoi'], skills: SK.thuy.concat([sk('Thần Vực Kích', 'Divine Realm Strike', 'hit', 4.4, 1.3)]),
      phases: [{ at: 0.75, vi: 'Thần uy giáng xuống', en: 'Divine pressure descends', env: { dot: 0.008 } }, { at: 0.5, vi: 'Thần thể hiện hình', en: 'The divine body manifests', power: { atk: 1.9, cast: 1.55 } }, { at: 0.25, vi: 'Tuyệt Kỹ', en: 'Ultimate', ult: sk('Luân Thần Phạt', 'Divine Judgement', 'ult', 7.6, 1.9, { unint: true }) }],
      reward: { perm: { hp: 0.26, atk: 0.26 }, stones: 75000 }, items: { vi: 'Thần Vực Tinh Hạch', en: 'Divine Realm Core' } },
    { id: 'tc_b7', tier: 'regional', region: 'tc_mothan', icon: '⚰', el: 'tho', hVi: 'Thổ / Tử', hEn: 'Earth / Death', vi: 'Táng Thần Quan', en: 'Undertaker of Gods', dVi: 'Người chôn cất các thần — và các thần sợ hắn.', dEn: 'The one who buries gods, and the gods fear him.',
      castEvery: 3.4, hpM: 41, atkM: 2.03, affixes: ['hutmau', 'thantoc', 'cuongbao', 'aoanh'], skills: SK.tho.concat([sk('Thần Vực Kích', 'Divine Realm Strike', 'hit', 4.4, 1.3)]),
      phases: [{ at: 0.75, vi: 'Thần uy giáng xuống', en: 'Divine pressure descends', env: { dot: 0.008 } }, { at: 0.5, vi: 'Thần thể hiện hình', en: 'The divine body manifests', power: { atk: 1.9, cast: 1.55 } }, { at: 0.25, vi: 'Tuyệt Kỹ', en: 'Ultimate', ult: sk('Táng Thần Phạt', 'Divine Judgement', 'ult', 7.7, 1.9, { unint: true }) }],
      reward: { perm: { hp: 0.27, atk: 0.27 }, stones: 80000 }, items: { vi: 'Thần Vực Tinh Hạch', en: 'Divine Realm Core' } },
    { id: 'tc_b8', tier: 'regional', region: 'tc_hukhong', icon: '👀', el: 'kim', hVi: 'Kim / Hư', hEn: 'Metal / Void', vi: 'Hư Không Nhãn Vương', en: 'Eye King of the Void', dVi: 'Một con mắt to bằng cung điện, nhìn thấu mọi chiêu thức.', dEn: 'An eye the size of a palace that sees through every technique.',
      castEvery: 3.4, hpM: 50, atkM: 2.07, affixes: ['aoanh', 'thantoc', 'hondon', 'phandon'], skills: SK.kim.concat([sk('Thần Vực Kích', 'Divine Realm Strike', 'hit', 4.4, 1.3)]),
      phases: [{ at: 0.75, vi: 'Thần uy giáng xuống', en: 'Divine pressure descends', env: { dot: 0.008 } }, { at: 0.5, vi: 'Thần thể hiện hình', en: 'The divine body manifests', power: { atk: 1.9, cast: 1.55 } }, { at: 0.25, vi: 'Tuyệt Kỹ', en: 'Ultimate', ult: sk('Hư Thần Phạt', 'Divine Judgement', 'ult', 7.8, 1.9, { unint: true }) }],
      reward: { perm: { hp: 0.28, atk: 0.28 }, stones: 85000 }, items: { vi: 'Thần Vực Tinh Hạch', en: 'Divine Realm Core' } },
    { id: 'tc_b9', tier: 'regional', region: 'tc_thandinh', icon: '🌞', el: 'hoa', hVi: 'Thần Đế', hEn: 'God-Emperor', vi: 'Thái Cổ Thần Đế Tàn Hồn', en: 'Remnant of the Ancient God-Emperor', dVi: 'Tàn hồn của vị đế cuối cùng thời các thần còn ngự trị.', dEn: 'The remnant soul of the last emperor from the age when gods still ruled.',
      castEvery: 3.4, hpM: 52, atkM: 2.2, affixes: ['cuongbao', 'batkhuat', 'hondon', 'kientri', 'thantoc'], skills: SK.hoa.concat([sk('Thần Vực Kích', 'Divine Realm Strike', 'hit', 4.4, 1.3)]),
      phases: [{ at: 0.75, vi: 'Thần uy giáng xuống', en: 'Divine pressure descends', env: { dot: 0.008 } }, { at: 0.5, vi: 'Thần thể hiện hình', en: 'The divine body manifests', power: { atk: 1.9, cast: 1.55 } }, { at: 0.25, vi: 'Tuyệt Kỹ', en: 'Ultimate', ult: sk('Thái Thần Phạt', 'Divine Judgement', 'ult', 7.9, 1.9, { unint: true }) }],
      reward: { perm: { hp: 0.29, atk: 0.29 }, stones: 90000 }, items: { vi: 'Thần Vực Tinh Hạch', en: 'Divine Realm Core' } },
  ];
  HV.BOSSES.push(...NEW);
  NEW.forEach((b) => (HV.Combat.BOSS[b.id] = b));
  // thưởng thêm: Hỗn Độn Thạch + Đế Hồn (đậm hơn Hồng Hoang)
  HV.KILL_HOOKS.push((s, kind, b) => {
    if (kind !== 'boss' || !b || !/^tc_b\d$/.test(b.id || '')) return;
    HV.Equip.addMat(s, 'hd', 2 + Math.floor(+b.id.slice(4) / 3)); HV.Equip.addMat(s, 'dh', 6);
  });

  /* ---------- cơ duyên ---------- */
  const o = (w, eff, vi, en) => ({ w, eff, vi, en });
  const ALL = REG.map((r) => r.id);
  HV.Events.register([
    { id: 'tc_thanhuyet', where: ALL, w: 6, kind: 'auto', vi: 'Thần huyết nhỏ giọt', en: 'Dripping God-Blood', dVi: 'Một giọt máu thần rơi từ trên cao.', dEn: 'A drop of divine blood falls from above.',
      out: [o(2, { tuvi: 300, mats: { hd: 1 } }, 'Luyện hóa giọt máu thần.', 'You refine the drop of god-blood.'), o(1, { perm: { hp: 0.04 } }, 'Huyết mạch được tôi luyện. Sinh lực +4%.', 'Your bloodline is tempered. HP +4%.')] },
    { id: 'tc_thanbia', where: ALL, w: 5, kind: 'choice', vi: 'Thần bia cổ', en: 'An Ancient God-Stele', dVi: 'Tấm bia khắc chữ của thời các thần.', dEn: 'A stele carved in the script of the gods.',
      ch: [{ vi: 'Giải mã', en: 'Decipher', out: [o(2, { sxp: 150, perm: { spi: 0.04 } }, 'Hiểu được vài chữ — thần thức +4%.', 'You understand a few words — spirit +4%.'), o(1, { injury: 200 }, 'Chữ thần thiêu đốt thần thức.', 'The divine script burns your mind.')] },
        { vi: 'Rập lại mang về', en: 'Take a rubbing', out: [o(1, { mats: { dh: 5 } }, 'Bản rập hóa thành Đế Hồn.', 'The rubbing turns into Emperor Souls.')] }] },
    { id: 'tc_thanthu', where: ALL, w: 4, kind: 'choice', vi: 'Ấu thú thần vực', en: 'A Divine Hatchling', dVi: 'Một con thú non của thần vực lạc mẹ.', dEn: 'A hatchling of the divine realm has lost its mother.',
      ch: [{ vi: 'Mang về nuôi', en: 'Take it in', out: [o(1, { egg: { n: 1, min: 3 } }, 'Bạn nhận một quả trứng quý.', 'You receive a precious egg.')] },
        { vi: 'Đưa về tổ', en: 'Return it', out: [o(1, { perm: { cult: 0.04 }, tukhiT: 900 }, 'Thần vực ghi nhận lòng tốt: tu luyện +4%, 15 phút Tụ Khí.', 'The realm remembers: cultivation +4%, 15 minutes of Qi Gathering.')] }] },
  ]);

  /* ---------- SVG bản đồ ---------- */
  function svg6(state, sel) {
    const M = HV.Map, en = HV.lang === 'en';
    let s = `<svg class="vnmap tc" viewBox="0 0 640 492" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="tcsky" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#2a2050"/><stop offset=".6" stop-color="#120c26"/><stop offset="1" stop-color="#05030c"/></radialGradient>
        <radialGradient id="tcglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient></defs>
      <rect width="640" height="492" fill="url(#tcsky)"/>
      ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 640}" cy="${(i * 53) % 492}" r="${i % 3 ? 0.8 : 1.4}" fill="#fff" opacity=".6"/>`).join('')}
      <path d="M60 470 C 120 360, 90 250, 170 170 S 320 40, 440 80 S 620 200, 590 320 S 420 480, 300 470" stroke="#b8a0ff" stroke-width="2" fill="none" stroke-dasharray="3 6" opacity=".55"/>
      <circle cx="320" cy="260" r="70" fill="url(#tcglow)"/>
      <circle cx="320" cy="260" r="40" fill="none" stroke="#ffe9a0" stroke-width="1.2" opacity=".6"/>
      <circle cx="560" cy="280" r="34" fill="none" stroke="#8ab0ff" stroke-width="3" opacity=".5" stroke-dasharray="10 6"/>
      <path d="M250 120 L 250 40" stroke="#5a8a4a" stroke-width="6" opacity=".7"/>
      <path d="M340 70 C 380 40, 420 100, 400 120 S 340 110, 340 70 Z" fill="#7a1a24" opacity=".6"/>
      <text x="16" y="24" class="isl">${en ? 'ANCIENT DIVINE REALM' : 'THÁI CỔ THẦN VỰC'}</text>`;
    REG.forEach((r) => {
      const [x, y] = r.pos;
      const open = M.regionOpen(state, r), isCur = state.loc === r.id, isSel = sel === r.id;
      s += `<g class="rg ${open ? 'open' : 'lock'} ${isCur ? 'cur' : ''} ${isSel ? 'sel' : ''}" data-region="${r.id}">
        <circle cx="${x}" cy="${y}" r="16" fill="transparent"/>${isCur ? `<circle cx="${x}" cy="${y}" r="13" class="pulse"/>` : ''}
        <circle cx="${x}" cy="${y}" r="8" class="dot"/>
        <text x="${x + r.lbl[0]}" y="${y + r.lbl[1]}" text-anchor="middle" class="lb">${open ? (en ? r.shortEn : r.short) : '???'}</text></g>`;
    });
    return s + '</svg>';
  }
  HV.Map.svg6 = svg6;
  const open = (s) => HV.Core.realmOf(s.maxLevel || s.level) >= R0;
  HV.MAPS.push({ id: 6, icon: '🌌', vi: 'Thái Cổ', en: 'Ancient Realm', open, realm: R0, svg: (s, sel) => HV.Map.svg6(s, sel), def: 'tc_thanhmon' });
  HV.ThaiCo = { REG, BOSSES: NEW, open };
})(typeof window !== 'undefined' ? window : globalThis);
