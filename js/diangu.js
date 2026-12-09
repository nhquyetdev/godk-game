/* ============================================================
 * HUYỀN VIỆT — THẬP BÁT TẦNG ĐỊA NGỤC (v1.7)
 * Bí cảnh Tam Giới, mở từ Vô Cực tầng 7 (cùng bản đồ 3). Hồi lượt 3 giờ.
 * 18 tầng liên tiếp, máu MANG THEO (hồi 15% mỗi tầng qua). Độ khó bám theo tầng tháp cao nhất
 * của chính người chơi: tầng f ≈ tháp kỷ lục × (0.5 + 0.04f) → tầng 18 ≈ 122% kỷ lục tháp.
 * Ác Tính đổi MỖI NGÀY (giống nhau cho mọi người). Rơi 🔱 Đế Hồn, 💠, ⛓, Kỳ Bảo (tầng 18 chắc chắn có).
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;
  const sk = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});

  const H = { realm: 31, floors: 18, cd: 3 * 3600, icon: '🔥', vi: 'Thập Bát Tầng Địa Ngục', en: 'The Eighteen Hells',
    dVi: 'Mười tám tầng ngục dưới Âm Phủ. Máu không hồi hết giữa các tầng, Ác Tính thay đổi mỗi ngày. Tầng cuối luôn mạnh hơn kỷ lục tháp của bạn.',
    dEn: 'Eighteen prisons beneath the underworld. HP barely recovers between floors and affixes change daily. The last floor is always beyond your tower record.' };
  const FLOORS = [
    ['👅', 'Bạt Thiệt', 'Tongue-Pulling'], ['✂', 'Tiễn Đao', 'Scissors'], ['🌲', 'Thiết Thụ', 'Iron Trees'], ['🪞', 'Nghiệt Kính', 'Karma Mirror'],
    ['♨', 'Chưng Lung', 'Steamer'], ['🔥', 'Đồng Trụ', 'Burning Pillar'], ['🗡', 'Đao Sơn', 'Mountain of Knives'], ['🧊', 'Băng Sơn', 'Mountain of Ice'],
    ['🫕', 'Du Oa', 'Boiling Oil'], ['🐂', 'Ngưu Khanh', 'Cattle Pit'], ['🪨', 'Thạch Áp', 'Crushing Stone'], ['⚱', 'Thung Cữu', 'Mortar'],
    ['🩸', 'Huyết Trì', 'Blood Pool'], ['👻', 'Uổng Tử', 'Wrongful Death'], ['⛓', 'Trách Hình', 'Dismemberment'], ['🌋', 'Hỏa Sơn', 'Fire Mountain'],
    ['⚙', 'Thạch Ma', 'Grinding Mill'], ['🕳', 'A Tỳ', 'Avīci'],
  ];
  const EL = ['hoa', 'kim', 'moc', 'thuy', 'tho'];
  const dayKey = () => Math.floor(Date.now() / 86400000);

  function towerEq(s, f) { return Math.max(2 + f, Math.round((s.towerBest || 0) * (0.5 + 0.04 * f))); } // tầng 1 ≈ 54% kỷ lục, tầng 18 ≈ 122%
  function floorDef(s, f, day) {
    const T = HV.Tower.floorDef(towerEq(s, f));
    const N = FLOORS[f - 1], last = f === H.floors;
    const nAff = Math.min(5, 1 + Math.floor(f / 4));
    return Object.assign({}, T, {
      id: 'hell' + f, tier: 'hell', icon: last ? '😈' : N[0], el: last ? null : EL[(f + (day || dayKey())) % 5], hVi: 'Địa Ngục', hEn: 'Hell',
      vi: last ? 'Ma Vương A Tỳ · Tầng 18' : 'Ngục Tốt ' + N[1] + ' · Tầng ' + f, en: last ? 'Demon King of Avīci · Floor 18' : N[2] + ' Warden · Floor ' + f,
      dVi: last ? 'Tầng sâu nhất, nơi không có ngày ra. Kẻ canh giữ ở đây chưa từng thua.' : 'Ngục ' + N[1] + ' địa ngục.', dEn: last ? 'The deepest floor, with no way out. Its warden has never lost.' : 'The ' + N[2] + ' hell.',
      hpM: T.hpM * (last ? 1.6 : 1), atkM: T.atkM * (last ? 1.15 : 1),
      affixes: HV.pickAffixes((day || dayKey()) * 31 + f * 7, nAff),
      skills: last ? T.skills.concat([sk('Vô Gián', 'No Respite', 'dot', 1.6, 1.3, { v: 0.7, dur: 6 })]) : T.skills,
    });
  }

  const open = (s) => C.realmOf(s.maxLevel || s.level) >= H.realm;
  const cdLeft = (s) => Math.max(0, ((s.hellCd || 0) - Date.now()) / 1000);
  const canStart = (s) => open(s) && cdLeft(s) <= 0 && !s._bf && !s.trib && !s.crippled && !s._hell;

  function makeFight(s) {
    const g = s._hell, def = floorDef(s, g.f, g.day);
    const F = HV.Combat.newFight(s, def, Math.max(s.level, HV.REALM_START[25] + 1), 'hell');
    F.boss = def; F.hell = g.f;
    F.P.hp = F.P.max * g.hpR;
    s._bf = F;
    return F;
  }
  // v2.1: bắt đầu từ tầng `from` (≤ sâu nhất − 2) — các tầng trước tự nhận thưởng như đã vượt
  const maxSkip = (s) => Math.max(1, (s.hellBest || 0) - 2);
  function grantFloor(s, f) {
    const res = HV.Events.apply(s, { stones: 150 + 40 * f, sxp: 10 + f });
    (HV.KILL_HOOKS || []).forEach((h) => h(s, 'hell', { floor: f }));
    if (HV.KyBao) HV.KyBao.roll(s, f >= H.floors ? 1 : 0.02 + 0.005 * f, f >= H.floors ? 2 : 1 + f / 18, 'hell');
    return res;
  }
  function start(s, from) {
    if (!canStart(s)) return null;
    from = Math.max(1, Math.min(from || 1, maxSkip(s)));
    s.hellCd = Date.now() + H.cd * 1000;
    s._hell = { f: from, hpR: 1, day: dayKey() };
    for (let f = 1; f < from; f++) grantFloor(s, f);
    return makeFight(s);
  }
  function next(s) { if (!s._hell || s._bf || s._hell.f > H.floors) return null; return makeFight(s); }
  function abandon(s) { s._hell = null; }
  function finish(s) {
    const F = s._bf, g = s._hell;
    if (!F || !F.hell || !F.done || !g) return null;
    s._bf = null;
    Object.keys(F.uses).forEach((id) => C.addSkillXp(s, id, F.uses[id] * 0.5));
    const f = g.f, out = { win: F.win, floor: f, res: [], last: f >= H.floors };
    if (F.win) {
      g.hpR = Math.min(1, F.P.hp / F.P.max + 0.15);
      s.hellBest = Math.max(s.hellBest || 0, f);
      out.res = grantFloor(s, f);
      if (out.last) { s.hellClears = (s.hellClears || 0) + 1; s._hell = null; } else g.f++;
    } else {
      s.injury = Math.max(s.injury, 60);
      s._hell = null;
    }
    return out;
  }
  HV.BOSS_TIER.hell = { vi: 'Địa Ngục', en: 'Hell', color: '#ff6a5a' };
  HV.ON_NEW.push((s) => { if (s.hellBest === undefined) s.hellBest = 0; });
  HV.ON_REBIRTH.push((s) => { s._hell = null; });

  HV.HELL = H;
  HV.Hell = { maxSkip, open, cdLeft, canStart, start, next, abandon, finish, floorDef, towerEq };
})(typeof window !== 'undefined' ? window : globalThis);
