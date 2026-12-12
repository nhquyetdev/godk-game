/* ============================================================
 * HUYỀN VIỆT — CƠ DUYÊN (sự kiện ngẫu nhiên)
 * - Tự xuất hiện khi tu luyện (mỗi ~1–2 phút), hoặc bấm "Thám Hiểm".
 * - auto: tự giải quyết. choice: người chơi chọn.
 * - where: 'any' | [regionId...] | 'spot:<id>'.  minRealm: cảnh giới tối thiểu.
 *
 * Hiệu ứng (eff):
 *   tuvi: N   → +N giây tu vi            stones: N → +N giây linh thạch
 *   loseT: f  → mất f×tu vi hiện tại     loseS: f  → mất f×linh thạch
 *   pill: {id: n}                        buff: N   → tu luyện ×1.5 trong N giây
 *   injury: N → thụ thương N giây        sxp: N    → +N kinh nghiệm mọi công pháp class hiện tại
 *   perm: {hp|atk|def|spd|spi|cult|bt: x} → cơ duyên vĩnh viễn (mất khi trùng sinh)
 * Lựa chọn có thể có cost: { stones: N giây }.
 * v2.2.9:
 *   tuvi N    → ít nhất N/900 một cấp (để cuối game vẫn có ý nghĩa), đầu game vẫn là N giây tu luyện
 *   mats: {tt|th|dh|hd|yd: n}   egg: {n, min}   kb: tỉ lệ Kỳ Bảo   dqP: +x Đạo Quả hiện có   tukhiT: +N giây Tụ Khí
 *   maxRealm  → sự kiện chỉ xuất hiện tới cảnh giới này (sự kiện "nhỏ" nhường chỗ cho sự kiện mới khi mạnh lên)
 *   special   → Đại Cơ Duyên: hiếm; chắc chắn gặp ở lần Thám Hiểm thứ 10 liên tiếp không gặp
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;
  const o = (w, eff, vi, en) => ({ w, eff, vi, en });

  HV.EVENTS = [
    /* ======== Chung ======== */
    { id: 'tide', where: 'any', maxRealm: 34, w: 10, kind: 'auto', vi: 'Linh khí triều dâng', en: 'Spirit Qi Tide',
      dVi: 'Linh khí trời đất bỗng dâng trào quanh nơi bạn ngồi thiền.', dEn: 'The qi of heaven and earth suddenly surges around you.',
      out: [o(1, { tuvi: 60 }, 'Bạn hấp thu trọn vẹn.', 'You absorb it all.')] },
    { id: 'vein', where: 'any', maxRealm: 34, w: 8, kind: 'auto', vi: 'Mạch linh thạch nhỏ', en: 'Small Spirit Stone Vein',
      dVi: 'Dưới chân lộ ra một mạch linh thạch.', dEn: 'A vein of spirit stones is exposed beneath your feet.',
      out: [o(1, { stones: 120 }, 'Bạn đào được kha khá linh thạch.', 'You dig out a good haul.')] },
    { id: 'rain', where: 'any', w: 6, kind: 'auto', vi: 'Linh vũ', en: 'Spirit Rain',
      dVi: 'Mưa linh vũ rơi, kinh mạch thông suốt lạ thường.', dEn: 'Spirit rain falls and your meridians flow unusually freely.',
      out: [o(1, { buff: 120 }, 'Tu luyện ×1.5 trong 2 phút.', 'Cultivation ×1.5 for 2 minutes.')] },
    { id: 'moon', where: 'any', w: 6, kind: 'auto', vi: 'Ngộ đạo dưới trăng', en: 'Moonlit Insight',
      dVi: 'Ánh trăng chiếu xuống, bạn chợt hiểu thêm công pháp.', dEn: 'Under the moonlight, your art suddenly becomes clearer.',
      out: [o(1, { sxp: 25 }, 'Công pháp tinh tiến.', 'Your arts improve.')] },
    { id: 'peer', where: 'any', maxRealm: 34, w: 5, kind: 'auto', vi: 'Đạo hữu luận đạo', en: 'Dao Discussion',
      dVi: 'Một tán tu ghé qua, hai người luận đạo suốt đêm.', dEn: 'A wandering cultivator stops by; you debate the Dao all night.',
      out: [o(2, { sxp: 15, tuvi: 30 }, 'Đôi bên cùng tiến bộ.', 'Both of you improve.'), o(1, { sxp: 40 }, 'Một câu nói của hắn khai mở cho bạn.', 'One of his words opens your mind.')] },
    { id: 'demon', where: 'any', minRealm: 3, w: 4, kind: 'auto', vi: 'Tâm ma quấy nhiễu', en: 'Heart Demon Stirs',
      dVi: 'Tạp niệm nổi lên giữa lúc tu luyện.', dEn: 'Stray thoughts rise in the middle of cultivation.',
      out: [o(2, { loseT: 0.1 }, 'Chân khí rối loạn, tổn thất chút tu vi.', 'Your qi is disturbed; you lose some cultivation.'), o(1, { sxp: 20 }, 'Bạn trấn áp được tâm ma, đạo tâm càng vững.', 'You suppress it and your Dao heart grows firmer.')] },
    { id: 'merchant', where: 'any', maxRealm: 34, w: 6, kind: 'choice', vi: 'Tán tu bán đan', en: 'Wandering Pill Seller',
      dVi: 'Một lão tán tu mời bạn mua Tụ Khí Đan giá rẻ.', dEn: 'An old wanderer offers you cheap Qi Gathering Pills.',
      ch: [
        { vi: 'Mua 2 viên', en: 'Buy 2', cost: { stones: 90 }, out: [o(4, { pill: { tukhi: 2 } }, 'Đan thật, giá hời!', 'Real pills, great deal!'), o(1, {}, 'Đan giả… bị lừa rồi.', 'Fake pills… you were scammed.')] },
        { vi: 'Bỏ đi', en: 'Walk away', out: [o(1, {}, 'Bạn tiếp tục tu luyện.', 'You return to cultivation.')] },
      ] },
    { id: 'beast', where: 'any', maxRealm: 34, w: 7, kind: 'choice', vi: 'Yêu thú tập kích', en: 'Demon Beast Attack',
      dVi: 'Một con yêu thú lao ra từ bụi rậm!', dEn: 'A demon beast bursts out of the bushes!',
      ch: [
        { vi: 'Chiến đấu', en: 'Fight', out: [o(3, { stones: 200, sxp: 15 }, 'Bạn hạ được yêu thú, thu yêu đan.', 'You slay it and take its core.'), o(2, { injury: 60 }, 'Yêu thú quá mạnh, bạn bị thương.', 'It is too strong; you are wounded.')] },
        { vi: 'Bỏ chạy', en: 'Flee', out: [o(1, { loseS: 0.05 }, 'Chạy thoát nhưng đánh rơi ít linh thạch.', 'You escape but drop some stones.')] },
      ] },
    { id: 'elder', where: 'any', w: 3, kind: 'choice', vi: 'Lão giả bí ẩn', en: 'Mysterious Elder',
      dVi: 'Một lão giả tóc bạc nhìn bạn chăm chú: "Căn cốt không tệ."', dEn: 'A white-haired elder studies you: "Not bad bones."',
      ch: [
        { vi: 'Cúi đầu bái kiến', en: 'Bow respectfully', out: [o(2, { perm: { cult: 0.03 } }, 'Lão chỉ điểm một câu. Tu luyện vĩnh viễn +3%.', 'He gives you one pointer. Cultivation permanently +3%.'), o(1, { tuvi: 120 }, 'Lão truyền cho bạn một luồng chân khí.', 'He passes you a stream of true qi.')] },
        { vi: 'Lờ đi', en: 'Ignore him', out: [o(1, {}, 'Lão cười rồi biến mất như khói.', 'He laughs and vanishes like smoke.')] },
      ] },
    { id: 'treasure', where: 'any', minRealm: 5, w: 4, kind: 'choice', vi: 'Thiên tài địa bảo xuất thế', en: 'Heavenly Treasure Appears',
      dVi: 'Bảo quang phóng lên trời, nhiều tu sĩ đang kéo tới tranh đoạt.', dEn: 'Treasure light pierces the sky and cultivators rush to claim it.',
      ch: [
        { vi: 'Tranh đoạt', en: 'Contest it', out: [o(1, { pill: { phacanh: 1 }, stones: 240 }, 'Bạn đoạt được bảo vật!', 'You seize the treasure!'), o(1, { injury: 120, loseS: 0.05 }, 'Bị vây công, trọng thương rút lui.', 'You are ganged up on and retreat wounded.')] },
        { vi: 'Đứng xem', en: 'Watch', out: [o(1, { sxp: 10 }, 'Xem cao thủ giao chiến, học được đôi chút.', 'Watching the experts fight teaches you a little.')] },
      ] },

    /* ======== Đồng Bằng Bắc Bộ ======== */
    { id: 'hongbang', where: ['bacbo'], w: 8, kind: 'choice', vi: 'Hồng Bàng di tích', en: 'Hồng Bàng Ruins',
      dVi: 'Nước sông rút, lộ ra bậc đá khắc hoa văn thời Hồng Bàng.', dEn: 'The river recedes, revealing stone steps carved in the Hồng Bàng era.',
      ch: [
        { vi: 'Thám hiểm di tích', en: 'Explore the ruins', out: [o(2, { perm: { hp: 0.02, atk: 0.02, def: 0.02 } }, 'Bạn lĩnh ngộ được bích họa cổ. Chỉ số vĩnh viễn +2%.', 'You comprehend the ancient murals. Stats permanently +2%.'), o(2, { stones: 180 }, 'Tìm được đồ tế lễ bằng đồng.', 'You find bronze ritual items.'), o(1, { injury: 45 }, 'Cơ quan cổ kích hoạt!', 'An ancient trap triggers!')] },
        { vi: 'Bỏ qua', en: 'Leave it', out: [o(1, {}, 'Nước dâng lên che lấp di tích.', 'The water rises and covers the ruins again.')] },
      ] },
    { id: 'drum', where: ['bacbo', 'thanhnghe'], w: 7, kind: 'auto', vi: 'Trống đồng vang', en: 'Bronze Drum Echo',
      dVi: 'Từ lòng đất vọng lên tiếng trống đồng Đông Sơn.', dEn: 'The sound of a Đông Sơn bronze drum echoes from underground.',
      out: [o(1, { sxp: 20, buff: 60 }, 'Tâm thần chấn động, tu luyện tăng tốc.', 'Your spirit stirs; cultivation speeds up.')] },
    { id: 'dragonvein', where: ['bacbo'], w: 6, kind: 'auto', vi: 'Long mạch rung động', en: 'Dragon Vein Tremor',
      dVi: 'Long mạch cổ dưới đồng bằng khẽ cựa mình.', dEn: 'The ancient dragon vein beneath the delta stirs.',
      out: [o(1, { tuvi: 90 }, 'Long khí tràn vào kinh mạch.', 'Dragon qi floods your meridians.')] },

    /* ======== Hà Nội – Cổ Loa ======== */
    { id: 'crossbow', where: ['coloa'], w: 6, kind: 'choice', vi: 'Mảnh Nỏ Thần', en: 'Divine Crossbow Fragment',
      dVi: 'Trong hào thành xoắn ốc Cổ Loa, bạn nhặt được mảnh lẫy nỏ phát sáng.', dEn: 'In the spiral moat of Cổ Loa you find a glowing crossbow trigger.',
      ch: [
        { vi: 'Nghiên cứu', en: 'Study it', out: [o(3, { perm: { atk: 0.04 } }, 'Lĩnh ngộ đạo nỏ. Công kích vĩnh viễn +4%.', 'You grasp the way of the crossbow. Attack permanently +4%.'), o(1, { injury: 40 }, 'Lẫy nỏ bật ngược, bạn bị thương.', 'It snaps back and wounds you.')] },
        { vi: 'Bán cho thương nhân', en: 'Sell it', out: [o(1, { stones: 260 }, 'Bán được giá cao.', 'It sells for a high price.')] },
      ] },
    { id: 'spiral', where: ['coloa'], w: 6, kind: 'auto', vi: 'Thành xoắn ốc', en: 'Spiral Citadel',
      dVi: 'Bạn lạc trong trận pháp của thành Cổ Loa.', dEn: 'You get lost in the formation of the Cổ Loa citadel.',
      out: [o(2, { tuvi: 80 }, 'Đi hết trận pháp, ngộ ra đạo trận.', 'You walk the whole formation and grasp its Dao.'), o(1, { loseT: 0.05 }, 'Lạc mất nửa ngày, chân khí hao tổn.', 'You lose half a day and some qi.')] },
    { id: 'kimquy', where: 'spot:hoankiem', w: 6, kind: 'auto', vi: 'Kim Quy hiện thân', en: 'The Golden Turtle Appears',
      dVi: 'Mặt hồ gợn sóng, Kim Quy nổi lên nhìn bạn.', dEn: 'The lake ripples and the Golden Turtle surfaces to look at you.',
      out: [o(2, { pill: { phacanh: 1 } }, 'Kim Quy nhả ra một viên đan.', 'The Turtle offers you a pill.'), o(1, { perm: { atk: 0.05, def: 0.05 } }, 'Kim Quy ban kiếm ý. Công & thủ vĩnh viễn +5%.', 'The Turtle grants sword intent. Attack & defense permanently +5%.')] },
    { id: 'sword', where: 'spot:hoankiem', w: 4, kind: 'choice', vi: 'Kiếm quang dưới hồ', en: 'Sword Light Under the Lake',
      dVi: 'Một luồng kiếm quang ẩn hiện dưới đáy hồ.', dEn: 'A sword glow flickers at the bottom of the lake.',
      ch: [
        { vi: 'Lặn xuống', en: 'Dive in', out: [o(1, { sxp: 60 }, 'Cảm ngộ kiếm ý, công pháp đại tiến.', 'You sense the sword intent; your arts surge.'), o(1, { injury: 50 }, 'Kiếm khí phản kích!', 'The sword qi strikes back!')] },
        { vi: 'Thắp hương', en: 'Light incense', out: [o(1, { buff: 180 }, 'Lòng thành được đáp lại. Tu luyện ×1.5 trong 3 phút.', 'Your sincerity is answered. Cultivation ×1.5 for 3 minutes.')] },
      ] },

    /* ======== Đông Bắc ======== */
    { id: 'herb', where: ['dongbac', 'truongson'], w: 8, kind: 'auto', vi: 'Mộc linh dược', en: 'Wood Spirit Herb',
      dVi: 'Trong rừng thiêng mọc một gốc linh dược.', dEn: 'A spirit herb grows in the sacred forest.',
      out: [o(2, { pill: { hoithuong: 1 } }, 'Luyện thành Hồi Thương Đan.', 'You refine it into a Wound-Mending Pill.'), o(1, { pill: { tukhi: 1 } }, 'Luyện thành Tụ Khí Đan.', 'You refine it into a Qi Gathering Pill.')] },
    { id: 'oldbeast', where: ['dongbac'], w: 6, kind: 'choice', vi: 'Cổ thú rừng thiêng', en: 'Ancient Forest Beast',
      dVi: 'Một con cổ thú ngàn năm chắn đường, trên sừng mọc linh chi.', dEn: 'A thousand-year beast blocks your path, lingzhi growing on its horns.',
      ch: [
        { vi: 'Khiêu chiến', en: 'Challenge it', out: [o(2, { stones: 300, perm: { hp: 0.03 } }, 'Thắng! Ăn linh chi, sinh lực vĩnh viễn +3%.', 'Victory! The lingzhi gives permanent +3% HP.'), o(2, { injury: 90 }, 'Cổ thú húc bay bạn.', 'The beast sends you flying.')] },
        { vi: 'Lặng lẽ lùi lại', en: 'Back away quietly', out: [o(1, { sxp: 10 }, 'Quan sát cổ thú, học được cách ẩn khí.', 'Watching it teaches you to hide your qi.')] },
      ] },
    { id: 'karst', where: ['dongbac'], w: 6, kind: 'auto', vi: 'Hang đá vôi', en: 'Karst Cave',
      dVi: 'Thạch nhũ trong hang nhỏ giọt linh dịch.', dEn: 'Stalactites in the cave drip spirit fluid.',
      out: [o(1, { tuvi: 100 }, 'Uống linh dịch, tu vi tăng.', 'You drink it and your cultivation grows.')] },
    { id: 'zen', where: 'spot:yentu', w: 8, kind: 'auto', vi: 'Thiền định ngộ đạo', en: 'Zen Awakening',
      dVi: 'Tiếng chuông chùa Đồng vang trên đỉnh Yên Tử.', dEn: 'The bell of the Bronze Pagoda rings atop Yên Tử.',
      out: [o(2, { sxp: 50 }, 'Tâm như mặt nước. Công pháp đại tiến.', 'Your heart is still as water. Your arts surge.'), o(1, { perm: { spi: 0.04, bt: 0.02 } }, 'Đốn ngộ! Thần thức +4%, đột phá +2% vĩnh viễn.', 'Sudden awakening! Spirit +4%, breakthrough +2% permanently.')] },

    /* ======== Thanh Hóa – Nghệ An ======== */
    { id: 'bloodline', where: ['thanhnghe'], w: 6, kind: 'auto', vi: 'Huyết mạch Lạc Việt thức tỉnh', en: 'Lạc Việt Bloodline Awakens',
      dVi: 'Trên đất tổ, dòng máu Lạc Việt trong người bạn sôi trào.', dEn: 'On ancestral land, the Lạc Việt blood in you boils.',
      out: [o(1, { perm: { hp: 0.03, cult: 0.02 } }, 'Sinh lực +3%, tu luyện +2% vĩnh viễn.', 'HP +3%, cultivation +2% permanently.')] },
    { id: 'ritual', where: ['thanhnghe'], w: 6, kind: 'choice', vi: 'Lễ tế đất tổ', en: 'Ancestral Rite',
      dVi: 'Dân làng mời bạn dâng lễ ở đền thờ tổ tiên.', dEn: 'Villagers invite you to make an offering at the ancestral temple.',
      ch: [
        { vi: 'Dâng linh thạch', en: 'Offer spirit stones', cost: { stones: 100 }, out: [o(1, { buff: 300 }, 'Tổ tiên phù hộ. Tu luyện ×1.5 trong 5 phút.', 'The ancestors bless you. Cultivation ×1.5 for 5 minutes.')] },
        { vi: 'Thắp hương', en: 'Light incense', out: [o(1, { buff: 60 }, 'Lòng thành được đáp lại.', 'Your sincerity is answered.')] },
      ] },

    /* ======== Tây Bắc ======== */
    { id: 'earthstone', where: ['taybac'], w: 8, kind: 'auto', vi: 'Thổ linh thạch mạch', en: 'Earth Spirit Stone Vein',
      dVi: 'Vách núi nứt ra, lộ mạch thổ linh thạch.', dEn: 'A cliff cracks open, revealing an earth spirit stone vein.',
      out: [o(1, { stones: 300 }, 'Thu hoạch lớn!', 'A big haul!')] },
    { id: 'sontinh', where: ['taybac'], w: 5, kind: 'choice', vi: 'Sơn Tinh di ảnh', en: "Sơn Tinh's Shadow",
      dVi: 'Bóng dáng Sơn Tinh hiện trên mây: "Ngươi dám thử sức với núi?"', dEn: 'Sơn Tinh appears in the clouds: "Dare you test yourself against the mountain?"',
      ch: [
        { vi: 'Nhận thử thách', en: 'Accept', out: [o(3, { perm: { hp: 0.05, def: 0.05 } }, 'Vác núi trăm dặm. Sinh lực & phòng ngự +5% vĩnh viễn.', 'You carry a mountain for a hundred leagues. HP & defense +5% permanently.'), o(2, { injury: 120 }, 'Núi đè lên người, trọng thương.', 'The mountain crushes you; badly wounded.')] },
        { vi: 'Khấu đầu', en: 'Kowtow', out: [o(1, { sxp: 20 }, 'Sơn Tinh gật đầu rồi tan vào mây.', 'Sơn Tinh nods and fades into the clouds.')] },
      ] },
    { id: 'heavenly', where: 'spot:fansipan', w: 8, kind: 'auto', vi: 'Cảm ngộ thiên đạo', en: 'Glimpse of the Heavenly Dao',
      dVi: 'Trên đỉnh Fansipan, thiên môn như mở ra trước mắt.', dEn: 'Atop Fansipan the Heavenly Gate seems to open before you.',
      out: [o(2, { tuvi: 200, sxp: 40 }, 'Thiên đạo chiếu rọi, tu vi tăng vọt.', 'The Dao shines on you; cultivation soars.'), o(1, { perm: { bt: 0.03 } }, 'Thấu hiểu quy luật. Đột phá +3% vĩnh viễn.', 'You understand the laws. Breakthrough +3% permanently.')] },

    /* ======== Trường Sơn ======== */
    { id: 'guide', where: ['truongson', 'taynguyen'], w: 7, kind: 'auto', vi: 'Linh thú dẫn đường', en: 'Spirit Beast Guide',
      dVi: 'Một con linh thú nhỏ dẫn bạn tới khe núi bí mật.', dEn: 'A small spirit beast leads you to a hidden ravine.',
      out: [o(1, { stones: 240, tuvi: 60 }, 'Khe núi đầy linh thạch.', 'The ravine is full of spirit stones.')] },
    { id: 'oldherb', where: ['truongson'], w: 6, kind: 'choice', vi: 'Cổ dược ngàn năm', en: 'Thousand-Year Herb',
      dVi: 'Một gốc cổ dược tỏa hương nồng, nhưng dược tính khó lường.', dEn: 'An ancient herb gives off a strong scent, but its potency is unpredictable.',
      ch: [
        { vi: 'Ăn ngay', en: 'Eat it now', out: [o(7, { tuvi: 300 }, 'Dược lực bùng nổ, tu vi tăng mạnh!', 'The power explodes; huge cultivation gain!'), o(3, { injury: 90 }, 'Dược tính quá mạnh, kinh mạch bị tổn thương.', 'Too potent; your meridians are damaged.')] },
        { vi: 'Đem bán', en: 'Sell it', out: [o(1, { stones: 300 }, 'Được giá cao.', 'It fetches a high price.')] },
      ] },
    { id: 'relic', where: 'spot:phongnha', w: 8, kind: 'choice', vi: 'Di tích tiền sử', en: 'Prehistoric Relic',
      dVi: 'Sâu trong Địa Uyên, một cánh cửa đá khắc ký tự lạ.', dEn: 'Deep in the Earth Abyss stands a stone door carved with strange glyphs.',
      ch: [
        { vi: 'Mở cửa', en: 'Open it', out: [o(2, { perm: { cult: 0.04, spi: 0.03 } }, 'Truyền thừa tiền sử! Tu luyện +4%, thần thức +3% vĩnh viễn.', 'A prehistoric legacy! Cultivation +4%, spirit +3% permanently.'), o(2, { stones: 400 }, 'Kho báu cổ đại.', 'An ancient treasury.'), o(1, { injury: 120 }, 'Thủ vệ cổ thức tỉnh!', 'An ancient guardian awakens!')] },
        { vi: 'Ghi chép ký tự', en: 'Copy the glyphs', out: [o(1, { sxp: 35 }, 'Nghiền ngẫm ký tự, công pháp tiến bộ.', 'Studying the glyphs improves your arts.')] },
      ] },

    /* ======== Tây Nguyên ======== */
    { id: 'fireline', where: ['taynguyen'], w: 7, kind: 'auto', vi: 'Hỏa linh mạch', en: 'Fire Ley Line',
      dVi: 'Đất đỏ bazan nóng rực, hỏa linh mạch phun trào.', dEn: 'The red basalt soil burns as a fire ley line erupts.',
      out: [o(1, { buff: 240, perm: { atk: 0.02 } }, 'Tu luyện ×1.5 trong 4 phút, công kích +2% vĩnh viễn.', 'Cultivation ×1.5 for 4 minutes, attack +2% permanently.')] },
    { id: 'gong', where: ['taynguyen'], w: 6, kind: 'auto', vi: 'Lễ hội cồng chiêng', en: 'Gong Festival',
      dVi: 'Tiếng cồng chiêng vang khắp đại ngàn, linh hồn rung động.', dEn: 'Gongs echo across the great forest and your soul resonates.',
      out: [o(1, { sxp: 40, tuvi: 60 }, 'Công pháp hòa nhịp thiên địa.', 'Your arts fall into rhythm with the world.')] },
    { id: 'ancienttree', where: ['taynguyen'], w: 5, kind: 'choice', vi: 'Cổ mộc ngàn năm', en: 'Ancient Tree',
      dVi: 'Cây cổ thụ có linh trí, hỏi bạn muốn gì.', dEn: 'A sentient ancient tree asks what you seek.',
      ch: [
        { vi: 'Xin sinh khí', en: 'Ask for vitality', out: [o(1, { perm: { hp: 0.05 } }, 'Sinh lực +5% vĩnh viễn.', 'HP +5% permanently.')] },
        { vi: 'Xin trí tuệ', en: 'Ask for wisdom', out: [o(1, { sxp: 60 }, 'Công pháp đại tiến.', 'Your arts surge.')] },
      ] },

    /* ======== Nam Trung Bộ ======== */
    { id: 'dunefire', where: ['namtrung'], w: 7, kind: 'auto', vi: 'Cát bay linh hỏa', en: 'Spirit Fire Dunes',
      dVi: 'Đồi cát đỏ bốc lên ngọn lửa linh.', dEn: 'Spirit flames rise from the red sand dunes.',
      out: [o(1, { perm: { atk: 0.03 }, stones: 200 }, 'Thu được hỏa linh vật. Công kích +3% vĩnh viễn.', 'You collect a fire treasure. Attack +3% permanently.')] },
    { id: 'tower', where: ['namtrung'], w: 6, kind: 'choice', vi: 'Tháp cổ', en: 'Ancient Tower',
      dVi: 'Một ngọn tháp gạch đỏ cổ xưa tỏa ra cấm chế.', dEn: 'An ancient red-brick tower radiates a seal.',
      ch: [
        { vi: 'Phá cấm chế', en: 'Break the seal', out: [o(1, { pill: { phacanh: 1 }, tuvi: 150 }, 'Tìm được đan dược cất giữ trong tháp.', 'You find pills stored in the tower.'), o(1, { injury: 90 }, 'Cấm chế phản phệ.', 'The seal backlashes.')] },
        { vi: 'Ngồi thiền bên tháp', en: 'Meditate beside it', out: [o(1, { buff: 180 }, 'Tu luyện ×1.5 trong 3 phút.', 'Cultivation ×1.5 for 3 minutes.')] },
      ] },
    { id: 'pearl', where: ['namtrung', 'biendong'], w: 6, kind: 'auto', vi: 'Linh châu dạt bờ', en: 'Spirit Pearl Ashore',
      dVi: 'Sóng đánh dạt vào bờ một viên thủy linh châu.', dEn: 'Waves wash a water spirit pearl ashore.',
      out: [o(1, { stones: 350 }, 'Bán được rất nhiều linh thạch.', 'It sells for many spirit stones.')] },

    /* ======== Cửu Long ======== */
    { id: 'waterstone', where: ['cuulong'], w: 8, kind: 'auto', vi: 'Thủy linh thạch', en: 'Water Spirit Stones',
      dVi: 'Phù sa chín nhánh sông bồi tụ thủy linh thạch.', dEn: 'Silt from nine rivers deposits water spirit stones.',
      out: [o(1, { stones: 400 }, 'Đầy thuyền linh thạch.', 'A boatload of spirit stones.')] },
    { id: 'floating', where: ['cuulong'], w: 6, kind: 'choice', vi: 'Chợ nổi tán tu', en: 'Floating Cultivator Market',
      dVi: 'Một khu chợ nổi chỉ họp lúc rạng đông.', dEn: 'A floating market that opens only at dawn.',
      ch: [
        { vi: 'Mua Phá Cảnh Đan', en: 'Buy a Realm-Breaking Pill', cost: { stones: 150 }, out: [o(1, { pill: { phacanh: 1 } }, 'Giao dịch thành công.', 'Deal done.')] },
        { vi: 'Mua 3 Hồi Thương Đan', en: 'Buy 3 Wound-Mending Pills', cost: { stones: 60 }, out: [o(1, { pill: { hoithuong: 3 } }, 'Giao dịch thành công.', 'Deal done.')] },
        { vi: 'Đi dạo', en: 'Just browse', out: [o(1, {}, 'Chợ tan theo sương sớm.', 'The market fades with the morning mist.')] },
      ] },
    { id: 'dragonclan', where: 'spot:cuulongthuy', w: 7, kind: 'choice', vi: 'Long tộc thử thách', en: "Dragon Clan's Trial",
      dVi: 'Chín con rồng nước trồi lên: "Kẻ ngoại tộc, chứng minh bản thân!"', dEn: 'Nine water dragons rise: "Outsider, prove yourself!"',
      ch: [
        { vi: 'Nhận thử thách', en: 'Accept', out: [o(3, { perm: { cult: 0.05, hp: 0.04 } }, 'Được Long tộc công nhận! Tu luyện +5%, sinh lực +4% vĩnh viễn.', 'Recognised by the Dragon Clan! Cultivation +5%, HP +4% permanently.'), o(2, { injury: 150 }, 'Bị cuốn vào xoáy nước.', 'You are dragged into a whirlpool.')] },
        { vi: 'Dâng lễ vật', en: 'Present gifts', cost: { stones: 200 }, out: [o(1, { buff: 600 }, 'Long tộc ban phúc. Tu luyện ×1.5 trong 10 phút.', 'The Dragon Clan blesses you. Cultivation ×1.5 for 10 minutes.')] },
      ] },

    /* ======== Biển Đông ======== */
    { id: 'palace', where: ['biendong'], w: 6, kind: 'choice', vi: 'Long Cung mở cửa', en: 'The Dragon Palace Opens',
      dVi: 'Biển rẽ đôi, cổng Long Cung hiện ra dưới đáy biển.', dEn: 'The sea parts and the gate of the Dragon Palace appears.',
      ch: [
        { vi: 'Tiến vào', en: 'Enter', out: [o(2, { perm: { hp: 0.04, atk: 0.04, def: 0.04, spi: 0.04 } }, 'Lạc Long Quân để lại truyền thừa! Mọi chỉ số +4% vĩnh viễn.', 'Lạc Long Quân left you a legacy! All stats +4% permanently.'), o(1, { injury: 180 }, 'Hải tộc canh cổng tấn công.', 'The Sea Clan gate guards attack.')] },
        { vi: 'Bái lạy từ xa', en: 'Bow from afar', out: [o(1, { sxp: 40 }, 'Long khí hộ thể.', 'Dragon qi protects you.')] },
      ] },
    { id: 'seatrade', where: ['biendong'], w: 7, kind: 'auto', vi: 'Hải tộc giao thương', en: 'Sea Clan Trade',
      dVi: 'Thương thuyền Hải tộc ghé qua đảo.', dEn: 'A Sea Clan trade ship stops at the island.',
      out: [o(1, { stones: 500 }, 'Đổi được nhiều linh thạch.', 'You trade for many spirit stones.')] },
    { id: 'storm', where: ['biendong', 'namtrung'], w: 4, kind: 'choice', vi: 'Bão biển', en: 'Sea Storm',
      dVi: 'Bão lớn ập tới, sấm sét đầy trời.', dEn: 'A great storm hits; the sky is full of lightning.',
      ch: [
        { vi: 'Hấp thu lôi điện', en: 'Absorb the lightning', out: [o(1, { perm: { def: 0.03 }, tuvi: 150 }, 'Thân thể được tôi luyện. Phòng ngự +3% vĩnh viễn.', 'Your body is tempered. Defense +3% permanently.'), o(1, { injury: 100 }, 'Bị sét đánh trúng.', 'You are struck by lightning.')] },
        { vi: 'Tìm chỗ trú', en: 'Take shelter', out: [o(1, { loseS: 0.03 }, 'Bão cuốn mất ít đồ đạc.', 'The storm carries off some belongings.')] },
      ] },
  ];

  /* ---------------- engine ---------------- */
  const EV_BY_ID = {};
  HV.EVENTS.forEach((e) => (EV_BY_ID[e.id] = e));
  const realmNow = (s) => C.realmOf(s.level);

  function eligible(state, e) {
    if ((e.minRealm || 0) > realmNow(state)) return false;
    if (e.maxRealm != null && realmNow(state) > e.maxRealm) return false;
    if (e.where === 'any') return true;
    if (typeof e.where === 'string' && e.where.startsWith('spot:')) return state.spot === e.where.slice(5);
    return e.where.includes(state.loc);
  }
  function pick(state, opt) {
    opt = opt || {};
    let list = HV.EVENTS.filter((e) => eligible(state, e));
    if (opt.special) { const sp = list.filter((e) => e.special); if (sp.length) list = sp; }
    // sự kiện địa phương được ưu tiên ×1.5 (v2.2.9: trước ×2, lấn át sự kiện theo giai đoạn)
    const wt = (e) => e.w * (e.where === 'any' ? 1 : 1.5) * (opt.explore && e.kind === 'choice' ? 1.5 : 1); // Thám Hiểm: nhiều lựa chọn hơn
    let x = Math.random() * list.reduce((s, e) => s + wt(e), 0);
    for (const e of list) { x -= wt(e); if (x <= 0) return e; }
    return list[0];
  }
  function roll(outs) {
    let x = Math.random() * outs.reduce((s, q) => s + q.w, 0);
    for (let i = 0; i < outs.length; i++) { x -= outs[i].w; if (x <= 0) return i; }
    return outs.length - 1;
  }

  function costOf(state, cost) { return cost && cost.stones ? Math.ceil(C.stoneRate(state) * cost.stones) : 0; }
  function canPay(state, ch) { return state.stones >= costOf(state, ch.cost); }

  // áp dụng hiệu ứng, trả về danh sách dòng mô tả
  function apply(state, eff) {
    const r = [];
    const rate = C.cultRate(state), srate = C.stoneRate(state);
    if (eff.tuvi) { const g = Math.max(rate * eff.tuvi, (C.tuviNeed(state.level) * eff.tuvi) / 900); C.addTuvi(state, g); r.push({ k: 'tuvi', v: g }); }
    if (eff.stones) { const g = srate * eff.stones; state.stones += g; r.push({ k: 'stones', v: g }); }
    if (eff.loseT) { const g = state.tuvi * eff.loseT; state.tuvi -= g; r.push({ k: 'loseT', v: g }); }
    if (eff.loseS) { const g = state.stones * eff.loseS; state.stones -= g; r.push({ k: 'loseS', v: g }); }
    if (eff.pill) for (const id in eff.pill) {
      const max = HV.PILLS[id].max || Infinity;
      const n = Math.min(eff.pill[id], max - state.pills[id]);
      if (n > 0) { state.pills[id] += n; r.push({ k: 'pill', id, v: n }); }
    }
    if (eff.buff) { state.buff.cd = (state.buff.cd || 0) + eff.buff; r.push({ k: 'buff', v: eff.buff }); }
    if (eff.injury) { state.injury = Math.max(state.injury, eff.injury); r.push({ k: 'injury', v: eff.injury }); }
    if (eff.sxp) {
      C.classSkills(state.cls).forEach((id) => C.addSkillXp(state, id, eff.sxp));
      r.push({ k: 'sxp', v: eff.sxp });
    }
    if (eff.mats && HV.Equip) for (const k in eff.mats) { HV.Equip.addMat(state, k, eff.mats[k]); r.push({ k: 'mat', id: k, v: eff.mats[k] }); }
    if (eff.egg && HV.MaThu) { let n = 0; for (let i = 0; i < (eff.egg.n || 1); i++) if (HV.MaThu.addEgg(state, { reg: state.loc, min: eff.egg.min || 1 })) n++; if (n) r.push({ k: 'egg', v: n, min: eff.egg.min || 1 }); }
    if (eff.kb && HV.KyBao) { const got = HV.KyBao.roll(state, eff.kb, eff.kbB || 1, 'event'); r.push({ k: got ? 'kb' : 'kbMiss' }); }
    if (eff.dqP && state.dq > 0) { const g = Math.floor(state.dq * eff.dqP); state.dq += g; r.push({ k: 'dq', v: g }); }
    if (eff.tukhiT) { state.buff.tukhi = (state.buff.tukhi || 0) + eff.tukhiT; r.push({ k: 'tukhiT', v: eff.tukhiT }); }
    if (eff.mtEgg && HV.MaThu) for (let i = 0; i < eff.mtEgg; i++) HV.MaThu.addEgg(state, { reg: state.loc }); // v1.9
    if (eff.perm) for (const k in eff.perm) { state.perm[k] = (state.perm[k] || 0) + eff.perm[k]; r.push({ k: 'perm', id: k, v: eff.perm[k] }); }
    return r;
  }

  function log(state, e, ci, oi, res) {
    state.evLog.unshift({ id: e.id, c: ci, o: oi, r: res, ts: Date.now() });
    if (state.evLog.length > 15) state.evLog.length = 15;
  }

  // giải quyết: ci = chỉ số lựa chọn (-1 với auto)
  function resolve(state, e, ci) {
    let outs;
    if (e.kind === 'auto') { outs = e.out; ci = -1; }
    else {
      const ch = e.ch[ci];
      if (!ch || !canPay(state, ch)) return null;
      state.stones -= costOf(state, ch.cost);
      outs = ch.out;
    }
    const oi = roll(outs);
    const res = apply(state, outs[oi].eff);
    log(state, e, ci, oi, res);
    return { e, ci, oi, res, text: outs[oi] };
  }

  const nextDelay = (state) => (70 + Math.random() * 70) / (1 + (C.extMods(state).eventRate || 0));

  // gọi từ tick
  function tick(state, dt) {
    if (state.buff.cd > 0) state.buff.cd = Math.max(0, state.buff.cd - dt);
    if (state.exCd > 0) state.exCd = Math.max(0, state.exCd - dt);
    if (state.pend) {
      state.pend.ttl -= dt;
      if (state.pend.ttl <= 0) { state.pend = null; C.emit(state, 'evExpire'); }
      return;
    }
    state.evT -= dt;
    if (state.evT > 0) return;
    state.evT = nextDelay(state);
    const e = pick(state);
    if (!e) return;
    if (e.kind === 'auto') C.emit(state, 'event', resolve(state, e));
    else { state.pend = { id: e.id, ttl: e.special ? 600 : 120 }; C.emit(state, 'evPending', { id: e.id }); }
  }

  // Thám hiểm (nút bấm): trả về sự kiện (auto đã giải quyết / choice chờ chọn)
  const EXPLORE_CD = 45, SPECIAL_EVERY = 10;
  function explore(state) {
    if (state.exCd > 0 || state.trib || state.pend) return null;
    state.exCd = EXPLORE_CD;
    state.exN = (state.exN || 0) + 1;
    const e = pick(state, { explore: true, special: state.exN >= SPECIAL_EVERY });
    if (e.special) state.exN = 0;
    if (e.kind === 'auto') return { auto: resolve(state, e) };
    state.pend = { id: e.id, ttl: e.special ? 600 : 120 }; // Đại Cơ Duyên chờ 10 phút
    return { pending: e };
  }
  function choose(state, ci) {
    if (!state.pend) return null;
    const e = EV_BY_ID[state.pend.id];
    const r = resolve(state, e, ci);
    if (r) state.pend = null;
    return r;
  }

  // Cơ duyên vĩnh viễn có giảm dần hiệu quả (soft cap): tối đa ~+100% (đột phá tối đa ~+20%)
  const soft = (x, cap) => (x > 0 ? (cap * x) / (cap + x) : 0);
  function permEff(s) {
    const p = s.perm || {}, o = {};
    ['hp', 'atk', 'def', 'spd', 'spi', 'cult'].forEach((k) => (o[k] = soft(p[k] || 0, 1)));
    o.bt = soft(p.bt || 0, 0.2);
    return o;
  }
  HV.MODS.push((s) => Object.assign(permEff(s), { cultX: s.buff && s.buff.cd > 0 ? 1.5 : 1 }));
  HV.TICKS.push(tick);
  HV.ON_NEW.push((s) => {
    if (!s.perm) s.perm = {};
    if (!s.evLog) s.evLog = [];
    if (s.evT == null) s.evT = 40;
    if (s.exCd == null) s.exCd = 0;
    if (s.exN == null) s.exN = 0;
    if (s.pend === undefined) s.pend = null;
    if (s.buff.cd == null) s.buff.cd = 0;
  });
  HV.ON_REBIRTH.push((s) => { s.perm = {}; s.pend = null; s.buff.cd = 0; s.evT = 40; });

  function register(list) { list.forEach((e) => { HV.EVENTS.push(e); EV_BY_ID[e.id] = e; }); }
  HV.Events = { register, apply, permEff, byId: (id) => EV_BY_ID[id], eligible, explore, choose, resolve, canPay, costOf, EXPLORE_CD, SPECIAL_EVERY };

  /* ================= v2.2.9: CƠ DUYÊN THEO GIAI ĐOẠN =================
   * Giữa game (cảnh giới 25–64) và cuối game (65+) có bộ sự kiện riêng; sự kiện "nhỏ" đầu game tự ẩn sau cảnh giới 34.
   * Phần thưởng dùng tài nguyên của giai đoạn đó: Đế Hồn, Hỗn Độn Thạch, trứng hiếm, Kỳ Bảo, Đạo Quả, Tụ Khí.
   * Đại Cơ Duyên (special): hiếm khi tự gặp; Thám Hiểm 10 lần liên tiếp không gặp thì lần thứ 10 chắc chắn gặp. */
  const MID = 25, LATE = 65;
  register([
    /* ---- giữa game ---- */
    { id: 'm_daovan', where: 'any', minRealm: MID, maxRealm: LATE - 1, w: 9, kind: 'auto', vi: 'Đạo vận giáng lâm', en: 'Dao Rhyme Descends',
      dVi: 'Đạo vận vô hình phủ xuống, mọi tạp niệm tan biến.', dEn: 'An unseen rhyme of the Dao settles over you and every stray thought fades.',
      out: [o(1, { tuvi: 240, buff: 300 }, 'Tu vi tăng vọt, tu luyện ×1.5 trong 5 phút.', 'Your cultivation surges; ×1.5 for 5 minutes.')] },
    { id: 'm_linhmach', where: 'any', minRealm: MID, maxRealm: LATE - 1, w: 7, kind: 'auto', vi: 'Linh mạch Vô Cực', en: 'Limitless Spirit Vein',
      dVi: 'Một linh mạch sâu không thấy đáy lộ ra giữa hư không.', dEn: 'A bottomless spirit vein opens in the void.',
      out: [o(2, { stones: 600, mats: { tt: 60 } }, 'Đào được linh thạch và Tinh Thiết.', 'You mine spirit stones and Spirit Iron.'), o(1, { stones: 900, mats: { th: 3 } }, 'Lõi mạch là Thánh Tinh!', 'The vein core is Holy Crystal!')] },
    { id: 'm_tanhon', where: 'any', minRealm: MID, maxRealm: LATE - 1, w: 6, kind: 'choice', vi: 'Thiên ngoại tàn hồn', en: 'Stray Soul from Beyond',
      dVi: 'Một tàn hồn cường giả trôi dạt, vẫn còn uy áp.', dEn: 'The stray soul of a fallen master drifts by, still radiating pressure.',
      ch: [
        { vi: 'Luyện hóa', en: 'Refine it', out: [o(3, { mats: { dh: 3 }, sxp: 40 }, 'Luyện hóa thành công, thu Đế Hồn.', 'Refined — you gain Emperor Souls.'), o(1, { injury: 120, loseT: 0.05 }, 'Tàn hồn phản phệ!', 'The soul lashes back!')] },
        { vi: 'Phong ấn', en: 'Seal it', out: [o(1, { kb: 0.04, sxp: 20 }, 'Phong ấn vào một vật — biết đâu thành bảo vật.', 'You seal it into an object — it might become a treasure.')] },
      ] },
    { id: 'm_danlo', where: 'any', minRealm: MID, maxRealm: LATE - 1, w: 6, kind: 'choice', vi: 'Đan lô thượng cổ', en: 'Ancient Pill Furnace',
      dVi: 'Một đan lô cổ vẫn còn hơi ấm, bên trong là dược liệu chưa luyện xong.', dEn: 'An ancient furnace is still warm, half-refined herbs inside.',
      ch: [
        { vi: 'Luyện Tụ Khí', en: 'Refine Qi pills', out: [o(1, { pill: { tukhi: 30 } }, 'Ra một lò 30 viên Tụ Khí Đan.', 'A batch of 30 Qi Gathering Pills.')] },
        { vi: 'Luyện Phá Cảnh', en: 'Refine a Breaking pill', out: [o(2, { pill: { phacanh: 1 } }, 'Thành đan!', 'Success!'), o(1, { injury: 60 }, 'Nổ lò!', 'The furnace explodes!')] },
      ] },
    { id: 'm_thutrieu', where: 'any', minRealm: MID, maxRealm: LATE - 1, w: 6, kind: 'choice', vi: 'Thú triều', en: 'Beast Tide',
      dVi: 'Yêu thú cả vùng kéo về như thủy triều.', dEn: 'Every beast in the region surges toward you like a tide.',
      ch: [
        { vi: 'Nghênh chiến', en: 'Stand and fight', out: [o(3, { mats: { yd: 60 }, egg: { n: 1, min: 2 }, sxp: 30 }, 'Đẩy lùi thú triều, nhặt được trứng và Yêu Đan.', 'You repel the tide and find an egg and Beast Cores.'), o(1, { injury: 150 }, 'Bị thú triều nhấn chìm.', 'The tide overwhelms you.')] },
        { vi: 'Ẩn mình', en: 'Hide', out: [o(1, { mats: { yd: 15 } }, 'Nhặt được ít Yêu Đan rơi lại.', 'You pick up a few dropped Beast Cores.')] },
      ] },
    { id: 'm_tythi', where: 'any', minRealm: MID, maxRealm: LATE - 1, w: 5, kind: 'choice', vi: 'Đạo hữu tỷ thí', en: 'A Sparring Challenge',
      dVi: 'Một tu sĩ cùng cảnh giới chặn đường xin tỷ thí.', dEn: 'A cultivator of your realm blocks the road and asks to spar.',
      ch: [
        { vi: 'Nhận lời', en: 'Accept', out: [o(3, { sxp: 120, tuvi: 120 }, 'Trận đấu thống khoái, công pháp tinh tiến.', 'A great bout — your arts improve.'), o(1, { injury: 90 }, 'Thua một chiêu, bị nội thương.', 'You lose by one move and are hurt.')] },
        { vi: 'Từ chối', en: 'Decline', out: [o(1, {}, 'Hắn cười khẩy rồi bỏ đi.', 'He sneers and leaves.')] },
      ] },

    /* ---- cuối game ---- */
    { id: 'l_khenut', where: 'any', minRealm: LATE, w: 7, kind: 'choice', vi: 'Khe nứt hỗn độn', en: 'Chaos Rift',
      dVi: 'Không gian rạn ra, hỗn độn khí rỉ qua khe nứt.', dEn: 'Space cracks and chaos qi seeps through the rift.',
      ch: [
        { vi: 'Tiến vào', en: 'Step in', out: [o(3, { mats: { hd: 2, dh: 4 } }, 'Mang ra được Hỗn Độn Thạch.', 'You come back with Chaos Stones.'), o(1, { injury: 180, loseT: 0.05 }, 'Bị loạn lưu cuốn trôi.', 'The chaos currents sweep you away.')] },
        { vi: 'Quan sát từ xa', en: 'Watch from afar', out: [o(1, { sxp: 60, tuvi: 120 }, 'Ngộ ra chút đạo lý hỗn độn.', 'You glimpse a truth of chaos.')] },
      ] },
    { id: 'l_thanhnhan', where: 'any', minRealm: LATE, w: 5, kind: 'choice', vi: 'Tàn niệm Thánh Nhân', en: 'A Sage\'s Lingering Will',
      dVi: 'Một tia ý niệm của Thánh Nhân xưa còn vương lại giữa trời đất.', dEn: 'A trace of an ancient sage\'s will lingers between heaven and earth.',
      ch: [
        { vi: 'Lĩnh ngộ', en: 'Comprehend it', out: [o(2, { perm: { cult: 0.05, spi: 0.04 } }, 'Tu luyện +5%, thần thức +4% (tới lần trùng sinh).', 'Cultivation +5%, spirit +4% (until rebirth).'), o(1, { tuvi: 400 }, 'Chỉ hiểu được một phần, nhưng tu vi tăng mạnh.', 'You grasp only part, but your cultivation leaps.')] },
        { vi: 'Bái tạ', en: 'Pay respects', out: [o(1, { sxp: 80 }, 'Đạo tâm vững thêm.', 'Your Dao heart grows firmer.')] },
      ] },
    { id: 'l_tinhha', where: 'any', minRealm: LATE, w: 7, kind: 'auto', vi: 'Tinh hà rơi', en: 'Falling Star River',
      dVi: 'Một dải tinh hà rơi xuống gần nơi bạn ngồi.', dEn: 'A ribbon of stars falls near where you sit.',
      out: [o(2, { stones: 1500, mats: { th: 6 } }, 'Thu được tinh thạch và Thánh Tinh.', 'You gather star stones and Holy Crystals.'), o(1, { stones: 1500, mats: { dh: 4 } }, 'Lõi sao hóa thành Đế Hồn.', 'The star core turns into Emperor Souls.')] },
    { id: 'l_cothu', where: 'any', minRealm: LATE, w: 5, kind: 'choice', vi: 'Cổ thú thức tỉnh', en: 'An Ancient Beast Wakes',
      dVi: 'Mặt đất nứt toác, một cổ thú ngủ vạn năm mở mắt.', dEn: 'The ground splits; a beast asleep for ten thousand years opens its eyes.',
      ch: [
        { vi: 'Thu phục', en: 'Tame it', out: [o(2, { egg: { n: 1, min: 3 }, mats: { yd: 120 } }, 'Nó để lại một quả trứng quý.', 'It leaves behind a precious egg.'), o(1, { injury: 200 }, 'Cổ thú nổi giận!', 'The beast rages!')] },
        { vi: 'Lui đi', en: 'Back away', out: [o(1, { mats: { yd: 30 } }, 'Nhặt được Yêu Đan nó rũ ra.', 'You pick up Beast Cores it shed.')] },
      ] },
    { id: 'l_thoikhong', where: 'any', minRealm: LATE, w: 6, kind: 'auto', vi: 'Thời không loạn lưu', en: 'Time-Space Eddy',
      dVi: 'Thời gian quanh bạn chảy chậm lại.', dEn: 'Time slows around you.',
      out: [o(1, { tukhiT: 1800, tuvi: 200 }, 'Được thêm 30 phút Tụ Khí ×2.', 'You gain 30 minutes of Qi Gathering ×2.')] },
    { id: 'l_thudao', where: 'any', minRealm: LATE, w: 4, kind: 'choice', vi: 'Thiên Đạo thử luyện', en: 'Trial of the Heavenly Dao',
      dVi: 'Thiên Đạo hạ xuống một câu hỏi không lời.', dEn: 'The Heavenly Dao poses a wordless question.',
      ch: [
        { vi: 'Đối đáp', en: 'Answer', out: [o(2, { dqP: 0.01 }, 'Thiên Đạo gật đầu. Đạo Quả +1%.', 'The Dao nods. Dao Fruit +1%.'), o(1, { loseT: 0.1 }, 'Đáp sai, tu vi bị tước một phần.', 'Wrong — part of your cultivation is stripped away.')] },
        { vi: 'Im lặng', en: 'Stay silent', out: [o(1, { sxp: 50 }, 'Im lặng cũng là một câu trả lời.', 'Silence is also an answer.')] },
      ] },

    /* ---- ĐẠI CƠ DUYÊN ---- */
    { id: 's_hungvuong', special: true, where: 'any', maxRealm: MID - 1, w: 1, kind: 'choice', vi: '✦ Đại Cơ Duyên: Đền Hùng hiển linh', en: '✦ Great Fortune: The Hùng Shrine Awakens',
      dVi: 'Mười tám đời Hùng Vương hiện bóng trên núi Nghĩa Lĩnh, nhìn xuống con cháu.', dEn: 'The eighteen Hùng Kings appear above Mount Nghĩa Lĩnh, watching their descendants.',
      ch: [
        { vi: 'Dâng hương', en: 'Offer incense', out: [o(1, { perm: { hp: 0.05, atk: 0.05, def: 0.05, cult: 0.05 }, tukhiT: 900 }, 'Tổ tiên phù hộ: mọi chỉ số +5%, tu luyện +5%, 15 phút Tụ Khí.', 'The ancestors bless you: stats +5%, cultivation +5%, 15 minutes of Qi Gathering.')] },
        { vi: 'Xin bảo vật', en: 'Ask for a relic', out: [o(1, { kb: 0.5, pill: { phacanh: 2 } }, 'Tổ tiên ban vật.', 'The ancestors grant you something.')] },
      ] },
    { id: 's_aucodaochu', special: true, where: 'any', maxRealm: MID - 1, w: 1, kind: 'auto', vi: '✦ Đại Cơ Duyên: Bọc trăm trứng', en: '✦ Great Fortune: The Hundred-Egg Sac',
      dVi: 'Ánh sáng từ truyền thuyết Âu Cơ chiếu xuống một bọc trứng cổ.', dEn: 'Light from the legend of Âu Cơ falls on an ancient sac of eggs.',
      out: [o(1, { egg: { n: 3, min: 2 }, tuvi: 600 }, 'Nhận 3 trứng Ma Thú và một luồng tu vi lớn.', 'You receive 3 beast eggs and a great surge of cultivation.')] },
    { id: 's_vocucdaotrang', special: true, where: 'any', minRealm: MID, maxRealm: LATE - 1, w: 1, kind: 'choice', vi: '✦ Đại Cơ Duyên: Vô Cực Đạo Tràng', en: '✦ Great Fortune: The Limitless Dao Hall',
      dVi: 'Một đạo tràng trôi giữa hư không mở cửa cho người hữu duyên.', dEn: 'A Dao hall drifting in the void opens its doors to the fated.',
      ch: [
        { vi: 'Ngộ đạo', en: 'Meditate', out: [o(1, { perm: { cult: 0.08, bt: 0.03 }, tukhiT: 1800, sxp: 150 }, 'Tu luyện +8%, đột phá +3%, 30 phút Tụ Khí.', 'Cultivation +8%, breakthrough +3%, 30 minutes of Qi Gathering.')] },
        { vi: 'Tìm bảo khố', en: 'Search the vault', out: [o(1, { kb: 0.6, kbB: 1.5, mats: { dh: 10, th: 10 } }, 'Bảo khố mở ra.', 'The vault opens.')] },
      ] },
    { id: 's_bancodicot', special: true, where: 'any', minRealm: LATE, w: 1, kind: 'choice', vi: '✦ Đại Cơ Duyên: Di cốt khai thiên', en: '✦ Great Fortune: Bones of the World-Maker',
      dVi: 'Di cốt của vị thần khai thiên lập địa lộ ra giữa hỗn độn.', dEn: 'The bones of the god who split heaven and earth surface from chaos.',
      ch: [
        { vi: 'Luyện hóa', en: 'Refine them', out: [o(1, { dqP: 0.03, mats: { hd: 6, dh: 12 } }, 'Đạo Quả +3% và nhiều Hỗn Độn Thạch.', 'Dao Fruit +3% and many Chaos Stones.')] },
        { vi: 'Thờ phụng', en: 'Enshrine them', out: [o(1, { perm: { hp: 0.06, atk: 0.06, def: 0.06, spi: 0.06, cult: 0.06 }, kb: 0.5, kbB: 2 }, 'Mọi chỉ số +6% và một cơ hội Kỳ Bảo lớn.', 'All stats +6% and a big chance at a Rare Treasure.')] },
      ] },
    { id: 's_thientruong', special: true, where: 'any', minRealm: LATE, w: 1, kind: 'auto', vi: '✦ Đại Cơ Duyên: Thiên Hà Đảo Lưu', en: '✦ Great Fortune: The Heavenly River Flows Back',
      dVi: 'Dòng sông trên trời chảy ngược về phía bạn.', dEn: 'The river of the heavens flows backward toward you.',
      out: [o(1, { tukhiT: 7200, tuvi: 900, egg: { n: 1, min: 4 } }, '2 giờ Tụ Khí ×2, tu vi lớn và một trứng cực hiếm.', '2 hours of Qi Gathering ×2, a great surge of cultivation and a very rare egg.')] },
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
