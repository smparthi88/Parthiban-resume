'use client';
import { useEffect, useState } from 'react';
import * as R from '../../data/resume';
import { entries } from '../../data/entries';
import { allProofs } from '../../lib/proofdb';

const T = ({ head, rows }) => (
  <table>
    <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
  </table>
);
const L = ({ items }) => <ul>{items.map((t, i) => <li key={i}>{t}</li>)}</ul>;
const H = ({ children }) => <h2>{children}</h2>;

export default function Full() {
  const p = R.profile;
  const [withProofs, setWith] = useState(false);
  const [proofs, setProofs] = useState([]);

  useEffect(() => {
    allProofs().then((list) => setProofs(list.map((r) => ({ ...r, url: URL.createObjectURL(r.blob) })))).catch(() => {});
  }, []);

  const order = Object.fromEntries(entries.map((e, i) => [e.id, i]));
  const title = Object.fromEntries(entries.map((e) => [e.id, `${e.section}: ${e.title}`]));
  const sorted = [...proofs].sort((a, b) => (order[a.entry] ?? 0) - (order[b.entry] ?? 0));
  const imgs = sorted.filter((r) => r.type.startsWith('image/'));
  const others = sorted.filter((r) => !r.type.startsWith('image/'));

  return (
    <div className="fullwrap">
      <div className="toolbar">
        <a href="/">← Resume</a>
        <a href="/proofs">Attach proofs</a>
        <label><input type="checkbox" checked={withProofs} onChange={(e) => setWith(e.target.checked)} /> Add attached image proofs after the resume ({imgs.length})</label>
        <button className="pri" onClick={() => window.print()}>Print / Save as PDF</button>
      </div>

      <article className="doc">
        <header className="dh">
          <div>
            <h1>{p.name.toUpperCase()}</h1>
            <div className="dd">{p.role}, {p.org}</div>
            <div className="da">{p.address}</div>
            <div className="da">Mobile: {p.phone} | Email: {p.email} | GitHub: {p.github}</div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photo.jpg" alt="" />
        </header>

        <H>Objective</H><p>{p.about}</p>
        <H>Experience</H>
        <T head={['Institution', 'Period']} rows={R.experience.map((e) => [e.inst, e.when])} />
        <H>Education</H>
        <T head={['Degree', 'Institution', 'Year', 'Score']} rows={R.education} />
        <H>Subjects handled</H><p>{R.subjects.join(', ')}</p>
        <H>Journal</H><L items={R.journals.map((j) => `${j[0]} — ${j[1]}`)} />
        <H>Books</H><L items={R.books.map((j) => `${j[0]} — ${j[1]}`)} />
        <H>Conference papers</H><L items={R.conferences.map((j) => `${j[0]} — ${j[1]}`)} />
        <H>Patent</H><L items={R.patents.map((j) => `${j[0]} — ${j[1]}`)} />
        <H>Projects</H><L items={R.projects.map((x) => `${x.title}: ${x.desc} (${x.link})`)} />
        <H>Certifications</H><L items={R.certifications} />
        <H>Faculty development programmes &amp; workshops</H>
        <T head={['Programme', 'Organised by', 'Year']} rows={R.fdp} />
        <H>NPTEL &amp; IIT Bombay courses</H>
        <T head={['Course', 'Offered by', 'Score', 'Remarks']} rows={R.nptel} />
        <H>Responsibilities</H>
        <L items={[...R.recentRoles, ...R.earlierRoles]} />
        <H>Professional memberships</H><L items={R.memberships} />
        <H>Declaration</H>
        <p>I hereby declare that the information furnished above is true and correct to the best of my knowledge and belief.</p>
        <div className="sign">({p.name.toUpperCase()})</div>
      </article>

      {withProofs && imgs.map((r) => (
        <section className="proofpage" key={r.id}>
          <div className="pcap">{title[r.entry] || r.name}</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={r.url} alt={r.name} />
        </section>
      ))}
      {withProofs && others.length > 0 && (
        <div className="toolbar noprint-note">
          {others.length} PDF proof(s) cannot be merged here. Open them from the Attach proofs page and print them separately.
        </div>
      )}
    </div>
  );
}
