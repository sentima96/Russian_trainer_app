import ProgressBar from '../components/ProgressBar.jsx';
import WordList from '../components/WordList.jsx';

export default function ProgressView({ words, progress, stats, onReset }) {
  function handleReset() {
    if (window.confirm('Reset all progress? This cannot be undone.')) {
      onReset();
    }
  }

  return (
    <section className="progress-view" aria-label="Progress">
      <h2>Your progress</h2>

      <ProgressBar value={stats.percentKnown} label="Words known" />
      <p className="progress-view__summary">
        {stats.known} of {stats.total} words known ({stats.percentKnown}%)
      </p>

      <dl className="stats">
        <div className="stat stat--known">
          <dt>Known</dt>
          <dd>{stats.known}</dd>
        </div>
        <div className="stat stat--learning">
          <dt>Learning</dt>
          <dd>{stats.learning}</dd>
        </div>
        <div className="stat stat--new">
          <dt>New</dt>
          <dd>{stats.unseen}</dd>
        </div>
      </dl>

      <button type="button" className="btn btn--danger" onClick={handleReset}>
        Reset progress
      </button>

      <WordList words={words} progress={progress} />
    </section>
  );
}
