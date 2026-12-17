const TABS = [
  { id: 'study', label: 'Study' },
  { id: 'progress', label: 'Progress' },
];

// Presentational: shows the title and two tabs. It does not know what "study"
// or "progress" mean; it just reports clicks through `onNavigate`.
export default function Header({ view, onNavigate }) {
  return (
    <header className="header">
      <h1 className="header__title">
        <span lang="ru">Русский</span> <span className="header__level">A1</span>
      </h1>

      <nav className="header__nav" aria-label="Main">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tab${view === tab.id ? ' tab--active' : ''}`}
            aria-current={view === tab.id ? 'page' : undefined}
            onClick={() => onNavigate(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
