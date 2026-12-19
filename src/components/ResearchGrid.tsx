import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  GraduationCap,
  Users,
} from 'lucide-react';
import { DISCIPLINES, RESEARCH_PROJECTS } from '../data/portfolioData';
import { ResearchDiscipline, ResearchProject } from '../types/portfolio';
import { filterResearchProjects } from '../utils/portfolioLogic';
import { SafeImage } from './SafeImage';

interface ResearchGridProps {
  selectedDiscipline: ResearchDiscipline;
  onSelectDiscipline: (discipline: ResearchDiscipline) => void;
  onOpenProject: (project: ResearchProject) => void;
}

function HonorIcon({ iconKey }: { iconKey: ResearchProject['iconKey'] }) {
  const cls = 'h-6 w-6 text-[var(--accent)]';
  switch (iconKey) {
    case 'graduation':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'badge':
      return <BadgeCheck className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    default:
      return <Award className={cls} aria-hidden="true" />;
  }
}

export function ResearchGrid({
  selectedDiscipline,
  onSelectDiscipline,
  onOpenProject,
}: ResearchGridProps) {
  const filteredProjects = filterResearchProjects(RESEARCH_PROJECTS, selectedDiscipline);

  return (
    <section
      id="research"
      className="scroll-mt-20 mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[var(--ink-muted)]">
            01. Educational Achievements
          </p>
          <h2 className="mt-2 font-display text-balance text-3xl md:text-4xl font-medium tracking-tight text-[var(--ink-primary)]">
            Degrees, Teaching Awards &amp; Academic Honors
          </h2>
        </div>

        <p className="text-sm text-[var(--ink-muted)] tabular-nums shrink-0">
          Showing {filteredProjects.length} of {RESEARCH_PROJECTS.length} honors
        </p>
      </div>

      {/* Interactive segmented achievement filter bar */}
      <div
        role="tablist"
        aria-label="Filter educational achievements by category"
        className="mt-8 inline-flex w-fit max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-1.5"
      >
        {DISCIPLINES.map((discipline) => {
          const isActive = selectedDiscipline === discipline;
          return (
            <button
              key={discipline}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectDiscipline(discipline)}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                isActive
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
              }`}
            >
              {discipline}
            </button>
          );
        })}
      </div>

      {/* Dynamic Editorial Honors Grid */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6">
        {filteredProjects.map((project, idx) => {
          const isAll = selectedDiscipline === 'All Honors';
          const isLeadWide =
            isAll && idx === 0
              ? 'lg:col-span-4'
              : isAll && idx === 1
                ? 'lg:col-span-2'
                : isAll
                  ? 'lg:col-span-2'
                  : 'lg:col-span-3';

          return (
            <article
              key={project.id}
              className={`group flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)]/60 ${isLeadWide}`}
            >
              <button
                type="button"
                onClick={() => onOpenProject(project)}
                aria-label={`Inspect honor dossier: ${project.title}`}
                className="flex h-full flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] rounded-2xl"
              >
                {project.imageUrl ? (
                  <div className="p-3 pb-0">
                    <SafeImage
                      src={project.imageUrl}
                      alt={project.imageAlt ?? project.title}
                      title={project.title}
                      className={`w-full rounded-[10px] ${
                        isAll && idx === 0
                          ? 'aspect-[16/9]'
                          : isAll && idx === 1
                            ? 'aspect-[4/3] lg:aspect-[1/1]'
                            : 'aspect-[4/3]'
                      }`}
                      imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="px-6 pt-6 flex items-center justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] transition-transform duration-200 group-hover:scale-105">
                      <HonorIcon iconKey={project.iconKey} />
                    </div>
                    <span className="font-mono-data text-xs font-medium text-[var(--accent)]">
                      {project.fundingAmount}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)] tabular-nums">
                      <span>{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.discipline}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl md:text-2xl font-medium tracking-tight text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--ink-muted)]">
                    <span className="truncate pr-3">{project.location}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent)] whitespace-nowrap shrink-0">
                      View Details
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
