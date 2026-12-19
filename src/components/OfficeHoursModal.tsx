import { FormEvent, useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Trash2, X } from 'lucide-react';
import { OFFICE_SLOTS, PROFESSOR_INFO } from '../data/portfolioData';
import { OfficeInquiry } from '../types/portfolio';
import {
  createInquiryRecord,
  InquiryValidationErrors,
  validateInquiryForm,
} from '../utils/portfolioLogic';

interface OfficeHoursModalProps {
  open: boolean;
  onClose: () => void;
  inquiries: OfficeInquiry[];
  onAddInquiry: (record: OfficeInquiry) => void;
  onDeleteInquiry: (id: string) => void;
}

const TOPICS = [
  'B.Tech Subject Doubt Session',
  'Semester Exam Guidance',
  'Higher Studies & GATE Advice',
  'Academic Recommendation Letter',
];

export function OfficeHoursModal({
  open,
  onClose,
  inquiries,
  onAddInquiry,
  onDeleteInquiry,
}: OfficeHoursModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [slotId, setSlotId] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [confirmation, setConfirmation] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm({
      name,
      email,
      affiliation,
      topic,
      slotId,
      notes,
    });
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setConfirmation(null);
      return;
    }

    const chosenSlot = OFFICE_SLOTS.find((s) => s.id === slotId);
    const slotSummary = chosenSlot
      ? `${chosenSlot.day}, ${chosenSlot.dateLabel} · ${chosenSlot.time} (${chosenSlot.format})`
      : slotId;

    const record = createInquiryRecord(
      { name, email, affiliation, topic, slotId, notes },
      slotSummary
    );
    onAddInquiry(record);
    setConfirmation(`Request saved for ${record.slotSummary}.`);
    setName('');
    setEmail('');
    setAffiliation('');
    setSlotId('');
    setNotes('');
    setErrors({});
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="office-hours-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 text-[var(--ink-primary)] md:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
          <div>
            <p className="text-xs text-[var(--ink-muted)]">
              Student Advising &amp; Academic Office Hours
            </p>
            <h2
              id="office-hours-title"
              className="mt-1 font-display text-2xl md:text-3xl font-medium text-[var(--ink-primary)]"
            >
              Book a Mentoring Slot
            </h2>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              {PROFESSOR_INFO.office} · {PROFESSOR_INFO.email}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close office hours dialog"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] hover:bg-[var(--surface-subtle)] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {confirmation && (
          <div
            role="status"
            className="mt-5 flex items-start gap-3 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-4 text-sm text-[var(--ink-primary)]"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span>{confirmation}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div>
            <p className="text-xs font-semibold text-[var(--ink-primary)] mb-2.5">
              Select an Available 30-Minute Slot
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {OFFICE_SLOTS.map((slot) => {
                const selected = slotId === slot.id;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setSlotId(slot.id);
                      if (errors.slotId) {
                        setErrors((prev) => ({ ...prev, slotId: undefined }));
                      }
                    }}
                    className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      selected
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-hairline)] bg-[var(--canvas)] hover:border-[var(--accent)]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-medium text-[var(--ink-primary)]">
                      <span>{slot.day}, {slot.dateLabel}</span>
                      <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                    </div>
                    <p className="mt-1 font-mono-data text-xs text-[var(--ink-secondary)]">
                      {slot.time}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                      {slot.format}
                    </p>
                  </button>
                );
              })}
            </div>
            {errors.slotId && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                {errors.slotId}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inq-name" className="block text-xs font-medium text-[var(--ink-primary)] mb-1.5">
                Full Name
              </label>
              <input
                id="inq-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. Clara Weber"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              />
              {errors.name && (
                <p role="alert" className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="inq-email" className="block text-xs font-medium text-[var(--ink-primary)] mb-1.5">
                Email Address
              </label>
              <input
                id="inq-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="clara.weber@university.edu"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              />
              {errors.email && (
                <p role="alert" className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inq-affiliation" className="block text-xs font-medium text-[var(--ink-primary)] mb-1.5">
                Branch, Year or College
              </label>
              <input
                id="inq-affiliation"
                type="text"
                value={affiliation}
                onChange={(e) => setAffiliation(e.target.value)}
                placeholder="B.Tech Mechanical · 2nd Year"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              />
              {errors.affiliation && (
                <p role="alert" className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.affiliation}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="inq-topic" className="block text-xs font-medium text-[var(--ink-primary)] mb-1.5">
                Topic
              </label>
              <select
                id="inq-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {TOPICS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="inq-notes" className="block text-xs font-medium text-[var(--ink-primary)] mb-1.5">
              Brief Question or Topic Note
            </label>
            <textarea
              id="inq-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share the subject unit, numerical question, or academic topic you would like help with..."
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            />
            {errors.notes && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                {errors.notes}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[var(--border-hairline)] px-4 py-2.5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
            >
              Close
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              Confirm Request
            </button>
          </div>
        </form>

        {inquiries.length > 0 && (
          <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
            <h3 className="text-xs font-semibold text-[var(--ink-primary)] mb-3">
              Saved Demo Requests ({inquiries.length})
            </h3>
            <ul className="divide-y divide-[var(--border-hairline)]">
              {inquiries.map((inq) => (
                <li
                  key={inq.id}
                  className="flex items-start justify-between gap-4 py-3 text-xs"
                >
                  <div>
                    <p className="font-medium text-[var(--ink-primary)]">
                      {inq.name} · {inq.topic}
                    </p>
                    <p className="mt-0.5 text-[var(--ink-muted)]">
                      {inq.slotSummary}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove request from ${inq.name}`}
                    onClick={() => onDeleteInquiry(inq.id)}
                    className="rounded-md p-1.5 text-[var(--ink-muted)] hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
