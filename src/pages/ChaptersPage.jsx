import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Flame,
  Scale,
  Search,
} from 'lucide-react';
import { CBSE_UNITS, CHAPTERS, getUnitById } from '../data/chapters.js';
import { THEOREMS } from '../data/theorems.js';
import { MathFormula, MathText } from '../components/MathText.jsx';

export function ChaptersPage({
  selectedChapterId,
  onSelectChapter,
  progress,
  onToggleChapterField,
  onSetConfidence,
  onOpenGeneratorForChapter,
}) {
  const [search, setSearch] = useState('');
  const [unitFilter, setUnitFilter] = useState('all');
  const [weakOnly, setWeakOnly] = useState(false);
  const [activeTab, setActiveTab] = useState('formulas');

  const selectedChapter = useMemo(
    () => CHAPTERS.find((c) => c.id === selectedChapterId) || null,
    [selectedChapterId]
  );

  const filteredChapters = useMemo(() => {
    return CHAPTERS.filter((ch) => {
      if (unitFilter !== 'all' && ch.unitId !== unitFilter) return false;
      if (weakOnly && progress[ch.id]?.confidence !== 'weak') return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${ch.title} ${ch.shortDesc} ${ch.ncertLabel}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [unitFilter, weakOnly, search, progress]);

  const getCompletionCount = (chId) => {
    const p = progress[chId];
    if (!p) return 0;
    return ['notes', 'formulas', 'proofs', 'hots'].filter((k) => p[k]).length;
  };

  if (selectedChapter) {
    const unit = getUnitById(selectedChapter.unitId);
    const chProg = progress[selectedChapter.id] || {};
    const chTheorems = THEOREMS.filter((t) => t.chapterId === selectedChapter.id);
    const doneCount = getCompletionCount(selectedChapter.id);

    return (
      <div className="container page-section">
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => onSelectChapter(null)}
          style={{ marginBottom: '1rem' }}
        >
          <ArrowLeft size={15} />
          <span>Back to all 14 chapters</span>
        </button>

        <div className="surface-card chapter-detail-header">
          <div className="chapter-detail-meta">
            <span className="tag tag-neutral">{selectedChapter.ncertLabel}</span>
            <span className="tag tag-teal">Unit {unit?.roman}: {unit?.name}</span>
            <span className="tag tag-ochre">{selectedChapter.weightageTag}</span>
            <span className="tag tag-slate">~{selectedChapter.estimatedMins} min revision</span>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: '1.25rem',
            }}
          >
            <div style={{ maxWidth: '64ch' }}>
              <h1 style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)' }}>
                {selectedChapter.title}
              </h1>
              <p className="text-secondary" style={{ marginTop: '0.45rem', fontSize: '0.98rem' }}>
                {selectedChapter.shortDesc}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <button
                className="btn btn-ochre btn-sm"
                onClick={() => onOpenGeneratorForChapter(selectedChapter.id)}
              >
                <Flame size={14} />
                <span>Generate Hard Qs</span>
              </button>
            </div>
          </div>

          {/* Inline chapter readiness controls */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginTop: '1.35rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--border-light)',
            }}
          >
            <div className="chip-row">
              {[
                { key: 'notes', label: 'Notes' },
                { key: 'formulas', label: 'Formulas' },
                { key: 'proofs', label: 'Proofs' },
                { key: 'hots', label: 'Hard Qs' },
              ].map((item) => {
                const checked = Boolean(chProg[item.key]);
                return (
                  <button
                    key={item.key}
                    className={`filter-chip ${checked ? 'active-teal' : ''}`}
                    onClick={() => onToggleChapterField(selectedChapter.id, item.key)}
                  >
                    <Check size={13} strokeWidth={2.5} style={{ opacity: checked ? 1 : 0.3 }} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <span className="mono text-muted" style={{ fontSize: '0.78rem', marginLeft: '0.25rem' }}>
                {doneCount}/4 done
              </span>
            </div>

            <div className="chip-row">
              <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                Confidence:
              </span>
              {[
                { id: 'weak', label: 'Weak' },
                { id: 'medium', label: 'Okay' },
                { id: 'ready', label: 'Ready' },
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  className={`filter-chip ${
                    chProg.confidence === lvl.id
                      ? lvl.id === 'weak'
                        ? 'active-ochre'
                        : lvl.id === 'ready'
                        ? 'active-teal'
                        : 'active'
                      : ''
                  }`}
                  onClick={() => onSetConfidence(selectedChapter.id, lvl.id)}
                  style={{ padding: '0.3rem 0.7rem', fontSize: '0.76rem' }}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sub-tabs */}
        <div className="detail-tabs">
          <button
            className={`detail-tab ${activeTab === 'formulas' ? 'active' : ''}`}
            onClick={() => setActiveTab('formulas')}
          >
            Formula Sheet ({selectedChapter.formulas.length})
          </button>
          <button
            className={`detail-tab ${activeTab === 'notes' ? 'active' : ''}`}
            onClick={() => setActiveTab('notes')}
          >
            Crisp Revision Notes ({selectedChapter.notes.length})
          </button>
          <button
            className={`detail-tab ${activeTab === 'traps' ? 'active' : ''}`}
            onClick={() => setActiveTab('traps')}
          >
            Board Traps ({selectedChapter.traps.length})
          </button>
          {chTheorems.length > 0 && (
            <button
              className={`detail-tab ${activeTab === 'theorems' ? 'active' : ''}`}
              onClick={() => setActiveTab('theorems')}
            >
              Proofs ({chTheorems.length})
            </button>
          )}
        </div>

        {activeTab === 'formulas' && (
          <div className="formula-grid">
            {selectedChapter.formulas.map((f, idx) => (
              <div key={idx} className="surface-card formula-card">
                <div className="formula-label">{f.label}</div>
                <div className="math-block-wrap">
                  <MathFormula tex={f.tex} display />
                </div>
                <div className="formula-note">
                  <MathText text={f.note} />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'notes' && (
          <ul className="bullet-list">
            {selectedChapter.notes.map((n, idx) => (
              <li key={idx} className="bullet-item">
                <span className="bullet-dot" aria-hidden="true" />
                <div>
                  <MathText text={n} />
                </div>
              </li>
            ))}
          </ul>
        )}

        {activeTab === 'traps' && (
          <ul className="bullet-list">
            {selectedChapter.traps.map((t, idx) => (
              <li key={idx} className="bullet-item bullet-item-trap">
                <AlertTriangle size={18} style={{ color: 'var(--accent-ochre)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <MathText text={t} />
                </div>
              </li>
            ))}
          </ul>
        )}

        {activeTab === 'theorems' && (
          <div>
            {chTheorems.map((th) => (
              <div key={th.id} className="surface-card theorem-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Scale size={17} style={{ color: 'var(--accent-slate)' }} />
                    {th.title}
                  </h3>
                  <span className="tag tag-slate">{th.marks}</span>
                </div>
                <div className="theorem-statement">
                  <MathText text={th.statement} />
                </div>
                <div className="gen-solution-box">
                  {th.steps.map((s, i) => (
                    <div key={i} className="step-row">
                      <span className="step-index">{i + 1}</span>
                      <MathText text={s} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="container page-section">
      <div className="section-header">
        <div className="section-header-copy">
          <span className="eyebrow">Formula Sheets &amp; Crisp Notes</span>
          <h1>All 14 CBSE Class 10 Chapters</h1>
          <p className="text-secondary">
            Aligned to the rationalized NCERT syllabus. Pick any chapter to revise formulas, exam
            traps, and proofs — or filter down to your weak chapters for rapid revision.
          </p>
        </div>
      </div>

      <div className="chapters-toolbar">
        <div className="search-row">
          <div className="search-wrap">
            <Search size={16} className="search-icon" />
            <input
              id="chapter-search"
              type="text"
              className="input-field"
              placeholder="Search chapter (e.g., Quadratic, Circles, Trigonometry, Statistics)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            id="weak-filter-toggle"
            className={`filter-chip ${weakOnly ? 'active-ochre' : ''}`}
            onClick={() => setWeakOnly((p) => !p)}
          >
            <AlertTriangle size={14} />
            <span>Weak Chapters Only</span>
          </button>
        </div>

        <div className="chip-row">
          <button
            className={`filter-chip ${unitFilter === 'all' ? 'active' : ''}`}
            onClick={() => setUnitFilter('all')}
          >
            All Units (80M)
          </button>
          {CBSE_UNITS.map((u) => (
            <button
              key={u.id}
              className={`filter-chip ${unitFilter === u.id ? 'active-teal' : ''}`}
              onClick={() => setUnitFilter(u.id)}
            >
              {u.name} · {u.marks}M
            </button>
          ))}
        </div>
      </div>

      {filteredChapters.length === 0 ? (
        <div className="surface-card" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
          <h3 style={{ marginBottom: '0.4rem' }}>No matching chapters</h3>
          <p className="text-secondary" style={{ fontSize: '0.92rem' }}>
            Try clearing your search or turning off the Weak Chapters filter.
          </p>
        </div>
      ) : (
        <div className="chapters-grid">
          {filteredChapters.map((ch) => {
            const unit = getUnitById(ch.unitId);
            const done = getCompletionCount(ch.id);
            const pct = (done / 4) * 100;
            const conf = progress[ch.id]?.confidence;

            return (
              <div
                key={ch.id}
                id={`chapter-card-${ch.id}`}
                className="surface-card surface-card-interactive chapter-card"
                onClick={() => {
                  setActiveTab('formulas');
                  onSelectChapter(ch.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setActiveTab('formulas');
                    onSelectChapter(ch.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
              >
                <div>
                  <div className="chapter-card-top">
                    <span className="chapter-num">{ch.ncertLabel} · {unit?.name}</span>
                    {conf === 'weak' ? (
                      <span className="tag tag-ochre">Flagged</span>
                    ) : conf === 'ready' ? (
                      <span className="tag tag-sage">Ready</span>
                    ) : (
                      <span className="tag tag-teal">{ch.priority === 'Very High' ? 'Very High' : 'High Yield'}</span>
                    )}
                  </div>
                  <div className="chapter-title">{ch.title}</div>
                  <div className="chapter-desc">{ch.shortDesc}</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div className="progress-bar-thin">
                    <div className="progress-bar-thin-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="chapter-card-footer" style={{ paddingTop: '0.3rem', borderTop: 'none' }}>
                    <span className="mono">{done}/4 complete · {ch.formulas.length} formulas</span>
                    <span style={{ color: 'var(--accent-teal)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      Open <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
