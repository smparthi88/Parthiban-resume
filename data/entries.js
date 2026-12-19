import * as R from './resume';

// Every item a proof can be attached to. Ids are stable so attached files stay linked.
const mk = (section, prefix, rows, title, sub) =>
  rows.map((r, i) => ({ id: `${prefix}-${i}`, section, title: title(r), sub: sub(r) }));

export const entries = [
  ...mk('Education', 'edu', R.education, (r) => r[0], (r) => `${r[1]} · ${r[2]}`),
  ...mk('Experience', 'exp', R.experience, (r) => r.inst, (r) => r.when),
  ...mk('Books', 'book', R.books, (r) => r[0], (r) => r[1]),
  ...mk('Journal', 'jour', R.journals, (r) => r[0], (r) => r[1]),
  ...mk('Conference papers', 'conf', R.conferences, (r) => r[0], (r) => r[1]),
  ...mk('Patent', 'pat', R.patents, (r) => r[0], (r) => r[1]),
  ...mk('Certifications', 'cert', R.certifications.map((c) => [c]), (r) => r[0], () => ''),
  ...mk('FDP & workshops', 'fdp', R.fdp, (r) => r[0], (r) => `${r[1]} · ${r[2]}`),
  ...mk('NPTEL & IIT Bombay', 'nptel', R.nptel, (r) => r[0], (r) => `${r[1]} · score ${r[2]}`),
  ...mk('Memberships', 'mem', R.memberships.map((m) => [m]), (r) => r[0], () => ''),
];

export const sections = [...new Set(entries.map((e) => e.section))];
