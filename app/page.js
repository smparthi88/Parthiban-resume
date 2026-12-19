import * as R from '../data/resume';

const Table = ({ head, rows }) => (
  <div className="tw">
    <table>
      <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>{r.map((c, j) => <td key={j}>{j === 0 && head[0] === 'Degree' ? <b>{c}</b> : c}</td>)}</tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Items = ({ items }) => (
  <ul className="clean">
    {items.map(([t, s]) => (
      <li key={t}>{t}{s && <small>{s}</small>}</li>
    ))}
  </ul>
);

const Sub = ({ children, first }) => <h3 style={{ margin: first ? '0 0 8px' : '18px 0 8px' }}>{children}</h3>;

export default function Page() {
  const p = R.profile;
  return (
    <>
      <div className="nav"><div className="in">
        <b>{p.name}</b>
        <a href="#about">About</a><a href="#experience">Experience</a><a href="#education">Education</a>
        <a href="#research">Research</a><a href="#projects">Projects</a>
        <a className="h" href="#training">Training</a><a className="h" href="#roles">Roles</a><a href="#contact">Contact</a>
        <a href="/full" style={{ fontWeight: 600 }}>Full view / PDF</a><a href="/proofs">Proofs</a>
      </div></div>

      <header className="hero"><div className="in">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photo.jpg" alt={`Portrait of ${p.name}`} />
        <div>
          <h1>{p.name}</h1>
          <div className="q">{p.quals}</div>
          <div className="role">{p.role}</div>
          <div className="org">{p.org}</div>
          <div className="chips">
            <a href={`mailto:${p.email}`}>{p.email}</a>
            <a href={`tel:${p.phone.replace(/\s/g, '')}`}>{p.phone}</a>
            <a href={`https://${p.github}`} target="_blank" rel="noopener noreferrer">{p.github}</a>
          </div>
        </div>
      </div></header>

      <main>
        <section id="about">
          <h2>About</h2>
          <div className="card">{p.about}</div>
          <div className="stats">
            {R.stats.map(([n, l]) => <div className="stat" key={l}><b>{n}</b><span>{l}</span></div>)}
          </div>
        </section>

        <section id="experience">
          <h2>Experience <small>Assistant Professor</small></h2>
          <div className="tl">
            {R.experience.map((e) => (
              <div className={`it${e.now ? ' now' : ''}`} key={e.inst}>
                <h3>{e.inst}{e.now && <span className="badge">Current</span>}</h3>
                <div className="when">{e.when}</div>
              </div>
            ))}
          </div>
          <Sub>Subjects handled</Sub>
          <div className="card">{R.subjects.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
        </section>

        <section id="education">
          <h2>Education</h2>
          <Table head={['Degree', 'Institution', 'Year', 'Score']} rows={R.education} />
        </section>

        <section id="research">
          <h2>Research &amp; Publications</h2>
          <Sub first>Journal (under review)</Sub><Items items={R.journals} />
          <Sub>Books</Sub><Items items={R.books} />
          <Sub>Conference papers</Sub><Items items={R.conferences} />
          <Sub>Patent</Sub><Items items={R.patents} />
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="cols">
            {R.projects.map((x) => (
              <div className="card proj" key={x.title}>
                <h3>{x.title}</h3><span>{x.desc}</span>
                <a href={`https://${x.link}`} target="_blank" rel="noopener noreferrer">{x.link}</a>
              </div>
            ))}
          </div>
        </section>

        <section id="training">
          <h2>Training &amp; Certifications</h2>
          <Sub first>Certifications</Sub>
          <Items items={R.certifications.map((c) => [c])} />
          <Sub>Faculty development programmes &amp; workshops</Sub>
          <Table head={['Programme', 'Organised by', 'Year']} rows={R.fdp} />
          <Sub>NPTEL &amp; IIT Bombay courses</Sub>
          <Table head={['Course', 'Offered by', 'Score', 'Remarks']} rows={R.nptel} />
        </section>

        <section id="roles">
          <h2>Responsibilities &amp; Memberships</h2>
          <div className="cols">
            {[
              ['Recent roles (Kongunadu College, IT Dept)', R.recentRoles],
              ['Earlier institutions', R.earlierRoles],
              ['Professional memberships', R.memberships],
            ].map(([t, l]) => (
              <div className="card" key={t}>
                <h3 style={{ marginTop: 0 }}>{t}</h3>
                <ul style={{ margin: 0, paddingLeft: 20 }}>{l.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <div className="contact">
            <div className="card"><b>Email</b><br /><a href={`mailto:${p.email}`}>{p.email}</a></div>
            <div className="card"><b>Phone</b><br /><a href={`tel:${p.phone.replace(/\s/g, '')}`}>{p.phone}</a></div>
            <div className="card"><b>GitHub</b><br /><a href={`https://${p.github}`} target="_blank" rel="noopener noreferrer">{p.github}</a></div>
            <div className="card"><b>Address</b><br />{p.address}</div>
          </div>
        </section>
      </main>
      <footer>© {p.name} · Resume web page</footer>
    </>
  );
}
