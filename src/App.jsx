import { useState } from 'react';
import { a1Words } from './data/a1Words.js';
import { useProgress } from './hooks/useProgress.js';
import Header from './components/Header.jsx';
import StudyView from './views/StudyView.jsx';
import ProgressView from './views/ProgressView.jsx';

// App is the "root": it holds the state that more than one screen needs
// (saved progress, and which screen is showing) and passes it down as props.
export default function App() {
  const [view, setView] = useState('study');
  const { progress, stats, markWord, resetProgress } = useProgress(a1Words);

  return (
    <div className="app">
      <Header view={view} onNavigate={setView} />

      <main className="app__main">
        {view === 'study' ? (
          <StudyView words={a1Words} progress={progress} onAnswer={markWord} />
        ) : (
          <ProgressView
            words={a1Words}
            progress={progress}
            stats={stats}
            onReset={resetProgress}
          />
        )}
      </main>
    </div>
  );
}
