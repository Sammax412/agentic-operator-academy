import './globals.css';
import Link from 'next/link';
import { getStreak } from '../lib/db';

export const metadata = {
  title: 'Agentic Operator Academy',
  description: "Darren's daily Claude Code & agentic-skills school",
};

export default function RootLayout({ children }) {
  const streak = getStreak();
  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <Link href="/" className="brand">🎓 Agentic Operator Academy</Link>
          <span className={`streak ${streak > 0 ? 'lit' : ''}`} title="Days in a row with learning activity">
            🔥 {streak}
          </span>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
