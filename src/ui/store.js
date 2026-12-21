// Recent drawings and their settings, kept in this browser (IndexedDB), so
// inlays opens where it was left. Fails quietly: then it just starts empty.
const DB = 'ncinlay', STORE = 'kv';
// inlays used to share ncCAM's database ('nccam'); drawings kept there are
// copied over once (the old entries are left for ncCAM to ignore)
const OLD_DB = 'nccam';

function open() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run(mode, fn) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const req = fn(tx.objectStore(STORE));
    tx.oncomplete = () => { db.close(); resolve(req?.result); };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  });
}

export const load = (key) => run('readonly', (s) => s.get(key)).catch(() => null);
export const save = (key, value) => run('readwrite', (s) => s.put(value, key)).catch(() => {});
export const remove = (key) => run('readwrite', (s) => s.delete(key)).catch(() => {});

// Recent parts: an index ('recent': [{ key, name, size, savedAt }], newest
// first) and each part's file and settings under 'part:<key>'
export const RECENT_MAX = 10;
// Only the drawings inlays opens are listed (the old shared database also
// held ncCAM's parts)
// (and typed texts, named <words>.text)
export const mine = (r) => /\.(dxf|svg|pdf|ai|text)$/i.test(r?.name || '');
const all = async () => { const l = await load('recent'); return Array.isArray(l) ? l : []; };
// Name, size and a hash of the bytes: two binary STLs with the same name and
// triangle count are the same size
export const partKey = (name, bytes) => `${name}|${bytes.byteLength}|${fnv(bytes)}`;
function fnv(buf) {
  const b = new Uint8Array(buf);
  let h = 0x811c9dc5;
  for (let i = 0; i < b.length; i++) { h ^= b[i]; h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(36);
}
// Keys before the hash: name|size
const legacyKey = (name, bytes) => `${name}|${bytes.byteLength}`;

// Copies inlays' drawings out of ncCAM's database, once. Never creates or
// changes the old database.
export async function migrate() {
  return; // inlays is new: nothing to copy from ncCAM
  try {
    if (await load('migrated')) return;
    const old = await new Promise((resolve) => {
      const req = indexedDB.open(OLD_DB, 1);
      req.onupgradeneeded = () => { req.transaction.abort(); resolve(null); };
      req.onsuccess = () => resolve(req.result);
      req.onerror = req.onblocked = () => resolve(null);
    });
    if (old) {
      try {
        const get = (k) => new Promise((res) => {
          const r = old.transaction(STORE, 'readonly').objectStore(STORE).get(k);
          r.onsuccess = () => res(r.result);
          r.onerror = () => res(undefined);
        });
        const list = ((await get('recent')) || []).filter(mine);
        for (const r of list) {
          const rec = await get(`part:${r.key}`);
          if (rec) await save(`part:${r.key}`, rec);
        }
        if (list.length && !Array.isArray(await load('recent'))) await save('recent', list);
      } finally { old.close(); }
    }
    await save('migrated', true);
  } catch { /* try again next time */ }
}

export async function recent() {
  await migrate();
  const list = await load('recent');
  if (Array.isArray(list)) return list.filter(mine);
  // Before the list: only the last part was kept
  const last = await load('last');
  if (!last?.bytes) return [];
  const key = partKey(last.name, last.bytes);
  await save(`part:${key}`, last);
  const made = [{ key, name: last.name, size: last.bytes.byteLength, savedAt: last.savedAt || Date.now() }];
  await save('recent', made);
  await remove('last');
  return made;
}

// Saves the part and puts it first; returns the new list (inlays' own)
export async function keep(record, list, key = partKey(record.name, record.bytes)) {
  await save(`part:${key}`, record);
  const old = legacyKey(record.name, record.bytes);
  if (list.some((r) => r.key === old)) await remove(`part:${old}`);
  const next = [{ key, name: record.name, size: record.bytes.byteLength, savedAt: record.savedAt }, ...list.filter((r) => r.key !== key && r.key !== old)];
  for (const r of next.slice(RECENT_MAX)) await remove(`part:${r.key}`);
  const mineNow = next.slice(0, RECENT_MAX);
  await save('recent', [...mineNow, ...(await all()).filter((r) => !mine(r))]);
  return mineNow;
}

export async function forget(key, list) {
  await remove(`part:${key}`);
  const next = list.filter((r) => r.key !== key);
  await save('recent', [...next, ...(await all()).filter((r) => !mine(r))]);
  return next;
}
