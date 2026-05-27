// Onboarding: congress picker. Minimal — names only.
import React from 'react'
import { CONGRESSES } from '../data'
import { Icon } from '../components/shared'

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

export default CongressScreen;
