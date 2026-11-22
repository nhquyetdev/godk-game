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

    async submitScore(state) {
      if (!this.enabled()) return false;
      await req('PUT', 'leaderboard/' + state.uid, {
        name: String(state.name).slice(0, 20),
        maxLevel: state.maxLevel,
        cls: state.cls,
        rebirths: state.rebirths,
        ts: { '.sv': 'timestamp' },
      });
      return true;
    },

    async top(n) {
      if (!this.enabled()) return [];
      n = n || HV.CONFIG.LEADERBOARD_SIZE;
      const data = await req('GET', 'leaderboard', undefined, 'orderBy=%22maxLevel%22&limitToLast=' + n);
      const arr = Object.keys(data || {}).map((uid) => Object.assign({ uid }, data[uid]));
      arr.sort((a, b) => b.maxLevel - a.maxLevel || (a.ts || 0) - (b.ts || 0));
      return arr;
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
