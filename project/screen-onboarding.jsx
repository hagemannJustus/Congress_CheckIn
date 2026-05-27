// Onboarding: congress picker → room picker. Minimal — names only.

// ── Screen 1: Congress picker ──────────────────────────────────────────────

function CongressScreen({ onPick }) {
  return (
    <div className="screen screen--centered">
      <div className="screen__inner">
        <header className="onboarding-hd">
          <div className="onboarding-step">Step 1 of 2</div>
          <h1 className="onboarding-title">Select a congress</h1>
        </header>

        <div className="pick-list">
          {CONGRESSES.map(c => (
            <button key={c.id} className="pick" onClick={() => onPick(c)}>
              <div className="pick__main">
                <div className="pick__title">{c.name}</div>
                <div className="pick__sub">{c.dates}</div>
              </div>
              <span className="pick__chev">
                <Icon name="chevronRight" size={20} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Screen 2: Room picker ──────────────────────────────────────────────────

function RoomsScreen({ congress, value, onChange, onBack, onContinue }) {
  const toggle = (id) => {
    const next = new Set(value);
    next.has(id) ? next.delete(id) : next.add(id);
    onChange([...next]);
  };

  // Default selection for the demo.
  React.useEffect(() => {
    if (value.length === 0) {
      onChange(['r-mozart', 'r-vienna', 'r-strauss', 'r-haydn']);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const picked = value.length;

  return (
    <div className="screen screen--centered">
      <div className="screen__inner">
        <button className="onboarding-back" onClick={onBack}>
          <Icon name="arrowLeft" size={18} /> Back
        </button>
        <header className="onboarding-hd">
          <div className="onboarding-step">Step 2 of 2</div>
          <h1 className="onboarding-title">Which rooms?</h1>
          <p className="onboarding-sub">Pick the rooms you’re servicing today.</p>
        </header>

        <div className="pick-list">
          {ROOMS.map(r => {
            const on = value.includes(r.id);
            return (
              <button
                key={r.id}
                className="pick"
                data-on={on ? '1' : '0'}
                onClick={() => toggle(r.id)}
              >
                <span className="pick__check">
                  {on && <Icon name="check" size={16} strokeWidth={2.6} />}
                </span>
                <div className="pick__main">
                  <div className="pick__title">{r.name}</div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="onboarding-foot">
          <span className="onboarding-foot__hint">
            {picked === 0
              ? 'Select at least one room.'
              : `${picked} selected`}
          </span>
          <button
            className="btn btn--primary"
            disabled={picked === 0}
            onClick={onContinue}
          >
            Continue
            <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CongressScreen, RoomsScreen });
