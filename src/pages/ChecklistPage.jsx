import { useState } from 'react';
import { Calendar, Check, RotateCcw } from 'lucide-react';
import { CHAPTERS, getUnitById } from '../data/chapters.js';

export function ChecklistPage({
  progress,
  onToggleChapterField,
  onSetConfidence,
  examDate,
  onSetExamDate,
  readinessPct,
  onOpenChapter,
  onResetProgress,
  stats,
}) {
  const totalBoxes = CHAPTERS.length * 4;
  const checkedBoxes = CHAPTERS.reduce((sum, ch) => {
    const p = progress[ch.id] || {};
    return sum + ['notes', 'formulas', 'proofs', 'hots'].filter((k) => p[k]).length;
  }, 0);

  const readyCount = CHAPTERS.filter((ch) => progress[ch.id]?.confidence === 'ready').length;
  const weakCount = CHAPTERS.filter((ch) => progress[ch.id]?.confidence === 'weak').length;

  const [todayMs] = useState(() => Date.now());

  const daysLeft = (() => {
    if (!examDate) return null;
    const diff = Math.ceil((new Date(examDate).getTime() - todayMs) / (1000 * 60 * 60 * 24));
    return diff >= 0 ? diff : 0;
  })();

  return (
    <div className="container page-section">
      <div className="section-header">
        <div className="section-header-copy">
          <span className="eyebrow">Board Exam Readiness</span>
          <h1>Study Progress Checklist</h1>
          <p className="text-secondary">
            Saved automatically in your browser. Flag weak chapters so you can jump straight to
            them in the Chapters directory during the final stretch.
          </p>
        </div>

        <div className="chip-row">
          <label
            htmlFor="exam-date-input"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', color: 'var(--ink-secondary)', fontWeight: 600 }}
          >
            <Calendar size={15} />
            <span>Exam Date:</span>
          </label>
          <input
            id="exam-date-input"
            type="date"
            className="input-field"
            style={{ width: 'auto', padding: '0.42rem 0.7rem' }}
            value={examDate}
            onChange={(e) => onSetExamDate(e.target.value)}
          />
          <button
            className="btn btn-ghost btn-sm"
            onClick={onResetProgress}
            title="Reset all checklist progress"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="checklist-summary">
        <div className="surface-card summary-stat">
          <div className="readout-label">Overall Readiness</div>
          <div className="summary-stat-val">{readinessPct}%</div>
          <div className="progress-bar-thin" style={{ marginTop: '0.6rem' }}>
            <div className="progress-bar-thin-fill" style={{ width: `${readinessPct}%` }} />
          </div>
        </div>
        <div className="surface-card summary-stat">
          <div className="readout-label">Milestones Checked</div>
          <div className="summary-stat-val">
            {checkedBoxes} <span className="text-muted" style={{ fontSize: '1rem', fontFamily: 'var(--font-sans)' }}>/ {totalBoxes}</span>
          </div>
          <div className="text-muted" style={{ fontSize: '0.78rem', marginTop: '0.35rem' }}>
            {readyCount} chapters Board Ready
          </div>
        </div>
        <div className="surface-card summary-stat">
          <div className="readout-label">Needs Attention</div>
          <div className="summary-stat-val" style={{ color: weakCount > 0 ? 'var(--accent-ochre)' : 'var(--accent-sage)' }}>
            {weakCount}
          </div>
          <div className="text-muted" style={{ fontSize: '0.78rem', marginTop: '0.35rem' }}>
            Chapters marked Weak
          </div>
        </div>
        <div className="surface-card summary-stat">
          <div className="readout-label">{daysLeft !== null ? 'Days to Exam' : 'Hard Qs Solved'}</div>
          <div className="summary-stat-val">
            {daysLeft !== null ? daysLeft : stats.hardSolved || 0}
          </div>
          <div className="text-muted" style={{ fontSize: '0.78rem', marginTop: '0.35rem' }}>
            {daysLeft !== null ? `${stats.hardSolved || 0} hard Qs solved` : 'Set exam date above'}
          </div>
        </div>
      </div>

      <div className="surface-card checklist-scroll">
        <div className="checklist-table-inner">
          <div className="checklist-row checklist-head">
            <div>Chapter</div>
            <div style={{ textAlign: 'center' }}>Notes</div>
            <div style={{ textAlign: 'center' }}>Formulas</div>
            <div style={{ textAlign: 'center' }}>Proofs</div>
            <div style={{ textAlign: 'center' }}>Hard Qs</div>
            <div style={{ textAlign: 'center' }}>Confidence</div>
          </div>

          {CHAPTERS.map((ch) => {
            const p = progress[ch.id] || {};
            const unit = getUnitById(ch.unitId);
            return (
              <div key={ch.id} className="checklist-row">
                <div>
                  <button
                    onClick={() => onOpenChapter(ch.id)}
                    style={{ textAlign: 'left', fontWeight: 600, fontSize: '0.94rem', color: 'var(--ink-primary)' }}
                  >
                    {ch.title}
                  </button>
                  <div className="text-muted" style={{ fontSize: '0.76rem' }}>
                    {ch.ncertLabel} · {unit?.name} ({unit?.marks}M)
                  </div>
                </div>

                {['notes', 'formulas', 'proofs', 'hots'].map((key) => {
                  const isChecked = Boolean(p[key]);
                  return (
                    <div key={key} style={{ display: 'flex', justifyContent: 'center' }}>
                      <button
                        className={`check-toggle ${isChecked ? 'checked' : ''}`}
                        onClick={() => onToggleChapterField(ch.id, key)}
                        aria-label={`Toggle ${key} for ${ch.title}`}
                      >
                        <Check size={16} strokeWidth={2.8} />
                      </button>
                    </div>
                  );
                })}

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <select
                    className="select-field"
                    style={{ padding: '0.36rem 0.55rem', fontSize: '0.8rem', maxWidth: '124px' }}
                    value={p.confidence || 'medium'}
                    onChange={(e) => onSetConfidence(ch.id, e.target.value)}
                  >
                    <option value="weak">Weak</option>
                    <option value="medium">Okay</option>
                    <option value="ready">Ready</option>
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
