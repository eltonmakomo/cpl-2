import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Columns3, LayoutGrid } from 'lucide-react';

export type Milestone = { year: string; text: string };

/** Turns the legacy "year, description" paragraph pairs into milestones, oldest first. */
export function toMilestones(paragraphs: string[]): { intro: string; milestones: Milestone[] } {
  const intro: string[] = [];
  const milestones: Milestone[] = [];
  for (let i = 0; i < paragraphs.length; i++) {
    const p = paragraphs[i]!.trim();
    if (/^\d{4}$/.test(p) && paragraphs[i + 1]) { milestones.push({ year: p, text: paragraphs[i + 1]!.trim() }); i++; }
    else intro.push(p);
  }
  milestones.sort((a, b) => Number(a.year) - Number(b.year));
  return { intro: intro.join(' '), milestones };
}

export function HistoryTimeline({ milestones }: { milestones: Milestone[] }) {
  const track = useRef<HTMLOListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [view, setView] = useState<'timeline' | 'grid'>('timeline');

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [view]);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    const item = el?.querySelector('li');
    if (!el || !item) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * item.getBoundingClientRect().width, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="history-timeline">
      <div className="container"><div className="history-view-switch" role="group" aria-label="History view">
        <button type="button" aria-pressed={view === 'timeline'} onClick={() => setView('timeline')}><Columns3 size={16} />Timeline view</button>
        <button type="button" aria-pressed={view === 'grid'} onClick={() => setView('grid')}><LayoutGrid size={16} />Grid view</button>
      </div></div>
      <ol ref={track} className={view === 'timeline' ? 'history-track' : 'history-grid'} aria-label="CPL milestones" tabIndex={view === 'timeline' ? 0 : undefined}>
        {milestones.map((m) => (
          <li key={m.year} className="history-item">
            <span className="history-year">{m.year}</span>
            <p>{m.text}</p>
          </li>
        ))}
      </ol>
      {view === 'timeline' && <div className="container history-controls">
        <button type="button" aria-label="Previous milestones" onClick={() => move(-1)} disabled={edges.start}><ArrowLeft size={18} /></button>
        <button type="button" aria-label="Next milestones" onClick={() => move(1)} disabled={edges.end}><ArrowRight size={18} /></button>
      </div>}
    </div>
  );
}
