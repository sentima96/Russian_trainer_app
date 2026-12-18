import { useEffect, useReducer, useRef, useState } from 'react';
import Flashcard from '../components/Flashcard.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { buildDeck } from '../lib/deck.js';
import { createSession, currentWord, isFinished, sessionReducer } from '../lib/session.js';

// A "view" owns the state for one screen and wires the pieces together.
// The rules live in lib/session.js; this file only connects them to the UI.
export default function StudyView({ words, progress, onAnswer }) {
  const [skipKnown, setSkipKnown] = useState(false);

  // The deck is built ONCE per session and then stays fixed, so marking a word
  // "known" mid-session can't make the deck shift under your feet.
  const [session, dispatch] = useReducer(
    sessionReducer,
    null,
    () => createSession(buildDeck(words, progress)),
  );

  const cardRef = useRef(null);
  const word = currentWord(session);
  const deckSize = session.deck.length;

  // After each answer, put keyboard focus back on the next card.
  useEffect(() => {
    if (session.index > 0) cardRef.current?.focus();
  }, [session.index]);

  // Side effects (shuffling, saving progress) happen in event handlers, never inside
  // the reducer, which must stay a pure calculation.
  function restart(nextSkipKnown) {
    dispatch({ type: 'restart', deck: buildDeck(words, progress, { skipKnown: nextSkipKnown }) });
  }

  function handleSkipKnownChange(event) {
    const checked = event.target.checked;
    setSkipKnown(checked);
    restart(checked);
  }

  function handleAnswer(knewIt) {
    onAnswer(word.id, knewIt);
    dispatch({ type: 'answer', knewIt });
  }

  return (
    <section className="study" aria-label="Flashcards">
      <label className="toggle">
        <input type="checkbox" checked={skipKnown} onChange={handleSkipKnownChange} />
        Skip words I already know
      </label>

      {deckSize === 0 ? (
        <div className="message">
          <p>Nothing to study: every word is marked as known. 🎉</p>
          <p>Untick “Skip words I already know” to review them anyway.</p>
        </div>
      ) : isFinished(session) ? (
        <div className="message">
          <h2>Session complete</h2>
          <p>You knew {session.knewCount} of {deckSize} words.</p>
          <button type="button" className="btn btn--primary" onClick={() => restart(skipKnown)}>
            Study again
          </button>
        </div>
      ) : (
        <>
          <div className="session-info">
            <span>Card {session.index + 1} of {deckSize}</span>
            <ProgressBar
              value={Math.round((session.index / deckSize) * 100)}
              label="Session progress"
            />
          </div>

          <Flashcard
            ref={cardRef}
            word={word}
            flipped={session.flipped}
            onFlip={() => dispatch({ type: 'flip' })}
          />

          {session.flipped ? (
            <div className="answers">
              <button type="button" className="btn btn--learning" onClick={() => handleAnswer(false)}>
                Still learning
              </button>
              <button type="button" className="btn btn--known" onClick={() => handleAnswer(true)}>
                I knew it
              </button>
            </div>
          ) : (
            <p className="hint">Think of the meaning first, then tap the card.</p>
          )}

          <p className="hint hint--small">CAPITAL letters in the pronunciation show the stressed syllable.</p>
        </>
      )}
    </section>
  );
}
