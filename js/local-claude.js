// Stands in for claude.ai's storage and download features so the apps work on any web host.
// Data is saved in this browser only. AI lookups and photo storage are not available.
(function () {
  if (window.claude) return;
  const listeners = {};
  const key = n => "skrillaverse." + n;
  const read = n => { try { return JSON.parse(localStorage.getItem(key(n))) || {}; } catch (e) { return {}; } };
  const snapshot = n => ({ metadata: { fromCache: false }, docs: Object.entries(read(n)).map(([id, d]) => ({ id, data: () => d })) });
  const emit = n => (listeners[n] || []).forEach(f => f(snapshot(n)));
  function write(n, change) {
    const all = read(n); change(all);
    localStorage.setItem(key(n), JSON.stringify(all)); // throws when storage is full or blocked
    emit(n);
  }
  const db = {
    collection: n => ({
      doc: (id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7)) => ({
        id,
        set: async data => write(n, all => { all[id] = data; }),
        delete: async () => write(n, all => { delete all[id]; })
      }),
      onSnapshot(next) { (listeners[n] = listeners[n] || []).push(next); setTimeout(() => next(snapshot(n))); }
    })
  };
  const downloads = {
    async save({ filename, data }) {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([data])); a.download = filename; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
  };
  window.claude = { use: async name => ({ db, downloads })[name] || null };
})();
