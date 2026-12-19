export interface DypcoeiTabItem {
  id: 'post' | 'duties' | 'department';
  label: string;
  heading: string;
  summary: string;
  details: { label: string; value: string }[];
}

export interface SubjectSpecialty {
  id: string;
  code: string;
  name: string;
  shortName: string;
  semester: string;
  masteryPercent: number;
  passRate: string;
  batchesTaught: number;
  toneHz: number;
  approach: string;
  focusAreas: string[];
  highlightMetric: string;
}

export interface TeachingAward {
  id: string;
  index: string;
  year: string;
  title: string;
  category: string;
  issuer: string;
  metricBadge: string;
  summary: string;
  details: { label: string; value: string }[];
  icon: 'award' | 'badge' | 'graduation' | 'sparkles';
}

export const DYPCOEI_INFO = {
  collegeName: 'Dr. D. Y. Patil College of Engineering and Innovation',
  shortCollege: 'DYPCOEI, Varale',
  campusLocation: 'Varale, Talegaon Dabhade, Pune',
  postTitle: 'Associate Professor & Academic Coordinator',
  department: 'Department of Core Engineering',
  office: 'Academic Block A · Cabin 208, DYPCOEI, Varale',
  email: 'j.vance@dypcoei.edu.in',
};

export const DYPCOEI_TABS: DypcoeiTabItem[] = [
  {
    id: 'post',
    label: 'Current Post',
    heading: 'Associate Professor & Academic Coordinator',
    summary:
      'Serving full-time at Dr. D. Y. Patil College of Engineering and Innovation, Varale—leading undergraduate classroom delivery, internal assessment quality, and student mentoring.',
    details: [
      { label: 'Institution', value: 'DYPCOEI, Varale, Pune' },
      { label: 'Designation', value: 'Associate Professor' },
      { label: 'Additional Post', value: 'First-Year Academic Coordinator' },
      { label: 'Faculty Cabin', value: 'Academic Block A · 208' },
    ],
  },
  {
    id: 'duties',
    label: 'Key Duties',
    heading: 'Teaching Standards & Student Guidance',
    summary:
      'Focused on clear theory teaching, fair university exam preparation, and consistent academic support rather than heavy industrial project loads.',
    details: [
      { label: 'Academic Focus', value: 'Core Theory & Concept Clarity' },
      { label: 'Mentoring Role', value: 'Faculty Guardian (60 Students/Yr)' },
      { label: 'Assessment', value: 'Outcome-Based Question Setting' },
      { label: 'Remedial Support', value: 'Weekly Exam Doubt Clinics' },
    ],
  },
  {
    id: 'department',
    label: 'Department',
    heading: 'Department of Core Engineering · DYPCOEI',
    summary:
      'Building strong mathematical and engineering fundamentals for incoming batches across Savitribai Phule Pune University (SPPU) curricula.',
    details: [
      { label: 'University', value: 'SPPU Affiliated Curriculum' },
      { label: 'Campus', value: 'Varale · Pune District' },
      { label: 'Avg. Pass Rate', value: '98.6% Across Core Batches' },
      { label: 'Student Feedback', value: '4.9 / 5.0 Average Rating' },
    ],
  },
];

export const SUBJECT_SPECIALTIES: SubjectSpecialty[] = [
  {
    id: 'mechanics',
    code: 'ENG-101',
    name: 'Engineering Mechanics',
    shortName: 'Mechanics',
    semester: 'First Year · Core',
    masteryPercent: 98,
    passRate: '100%',
    batchesTaught: 18,
    toneHz: 261.63,
    approach:
      'Breaks free-body diagrams, trusses, and friction down into step-by-step visual reasoning so students solve exam numericals confidently without rote memorization.',
    focusAreas: ['Equilibrium & Free-Body Diagrams', 'Friction & Belt Drives', 'Centroids & Inertia'],
    highlightMetric: '5 straight 100% pass batches',
  },
  {
    id: 'math',
    code: 'MAT-102',
    name: 'Applied Mathematics',
    shortName: 'Engg. Math',
    semester: 'Sem I & II · Core',
    masteryPercent: 96,
    passRate: '98.4%',
    batchesTaught: 14,
    toneHz: 329.63,
    approach:
      'Connects differential equations, matrices, and calculus directly to physical engineering intuition with clean formula sheets and quick error-checking habits.',
    focusAreas: ['Linear Algebra & Matrices', 'Differential Equations', 'Fourier & Laplace Intuition'],
    highlightMetric: '9.1 avg. internal quiz score',
  },
  {
    id: 'electrical',
    code: 'ELE-104',
    name: 'Basic Electrical Engg.',
    shortName: 'Electrical',
    semester: 'First Year · Core',
    masteryPercent: 95,
    passRate: '97.8%',
    batchesTaught: 12,
    toneHz: 392.0,
    approach:
      'Simplifies AC/DC networks, phasor diagrams, and resonance curves using everyday analogies and blackboard derivation templates loved by beginners.',
    focusAreas: ['DC Theorems & Nodal Analysis', 'Single-Phase AC & Phasors', 'Transformers & Resonance'],
    highlightMetric: '4.9 / 5.0 clarity feedback',
  },
  {
    id: 'signals',
    code: 'SIG-204',
    name: 'Signals & Systems',
    shortName: 'Signals',
    semester: 'Second Year · Core',
    masteryPercent: 94,
    passRate: '98.2%',
    batchesTaught: 9,
    toneHz: 440.0,
    approach:
      'Demystifies time-to-frequency transforms, convolution, and stability plots through clean geometric sketches and intuitive classroom examples.',
    focusAreas: ['Continuous & Discrete Signals', 'Convolution & LTI Systems', 'Z-Transform Fundamentals'],
    highlightMetric: 'Top 1% NPTEL subject score',
  },
];

