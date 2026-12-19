import { useEffect } from 'react';
import { ArrowRight, Award, BadgeCheck, BookOpen, GraduationCap, Users, X } from 'lucide-react';
import { ResearchProject } from '../types/portfolio';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ResearchProject | null;
  onClose: () => void;
  onJumpToPublication: (pubId: string) => void;
}

function ModalHonorIcon({ iconKey }: { iconKey: ResearchProject['iconKey'] }) {
  const cls = 'h-7 w-7 text-[var(--accent)]';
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

export function ProjectModal({
  project,
  onClose,
  onJumpToPublication,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-primary)]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--surface)]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)] tabular-nums">
            <span>Honor {project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.discipline}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close honor details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 md:p-8">
          {project.imageUrl ? (
            <SafeImage
              src={project.imageUrl}
              alt={project.imageAlt ?? project.title}
              title={project.title}
              loading="eager"
              className="aspect-[16/9] w-full rounded-xl"
            />
          ) : (
            <div className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]">
                  <ModalHonorIcon iconKey={project.iconKey} />
                </div>
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">{project.location}</p>
                  <p className="font-mono-data text-sm font-semibold text-[var(--accent)] mt-0.5">
                    {project.fundingAmount}
                  </p>
                </div>
              </div>
              <span className="font-mono-data text-xs text-[var(--ink-muted)]">
                Ref: {project.grantCode}
              </span>
            </div>
          )}

          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2
                id="project-modal-title"
                className="font-display text-3xl font-medium tracking-tight text-[var(--ink-primary)]"
              >
                {project.title}
              </h2>
              <p className="mt-2 text-base text-[var(--ink-muted)]">
                {project.subtitle}
              </p>

              <div className="mt-6">
                <h3 className="text-xs font-semibold tracking-wide text-[var(--ink-primary)]">
                  Academic Summary
                </h3>
                <p className="mt-2 text-sm md:text-base leading-relaxed text-[var(--ink-secondary)]">
                  {project.abstract}
                </p>
              </div>

              <div className="mt-7">
                <h3 className="text-xs font-semibold tracking-wide text-[var(--ink-primary)]">
                  How This Was Achieved
                </h3>
                <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.methodology.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="font-mono-data text-xs text-[var(--accent)] pt-0.5 shrink-0">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border-t border-[var(--border-hairline)] pt-5">
                <h3 className="text-xs font-semibold tracking-wide text-[var(--ink-primary)] mb-3">
                  Key Academic Highlights
                </h3>
                <dl className="divide-y divide-[var(--border-hairline)] text-sm">
                  {project.specs.map((spec) => (
                    <div key={spec.label} className="flex items-center justify-between py-2.5 gap-4">
                      <dt className="text-[var(--ink-muted)]">{spec.label}</dt>
                      <dd className="font-mono-data text-xs font-medium text-[var(--ink-primary)] text-right">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                  <div className="flex items-center justify-between py-2.5 gap-4">
                    <dt className="text-[var(--ink-muted)]">Record ID</dt>
                    <dd className="font-mono-data text-xs font-medium text-[var(--ink-primary)]">
                      {project.grantCode}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border-t border-[var(--border-hairline)] pt-5">
                <h3 className="text-xs font-semibold tracking-wide text-[var(--ink-primary)] mb-2">
                  Awarding &amp; Academic Bodies
                </h3>
                <ul className="space-y-1.5 text-sm text-[var(--ink-secondary)]">
                  {project.collaborators.map((partner) => (
                    <li key={partner}>{partner}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToPublication(project.relatedPublicationId);
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>Open Related Study Notes &amp; Citation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
