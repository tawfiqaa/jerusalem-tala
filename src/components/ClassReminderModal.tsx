import React, { useState, useEffect } from 'react';
import { Bell, BellRing, Clock, Trash2, X } from 'lucide-react';
import type { Language } from '../types';
import { translations } from '../i18n/translations';
import { SAFETY_BUFFER_MINUTES } from '../utils/recommendation';

export interface ClassReminderState {
  targetReturnTimestamp: number;
  travelBackMinutes: number;
  leaveByTimestamp: number;
}

interface ClassReminderModalProps {
  isOpen: boolean;
  lang: Language;
  reminder: ClassReminderState | null;
  defaultTravelMinutes: number;
  onSaveReminder: (next: ClassReminderState) => void;
  onClearReminder: () => void;
  onClose: () => void;
}

function getDefaultTimeString(): string {
  const d = new Date(Date.now() + 90 * 60 * 1000);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export const ClassReminderModal: React.FC<ClassReminderModalProps> = ({
  isOpen,
  lang,
  reminder,
  defaultTravelMinutes,
  onSaveReminder,
  onClearReminder,
  onClose,
}) => {
  const t = translations[lang];
  const [timeStr, setTimeStr] = useState<string>(getDefaultTimeString);
  const [travelMinutes, setTravelMinutes] = useState<number>(defaultTravelMinutes || 15);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (defaultTravelMinutes > 0) {
      setTravelMinutes(defaultTravelMinutes);
    }
  }, [defaultTravelMinutes]);

  useEffect(() => {
    if (!isOpen) return;
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [isOpen]);

  if (!isOpen) return null;

  const computeTimestamps = (hhmm: string, travelMin: number) => {
    const [h, m] = hhmm.split(':').map(Number);
    const target = new Date();
    target.setHours(h || 0, m || 0, 0, 0);
    if (target.getTime() <= Date.now()) {
      target.setDate(target.getDate() + 1);
    }
    const targetMs = target.getTime();
    const leaveByMs = targetMs - (travelMin + SAFETY_BUFFER_MINUTES) * 60 * 1000;
    return { targetMs, leaveByMs };
  };

  const preview = computeTimestamps(timeStr, travelMinutes);
  const leaveByPreviewStr = new Date(preview.leaveByMs).toLocaleTimeString(
    lang === 'he' ? 'he-IL' : lang === 'ar' ? 'ar' : 'en-GB',
    { hour: '2-digit', minute: '2-digit' }
  );

  const handleActivate = (e: React.FormEvent) => {
    e.preventDefault();
    const { targetMs, leaveByMs } = computeTimestamps(timeStr, travelMinutes);
    onSaveReminder({
      targetReturnTimestamp: targetMs,
      travelBackMinutes: travelMinutes,
      leaveByTimestamp: leaveByMs,
    });
  };

  const remainingSec = reminder
    ? Math.floor((reminder.leaveByTimestamp - nowMs) / 1000)
    : null;

  const formatCountdown = (sec: number) => {
    if (sec <= 0) return '00:00';
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const rem = sec % 60;
    if (hrs > 0) {
      return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.reminderTitle}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="animate-fade-up w-full max-w-md rounded-[2rem] border border-sand-200 bg-white p-6 shadow-2xl dark:border-basalt-700 dark:bg-basalt-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-terracotta-500 text-white">
              <BellRing className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-stone-ink dark:text-sand-50">
                {t.reminderTitle}
              </h2>
              <p className="mt-0.5 text-xs text-stone-muted dark:text-sand-300">
                {t.reminderSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-sand-100 text-stone-ink dark:bg-basalt-800 dark:text-sand-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Active Reminder Card */}
        {reminder && remainingSec !== null && (
          <div
            className={`mt-5 rounded-2xl border p-4 text-center ${
              remainingSec <= 0
                ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-700 dark:bg-terracotta-500/20 dark:text-terracotta-100'
                : 'border-olive-500/40 bg-olive-50 text-olive-700 dark:bg-olive-600/20 dark:text-olive-100'
            }`}
          >
            <div className="text-xs font-bold uppercase tracking-wide">
              {remainingSec <= 0 ? t.reminderTimeToLeave : t.reminderCountdown}
            </div>
            <div dir="ltr" className="mt-1 font-mono text-3xl font-extrabold">
              {formatCountdown(remainingSec)}
            </div>
            <div className="mt-1 text-xs opacity-90">
              {t.reminderLeaveBy}{' '}
              <strong dir="ltr">
                {new Date(reminder.leaveByTimestamp).toLocaleTimeString(
                  lang === 'he' ? 'he-IL' : lang === 'ar' ? 'ar' : 'en-GB',
                  { hour: '2-digit', minute: '2-digit' }
                )}
              </strong>
            </div>
            <button
              type="button"
              onClick={onClearReminder}
              className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-white/90 px-3.5 py-1.5 text-xs font-bold text-stone-ink shadow-xs hover:bg-white dark:bg-basalt-900 dark:text-sand-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>{t.reminderClearBtn}</span>
            </button>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleActivate} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="reminder-time-input"
              className="mb-1.5 block text-xs font-bold text-stone-ink dark:text-sand-100"
            >
              {t.reminderClassTimeLabel}
            </label>
            <input
              id="reminder-time-input"
              type="time"
              required
              value={timeStr}
              onChange={(e) => setTimeStr(e.target.value)}
              className="w-full rounded-2xl border border-sand-200 bg-sand-50 px-4 py-3 text-base font-bold text-stone-ink focus:border-olive-500 focus:bg-white focus:outline-none dark:border-basalt-700 dark:bg-basalt-800 dark:text-sand-50"
            />
          </div>

          <div>
            <label
              htmlFor="reminder-travel-input"
              className="mb-1.5 block text-xs font-bold text-stone-ink dark:text-sand-100"
            >
              {t.reminderReturnTravelLabel}
            </label>
            <input
              id="reminder-travel-input"
              type="number"
              min={1}
              max={120}
              value={travelMinutes}
              onChange={(e) => setTravelMinutes(Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-2xl border border-sand-200 bg-sand-50 px-4 py-3 text-base font-bold text-stone-ink focus:border-olive-500 focus:bg-white focus:outline-none dark:border-basalt-700 dark:bg-basalt-800 dark:text-sand-50"
            />
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-sand-100/80 px-4 py-3 text-xs dark:bg-basalt-800">
            <span className="flex items-center gap-1.5 font-semibold text-stone-muted dark:text-sand-300">
              <Clock className="h-4 w-4 text-olive-600" />
              {t.reminderLeaveBy}
            </span>
            <span dir="ltr" className="text-base font-extrabold text-terracotta-600 dark:text-terracotta-100">
              {leaveByPreviewStr}
            </span>
          </div>

          <p className="text-[11px] text-stone-muted dark:text-sand-300">
            {t.reminderBufferIncluded}
          </p>

          <button
            id="reminder-submit-btn"
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-olive-600 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-olive-700"
          >
            <Bell className="h-4 w-4" />
            <span>{t.reminderSetBtn}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
