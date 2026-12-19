import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { COURSES } from '../data/portfolioData';

export function CoursesSection() {
  const [expandedId, setExpandedId] = useState<string>(COURSES[0].id);

  return (
    <section
      id="courses"
      className="scroll-mt-20 border-t border-[var(--border-hairline)] bg-[var(--surface)]/55"
    >
      <div className="mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[var(--ink-muted)]">
              05. B.Tech Courses Taught
            </p>
            <h2 className="mt-2 font-display text-balance text-3xl md:text-4xl font-medium tracking-tight text-[var(--ink-primary)]">
              Core Syllabi &amp; Exam Preparation Modules
            </h2>
          </div>
          <p className="text-sm text-[var(--ink-muted)]">
            Academic Year 2026 · B.Tech Program
          </p>
        </div>

        <div className="mt-10 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {COURSES.map((course) => {
            const isExpanded = expandedId === course.id;
            return (
              <div key={course.id}>
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedId(isExpanded ? '' : course.id)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <div className="grid flex-1 grid-cols-1 gap-2 md:grid-cols-12 md:items-baseline md:gap-6">
                    <span className="font-mono-data text-xs font-medium text-[var(--accent)] md:col-span-2">
                      {course.code}
                    </span>
                    <div className="md:col-span-6">
                      <h3 className="font-display text-xl md:text-2xl font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
                        {course.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] md:col-span-4 md:text-right tabular-nums">
                      <span>{course.term}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{course.level}</span>
                    </p>
                  </div>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-[var(--accent)]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isExpanded && (
                  <div className="pb-8 pt-1 grid grid-cols-1 gap-8 md:grid-cols-12">
                    <div className="md:col-span-5 md:col-start-3">
                      <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {course.overview}
                      </p>
                      <dl className="mt-5 space-y-2 text-xs text-[var(--ink-muted)]">
                        <div className="flex gap-2">
                          <dt className="font-medium text-[var(--ink-primary)]">Schedule:</dt>
                          <dd>{course.schedule}</dd>
                        </div>
                        <div className="flex gap-2">
                          <dt className="font-medium text-[var(--ink-primary)]">Enrollment:</dt>
                          <dd className="tabular-nums">{course.enrollment} students max</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="md:col-span-5">
                      <h4 className="text-xs font-semibold tracking-wide text-[var(--ink-primary)] mb-3">
                        Weekly Syllabus Outline
                      </h4>
                      <ul className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] text-sm">
                        {course.modules.map((mod) => (
                          <li key={mod.week} className="py-3">
                            <p className="font-mono-data text-xs text-[var(--accent)]">
                              {mod.week}
                            </p>
                            <p className="mt-0.5 font-medium text-[var(--ink-primary)]">
                              {mod.topic}
                            </p>
                            <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                              Reading: {mod.reading}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
