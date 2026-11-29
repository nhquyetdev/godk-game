/* ============================================================
 * HUYỀN VIỆT — ĐẤU TRƯỜNG MA THÚ (v2.0) — PvP bất đồng bộ
 * Lấy Ma Thú mạnh nhất của người chơi khác từ bảng xếp hạng (trường `mtp`, fallback `mt`)
 * + Ngự Thú Sư NPC theo ngày. Trận đấu tự động thú-đấu-thú, 10 lượt/ngày (UTC).
 * Điểm Đấu Thú (Elo), thưởng Yêu Đan, mốc điểm → danh hiệu + trứng.
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;
  const DAILY = 10;
  const dayKey = () => Math.floor(Date.now() / 86400000);

  HV.AR_RANKS = [
    { min: 0, icon: '🥉', vi: 'Tân Thủ Đấu Thú', en: 'Novice Tamer' },
    { min: 1100, icon: '🥈', vi: 'Ngự Thú Sư', en: 'Beast Master' },
    { min: 1250, icon: '🥇', vi: 'Thú Vương', en: 'Beast King' },
    { min: 1400, icon: '💎', vi: 'Thú Hoàng', en: 'Beast Emperor' },
    { min: 1600, icon: '👑', vi: 'Vạn Thú Chi Chủ', en: 'Lord of Ten Thousand Beasts' },
  ];
  const rankOf = (r) => HV.AR_RANKS.slice().reverse().find((x) => r >= x.min);

  HV.ON_NEW.push((s) => {
    if (!s.ar) s.ar = { rating: 1000, w: 0, l: 0, day: 0, left: DAILY, best: 1000, claimed: {} };
    if (!s.ar.claimed) s.ar.claimed = {};
  });
  function refreshDay(s) { const d = dayKey(); if (s.ar.day !== d) { s.ar.day = d; s.ar.left = DAILY; s.ar.npcSeed = d; } }
  HV.TICKS.push((s) => { if (s.ar) refreshDay(s); });

  /* ---------- mã hóa thú cho bảng xếp hạng ---------- */
  function encode(b) { return [b.sp, b.r, b.g, (b.sh ? 1 : 0) + (b.vr ? 2 : 0), b.tr.join(',')].join('|').slice(0, 80); }
  function bestBeast(s) { if (!s.mt || !s.mt.list.length) return null; return s.mt.list.slice().sort((a, b) => HV.MaThu.power(b) - HV.MaThu.power(a))[0]; }
  function decode(str) {
    const p = String(str || '').split('|'); if (p.length < 4 || !HV.MT_SPECIES[p[0]]) return null;
    const f = +p[3] || 0;
    return { sp: p[0], r: Math.max(1, Math.min(6, +p[1] || 1)), g: Math.max(1, Math.min(HV.MT_MAXG, +p[2] || 1)), sh: !!(f & 1), vr: !!(f & 2), tr: (p[4] || '').split(',').filter((x) => HV.MT_TRAITS[x]).slice(0, 5) };
  }
  // fallback: chỉ có mã số `mt` → dựng loài/đặc tính theo uid (ổn định)
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function fromCode(code, uid) {
    code = +code || 0; if (!code) return null;
    const keys = Object.keys(HV.MT_SPECIES), h = hash(uid || 'x');
    const r = Math.max(1, Math.min(6, Math.floor((code % 1000) / 100))), g = code % 100 || 1;
    const nT = 1 + (r >= 3) + (r >= 5) + ((code % 2000) >= 1000);
    const tr = []; for (let i = 0; tr.length < nT && i < 20; i++) { const x = HV.MT_TRAIT_IDS[(h >> (i * 3)) % HV.MT_TRAIT_IDS.length]; if (!tr.includes(x)) tr.push(x); }
    return { sp: keys[h % keys.length], r, g, sh: (code % 2000) >= 1000, vr: code >= 2000, tr };
  }

  /* ---------- chỉ số đấu trường (không phụ thuộc chỉ số chủ nhân → công bằng) ---------- */
  function fighter(b, name, owner) {
    const M = HV.MaThu, sp = HV.MT_SPECIES[b.sp] || {}, has = (t) => b.tr.includes(t), tv = (t) => M.traitVal(b, t);
    const pw = M.power(b);
    return {
      b, name, owner, el: sp.el, icon: sp.icon,
      max: 1000 * pw * (1 + (has('kiengiap') ? tv('kiengiap') / 100 : 0)), atk: 100 * pw * (has('hungbao') ? 1 + tv('hungbao') / 100 : 1),
      itv: 1.6 / (has('toc') ? 1 + tv('toc') / 100 : 1), crit: has('baokich') ? tv('baokich') / 100 : 0.05, ls: has('huthuyet') ? tv('huthuyet') / 100 : 0,
      heal: has('linhduoc') ? tv('linhduoc') / 1000 : 0, shield: has('hoche') ? tv('hoche') / 100 : 0, pierce: has('phagiap') ? tv('phagiap') / 100 : 0,
      sk: M.skillTier(b),
    };
  }
  // mô phỏng trận (deterministic theo seed) → { win, log[] }
  function simulate(A, B, seed) {
    let x = seed >>> 0 || 1; const rng = () => ((x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296);
    const st = [A, B].map((f) => ({ f, hp: f.max, sh: f.max * f.shield, t: rng() * 0.6, skT: 6, stun: 0 }));
    const log = []; let time = 0;
    while (time < 60 && st[0].hp > 0 && st[1].hp > 0) {
      time += 0.1;
      for (let i = 0; i < 2; i++) {
        const me = st[i], op = st[1 - i];
        if (me.stun > 0) { me.stun -= 0.1; continue; }
        me.t -= 0.1; if (me.t > 0) continue;
        me.t = me.f.itv;
        let d = me.f.atk * HV.elemMult(me.f.el, op.f.el) * (0.9 + rng() * 0.2), kind = 'hit';
        if (rng() < me.f.crit) { d *= 2; kind = 'crit'; }
        if (me.f.sk) { me.skT -= me.f.itv; if (me.skT <= 0) { me.skT = 8; d *= me.f.sk === 2 ? 8 : 5; kind = 'skill'; if (me.f.sk === 2) op.stun = 1.2; } }
        d *= 1 - 0.25 * (1 - me.f.pierce); // giáp cơ bản 25%, Phá Giáp xuyên
        const a = Math.min(op.sh, d); op.sh -= a; const real = d - a;
        op.hp -= real;
        if (me.f.ls) me.hp = Math.min(me.f.max, me.hp + real * me.f.ls);
        if (me.f.heal) me.hp = Math.min(me.f.max, me.hp + me.f.max * me.f.heal);
        log.push({ t: +time.toFixed(1), i, d: Math.round(d), k: kind, hp: [Math.max(0, st[0].hp / A.max), Math.max(0, st[1].hp / B.max)] });
        if (op.hp <= 0) break;
      }
    }
    const win = st[1].hp <= 0 || (st[0].hp > 0 && st[0].hp / A.max >= st[1].hp / B.max);
    return { win, log, time };
  }

  /* ---------- đối thủ ---------- */
  const NPC_NAMES = [['Ngự Thú Sư Áo Lam', 'Blue-Robed Tamer'], ['Lão Thợ Săn Trường Sơn', 'Old Trường Sơn Hunter'], ['Nữ Hiệp Nuôi Rồng', 'Dragon-Raising Heroine'], ['Đạo Sĩ Cưỡi Hổ', 'Tiger-Riding Taoist'], ['Thú Vương Rừng Già', 'King of the Old Forest'],
    ['Vu Sư Thảo Nguyên', 'Steppe Shaman'], ['Hải Tặc Nuôi Thủy Quái', 'Sea-Monster Pirate'], ['Tiểu Thư Ma Hồ', 'Lady of the Demon Lake']];
  function npcs(s) {
    refreshDay(s);
    const me = bestBeast(s); if (!me) return [];
    let x = (s.ar.npcSeed || dayKey()) * 7919 + (s.uid ? hash(s.uid) % 997 : 0); const rng = () => ((x = (Math.imul(x, 1103515245) + 12345) >>> 0) / 4294967296);
    const keys = Object.keys(HV.MT_SPECIES).filter((k) => !HV.MT_SPECIES[k].boss); // NPC không dùng loài boss / Yêu Tổ
    const myR = powerRating(me);
    // 3 đối thủ: yếu hơn / ngang / mạnh hơn (~±80 điểm sức mạnh) — chọn ứng viên gần mục tiêu nhất
    return [-1, 0, 1].map((d, i) => {
      let best = null, bd = 1e9;
      for (let c = 0; c < 24; c++) {
        const r = Math.max(1, Math.min(6, me.r + Math.round((rng() - 0.5) * 2) + (d > 0 && rng() < 0.3 ? 1 : 0))), g = Math.max(1, Math.min(HV.MT_MAXG, me.g + Math.round(d * 8 + (rng() - 0.5) * 16)));
        const nT = 1 + (r >= 3) + (r >= 5), tr = [];
        while (tr.length < nT) { const t = HV.MT_TRAIT_IDS[Math.floor(rng() * HV.MT_TRAIT_IDS.length)]; if (!tr.includes(t)) tr.push(t); }
        const b = { sp: keys[Math.floor(rng() * keys.length)], r, g, sh: false, vr: false, tr };
        const dist = Math.abs(powerRating(b) - (myR + d * 80));
        if (dist < bd) { bd = dist; best = b; }
      }
      const nm = NPC_NAMES[Math.floor(rng() * NPC_NAMES.length)];
      return { npc: true, id: 'npc' + i, owner: HV.lang === 'en' ? nm[1] : nm[0], b: best, diff: d };
    });
  }
  function fromLeaderboard(list, s) {
    return (list || []).filter((e) => e.uid !== s.uid && (e.mtp || e.mt)).map((e) => ({ id: e.uid, owner: e.name, b: decode(e.mtp) || fromCode(e.mt, e.uid) })).filter((o) => o.b);
  }

  /* ---------- đánh ---------- */
  function fight(s, opp) {
    refreshDay(s);
    if (s.ar.left <= 0) return null;
    const mine = HV.MaThu.active(s)[0] || bestBeast(s); // ưu tiên thú đang mang theo
    if (!mine || !opp || !opp.b) return null;
    const A = fighter(mine, HV.MaThu.formName(mine, HV.lang), s.name), B = fighter(opp.b, HV.MaThu.formName(opp.b, HV.lang), opp.owner);
    const res = simulate(A, B, (Date.now() & 0xffffff) ^ hash(String(opp.id)));
    s.ar.left--;
    const exp = 1 / (1 + Math.pow(10, ((opp.rating || powerRating(opp.b)) - s.ar.rating) / 400));
    const k = 32, delta = Math.round(k * ((res.win ? 1 : 0) - exp));
    s.ar.rating = Math.max(0, s.ar.rating + delta);
    s.ar.best = Math.max(s.ar.best || 0, s.ar.rating);
    if (res.win) s.ar.w++; else s.ar.l++;
    const yd = res.win ? 20 + 2 * opp.b.g : 5;
    HV.Equip.addMat(s, 'yd', yd);
    HV.MaThu.gainXp(s, mine, res.win ? 30 : 10);
    // mốc điểm → trứng Ma Thú (1 lần mỗi mốc)
    const gifts = [];
    HV.AR_RANKS.forEach((R, i) => { if (i && s.ar.rating >= R.min && !s.ar.claimed[i]) { s.ar.claimed[i] = 1; HV.MaThu.addEgg(s, { reg: s.loc, min: Math.min(5, 1 + i), bred: 0 }); gifts.push(R); } });
    return { res, A, B, delta, yd, gifts, mine };
  }
  // điểm ước tính của đối thủ theo sức mạnh thú (để Elo có ý nghĩa với NPC / người chưa đấu)
  function powerRating(b) {
    const f = fighter(b), dps = (f.atk / f.itv) * (1 + f.crit) * (1 + f.pierce * 0.33) * (f.sk ? 1 + f.sk * 0.4 : 1), ehp = f.max * (1 + f.shield) * (1 + f.ls * 2 + f.heal * 20);
    return Math.round(900 + 120 * Math.log2(Math.max(1, Math.sqrt(dps * ehp) / Math.sqrt((100 / 1.6) * 1000))));
  }

  HV.Arena = { DAILY, rankOf, encode, decode, fromCode, bestBeast, fighter, simulate, npcs, fromLeaderboard, fight, powerRating, refreshDay };
})(typeof window !== 'undefined' ? window : globalThis);