export const TEACHING_AWARDS: TeachingAward[] = [
  {
    id: 'best-teacher',
    index: '01',
    year: '2025',
    title: 'Best Teacher Award',
    category: 'Teaching Excellence',
    issuer: 'DYPCOEI, Varale',
    metricBadge: '3× Consecutive',
    summary:
      'Voted highest for classroom clarity, approachability, and consistent semester pass results across three straight academic years.',
    details: [
      { label: 'Awarded By', value: 'Dr. D. Y. Patil College of Engg. & Innovation' },
      { label: 'Student Rating', value: '4.9 / 5.0 Anonymous Score' },
      { label: 'Years Won', value: '2023, 2024 & 2025' },
      { label: 'Recognition', value: 'Academic Excellence Trophy' },
    ],
    icon: 'award',
  },
  {
    id: 'nptel-gold',
    index: '02',
    year: '2024',
    title: 'NPTEL Elite + Gold',
    category: 'Teaching Course Award',
    issuer: 'SWAYAM · National Board',
    metricBadge: 'Top 1% Score',
    summary:
      'Earned the highest Elite Gold band in national Faculty Development & Outcome-Based Teaching certification courses.',
    details: [
      { label: 'Certification', value: 'Elite + Gold Medal Band' },
      { label: 'Final Score', value: '96 / 100 Nationwide' },
      { label: 'Course Track', value: 'Outcome-Based Pedagogy & Signals' },
      { label: 'Training Hours', value: '42 Accredited FDP Hours' },
    ],
    icon: 'badge',
  },
  {
    id: 'university-gold',
    index: '03',
    year: '2012',
    title: 'University Gold Medal',
    category: 'Academic Rank',
    issuer: 'SPPU Merit Distinction',
    metricBadge: 'Rank 1 · 9.82 CGPA',
    summary:
      'First Class with Distinction across both engineering degrees, anchored by University First Rank and Chancellor’s Gold Medal.',
    details: [
      { label: 'B.Tech Standing', value: 'University First Rank (9.74)' },
      { label: 'M.Tech Honor', value: 'Chancellor’s Gold Medal (9.82)' },
      { label: 'Entrance Score', value: 'GATE 99.4 Percentile' },
      { label: 'Teaching License', value: 'Qualified NET & FDP Trainer' },
    ],
    icon: 'graduation',
  },
  {
    id: 'pass-rate-citation',
    index: '04',
    year: '2025',
    title: '100% Pass Rate Citation',
    category: 'Classroom Outcome',
    issuer: 'Academic Council, DYPCOEI',
    metricBadge: '5 Semesters',
    summary:
      'Special faculty commendation for guiding five consecutive core engineering batches to zero backlogs through structured mentoring.',
    details: [
      { label: 'Record Streak', value: '5 Consecutive Semesters' },
      { label: 'Students Cleared', value: '420+ First-Attempt Passes' },
      { label: 'Distinction Share', value: '62% Above 75% Marks' },
      { label: 'Core Subject', value: 'Engineering Mechanics' },
    ],
    icon: 'sparkles',
  },
];

export const ROLE_METRICS = [
  { label: 'Years Teaching', numeric: 14, suffix: '' },
  { label: 'Subject Specialties', numeric: 4, suffix: '' },
  { label: 'Teaching Awards', numeric: 12, suffix: '+' },
  { label: 'Avg. Pass Rate', numeric: 98.6, suffix: '%', decimals: 1 },
];
