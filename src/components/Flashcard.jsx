const GENDER_LABELS = { m: 'masculine', f: 'feminine', n: 'neuter', pl: 'plural' };

// Presentational: the parent decides which word is shown and whether it is flipped.
// The whole card is one <button>, so it works with mouse, touch and keyboard
// (Tab to focus, then Space or Enter to flip). A button may only contain
// "phrasing content", which is why everything inside is a <span>.
//
// `ref` is an ordinary prop in React 19; the parent uses it to move keyboard
// focus onto the card after each answer.
export default function Flashcard({ word, flipped, onFlip, ref }) {
  const meta = [word.pos, word.gender && GENDER_LABELS[word.gender]].filter(Boolean).join(' · ');

  return (
    <button
      ref={ref}
      type="button"
      className={`card${flipped ? ' card--flipped' : ''}`}
      onClick={onFlip}
    >
      {flipped ? (
        <>
          <span className="card__en">{word.en}</span>
          <span className="card__ru card__ru--small" lang="ru">{word.ru}</span>
          <span className="card__pron">{word.pron}</span>
          <span className="card__meta">{meta}</span>
          <span className="card__example" lang="ru">{word.example.ru}</span>
          <span className="card__example-en">{word.example.en}</span>
        </>
      ) : (
        <>
          <span className="card__ru" lang="ru">{word.ru}</span>
          <span className="card__meta">{word.pos}</span>
          <span className="card__hint">Tap to reveal</span>
        </>
      )}
    </button>
  );
}
