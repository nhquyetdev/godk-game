/* ============================================================
 * HUYỀN VIỆT — CHIẾN ĐẤU (tự động đánh)
 * - Tự động đánh thường + tự dùng công pháp class.
 * - Ngũ hành tương khắc: khắc +30%, bị khắc -25%, sinh cho địch -10%.
 * - Phòng thủ (bấm tay hoặc để Tự động):
 *     Né (Dodge) · Né hoàn hảo (bấm sát lúc trúng đòn → Phản công)
 *     Đỡ (Block, -60%) · Phản đòn (Parry: đỡ đúng lúc → boss mất thăng bằng + Phản công)
 *     Ngắt (Interrupt): hủy chiêu đang niệm (trừ tuyệt kỹ ⚠)
 * - Boss có tối đa 4 phase: thường → môi trường → sức mạnh thật → tuyệt kỹ sinh tử.
 * - Boss chặn đường: phải diệt mới đột phá được. THUA → Đạo cơ tổn hại → buộc Trùng Sinh.
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const BOSS = {};
  HV.BOSSES.forEach((b) => (BOSS[b.id] = b));
  const ACT = { dodge: { cd: 2.5, win: 0.45, perfect: 0.25 }, block: { cd: 2.0, win: 0.7, parry: 0.2 }, intr: { cd: 10 } };
  HV.COMBAT_ACT = ACT;

  const playerEl = (state) => (HV.ROOT_EL[state.roots[0]] !== undefined ? HV.ROOT_EL[state.roots[0]] : null);

  const peakOf = (r) => HV.REALM_START[r] + HV.stagesOf(r);
  function bossLevel(b, state) {
    if (b.tier === 'gate' || b.tier === 'final') return peakOf(b.gate);
    if (b.tier === 'forbidden') return Math.max(state ? state.level : 1, HV.REALM_START[HV.HH_START] + 1);
    if (b.tier === 'legend') return Math.max(state ? state.level : 1, HV.REALM_START[HV.MAP5_REALM || 28] + 1); // v2.2 Thần Thoại theo cấp người chơi
    if (b.tier === 'mythic' || b.tier === 'dungeon') return Math.max(state ? state.level : 1, b.tier === 'mythic' ? HV.REALM_START[HV.FACTION_REALM] + 1 : 1);
    const r = b.spot ? HV.Map.spot(b.spot).realm : HV.Map.region(b.region).realm;
    const r1 = Math.min(r + 1, HV.REALMS.length - 1); // v2.3: khu cuối Thái Cổ không có cảnh giới kế tiếp
    return b.tier === 'mini' ? HV.REALM_START[r1] + 5 : peakOf(r1);
  }

  /* ---------------- tạo chiến binh ---------------- */
  function makePlayer(state) {
    const st = C.stats(state), bs = C.baseStats(state.level);
    return {
      hp: st.hp, max: st.hp, atk: st.atk, def: st.def, crit: st.crit, el: playerEl(state),
      itv: clamp(Math.sqrt(bs.spd / st.spd), 0.45, 1.6), atkT: 0.5, regen: st.regen * 0.3,
      shield: 0, drT: 0, drV: 0, hotT: 0, hotV: 0, dotT: 0, dotV: 0, stunT: 0, sealT: 0,
      skCd: {}, cdr: st.cdr, dodgeNext: false, intercept: 0, sup: st.suppress, atkRatio: st.atk / bs.atk,
      acd: { dodge: 0, block: 0, intr: 0 }, dodgeAt: -99, blockAt: -99, ls: st.lifesteal || 0,
      dmgMul: 1, combo: 0, comboMax: 0, comboPer: 0, pierce: 0, qi: 0, hitN: 0, heavy: 0, poiseMul: 0, tdr: 0,
      statusEl: null, statusCh: 0, pet: null, forms: [],
    };
  }
  /* ---------- cơ chế Đạo Lộ (v1.3) ---------- */
  function applyPaths(F, state) {
    const P = F.P, E = F.E, Pa = HV.Paths;
    if (!Pa) return;
    const eff = (id) => Pa.eff(state, id) * Pa.mastery(state, id);
    const pts = (id) => Pa.pts(state, id);
    const pas = C.passiveMods(state);
    // Kiếm tu: combo, kiếm khí mỗi đòn thứ 4, xuyên giáp
    const ek = eff('kiem');
    if (ek) { P.comboMax = 5 + Math.floor(pts('kiem') / 8); P.comboPer = 0.03 * ek; P.pierce = Math.min(0.35, (0.08 + 0.004 * pts('kiem')) * ek); P.qi = 0.4 * ek; }
    // Thể tu: đòn nặng, phá tư thế, giảm sát thương
    const et = eff('the');
    if (et) { P.heavy = 0.35 * et; P.itv *= 1 + 0.2 * Pa.eff(state, 'the'); P.poiseMul = 12 * et * (1 + pts('the') * 0.01); P.tdr = Math.min(0.2, 0.06 * et); E.poise = 0; }
    // Pháp tu: nguyên tố tự chọn + hiệu ứng
    const ep = eff('phap');
    if (ep) { P.statusEl = state.phapEl || 'hoa'; P.statusCh = Math.min(0.6, (0.15 + (pas.status || 0)) * ep); if (state.paths.main === 'phap') P.el = P.statusEl; }
    // Ngự linh sư: linh thú
    const en = eff('ngu');
    if (en) {
      const f = en * (1 + pts('ngu') * 0.05) * (1 + (pas.pet || 0));
      const pt = Pa.pet(state);
      P.pet = { hp: P.max * 0.45 * f, max: P.max * 0.45 * f, atk: P.atk * 0.4 * f, itv: 1.3, t: 0.8, dead: 0, icon: pt.icon, name: pt };
    }
    // Phù tu: trận pháp đặt trước trận
    const ef = eff('phu');
    if (ef) {
      // Phù Lục: mỗi 3 giây ném một lá bùa, xuyên 50% phòng ngự
      P.tali = { m: 2.8 * ef * (1 + pts('phu') * 0.05), t: 1.5 };
      P.forms = (state.formation || []).slice(0, Pa.formSlots(state));
      F.traps = 0;
      P.forms.forEach((id) => {
        const v = HV.FORMATIONS[id].v;
        if (id === 'kimcuong') P.shield += P.max * v * ef;
        if (id === 'khonlong') F.traps += Math.round(v * Math.max(1, ef));
        if (id === 'tulinh') P.dmgMul *= 1 + v * ef;
        if (id === 'nguyen') { E.atk *= 1 - v * ef; E.def *= 1 - v * ef; }
      });
    }
  }
  /* ---------- Ác Tính (affix) — chỉ có ở boss Vô Cực, Đông Nam Á, Thông Thiên Tháp (v1.4) ---------- */
  function applyAffixes(F, list) {
    const E = F.E;
    E.castMul = 1;
    list.forEach((id) => {
      switch (id) {
        case 'cuongbao': E.atk *= 1.4; E.itv *= 0.8; break;
        case 'hutmau': E.ls = 0.15; break;
        case 'phandon': E.reflP = 0.2; break;
        case 'kientri': E.hp *= 1.5; E.max *= 1.5; break;
        case 'thantoc': E.castMul = 1.3; break;
        case 'aoanh': E.evade = 0.2; break;
        case 'trieuhoi': E.summonT = 15; break;
        case 'nguyenkhien': E.elShield = true; break;
        case 'hondon': E.env.dot = (E.env.dot || 0) + 0.003; E.env.fog = 1; break;
        case 'batkhuat': E.revive = true; break;
        default: break;
      }
    });
    E.affixes = list.slice();
  }
  function applyStatus(F, d) {
    const P = F.P, E = F.E;
    switch (P.statusEl) {
      case 'hoa': E.burnT = 3; E.burnV = P.atk * 0.3; fx(F, { t: 'st', s: 'burn' }); break;
      case 'thuy': E.frozenT = 2.5; fx(F, { t: 'st', s: 'freeze' }); break;
      case 'kim': E.shredT = 4; fx(F, { t: 'st', s: 'shred' }); break;
      case 'moc': P.hp = Math.min(P.max, P.hp + d * 0.2); fx(F, { t: 'st', s: 'drain' }); break;
      case 'tho': if (E.cast && !E.cast.s.unint) { E.cast = null; E.staggerT = 1.2; fx(F, { t: 'intr' }); } break;
      default: break;
    }
  }
  // địch mạnh dần theo cấp để theo kịp điểm tiềm năng / công pháp / cơ duyên của người chơi
  // Đường cong sức mạnh trung bình của người chơi (đo bằng mô phỏng: điểm tiềm năng + công pháp + cơ duyên + Đạo Quả)
  // [cấp, hệ số công kích, hệ số trâu (máu & thủ)] — trung bình nhân 5 Đạo Lộ (v1.3); địch mạnh lên theo đúng nhịp này.
  HV.ENEMY_CURVE = [[1, 1.0, 1.0], [22, 1.73, 1.68], [70, 2.17, 2.22], [125, 3.12, 3.31], [215, 4.11, 4.42], [300, 4.24, 4.62], [420, 4.3, 4.77], [554, 4.15, 4.64], [656, 3.65, 4.1], [1115, 4.35, 4.98], [2135, 6.73, 7.86]]; // v1.4: hạ phần cuối theo sức mạnh thực của người chơi top
  function curve(L, i) {
    const T = HV.ENEMY_CURVE;
    for (let k = 1; k < T.length; k++) if (L <= T[k][0]) { const a = T[k - 1], b = T[k]; return a[i] + ((b[i] - a[i]) * (L - a[0])) / (b[0] - a[0]); }
    const a = T[T.length - 2], b = T[T.length - 1];
    return b[i] + ((b[i] - a[i]) * (L - b[0])) / (b[0] - a[0]);
  }
  HV.ENEMY_SCALE = HV.ENEMY_SCALE || { atkMul: 4.3, hpMul: 1.6, ramp: 400 }; // sát thương ×(1 + L/ramp): càng về sau càng khó
  function makeEnemy(def, L) {
    const bs = C.baseStats(L), S = HV.ENEMY_SCALE;
    const ease = Math.min(1, 0.45 + L / 110); // đầu game nhẹ tay hơn (người chơi mới chưa có cơ duyên, công pháp)
    const hp = bs.hp * def.hpM * curve(L, 1) * S.hpMul * (0.55 + L / 1000) * ease;
    return {
      d: def, L, hp, max: hp, atk: bs.atk * def.atkM * curve(L, 2) * S.atkMul * (1 + L / S.ramp) * ease, def: bs.def * (def.defM || 1), el: def.el,
      K: bs.def * 3, hpRef: bs.hp * curve(L, 2), itv: def.aspd || 1.6, atkT: 1.2, castCd: def.castEvery ? def.castEvery * 0.6 : Infinity,
      cast: null, phase: 0, staggerT: 0, buffT: 0, buffV: 0, reflectT: 0, env: {}, power: 1, castSpd: 1, ult: null, ultCd: 0,
    };
  }

  function newFight(state, def, L, kind) {
    const F = { kind, t: 0, P: makePlayer(state), E: makeEnemy(def, L), done: false, win: false, fx: [], log: [], auto: true, aiSkill: 0.55, plan: null, limit: kind === 'mob' ? 60 : 150, enraged: false, uses: {}, traps: 0 };
    applyPaths(F, state);
    (HV.FIGHT_HOOKS || []).forEach((h) => h(F, state));
    if (def.affixes && def.affixes.length) {
      const imm = HV.affixImmune ? HV.affixImmune(state) : {};
      const list = def.affixes.filter((a) => !imm[a]);
      F.immuned = def.affixes.filter((a) => imm[a]);
      if (list.length) applyAffixes(F, list);
    }
    return F;
  }

  function fx(F, o) { F.fx.push(o); if (F.fx.length > 60) F.fx.shift(); }
  function log(F, s) { F.log.unshift(s); if (F.log.length > 6) F.log.length = 6; }

  /* ---------------- sát thương ---------------- */
  function playerHit(F, mult, counter, o) {
    const P = F.P, E = F.E;
    o = o || {};
    if (E.evade && !counter && Math.random() < E.evade) { fx(F, { t: 'miss' }); return; }
    let d = (o.petAtk || P.atk) * mult * HV.elemMult(P.el, E.el) * (1 + (P.sup || 0)) * P.dmgMul * (1 + P.heavy);
    if (o.basic && P.comboMax) { d *= 1 + P.combo * P.comboPer; P.combo = Math.min(P.comboMax, P.combo + 1); }
    if (o.basic && P.qi) { P.hitN++; if (P.hitN % 4 === 0) { d *= 1 + P.qi; fx(F, { t: 'qi' }); } }
    const critOk = !E.env.fog;
    const crit = counter || (critOk && Math.random() < P.crit);
    if (crit) d *= 1.8;
    const def = E.def * (E.shredT > 0 ? 0.7 : 1) * (1 - P.pierce);
    d *= 1 - def / (def + E.K);
    if (E.staggerT > 0) d *= 1.5;
    if (E.elShield && HV.KHAC[P.el] !== E.el) d *= 0.6; // Ngũ Hành Khiên: chỉ hành khắc chế mới xuyên được
    if (P.poiseMul && E.poise != null && E.staggerT <= 0) {
      E.poise += P.poiseMul * mult * (o.poise ? o.poise / 12 : 1);
      E.poiseMax = E.poiseMax || 100;
      if (E.poise >= E.poiseMax) { E.poise = 0; E.poiseMax += 60; E.staggerT = 3; E.cast = null; fx(F, { t: 'poise' }); }
    }
    if (P.statusEl && (o.status || Math.random() < P.statusCh)) applyStatus(F, d);
    E.hp -= d;
    if (P.ls && !o.petAtk) P.hp = Math.min(P.max, P.hp + d * P.ls);
    fx(F, { t: counter ? 'counter' : crit ? 'crit' : 'hitE', v: d });
    if (E.reflectT > 0) { const r = d * 0.35; dmgPlayer(F, r, true); }
    if (E.reflP && !o.petAtk) dmgPlayer(F, Math.min(d * E.reflP, F.P.max * 0.035), true); // v1.5: giới hạn phản đòn 3.5% máu tối đa mỗi đòn
  }

  function dmgPlayer(F, raw, pure) {
    const P = F.P;
    let d = raw;
    if (!pure) d *= 1 - P.def / (P.def + F.E.K);
    if (P.tdr) d *= 1 - P.tdr;
    if (P.drT > 0) d *= 1 - P.drV;
    if (P.shield > 0) { const a = Math.min(P.shield, d); P.shield -= a; d -= a; }
    P.hp -= d;
    fx(F, { t: 'hitP', v: d });
    return d;
  }

  // đòn của địch; trả về 'dodge' | 'perfect' | 'parry' | 'block' | 'hit'
  function enemyHit(F, mult, canDefend) {
    const P = F.P, E = F.E;
    // một nửa sát thương tỉ lệ với máu tối đa của người chơi → class trâu/giòn đều có thử thách
    let raw = E.atk * (0.5 + 0.5 * P.max / E.hpRef) * mult * E.power * (E.buffT > 0 ? 1 + E.buffV : 1) * HV.elemMult(E.el, P.el) * (F.enraged ? 2 : 1);
    if (canDefend) {
      if (P.dodgeNext) { P.dodgeNext = false; fx(F, { t: 'dodge' }); return 'dodge'; }
      const sinceD = F.t - P.dodgeAt, sinceB = F.t - P.blockAt;
      if (sinceD >= 0 && sinceD <= ACT.dodge.win) {
        if (sinceD <= ACT.dodge.perfect) { fx(F, { t: 'perfect' }); playerHit(F, 2.5, true); return 'perfect'; }
        fx(F, { t: 'dodge' }); return 'dodge';
      }
      if (sinceB >= 0 && sinceB <= ACT.block.win) {
        if (sinceB <= ACT.block.parry) { E.staggerT = 2.0; E.cast = null; fx(F, { t: 'parry' }); playerHit(F, 2.5, true); return 'parry'; }
        raw *= 0.4; fx(F, { t: 'block' });
        eLeech(F, dmgPlayer(F, raw)); return 'block';
      }
      if (P.intercept > 0) { raw *= 1 - P.intercept; P.intercept = 0; }
    }
    eLeech(F, dmgPlayer(F, raw));
    return 'hit';
  }

  function eLeech(F, d) { const E = F.E; if (E.ls && d > 0) E.hp = Math.min(E.max, E.hp + d * E.ls); }
  function resolveCast(F, s) {
    const P = F.P, E = F.E;
    const k = s.kind;
    if (k === 'heal') { const h = E.max * s.v; E.hp = Math.min(E.max, E.hp + h); fx(F, { t: 'healE', v: h }); return; }
    if (k === 'buff') { E.buffT = s.dur; E.buffV = s.v; fx(F, { t: 'buffE' }); return; }
    if (k === 'reflect') { E.reflectT = s.dur; fx(F, { t: 'reflect' }); return; }
    const r = enemyHit(F, k === 'dot' ? s.m * 0.6 : s.m, true);
    const landed = r === 'hit' || r === 'block';
    if (!landed) return;
    P.combo = 0;
    if (k === 'dot') { P.dotT = s.dur; P.dotV = E.atk * s.v; fx(F, { t: 'poison' }); }
    if (k === 'bind') { P.stunT = s.dur * (r === 'block' ? 0.5 : 1); fx(F, { t: 'stun' }); }
    if (k === 'seal') { P.sealT = s.dur; fx(F, { t: 'seal' }); }
  }

  function startCast(F, s) {
    if (F.traps > 0 && !s.unint) { F.traps--; F.E.staggerT = 1.5; fx(F, { t: 'trap' }); return; }
    F.E.cast = { s, t: s.cast, T: s.cast };
    F.plan = null;
    fx(F, { t: 'cast', s });
  }

  /* ---------------- hành động phòng thủ ---------------- */
  function act(F, a) {
    const P = F.P, E = F.E;
    if (F.done || P.stunT > 0 || P.acd[a] > 0) return false;
    if (a === 'dodge') { P.dodgeAt = F.t; P.acd.dodge = ACT.dodge.cd; fx(F, { t: 'actDodge' }); return true; }
    if (a === 'block') { P.blockAt = F.t; P.acd.block = ACT.block.cd; fx(F, { t: 'actBlock' }); return true; }
    if (a === 'intr') {
      if (!E.cast || E.cast.s.unint) return false;
      E.cast = null; E.staggerT = 1.0; P.acd.intr = ACT.intr.cd; fx(F, { t: 'intr' });
      return true;
    }
    return false;
  }

  /* ---------------- công pháp class (tự động) ---------------- */
  function useClassSkills(F, state) {
    const P = F.P, E = F.E;
    if (P.sealT > 0 || P.stunT > 0) return;
    const hpR = P.hp / P.max;
    const casting = E.cast && E.cast.t < 0.7;
    C.activesOf(state).forEach((id) => {
      if ((P.skCd[id] || 0) > 0) return;
      const S = HV.SKILLS[id], v = C.skillVal(state, id);
      let use = false;
      if (S.kind === 'heal') use = hpR < 0.5;
      else if (S.kind === 'hot') use = hpR < 0.7;
      else if (S.kind === 'shield') use = casting || hpR < 0.4;
      else if (S.kind === 'dr') use = casting;
      else if (S.kind === 'dodge') use = casting && !P.dodgeNext;
      else if (S.kind === 'intercept') use = !!(E.cast && (!E.cast.s.unint || E.cast.t < 0.6));
      else if (S.kind === 'strike') use = E.reflectT <= 0 && (!v.pet || (P.pet && P.pet.dead <= 0));
      if (!use) return;
      if (v.strike) playerHit(F, v.strike, false, { petAtk: v.pet ? P.pet.atk : 0, status: v.status, poise: v.poise });
      if (v.heal && P.pet && P.pet.dead <= 0) P.pet.hp = Math.min(P.pet.max, P.pet.hp + P.pet.max * v.heal);
      if (v.heal) { P.hp = Math.min(P.max, P.hp + P.max * v.heal); fx(F, { t: 'healP', v: P.max * v.heal }); }
      if (v.shield) P.shield += P.max * v.shield;
      if (v.dr) { P.drV = v.dr; P.drT = v.dur; }
      if (v.hot) { P.hotV = v.hot; P.hotT = v.dur; }
      if (v.dodge) P.dodgeNext = true;
      if (v.intercept) {
        if (v.sealE) E.sealT = v.sealE;
        if (E.cast && !E.cast.s.unint) { E.cast = null; E.staggerT = 1.5; fx(F, { t: 'intr' }); }
        else P.intercept = Math.min(0.9, v.intercept * clamp(0.8 + 0.2 * P.atkRatio, 0.8, 1.3));
      }
      P.skCd[id] = S.cd * (1 - P.cdr);
      F.uses[id] = (F.uses[id] || 0) + 1;
      fx(F, { t: 'skill', id });
    });
  }

  /* ---------------- AI phòng thủ (khi bật Tự động) ---------------- */
  function aiDefend(F) {
    const P = F.P, E = F.E;
    if (!E.cast || P.stunT > 0) return;
    const c = E.cast;
    if (!F.plan) {
      const r = Math.random();
      if (!c.s.unint && P.acd.intr <= 0 && r < 0.5) F.plan = { a: 'intr', at: c.T - 0.25 - Math.random() * 0.4 };
      else {
        const a = P.acd.dodge <= 0 ? 'dodge' : P.acd.block <= 0 ? 'block' : null;
        // aiSkill càng cao càng bấm sát lúc trúng đòn
        const late = a === 'block' ? 0.55 : 0.4;
        F.plan = a ? { a, at: Math.random() < F.aiSkill ? Math.random() * 0.2 : Math.random() * late } : { a: null };
      }
    }
    if (F.plan.a && c.t <= F.plan.at) { act(F, F.plan.a); F.plan.a = null; }
  }

  /* ---------------- vòng lặp ---------------- */
  function step(F, dt, state) {
    if (F.done) return;
    const P = F.P, E = F.E;
    F.t += dt;
    // timers người chơi
    for (const k in P.skCd) P.skCd[k] = Math.max(0, P.skCd[k] - dt);
    for (const k in P.acd) P.acd[k] = Math.max(0, P.acd[k] - dt);
    P.stunT = Math.max(0, P.stunT - dt); P.sealT = Math.max(0, P.sealT - dt); P.drT = Math.max(0, P.drT - dt);
    if (P.hotT > 0) { P.hp = Math.min(P.max, P.hp + P.max * P.hotV * dt); P.hotT -= dt; }
    if (P.dotT > 0) { dmgPlayer(F, P.dotV * dt); P.dotT -= dt; }
    P.hp = Math.min(P.max, P.hp + P.max * P.regen * dt);
    // môi trường
    if (E.env.dot) dmgPlayer(F, P.max * E.env.dot * dt, true);
    if (E.env.regen) E.hp = Math.min(E.max, E.hp + E.max * E.env.regen * dt);
    // timers địch
    E.staggerT = Math.max(0, E.staggerT - dt); E.buffT = Math.max(0, E.buffT - dt); E.reflectT = Math.max(0, E.reflectT - dt);
    if (!F.enraged && F.t > F.limit - 30 && F.kind !== 'mob') { F.enraged = true; fx(F, { t: 'enrage' }); }

    // người chơi tự đánh
    if (P.stunT <= 0) {
      P.atkT -= dt;
      if (P.atkT <= 0) { playerHit(F, 1, false, { basic: true }); P.atkT = P.itv * (1 + (E.env.slow || 0)); }
    }
    // linh thú
    (HV.STEP_HOOKS || []).forEach((h) => h(F, dt, state));
    if (P.pet) {
      const pet = P.pet;
      if (pet.dead > 0) { pet.dead -= dt; if (pet.dead <= 0) { pet.hp = pet.max; fx(F, { t: 'petBack' }); } }
      else { pet.t -= dt; if (pet.t <= 0) { pet.t = pet.itv; playerHit(F, 1, false, { petAtk: pet.atk }); } }
    }
    if (P.tali && P.stunT <= 0) {
      P.tali.t -= dt;
      if (P.tali.t <= 0) { P.tali.t = P.taliItv || 3; const pr = P.pierce; P.pierce = Math.max(pr, 0.5); playerHit(F, P.tali.m, false, {}); P.pierce = pr; fx(F, { t: 'tali' }); }
    }
    // hiệu ứng nguyên tố trên địch
    if (E.burnT > 0) { E.hp -= E.burnV * dt; E.burnT -= dt; }
    if (E.summonT != null) { E.summonT -= dt; if (E.summonT <= 0) { E.summonT = 15; E.power *= 1.08; fx(F, { t: 'summon' }); } }
    E.frozenT = Math.max(0, (E.frozenT || 0) - dt); E.shredT = Math.max(0, (E.shredT || 0) - dt); E.sealT = Math.max(0, (E.sealT || 0) - dt);
    useClassSkills(F, state);
    if (F.auto) aiDefend(F);

    // địch
    if (E.staggerT <= 0) {
      const frz = E.frozenT > 0 ? 0.6 : 1;
      if (E.cast) {
        E.cast.t -= dt * E.castSpd * frz * (E.castMul || 1);
        if (E.cast.t <= 0) { const s = E.cast.s; E.cast = null; resolveCast(F, s); }
      } else {
        E.atkT -= dt * frz;
        if (E.atkT <= 0) {
          // linh thú có 35% đỡ đòn đánh thường thay chủ
          if (P.pet && P.pet.dead <= 0 && Math.random() < 0.35) {
            const pd = E.atk * E.power * (E.buffT > 0 ? 1 + E.buffV : 1) * 0.6;
            P.pet.hp -= pd; fx(F, { t: 'petHit', v: pd });
            if (P.pet.hp <= 0) { P.pet.hp = 0; P.pet.dead = 10; fx(F, { t: 'petDown' }); }
          } else enemyHit(F, 1, true);
          E.atkT = E.itv / Math.sqrt(E.power);
        }
        if (E.ult) {
          E.ultCd -= dt;
          if (E.ultCd <= 0) { startCast(F, E.ult); E.ultCd = 11; }
        }
        if (!E.cast) {
          E.castCd -= dt;
          if (E.castCd <= 0 && E.sealT <= 0 && E.d.skills && E.d.skills.length) {
            startCast(F, E.d.skills[Math.floor(Math.random() * E.d.skills.length)]);
            E.castCd = E.d.castEvery / E.castSpd / (E.castMul || 1);
          }
        }
      }
    }

    // phase
    const ph = E.d.phases && E.d.phases[E.phase];
    if (ph && E.hp > 0 && E.hp / E.max <= ph.at) {
      E.phase++;
      if (ph.env) Object.assign(E.env, ph.env);
      if (ph.power) { E.power = ph.power.atk; E.castSpd = ph.power.cast; }
      if (ph.ult) { E.ult = ph.ult; E.ultCd = 1.5; }
      fx(F, { t: 'phase', n: E.phase + 1, ph });
    }

    if (P.hp <= 0) { P.hp = 0; F.done = true; F.win = false; }
    else if (E.hp <= 0 && E.revive) { E.revive = false; E.hp = E.max * 0.3; E.phase = Math.max(E.phase, 0); fx(F, { t: 'revive' }); }
    else if (E.hp <= 0) { E.hp = 0; F.done = true; F.win = true; }
    else if (F.t >= F.limit) { F.done = true; F.win = false; }
  }

  function run(F, state, secs, dt) {
    dt = dt || 0.05;
    let left = secs;
    while (left > 0 && !F.done) { step(F, Math.min(dt, left), state); left -= dt; }
  }

  /* ---------------- quái thường (săn yêu) ----------------
   * v1.2: săn quái là nguồn tu vi chính. Chọn độ hung hiểm: quái mạnh hơn → thưởng nhiều hơn.
   * Bại trận: dừng săn, thụ thương và MẤT một phần tu vi hiện tại. */
  HV.DANGER = [
    { icon: '🌿', vi: 'Bình Địa', en: 'Safe Ground', pow: 1, rew: 1, elite: 0.08, lose: 0.1, inj: 45 },
    { icon: '⚠', vi: 'Hiểm Địa', en: 'Perilous Land', pow: 2.2, rew: 1.8, elite: 0.12, lose: 0.15, inj: 60 },
    { icon: '☠', vi: 'Tuyệt Địa', en: 'Deadly Land', pow: 4, rew: 3, elite: 0.16, lose: 0.2, inj: 90 },
    { icon: '💀', vi: 'Tử Địa', en: 'Land of Death', pow: 7, rew: 5, elite: 0.22, lose: 0.3, inj: 120 },
  ];
  const dangerOf = (state) => HV.DANGER[Math.max(0, Math.min(HV.DANGER.length - 1, state.danger || 0))];
  function mobDef(state) {
    const pool = HV.MOBS[state.loc] || HV.MOBS.bacbo;
    const D = dangerOf(state);
    const W = HV.worldMobMod ? HV.worldMobMod(state) : { pow: 1 };
    const elite = Math.random() < D.elite;
    const m = elite ? pool.elite : pool.list[Math.floor(Math.random() * pool.list.length)];
    const RG = HV.Map.region(state.loc);
    const mapP = RG && RG.mobP ? RG.mobP : 1 + 0.12 * ((HV.Map.mapOf(state.loc) || 1) - 1); // v1.8: bản đồ cao hơn → quái mạnh hơn; v2.2: khu có mobP riêng
    const hpP = Math.sqrt(D.pow * W.pow) * mapP, atkP = Math.pow(D.pow * W.pow, 1.35) * mapP;
    return Object.assign({ tier: elite ? 'elite' : 'mob' }, m,
      elite ? { hpM: 1.2 * hpP, atkM: 0.14 * atkP, castEvery: 6, skills: [m.skill], aspd: 1.7 } : { hpM: 0.45 * hpP, atkM: 0.1 * atkP, aspd: 1.9, skills: D.pow > 3 ? [sk1(m)] : [] });
  }
  // quái ở Tuyệt Địa / Tử Địa biết dùng chiêu
  const sk1 = (m) => ({ vi: 'Hung Kích', en: 'Savage Strike', kind: 'hit', m: 2.0, cast: 1.2 });

  // phần thưởng tỉ lệ với thời gian trận: Bình Địa ≈ tu luyện ×2.6, Hiểm ×3.9, Tuyệt ×5.8, Tử ×9
  function mobReward(state, elite, secs) {
    const k = Math.max(2, secs + 1.2) * dangerOf(state).rew * (HV.worldMobMod ? HV.worldMobMod(state).rew : 1);
    const eff = elite ? { tuvi: k * 2.6, stones: k * 1.5 } : { tuvi: k * 1.6, stones: k * 0.6 };
    if (elite && Math.random() < 0.25) eff.pill = { tukhi: 1 };
    return HV.Events.apply(state, eff);
  }

  function huntTick(state, dt) {
    if (!state.hunt || state.trib || state._bf) return;
    if (!state._hf) {
      state._hr = (state._hr || 0) - dt;
      if (state._hr > 0) return;
      const d = mobDef(state);
      state._hf = newFight(state, d, state.level, 'mob');
      state._hf.mob = d; state._hf.loc = state.loc;
    }
    const F = state._hf;
    if (F.loc && F.loc !== state.loc) { state._hf = null; return; } // v1.8: đổi khu vực → quái mới ngay
    const hs = HV.HUNT_SPEED ? HV.HUNT_SPEED(state) : 1; // v2.0: tọa kỵ
    run(F, state, Math.min(dt * hs, 20), 0.05);
    if (!F.done) return;
    state._hf = null;
    state._hlast = { mob: F.mob, win: F.win, ph: F.P.hp / F.P.max, el: F.P.el }; // v2.2.8: giữ con vừa đánh để UI hiện (người mạnh diệt quái trong 1 nhịp)
    state._hr = 1.2 / (HV.HUNT_SPEED ? HV.HUNT_SPEED(state) : 1);
    const elite = F.mob.tier === 'elite';
    Object.keys(F.uses).forEach((id) => C.addSkillXp(state, id, F.uses[id] * 0.5));
    if (F.win) {
      const res = mobReward(state, elite, F.t);
      state.hk = (state.hk || 0) + 1;
      (HV.KILL_HOOKS || []).forEach((f) => f(state, 'mob', F.mob));
      C.emit(state, 'mobKill', { mob: F.mob, res, elite });
    } else {
      const D = dangerOf(state);
      const lost = state.tuvi * D.lose;
      state.tuvi -= lost;
      state.hunt = false;
      state.injury = Math.max(state.injury, D.inj);
      state.hd = (state.hd || 0) + 1;
      C.emit(state, 'mobLose', { mob: F.mob, lost });
    }
  }

  /* ---------------- boss ---------------- */
  const now = () => Date.now();
  // boss chặn đường của cảnh giới hiện tại (theo thứ tự 'after' nếu có nhiều boss)
  function gateBossFor(state) {
    const r = C.realmOf(state.level);
    return HV.BOSSES.find((b) => (b.tier === 'gate' || b.tier === 'final') && b.gate === r && !state.gates[b.id] && (!b.after || state.gates[b.after])) || null;
  }
  function bossAvailable(state, b) {
    if (state.crippled || state.trib || state._bf) return false;
    if (b.tier === 'gate' || b.tier === 'final') return gateBossFor(state) === b && C.isBottleneck(state);
    if (b.tier === 'mythic') return state.faction === b.faction && respawnLeft(state, b) <= 0;
    if (b.tier === 'forbidden') return C.realmOf(state.maxLevel || state.level) >= (b.realm || 0) && respawnLeft(state, b) <= 0;
    const here = b.spot ? state.spot === b.spot : state.loc === b.region;
    return here && respawnLeft(state, b) <= 0;
  }
  function respawnLeft(state, b) { return Math.max(0, ((state.bossCd[b.id] || 0) - now()) / 1000); }
  function localBosses(state) {
    return HV.BOSSES.filter((b) => (b.tier === 'regional' || b.tier === 'mini') && (b.spot ? HV.Map.spotOpen(state, HV.Map.spot(b.spot)) && HV.Map.spot(b.spot).region === state.loc : b.region === state.loc));
  }

  function startBoss(state, id) {
    const b = BOSS[id];
    if (!b || !bossAvailable(state, b)) return null;
    (HV.BOSS_PREP || []).forEach((h) => h(b, state));
    const F = newFight(state, b, bossLevel(b, state), b.tier);
    F.boss = b;
    state._bf = F;
    state.hunt = state.hunt; // giữ trạng thái săn, tạm dừng khi đánh boss
    if (b.tier === 'gate' || b.tier === 'final') { state.bfPending = b.id; } // thoát giữa chừng = thua
    return F;
  }

  function finishBoss(state) {
    const F = state._bf;
    if (!F || !F.done) return null;
    const b = F.boss;
    state._bf = null;
    state.bfPending = null;
    Object.keys(F.uses).forEach((id) => C.addSkillXp(state, id, F.uses[id]));
    const out = { win: F.win, b, res: [] };
    if (F.win) {
      state.bossKills[b.id] = (state.bossKills[b.id] || 0) + 1;
      const first = !state.firstKill[b.id];
      state.firstKill[b.id] = true;
      const rw = Object.assign({}, b.reward);
      if (!first && (b.tier === 'regional' || b.tier === 'mini' || b.tier === 'forbidden' || b.tier === 'legend')) { delete rw.perm; if (Math.random() < 0.3) rw.pill = { phacanh: 1 }; }
      out.first = first;
      out.res = HV.Events.apply(state, rw);
      if (b.tier === 'gate' || b.tier === 'final') { state.gates[b.id] = true; state.gateEver[b.id] = true; }
      if (b.tier === 'final') state.ascended = true;
      const resp = (HV.BOSS_TIER[b.tier] || {}).respawn;
      if (resp) state.bossCd[b.id] = now() + resp * 1000;
      (HV.KILL_HOOKS || []).forEach((f) => f(state, 'boss', b));
      C.emit(state, 'bossWin', { id: b.id });
    } else {
      if (b.tier === 'gate' || b.tier === 'final') {
        state.crippled = b.id;
        state.hunt = false;
        C.emit(state, 'crippled', { id: b.id });
      } else {
        state.injury = Math.max(state.injury, 120);
        state.bossCd[b.id] = now() + 60 * 1000;
      }
    }
    return out;
  }

  // Dự đoán tỉ lệ thắng (mô phỏng với AI tự động)
  function predict(state, id, n) {
    const b = BOSS[id];
    n = n || 30;
    (HV.BOSS_PREP || []).forEach((h) => h(b, state));
    let w = 0;
    for (let i = 0; i < n; i++) {
      const F = newFight(state, b, bossLevel(b, state), b.tier);
      run(F, state, F.limit + 1, 0.05);
      if (F.win) w++;
    }
    // mô phỏng không tính kinh nghiệm công pháp
    return w / n;
  }

  /* ---------------- v1.5: bỏ qua boss chặn đường đã thắng ở kiếp trước ----------------
   * state.gateEver giữ qua Trùng Sinh. Khi tới bình cảnh có boss đã từng thắng → vượt luôn, vẫn nhận thưởng lần đầu của kiếp này. */
  const canSkipGate = (state) => { const b = gateBossFor(state); return !!(b && state.gateEver[b.id] && C.isBottleneck(state) && !state.crippled && !state.trib && !state._bf); };
  function skipGate(state) {
    if (!canSkipGate(state)) return null;
    const b = gateBossFor(state);
    state.gates[b.id] = true;
    const first = !state.firstKill[b.id];
    state.firstKill[b.id] = true;
    const res = first ? HV.Events.apply(state, b.reward || {}) : [];
    if (b.tier === 'final') state.ascended = true;
    (HV.KILL_HOOKS || []).forEach((f) => f(state, 'gateSkip', b));
    C.emit(state, 'gateSkip', { id: b.id, res });
    return { b, res };
  }
  function autoGateTick(state) { if (state.autoGate === false) return; let n = 0; while (n++ < 5 && skipGate(state)); }

  /* ---------------- hook ---------------- */
  HV.BREAK_GUARDS.push((s) => !s.crippled && !gateBossFor(s));
  HV.MODS.push((s) => (s.crippled ? { cultX: 0 } : {}));
  HV.TICKS.push(huntTick);
  HV.TICKS.push(autoGateTick);
  HV.ON_NEW.push((s) => {
    if (!s.gates) s.gates = {};
    if (!s.bossKills) s.bossKills = {};
    if (!s.firstKill) s.firstKill = {};
    if (!s.bossCd) s.bossCd = {};
    if (s.hunt === undefined) s.hunt = false;
    if (s.crippled === undefined) s.crippled = null;
    if (s.hk === undefined) s.hk = 0;
    if (s.danger === undefined) s.danger = 0;
    if (!s.gateEver) s.gateEver = {};
    if (s.autoGate === undefined) s.autoGate = true;
  });
  HV.ON_LOAD.push((s) => {
    // save cũ: coi như đã diệt các boss chặn đường ở cảnh giới thấp hơn hiện tại
    if (s.migr === 'v1') {
      const r = C.realmOf(s.level);
      HV.BOSSES.forEach((b) => { if ((b.tier === 'gate' || b.tier === 'final') && b.gate < r) s.gates[b.id] = true; });
      s.crippled = null; s.bfPending = null;
      s.migr = 'done';
    }
    // v1.5: save cũ — mọi boss chặn đường dưới cảnh giới cao nhất từng đạt coi như đã thắng
    if (!s.gateEverInit) {
      const rm = C.realmOf(s.maxLevel || s.level);
      HV.BOSSES.forEach((b) => { if ((b.tier === 'gate' || b.tier === 'final') && (b.gate < rm || s.gates[b.id])) s.gateEver[b.id] = true; });
      s.gateEverInit = true;
    }
    // thoát trang giữa trận boss chặn đường = thua
    if (s.bfPending) { s.crippled = s.bfPending; s.bfPending = null; s.hunt = false; }
  });
  HV.ON_REBIRTH.push((s) => { s.gates = {}; s.firstKill = {}; s.crippled = null; s.bfPending = null; s.hunt = false; s._hf = null; });

  HV.Combat = { mobReward, _hit: playerHit, _dmgP: dmgPlayer, _fx: fx, dangerOf, peakOf, BOSS, bossLevel, playerEl, newFight, step, run, act, mobDef, gateBossFor, canSkipGate, skipGate, bossAvailable, respawnLeft, localBosses, startBoss, finishBoss, predict };
})(typeof window !== 'undefined' ? window : globalThis);
