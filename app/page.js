'use client';
import { useEffect, useRef, useState } from 'react';
import { SECTIONS, entriesOf, uid, useResume } from '../lib/store';
import { allProofs } from '../lib/proofdb';

// Text that becomes editable in Edit mode. Saves when you click away.
function Ed({ v, on, edit, ph }) {
  if (!edit) return <>{v}</>;
  return (
    <span className="ed" contentEditable suppressContentEditableWarning data-ph={ph || 'type here'}
      onBlur={(e) => { const t = e.currentTarget.innerText.replace(/\n+$/g, ''); if (t !== v) on(t); }}>{v}</span>
  );
}

export default function Resume() {
  const { data: d, update, replace, reset, ready } = useResume();
  const [edit, setEdit] = useState(false);
  const [withProofs, setWith] = useState(false);
  const [proofs, setProofs] = useState([]);
  const [msg, setMsg] = useState('');
  const fileIn = useRef(null);

  useEffect(() => {
    allProofs().then((l) => setProofs(l.map((r) => ({ ...r, url: URL.createObjectURL(r.blob) })))).catch(() => {});
  }, []);

  const entries = entriesOf(d);
  const order = Object.fromEntries(entries.map((e, i) => [e.id, i]));
  const label = Object.fromEntries(entries.map((e) => [e.id, `${e.section}: ${e.title}`]));
  const imgs = proofs.filter((r) => r.type.startsWith('image/') && label[r.entry]).sort((a, b) => order[a.entry] - order[b.entry]);
  const pdfs = proofs.filter((r) => !r.type.startsWith('image/') && label[r.entry]);

  const backup = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 1)], { type: 'application/json' }));
    a.download = 'resume-data-backup.json'; a.click();
  };
  const restore = async (f) => {
    if (!f) return;
    try { replace(JSON.parse(await f.text())); setMsg('Restored from backup.'); } catch { setMsg('That file could not be read.'); }
  };

  // ---- generic list helpers (key may be a top-level list or a responsibility group) ----
  const listOf = (c, key, gid) => (gid ? c.resp.find((g) => g.id === gid).items : c[key]);
  const setItem = (key, id, t, gid) => update((c) => { listOf(c, key, gid).find((x) => x.id === id).t = t; });
  const delItem = (key, id, gid) => update((c) => { const l = listOf(c, key, gid); l.splice(l.findIndex((x) => x.id === id), 1); });
  const addItem = (key, gid) => update((c) => { listOf(c, key, gid).push({ id: uid(), t: 'New entry' }); });

  const List = ({ k, gid, items, bullets = true }) => (
    <>
      <ul className={bullets ? '' : 'nob'}>
        {items.map((x) => (
          <li key={x.id}>
            <Ed edit={edit} v={x.t} on={(t) => setItem(k, x.id, t, gid)} />
            {edit && <button className="x noprint" title="Delete this line" onClick={() => delItem(k, x.id, gid)}>✕</button>}
          </li>
        ))}
      </ul>
      {edit && <button className="add noprint" onClick={() => addItem(k, gid)}>+ Add line</button>}
    </>
  );

  const Table = ({ s }) => {
    const t = d[s.key];
    const rows = edit ? t.rows : t.rows.filter((r) => !r.priv || r.c[1]);
    return (
      <>
        <table className={s.kv ? 'kv' : ''}>
          {!s.kv && <thead><tr>{t.head.map((h, i) => <th key={i}>{h}</th>)}{edit && <th className="noprint" />}</tr></thead>}
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                {r.c.map((cell, i) => (
                  <td key={i}>
                    <Ed edit={edit} v={cell} ph={r.priv && i === 1 ? 'private – stays in this browser only' : undefined}
                      on={(v) => update((c) => { c[s.key].rows.find((x) => x.id === r.id).c[i] = v; })} />
                  </td>
                ))}
                {edit && <td className="noprint w"><button className="x" title="Delete row" onClick={() => update((c) => { const rr = c[s.key].rows; rr.splice(rr.findIndex((x) => x.id === r.id), 1); })}>✕</button></td>}
              </tr>
            ))}
          </tbody>
        </table>
        {edit && <button className="add noprint" onClick={() => update((c) => { c[s.key].rows.push({ id: uid(), c: t.head.map(() => ''), priv: false }); })}>+ Add row</button>}
      </>
    );
  };

  const body = (s) => {
    if (s.type === 'text') return <p><Ed edit={edit} v={d[s.key]} on={(v) => update((c) => { c[s.key] = v; })} /></p>;
    if (s.type === 'table') return Table({ s });
    if (s.type === 'list') return List({ k: s.key, items: d[s.key] });
    if (s.type === 'lines') return List({ k: s.key, items: d[s.key], bullets: false });
    if (s.type === 'groups') return d.resp.map((g) => (
      <div key={g.id}>
        <h3><Ed edit={edit} v={g.title} on={(v) => update((c) => { c.resp.find((x) => x.id === g.id).title = v; })} /></h3>
        {List({ k: 'resp', gid: g.id, items: g.items })}
      </div>
    ));
    return null;
  };

  return (
    <div className="fullwrap">
      <div className="toolbar noprint">
        <b>Resume</b>
        <button className={edit ? 'pri' : ''} onClick={() => setEdit(!edit)}>{edit ? '✔ Done editing' : '✏ Edit'}</button>
        <a href="/proofs">Attach proofs</a>
        <label><input type="checkbox" checked={withProofs} onChange={(e) => setWith(e.target.checked)} /> add image proofs after resume ({imgs.length})</label>
        <span className="sp" />
        <button onClick={backup}>Backup</button>
        <button onClick={() => fileIn.current.click()}>Restore</button>
        <input ref={fileIn} type="file" accept=".json" hidden onChange={(e) => { restore(e.target.files[0]); e.target.value = ''; }} />
        <button onClick={() => { if (confirm('Discard all your edits and go back to the original resume?')) reset(); }}>Reset</button>
        <button className="pri" onClick={() => window.print()}>Print / Save as PDF</button>
      </div>
      {edit && <div className="editnote noprint">Edit mode: click any text to change it. Use ✕ to delete a line or row, and “+ Add” to add one. Changes save automatically in <b>this browser</b> only. {msg}</div>}
      {!edit && msg && <div className="editnote noprint">{msg}</div>}

      <article className="doc" style={{ opacity: ready ? 1 : 0.4 }}>
        <header className="dh">
          <div>
            <h1><Ed edit={edit} v={d.header.name} on={(v) => update((c) => { c.header.name = v; })} /></h1>
            <div className="dd"><Ed edit={edit} v={d.header.desig} on={(v) => update((c) => { c.header.desig = v; })} /></div>
            <div className="da"><Ed edit={edit} v={d.header.address} on={(v) => update((c) => { c.header.address = v; })} /></div>
            <div className="da"><Ed edit={edit} v={d.header.contact} on={(v) => update((c) => { c.header.contact = v; })} /></div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photo.jpg" alt="" />
        </header>

        {SECTIONS.map((s) => (
          <section key={s.key} className={'sec-' + s.key + (s.key === 'declaration' ? ' decl' : '')}>
            <h2>{s.title}</h2>
            {body(s)}
          </section>
        ))}
        <div className="sign"><Ed edit={edit} v={d.signName} on={(v) => update((c) => { c.signName = v; })} /></div>
      </article>

      {withProofs && imgs.map((r) => (
        <section className="proofpage" key={r.id}>
          <div className="pcap">{label[r.entry]}</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={r.url} alt={r.name} />
        </section>
      ))}
      {withProofs && pdfs.length > 0 && <div className="editnote noprint">{pdfs.length} PDF proof(s) cannot be merged here. Open them from Attach proofs and print them separately.</div>}
    </div>
  );
}
