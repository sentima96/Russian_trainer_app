// One study session = a deck of cards plus "where am I in it?".
// The reducer is a pure function: (state, action) -> new state.
// It does NOT save progress or shuffle anything. Those are side effects, and they
// happen in the component's event handlers, so this logic stays easy to test.

export function createSession(deck) {
  return { deck, index: 0, flipped: false, knewCount: 0 };
}

export function isFinished(session) {
  return session.index >= session.deck.length;
}

/** The card currently on screen, or null when the session is over. */
export function currentWord(session) {
  return session.deck[session.index] ?? null;
}

export function sessionReducer(session, action) {
  switch (action.type) {
    case 'flip':
      return isFinished(session) ? session : { ...session, flipped: !session.flipped };

    case 'answer':
      if (isFinished(session)) return session;
      return {
        ...session,
        index: session.index + 1,
        flipped: false,
        knewCount: session.knewCount + (action.knewIt ? 1 : 0),
      };

    case 'restart':
      return createSession(action.deck);

    default:
      return session;
  }
}
