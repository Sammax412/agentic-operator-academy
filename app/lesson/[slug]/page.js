import Link from 'next/link';
import { notFound } from 'next/navigation';
import { marked } from 'marked';
import { loadLesson, lessonSequence } from '../../../lib/content';
import { getProgress } from '../../../lib/db';
import LessonControls from '../../../components/LessonControls';

export const dynamic = 'force-dynamic';

export default async function LessonPage({ params }) {
  const { slug } = await params;
  const lesson = loadLesson(slug);
  if (!lesson) notFound();

  const progress = getProgress(slug);
  const sequence = lessonSequence().filter(s => !s.stub);
  const idx = sequence.findIndex(s => s.slug === slug);
  const prev = idx > 0 ? sequence[idx - 1] : null;
  const next = idx >= 0 && idx < sequence.length - 1 ? sequence[idx + 1] : null;

  // subunit progress: reading + each practice item is one step
  const steps = 1 + lesson.practice.length;
  const stepsDone = (progress.read_done ? 1 : 0) + progress.practice_done.length;
  const pct = Math.round((stepsDone / steps) * 100);

  return (
    <article>
      <div className="subunit-bar">
        <div className={`bar ${pct === 100 ? 'done' : ''}`}><div style={{ width: `${pct}%` }} /></div>
      </div>

      <div className="lesson-meta">
        Phase {lesson.phase} · {lesson.module} — {lesson.moduleTitle} · ~{lesson.minutes} min
      </div>

      <div className="lesson-body" dangerouslySetInnerHTML={{ __html: marked.parse(lesson.body) }} />

      {lesson.stub ? (
        <div className="panel"><h3>🚧 This lesson hasn't been written yet</h3>
          It's on the roadmap — content arrives in an upcoming build session.
        </div>
      ) : (
        <LessonControls lesson={lesson} progress={progress} />
      )}

      {progress.completed === 1 && <div className="congrats">✅ Subunit complete — it counts toward today's streak.</div>}

      <nav className="lesson-nav">
        {prev ? <Link className="btn secondary" href={`/lesson/${prev.slug}`}>← {prev.title}</Link> : <span />}
        {next ? <Link className="btn secondary" href={`/lesson/${next.slug}`}>{next.title} →</Link> : <span />}
      </nav>
    </article>
  );
}
