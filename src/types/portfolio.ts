export type ThemeMode = 'faint' | 'dark';

export type ResearchDiscipline =
  | 'All Honors'
  | 'Degrees & Ranks'
  | 'Teaching Awards'
  | 'Certifications'
  | 'Student Outcomes';

export interface ResearchSpec {
  label: string;
  value: string;
}

export interface ResearchProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  discipline: Exclude<ResearchDiscipline, 'All Honors'>;
  year: number;
  location: string;
  grantCode: string;
  fundingAmount: string;
  imageUrl?: string;
  imageAlt?: string;
  iconKey: 'award' | 'graduation' | 'badge' | 'book' | 'users';
  featured: boolean;
  aspectClass: string;
  summary: string;
  abstract: string;
  methodology: string[];
  collaborators: string[];
  specs: ResearchSpec[];
  relatedPublicationId: string;
}

export type PublicationType = 'Textbook' | 'Lecture Notes' | 'Pedagogy Paper' | 'Study Guide';

export type PublicationSort = 'newest' | 'cited';

export interface Publication {
  id: string;
  year: number;
  title: string;
  authors: string;
  venue: string;
  volume?: string;
  pages?: string;
  doi: string;
  citations: number;
  type: PublicationType;
  discipline: Exclude<ResearchDiscipline, 'All Honors'>;
  abstract: string;
  keyFinding: string;
}

export interface TimelineMilestone {
  year: number;
  annualCitations: number;
  cumulativePapers: number;
  title: string;
  venue: string;
  grant: string;
  summary: string;
  discipline: Exclude<ResearchDiscipline, 'All Honors'>;
}

export interface CourseModule {
  week: string;
  topic: string;
  reading: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  term: string;
  level: string;
  enrollment: number;
  schedule: string;
  overview: string;
  modules: CourseModule[];
}

export interface ScholarProfile {
  id: string;
  name: string;
  initials: string;
  cohort: string;
  status: 'University Rank Holder' | 'GATE Qualifier' | 'Academic Mentee';
  currentAffiliation: string;
  discipline: Exclude<ResearchDiscipline, 'All Honors'>;
  thesisTitle: string;
  abstract: string;
  recognition: string;
  papersCount: number;
}

export interface LectureTalk {
  id: string;
  date: string;
  city: string;
  institution: string;
  title: string;
  format: 'FDP Workshop' | 'Guest Lecture' | 'Induction Seminar' | 'Exam Prep Session';
  upcoming: boolean;
  abstract: string;
}

export interface OfficeSlot {
  id: string;
  day: string;
  dateLabel: string;
  time: string;
  format: 'In-Person · Cabin A-208' | 'Video Session';
}

export interface OfficeInquiry {
  id: string;
  name: string;
  email: string;
  affiliation: string;
  topic: string;
  slotId: string;
  slotSummary: string;
  notes: string;
  submittedAt: string;
}
