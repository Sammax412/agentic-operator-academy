'use client';

import { useTransition } from 'react';
import { markRead, togglePractice } from '../app/actions';

export default function LessonControls({ lesson, progress }) {
  const [pending, startTransition] = useTransition();
  const done = new Set(progress.practice_done);

  return (
    <div>
      <div className="panel">
        <h3>📖 Reading</h3>
        <button
          className="btn"
          disabled={pending}
          onClick={() => startTransition(() => markRead(lesson.slug, !progress.read_done))}
        >
          {progress.read_done ? '✓ Read — tap to undo' : "I've read this"}
        </button>
      </div>

      {lesson.practice.length > 0 && (
        <div className="panel">
          <h3>🛠 Practice — do these in a real Claude Code session</h3>
          {lesson.practice.map((item, i) => (
            <label className="check-row" key={i}>
              <input
                type="checkbox"
                checked={done.has(i)}
                disabled={pending}
                onChange={() => startTransition(() => togglePractice(lesson.slug, i))}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
