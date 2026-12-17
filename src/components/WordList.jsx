import { getStatus } from '../lib/progress.js';

const STATUS_LABELS = { new: 'New', learning: 'Learning', known: 'Known' };

// Presentational: one row per word with a coloured status badge.
export default function WordList({ words, progress }) {
  return (
    <ul className="word-list">
      {words.map((word) => {
        const status = getStatus(progress, word.id);
        return (
          <li key={word.id} className="word-list__item">
            <span className="word-list__ru" lang="ru">{word.ru}</span>
            <span className="word-list__en">{word.en}</span>
            <span className={`badge badge--${status}`}>{STATUS_LABELS[status]}</span>
          </li>
        );
      })}
    </ul>
  );
}
