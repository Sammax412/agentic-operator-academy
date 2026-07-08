import Link from 'next/link';
import { loadCurriculum } from '../lib/content';
import { getAllProgress } from '../lib/db';

export const dynamic = 'force-dynamic';

export default function Home() {
  const curriculum = loadCurriculum();
  const progress = getAllProgress();

  const all = curriculum.flatMap(p => p.modules.flatMap(m => m.subunits));
  const nextUp = all.find(s => !progress[s.slug]?.completed && !s.stub);

  return (
    <div>
      {nextUp && (
        <div className="panel" style={{ marginTop: 8 }}>
          <h3>Next up</h3>
          <Link href={`/lesson/${nextUp.slug}`}>
            {nextUp.module} · {nextUp.title}
          </Link>{' '}
          <span className="module-count">~{nextUp.minutes} min</span>
        </div>
      )}

      {curriculum.map(phase => (
        <section key={phase.phase}>
          <div className="phase-title">Phase {phase.phase} — {phase.phaseTitle}</div>
          {phase.modules.map(mod => {
            const done = mod.subunits.filter(s => progress[s.slug]?.completed).length;
            const total = mod.subunits.length;
            const pct = total === 0 ? 0 : Math.round((done / total) * 100);
            return (
              <div className={`module-card ${mod.kind === 'project' ? 'project' : ''}`} key={mod.module}>
                <div className="module-head">
                  <span className="module-name">{mod.kind === 'project' ? '🏗 ' : ''}{mod.module} · {mod.moduleTitle}</span>
                  <span className="module-count">{done}/{total}</span>
                </div>
                <div className={`bar ${done === total && total > 0 ? 'done' : ''}`}>
                  <div style={{ width: `${pct}%` }} />
                </div>
                <ul className="subunit-list">
                  {mod.subunits.map(s => {
                    const p = progress[s.slug];
                    return (
                      <li key={s.slug}>
                        <Link
                          href={`/lesson/${s.slug}`}
                          className={`subunit-link ${p?.completed ? 'completed' : ''} ${s.stub ? 'stub' : ''}`}
                        >
                          <span className="mark">{p?.completed ? '✅' : p?.read_done ? '📖' : '○'}</span>
                          <span>{s.title}</span>
                          <span className="mins">{s.stub ? 'soon' : `${s.minutes}m`}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}
