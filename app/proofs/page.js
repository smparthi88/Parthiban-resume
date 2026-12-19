'use client';
import { useEffect, useRef, useState } from 'react';
import { entriesOf, useResume, SECTIONS } from '../../lib/store';
import { addFiles, allProofs, delProof, exportBackup, importBackup } from '../../lib/proofdb';

const kb = (n) => (n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB');

export default function Proofs() {
  const { data } = useResume();
  const entries = entriesOf(data);
  const sections = SECTIONS.filter((x) => x.proof).map((x) => x.title);
  const [files, setFiles] = useState([]);
  const [view, setView] = useState(null); // {rec,url}
  const [open, setOpen] = useState('Educational Qualifications');
  const [msg, setMsg] = useState('');
  const restore = useRef(null);

  const load = async () => {
    try { setFiles(await allProofs()); } catch { setMsg('Storage is not available in this browser.'); }
  };
  useEffect(() => { load(); }, []);

  const attach = async (entry, list) => {
    if (!list || !list.length) return;
    await addFiles(entry, [...list]);
    await load();
  };
  const remove = async (rec) => {
    if (!confirm(`Remove "${rec.name}"?`)) return;
    await delProof(rec.id);
    await load();
  };
  const show = (rec) => setView({ rec, url: URL.createObjectURL(rec.blob) });
  const close = () => { if (view) URL.revokeObjectURL(view.url); setView(null); };
  const download = (rec) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(rec.blob); a.download = rec.name; a.click();
  };
  const printFile = () => {
    if (isImg(view.rec)) {
      const f = document.createElement('iframe');
      f.style.cssText = 'position:fixed;width:0;height:0;border:0';
      f.srcdoc = `<style>@page{margin:10mm}body{margin:0;text-align:center}img{max-width:100%;max-height:270mm}</style><img src="${view.url}" onload="setTimeout(()=>{print()},200)">`;
      document.body.appendChild(f);
      setTimeout(() => f.remove(), 60000);
      return;
    }
    const f = document.getElementById('pv');
    try { f.contentWindow.focus(); f.contentWindow.print(); } catch { window.open(view.url); }
  };
  const backup = async () => {
    const b = await exportBackup();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = 'resume-proofs-backup.json'; a.click();
  };
  const doRestore = async (f) => {
    if (!f) return;
    try { setMsg(`Restored ${await importBackup(f)} file(s).`); await load(); } catch { setMsg('That backup file could not be read.'); }
  };

  const by = (id) => files.filter((f) => f.entry === id);
  const isImg = (r) => r.type.startsWith('image/');

  return (
    <>
      <div className="nav"><div className="in">
        <b>Proofs</b>
        <a href="/">← Resume</a>
        <button onClick={backup}>Backup</button>
        <button onClick={() => restore.current.click()}>Restore</button>
        <input ref={restore} type="file" accept=".json" hidden onChange={(e) => { doRestore(e.target.files[0]); e.target.value = ''; }} />
      </div></div>
      <main>
        <h2>Attach proofs <small>{files.length} file(s) attached</small></h2>
        <div className="card note">
          Attach certificates and documents to each entry (PDF or image). Files stay <b>only in this browser on this device</b> and are
          never uploaded. Use <b>Backup</b> to save them as a file and <b>Restore</b> to load them on another device.
          {msg && <div style={{ marginTop: 6, color: '#1b6e3a' }}>{msg}</div>}
        </div>
        <div className="tabs">
          {sections.map((s) => (
            <button key={s} className={s === open ? 'on' : ''} onClick={() => setOpen(s)}>
              {s} <span>{entries.filter((e) => e.section === s).reduce((n, e) => n + by(e.id).length, 0)}</span>
            </button>
          ))}
        </div>
        {entries.filter((e) => e.section === open).map((e) => (
          <div className="card" key={e.id}>
            <div className="erow">
              <div><b>{e.title}</b>{e.sub && <small className="sub">{e.sub}</small>}</div>
              <label className="btn">+ Attach
                <input type="file" multiple accept="application/pdf,image/*" hidden onChange={(ev) => { attach(e.id, ev.target.files); ev.target.value = ''; }} />
              </label>
            </div>
            {by(e.id).map((r) => (
              <div className="frow" key={r.id}>
                <span>📎 {r.name} <small>{kb(r.size)} · {r.added}</small></span>
                <span className="fb">
                  <button onClick={() => show(r)}>View</button>
                  <button onClick={() => download(r)}>Download</button>
                  <button className="dan" onClick={() => remove(r)}>Remove</button>
                </span>
              </div>
            ))}
          </div>
        ))}
      </main>

      {view && (
        <div className="modal" onClick={close}>
          <div className="box" onClick={(e) => e.stopPropagation()}>
            <div className="bh"><b>{view.rec.name}</b>
              <span><button onClick={printFile}>Print</button> <button onClick={close}>Close</button></span></div>
            <div className="bb">
              {isImg(view.rec) ? <img id="pvi" src={view.url} alt={view.rec.name} /> : <iframe id="pv" src={view.url} title={view.rec.name} />}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
