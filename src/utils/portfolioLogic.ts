import {
  OfficeInquiry,
  Publication,
  PublicationSort,
  ResearchDiscipline,
  ResearchProject,
  ThemeMode,
} from '../types/portfolio';

export const THEME_STORAGE_KEY = 'jv-portfolio-theme';
export const INQUIRIES_STORAGE_KEY = 'jv-portfolio-inquiries';
export const SAVED_TALKS_STORAGE_KEY = 'jv-portfolio-saved-talks';

export function filterResearchProjects(
  projects: ResearchProject[],
  discipline: ResearchDiscipline
): ResearchProject[] {
  if (discipline === 'All Honors') {
    return projects;
  }
  return projects.filter((project) => project.discipline === discipline);
}

export function filterAndSortPublications(
  publications: Publication[],
  query: string,
  discipline: ResearchDiscipline,
  sort: PublicationSort
): Publication[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = publications.filter((pub) => {
    const matchesDiscipline =
      discipline === 'All Honors' || pub.discipline === discipline;

    if (!matchesDiscipline) return false;
    if (!normalizedQuery) return true;

    return (
      pub.title.toLowerCase().includes(normalizedQuery) ||
      pub.authors.toLowerCase().includes(normalizedQuery) ||
      pub.venue.toLowerCase().includes(normalizedQuery) ||
      pub.discipline.toLowerCase().includes(normalizedQuery) ||
      String(pub.year).includes(normalizedQuery)
    );
  });

  return [...filtered].sort((a, b) => {
    if (sort === 'cited') {
      return b.citations - a.citations || b.year - a.year;
    }
    return b.year - a.year || b.citations - a.citations;
  });
}

export function formatBibtexEntry(pub: Publication): string {
  const lastName = pub.authors.split(',')[0].trim().split(' ').pop() || 'vance';
  const keyword = pub.title
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .split(/\s+/)[0]
    .toLowerCase();
  const citeKey = `${lastName.toLowerCase()}${pub.year}${keyword}`;
  const entryType =
    pub.type === 'Textbook' || pub.type === 'Lecture Notes'
      ? 'book'
      : pub.type === 'Study Guide'
        ? 'manual'
        : 'article';

  const venueField =
    entryType === 'book'
      ? `  publisher = {${pub.venue}},`
      : entryType === 'manual'
        ? `  organization = {${pub.venue}},`
        : `  journal   = {${pub.venue}},`;

  const lines = [
    `@${entryType}{${citeKey},`,
    `  title     = {${pub.title}},`,
    `  author    = {${pub.authors}},`,
    venueField,
    `  year      = {${pub.year}},`,
  ];

  if (pub.volume) lines.push(`  volume    = {${pub.volume}},`);
  if (pub.pages) lines.push(`  pages     = {${pub.pages}},`);
  lines.push(`  doi       = {${pub.doi}}`);
  lines.push('}');

  return lines.join('\n');
}

export function calculateCitationStats(publications: Publication[]) {
  const totalCitations = publications.reduce((sum, pub) => sum + pub.citations, 0);
  const sortedCitations = publications.map((p) => p.citations).sort((a, b) => b - a);
  let hIndex = 0;
  for (let i = 0; i < sortedCitations.length; i++) {
    if (sortedCitations[i] >= i + 1) {
      hIndex = i + 1;
    } else {
      break;
    }
  }
  return {
    totalCitations,
    paperCount: publications.length,
    hIndex,
  };
}

export interface InquiryFormInput {
  name: string;
  email: string;
  affiliation: string;
  topic: string;
  slotId: string;
  notes: string;
}

export type InquiryValidationErrors = Partial<Record<keyof InquiryFormInput, string>>;

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim() || !emailPattern.test(input.email.trim())) {
    errors.email = 'Please provide a valid institutional or personal email address.';
  }

  if (!input.affiliation.trim()) {
    errors.affiliation = 'Please share your batch, branch, or college.';
  }

  if (!input.topic.trim()) {
    errors.topic = 'Please select or describe a meeting topic.';
  }

  if (!input.slotId.trim()) {
    errors.slotId = 'Please choose an available office-hour slot.';
  }

  if (!input.notes.trim() || input.notes.trim().length < 10) {
    errors.notes = 'Please include a short note (at least 10 characters) so I can prepare.';
  }

  return errors;
}

export function createInquiryRecord(
  input: InquiryFormInput,
  slotSummary: string,
  now = new Date()
): OfficeInquiry {
  return {
    id: `inq-${now.getTime()}`,
    name: input.name.trim(),
    email: input.email.trim(),
    affiliation: input.affiliation.trim(),
    topic: input.topic.trim(),
    slotId: input.slotId,
    slotSummary,
    notes: input.notes.trim(),
    submittedAt: now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
  };
}

export function resolveInitialTheme(rawStored: string | null): ThemeMode {
  return rawStored === 'dark' ? 'dark' : 'faint';
}
