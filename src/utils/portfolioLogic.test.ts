import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCitationStats,
  createInquiryRecord,
  filterAndSortPublications,
  filterResearchProjects,
  formatBibtexEntry,
  resolveInitialTheme,
  validateInquiryForm,
} from './portfolioLogic';
import { PUBLICATIONS, RESEARCH_PROJECTS } from '../data/portfolioData';

test('filterResearchProjects returns all educational honors for All Honors and filters by category', () => {
  const all = filterResearchProjects(RESEARCH_PROJECTS, 'All Honors');
  assert.equal(all.length, RESEARCH_PROJECTS.length);

  const awards = filterResearchProjects(RESEARCH_PROJECTS, 'Teaching Awards');
  assert.equal(awards.length, 2);
  assert.ok(awards.every((item) => item.discipline === 'Teaching Awards'));

  const degrees = filterResearchProjects(RESEARCH_PROJECTS, 'Degrees & Ranks');
  assert.equal(degrees.length, 1);
  assert.equal(degrees[0].id, 'university-gold-medal');
});

test('filterAndSortPublications searches title, venue, and sorts by citations or year', () => {
  const searchResult = filterAndSortPublications(
    PUBLICATIONS,
    'mechanics',
    'All Honors',
    'newest'
  );
  assert.equal(searchResult.length, 2);
  assert.equal(searchResult[0].id, 'pub-2026-syllabus');

  const sortedByCitations = filterAndSortPublications(
    PUBLICATIONS,
    '',
    'All Honors',
    'cited'
  );
  assert.equal(sortedByCitations[0].citations, 412);
  assert.ok(sortedByCitations[0].citations >= sortedByCitations[1].citations);

  const sortedByNewest = filterAndSortPublications(
    PUBLICATIONS,
    '',
    'All Honors',
    'newest'
  );
  assert.equal(sortedByNewest[0].year, 2026);
  assert.ok(sortedByNewest[0].year >= sortedByNewest[1].year);

  const noMatch = filterAndSortPublications(
    PUBLICATIONS,
    'quantum-gravity-nonexistent',
    'All Honors',
    'newest'
  );
  assert.equal(noMatch.length, 0);
});

test('formatBibtexEntry creates valid BibTeX for textbooks, study guides, and pedagogy papers', () => {
  const textbook = PUBLICATIONS.find((p) => p.type === 'Textbook')!;
  const bibBook = formatBibtexEntry(textbook);
  assert.match(bibBook, /^@book\{/);
  assert.match(bibBook, /publisher = \{University Academic Senate Monograph Series\}/);

  const guide = PUBLICATIONS.find((p) => p.type === 'Study Guide')!;
  const bibGuide = formatBibtexEntry(guide);
  assert.match(bibGuide, /^@manual\{/);
  assert.match(bibGuide, /organization = \{Departmental Open Courseware\}/);

  const paper = PUBLICATIONS.find((p) => p.type === 'Pedagogy Paper')!;
  const bibPaper = formatBibtexEntry(paper);
  assert.match(bibPaper, /^@article\{/);
  assert.match(bibPaper, /journal\s+=\s+\{Journal of Technical Education & Pedagogy\}/);
});

test('calculateCitationStats computes total citations, resource count, and h-index accurately', () => {
  const stats = calculateCitationStats(PUBLICATIONS);
  assert.equal(stats.paperCount, 5);
  assert.equal(stats.totalCitations, 142 + 318 + 196 + 412 + 284);
  assert.equal(stats.hIndex, 5);
});

test('validateInquiryForm catches missing/invalid fields and accepts valid input', () => {
  const invalidErrors = validateInquiryForm({
    name: 'A',
    email: 'invalid-email',
    affiliation: '',
    topic: '',
    slotId: '',
    notes: 'short',
  });
  assert.ok(invalidErrors.name);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.affiliation);
  assert.ok(invalidErrors.topic);
  assert.ok(invalidErrors.slotId);
  assert.ok(invalidErrors.notes);

  const validErrors = validateInquiryForm({
    name: 'Ananya Deshmukh',
    email: 'ananya@nie-edu.ac.in',
    affiliation: 'B.Tech Mechanical · 2nd Year',
    topic: 'B.Tech Subject Doubt Session',
    slotId: 'mon-14',
    notes: 'I need help solving Unit II free-body diagram problems before the midterm.',
  });
  assert.deepEqual(validErrors, {});
});

test('createInquiryRecord trims strings and resolveInitialTheme defaults safely to faint', () => {
  const record = createInquiryRecord(
    {
      name: '  Ananya Deshmukh  ',
      email: ' ananya@nie-edu.ac.in ',
      affiliation: ' B.Tech Mechanical ',
      topic: 'Semester Exam Guidance',
      slotId: 'mon-14',
      notes: '  Looking forward to reviewing Unit II problems. ',
    },
    'Monday · 21 Dec · 14:00–14:30 IST',
    new Date('2026-12-19T10:00:00Z')
  );
  assert.equal(record.name, 'Ananya Deshmukh');
  assert.equal(record.email, 'ananya@nie-edu.ac.in');
  assert.equal(record.submittedAt, '19 Dec 2026');

  assert.equal(resolveInitialTheme('dark'), 'dark');
  assert.equal(resolveInitialTheme('faint'), 'faint');
  assert.equal(resolveInitialTheme(null), 'faint');
  assert.equal(resolveInitialTheme('unknown'), 'faint');
});
