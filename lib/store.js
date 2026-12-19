'use client';
import { useEffect, useRef, useState } from 'react';

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const B = (p, a) => a.map((t, i) => ({ id: `${p}-${i}`, t }));
const R = (p, a) => a.map((c, i) => ({ id: `${p}-${i}`, c }));

// Default content = the resume PDF. Government ID numbers are intentionally blank:
// this repository and site are public, so DOB, parents' names and all ID numbers are left blank here and typed in privately (stored only in your browser).
export const DEFAULT = {
  header: {
    name: 'S. PARTHIBAN',
    desig: 'Assistant Professor | Department of Computer Science and Engineering, JJ College of Engineering and Technology, Tiruchirappalli',
    address: 'Kavarapatti, V. Periyapatty Village, Manapparai Taluk, Trichy District, Tamil Nadu',
    contact: 'Mobile: +91 9791917478   |   Email: parthi88@live.in   |   GitHub: github.com/smparthi88',
  },
  objective:
    'Dedicated and result-oriented academician with over 13 years of teaching experience in Computer Science and Information Technology, seeking to contribute to a progressive institution through quality teaching, research, and active involvement in academic and administrative responsibilities.',
  education: {
    head: ['Degree', 'Institution / University', 'Year', '% / CGPA', 'Class'],
    rows: R('edu', [
      ['Ph.D. (Pursuing)', 'Anna University', 'Pursuing', '8.75 CGPA', '-'],
      ['M.E. – Computer Science & Engineering', 'JJ College of Engineering and Technology, Anna University', '2013', '6.9 CGPA', 'First Class'],
      ['B.E. – Computer Science & Engineering', 'Kurinji College of Engineering and Technology, Anna University', '2010', '62%', 'Second Class'],
      ['HSC', "St. Antony's Hr. Sec. School, Manapparai (State Board)", '2005', '55%', 'First Class'],
      ['SSLC', "St. Antony's Hr. Sec. School, Manapparai (State Board)", '2003', '72%', 'First Class'],
    ]),
  },
  experience: {
    head: ['Institution', 'Designation', 'From', 'To', 'Duration'],
    rows: R('exp', [
      ['JJ College of Engineering and Technology, Tiruchirappalli', 'Assistant Professor', 'Nov 2026', 'Present', ''],
      ['Kongunadu College of Engineering and Technology', 'Assistant Professor', '19.06.2023', '16.11.2026', '3 Yrs 4 Mths'],
      ['Mahendra Institute of Engineering and Technology', 'Assistant Professor', '20.04.2022', '09.06.2023', '1 Yr 2 Mths'],
      ['Kurinji College of Engineering and Technology', 'Assistant Professor', '05.08.2019', '15.04.2022', '2 Yrs 8 Mths'],
      ['VKS College of Engineering and Technology', 'Assistant Professor', '01.07.2013', '30.07.2019', '6 Years'],
    ]),
  },
  certifications: B('cert', [
    'Certified by Microsoft as Technical Specialist in Windows-based .NET (MCTS)',
    'Certified by NIIT, Chandigarh — Participant, AICTE Recognized Faculty Development Programme',
  ]),
  books: B('book', [
    'Data Warehousing and Data Mining — The Charulatha Publications, 2022',
    'Principles of Software Engineering — Pearson India Education Services Pvt. Ltd., 2025',
    'Data Structures Using C++ — The Charulatha Publications, 2025',
    'Architecting Agentic Intelligence: Integrating Generative Models With Autonomous Decision Frameworks — Jhanvika Technologies Publishing House, 2026',
  ]),
  conferences: B('conf', [
    'Enhanced Forgery Detection of Fake Face in Forensic Investigation using Convolution Neural Network (2024)',
    'An IoT Based AI-Driven System for Automated Classification and Segregation of Ayurvedic Leaves in Agricultural Applications — DOI: 10.1109/ICVADV63329.2025.10961001',
    'Multimodal Learning — Optimized Product Recommendation Interface for SME E-Commerce Platforms (2025)',
    'Harnessing Finessing Fintech Innovations: Exploring the Role of AI and Blockchain in Promoting Financial Inclusion (2025)',
    'Smart IOT-Enabled Precision Irrigation System with AI-Driven Predictions (2026)',
    'A Quantum Neural Network Framework for Proactive Ethical Risk Mitigation in High-Stakes Autonomous Decision-Making — DOI: 10.1109/ICSSAS68835.2026.11559308',
    'IoT Enabled Early Warning System For Forest Fire Detection And Rapid Response — DOI: 10.1109/ICIMA68728.2026.11564844',
    'Spatial Data Retrieval using both Quality and Distance Preference using Top-K Algorithm — International Journal of Computer Applications (0975-8887), ICSEM13CS069, 2013',
  ]),
  research: B('res', [
    'DRL-Based Adaptive Backup Optimization Framework with Predictive Retrieval and Trust-Aware Management for Edge–Cloud Environments — Scientific Reports (Springer Nature) — Review completed',
  ]),
  patent: B('pat', [
    'Non-Destructive System and Method for Extracting Core and Sheath Water from Living Banana Plants — Published/Granted, Application No. 202541058345, dated 18.06.2025 (Co-inventor).',
  ]),
  projects: B('proj', [
    'Ph.D. Project 1: DRL-Based Adaptive Backup Optimization for Edge–Cloud Environments — github.com/smparthi88/DRL-Adaptive-Backup-Optimization',
    'Ph.D. Project 2: RL-Based Data Resilience (experiments on Google Borg cluster traces) — github.com/smparthi88/RL-Based-Data-Resilience',
    "Strategic Plan Monitoring System — web and Android app for the IT Department's month-wise strategic plan follow-up: faculty and student achievement entry, HOD and admin approval workflow, and IQAC reports (Supabase, Vercel) — strategic-plan-app-nu.vercel.app",
    'Timetable Management System — faculty and subject masters, subject–faculty allotment and weekly class timetable generation — github.com/smparthi88/time-table-app',
    'Institute Event Venue Booking System — user sign-up with admin approval, hall booking with time-clash check, calendar dashboard and email confirmations — venue-booking-five.vercel.app',
  ]),
  fdp: B('fdp', [
    'Quantum Computing for Secure Information System (40-hour Online FDP, sponsored by MeitY, Govt. of India) — E&ICT Academy, NIT Warangal in association with SVNIT, Surat (2026)',
    'International Online Cybersecurity Workshop — ACM Student Chapter, VIT Chennai (2026)',
    'AI Strategies and Project Management — NITTTR, Chandigarh (2026)',
    'Role of Indian Knowledge System and Skill Development in Technical Education — NITTTR, Chandigarh (2026)',
    'Java Business Application — EduPyramids, SINE, IIT Bombay (2026)',
    'Online Learning and Evaluation — NITTTR, Chandigarh (2025)',
    'Advanced C++ — EduPyramids, SINE, IIT Bombay (2025)',
    'Microsoft Power BI Data Analyst Associate — Aadhavan College of Arts and Science (2026)',
    'AI and Cloud based Tools for Research — NITTTR, Chandigarh (2025)',
    "ATAL FDP: Cross-Modality Innovation — Generative AI in Language, Image Intelligence and Medical Advancements — Bharati Vidyapeeth's COE (2025)",
    'Enhancing Research Capabilities for Academic Career Progression — KCET (2024)',
    'Research Writing & Publication Strategies — MBien Analytica & Systems, Adonic Informatics (2024)',
    'Digital Tools for Teaching and Learning — NITTTR, Chandigarh (2024)',
    'Ethical Hacking & Cyber Security – Trends and Technologies — KCET, IT Dept (2023)',
    'Technology Innovations and Employment Generation for Sustainable Rural Development — NITTTR, Chandigarh (2022)',
    'RDBMS PostgreSQL, PHP and MySQL, HTML — Spoken Tutorial Project, IIT Bombay',
  ]),
  nptel: {
    head: ['Course', 'Offered By', 'Grade', 'Remarks'],
    rows: R('nptel', [
      ['Human Computer Interaction', 'NPTEL', '79', 'Silver'],
      ['Introduction to Internet of Things', 'NPTEL', '61', 'Elite'],
      ['Cloud Computing', 'NPTEL', '56', '-'],
      ['Java Business Application', 'IIT Bombay', '90', '-'],
      ['Advanced C++', 'IIT Bombay', '70', '-'],
      ['PHP and MySQL', 'IIT Bombay', '72', '-'],
      ['HTML', 'IIT Bombay', '92', '-'],
      ['RDBMS PostgreSQL', 'IIT Bombay', '85', '-'],
      ['LaTeX', 'IIT Bombay', '68', '-'],
    ]),
  },
  subjects: B('sub', [
    'Data Structures Using C++, C++ and Data Structures, Data Structures, Algorithms',
    'Structured Programming using C, Computer Fundamentals and C Programming',
    'Python Programming, Problem Solving and Python Programming, Object Oriented Programming',
    'User Interface Design, Introduction to Edge Computing, Cloud Computing',
    'Internet Programming, Database Management System, TCP/IP Design and Implementation',
    'Professional Ethics in Engineering, Universal Human Values-2',
  ]),
  resp: [
    {
      id: 'respc', title: 'Current — Kongunadu College of Engineering and Technology',
      items: B('rc', [
        "Serving as the Strategic Plan Coordinator for the Department of Information Technology, monitoring the month-wise progress of the department's strategic plan parameters and preparing the follow-up reports.",
        'Working as the Timetable In-charge of the department, preparing and maintaining the class-wise and faculty-wise timetables every semester.',
        "Coordinating the preparation of the Department Academic Calendar in line with the institution's academic schedule and ensuring its adherence.",
        "Coordinating the documentation and reporting of Students' Achievements in academic, co-curricular and extra-curricular activities for the department.",
      ]),
    },
    {
      id: 'respp', title: 'Previous Institutions',
      items: B('rp', [
        "Served as the Faculty Champion for the Naan Mudhalvan Scheme of the Government of Tamil Nadu at Mahendra Institute of Engineering and Technology, acting as the SPOC to coordinate the scheme's skill-development courses for students (2023).",
        'Served as an Evaluator for the Nalaiya Thiran programme (2022).',
        'Organised Industrial Visits for students to provide industry exposure (2021).',
        'Served as the Examination Cell Coordinator, handling the conduct of examinations (2019).',
        'Acted as the Anna University and AICTE Inspection Coordinator, preparing the department for affiliation and approval inspections (2016).',
        'Served as Project Coordinator (2015), Class Advisor (2014) and Training & Placement Coordinator (2013).',
        'Appointed by Anna University as Examiner for Central Valuation — 25 times; appointed as External Examiner for Practical/Project Viva-Voce Examinations — 31 times.',
      ]),
    },
  ],
  memberships: B('mem', [
    'Computer Society of India (CSI) — Individual Member, No. I1506544 (2024–2028)',
    'The Indian Society for Technical Education (ISTE) — Life Member, No. LM 142460',
    'International Association of Engineers (IAENG) — Member, No. 392004',
  ]),
  personal: {
    head: ['Field', 'Details'],
    rows: [
      ['Father\u2019s Name', ''], ['Mother\u2019s Name', ''], ['Date of Birth', ''],
      ['Gender', 'Male'], ['Marital Status', 'Married'], ['Nationality', 'Indian'], ['Languages Known', 'Tamil and English'],
      ['AICTE Faculty ID', ''], ['Anna University Faculty Code (COE)', ''], ['AU Affiliation Faculty ID', ''],
      ['PF UAN', ''], ['APAAR ID', ''], ['Aadhaar No.', ''], ['PAN No.', ''],
    ].map((c, i) => ({ id: `per-${i}`, c, priv: i < 3 || i >= 7 })),
  },
  reference: B('ref', [
    'Dr. R. Asokan',
    'Principal, Kongunadu College of Engineering and Technology (Autonomous),',
    'Thottiam, Trichy – 621 215.',
    'Email: principal@kongunadu.ac.in | Mobile: 8012505050',
  ]),
  declaration: 'I hereby declare that the information furnished above is true and correct to the best of my knowledge and belief.',
  signName: '(S. PARTHIBAN)',
};

