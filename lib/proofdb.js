// Proof files are stored in this browser (IndexedDB). They are not uploaded anywhere.
const DB = 'parthibanProofs';
const open = () =>
  new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => {
      const s = r.result.createObjectStore('files', { keyPath: 'id' });
      s.createIndex('entry', 'entry');
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });

const run = async (mode, fn) => {
  const db = await open();
  return new Promise((res, rej) => {
    const t = db.transaction('files', mode);
    const out = fn(t.objectStore('files'));
    t.oncomplete = () => res(out && out.result);
    t.onerror = () => rej(t.error);
  });
};

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const allProofs = () => run('readonly', (s) => s.getAll());
export const putProof = (rec) => run('readwrite', (s) => s.put(rec));
export const delProof = (id) => run('readwrite', (s) => s.delete(id));

export const addFiles = async (entry, fileList) => {
  for (const f of fileList) {
    await putProof({ id: uid(), entry, name: f.name, type: f.type, size: f.size, added: new Date().toISOString().slice(0, 10), blob: f });
  }
};

const toDataUrl = (blob) =>
  new Promise((res) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.readAsDataURL(blob);
  });

export const exportBackup = async () => {
  const list = await allProofs();
  const out = [];
  for (const p of list) out.push({ ...p, blob: undefined, data: await toDataUrl(p.blob) });
  return new Blob([JSON.stringify({ v: 1, files: out })], { type: 'application/json' });
};

export const importBackup = async (file) => {
  const j = JSON.parse(await file.text());
  let n = 0;
  for (const p of j.files || []) {
    const blob = await (await fetch(p.data)).blob();
    await putProof({ id: p.id, entry: p.entry, name: p.name, type: p.type, size: p.size, added: p.added, blob });
    n++;
  }
  return n;
};
