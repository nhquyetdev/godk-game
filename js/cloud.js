/* ============================================================
 * HUYỀN VIỆT — ONLINE (Firebase Realtime Database qua REST, không cần SDK)
 * /leaderboard/{uid} : { name, maxLevel, cls, rebirths, ts }
 * /saves/{uid}       : chuỗi JSON save (uid = mã khôi phục)
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const base = () => (HV.CONFIG.FIREBASE_DB_URL || '').trim().replace(/\/+$/, '');
  const url = (p, q) => base() + '/' + p + '.json' + (q ? '?' + q : '');

  async function req(method, p, body, q) {
    const res = await fetch(url(p, q), {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }

  HV.Cloud = {
    enabled: () => !!base(),
    req, // v2.3: Tông Môn dùng chung

    async submitScore(state) {
      if (!this.enabled()) return false;
      const rec = {
        name: String(state.name).slice(0, 20),
        maxLevel: state.maxLevel,
        cls: state.cls,
        rebirths: state.rebirths,
        v: 2,
        asc: !!state.ascended,
        boss: HV.totalBoss ? HV.totalBoss() : 0,
        dq: Math.min(1e300, Math.floor(state.dq || 0)),
        tw: state.towerBest || 0,
        ts: { '.sv': 'timestamp' },
      };
      // v2.3: danh hiệu đang đeo (trường mới). Rules chưa publish → tự bỏ trường này.
      if (state.ach && state.ach.title && !this._noTt) rec.tt = state.ach.title;
      // v1.9: Ma Thú mạnh nhất (trường mới). Nếu rules chưa publish → gửi lại không có trường này.
      const mt = HV.MaThu ? HV.MaThu.lbCode(state) : 0;
      if (mt && !this._noMt) {
        const bb = HV.Arena && HV.Arena.bestBeast(state), mtp = bb ? HV.Arena.encode(bb) : '';
        if (mtp && !this._noMtp) { try { await req('PUT', 'leaderboard/' + state.uid, Object.assign({ mt, mtp }, rec)); return true; } catch (e) { this._noMtp = true; } }
        try { await req('PUT', 'leaderboard/' + state.uid, Object.assign({ mt }, rec)); return true; } catch (e) { this._noMt = true; }
      }
      try { await req('PUT', 'leaderboard/' + state.uid, rec); } catch (e) { if (!rec.tt) throw e; this._noTt = true; delete rec.tt; await req('PUT', 'leaderboard/' + state.uid, rec); }
      return true;
    },

    async top(n) {
      if (!this.enabled()) return [];
      n = n || HV.CONFIG.LEADERBOARD_SIZE;
      const data = await req('GET', 'leaderboard', undefined, 'orderBy=%22maxLevel%22&limitToLast=' + n);
      // bản ghi cũ (v1.0–1.1, chưa có v) được quy đổi sang cấp mới để so sánh công bằng
      const arr = Object.keys(data || {}).map((uid) => Object.assign({ uid }, data[uid])).map((e) => Object.assign(e, { lv: e.v >= 2 ? e.maxLevel : HV.migrateLevel(e.maxLevel) }));
      arr.sort((a, b) => b.lv - a.lv || (a.ts || 0) - (b.ts || 0));
      return arr;
    },

    // Sơn Tinh – Thủy Tinh: tổng Công Trạng của từng người chơi
    async worldGet() { return this.enabled() ? req('GET', 'world/players') : {}; },
    async worldPut(state) {
      if (!this.enabled() || !state.faction) return false;
      await req('PUT', 'world/players/' + state.uid, { f: state.faction, m: Math.floor(state.meritTotal || 0), n: String(state.name).slice(0, 20) });
      return true;
    },

    async save(state) {
      if (!this.enabled()) return false;
      await req('PUT', 'saves/' + state.uid, HV.Core.serialize(state));
      return true;
    },

    async load(code) {
      if (!this.enabled()) return null;
      code = String(code || '').trim().toLowerCase();
      if (!/^[a-z0-9]{10,40}$/.test(code)) return null;
      const s = await req('GET', 'saves/' + code);
      return s ? HV.Core.deserialize(s) : null;
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