// Section layout, in the same order as the resume PDF.
export const SECTIONS = [
  { key: 'objective', title: 'Career Objective', type: 'text' },
  { key: 'education', title: 'Educational Qualifications', type: 'table', proof: true },
  { key: 'experience', title: 'Professional Experience', type: 'table', proof: true },
  { key: 'certifications', title: 'Certifications', type: 'list', proof: true },
  { key: 'books', title: 'Books / Book Chapters Published', type: 'list', proof: true },
  { key: 'conferences', title: 'International Conference Publications', type: 'list', proof: true },
  { key: 'research', title: 'Current Research (Ph.D. Journal Work)', type: 'list', proof: true },
  { key: 'patent', title: 'Patent', type: 'list', proof: true },
  { key: 'projects', title: 'Projects Developed (GitHub: github.com/smparthi88)', type: 'list' },
  { key: 'fdp', title: 'Faculty Development Programmes / Certifications Attended', type: 'list', proof: true },
  { key: 'nptel', title: 'NPTEL / Online Certifications', type: 'table', proof: true },
  { key: 'subjects', title: 'Subjects Handled', type: 'list' },
  { key: 'resp', title: 'Other Responsibilities', type: 'groups' },
  { key: 'memberships', title: 'Professional Memberships', type: 'list', proof: true },
  { key: 'personal', title: 'Personal Details', type: 'table', proof: true, kv: true },
  { key: 'reference', title: 'Reference', type: 'lines' },
  { key: 'declaration', title: 'Declaration', type: 'text' },
];

export const entriesOf = (d) => {
  const out = [];
  for (const s of SECTIONS) {
    if (!s.proof) continue;
    if (s.type === 'table') d[s.key].rows.forEach((r) => out.push({ id: r.id, section: s.title, title: r.c[0], sub: r.c.slice(1).filter(Boolean).join(' · ') }));
    else d[s.key].forEach((r) => out.push({ id: r.id, section: s.title, title: r.t, sub: '' }));
  }
  return out;
};

const KEY = 'parthibanResumeV2';
export function useResume() {
  const [data, setData] = useState(DEFAULT);
  const [ready, setReady] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    try {
      const s = localStorage.getItem(KEY);
      if (s) setData({ ...DEFAULT, ...JSON.parse(s) });
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    if (first.current) { first.current = false; return; }
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {}
  }, [data, ready]);
  const update = (fn) => setData((d) => { const c = JSON.parse(JSON.stringify(d)); fn(c); return c; });
  const replace = (d) => setData({ ...DEFAULT, ...d });
  const reset = () => { try { localStorage.removeItem(KEY); } catch {} setData(DEFAULT); };
  return { data, update, replace, reset, ready };
}
