// Meeting detail / check-in — minimal.
import React, { useState, useMemo, useEffect, useRef } from 'react'
import { ROOMS, PEOPLE, meetingStatus, fmt, photoUrl, personSubtitle } from '../data'
import { Icon } from '../components/shared'

function MeetingScreen({ meeting, onBack, onSubmit }) {
  const room = ROOMS.find(r => r.id === meeting.roomId);

  const [checkedIn, setCheckedIn] = useState(() => new Set(meeting.checkedIn));
  const [walkIns, setWalkIns] = useState(() => meeting.walkIns ? [...meeting.walkIns] : []);
  const [query, setQuery] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [highlightId, setHighlightId] = useState(null);

  // Don't duplicate a walk-in who's also on the expected list.
  const walkInIds = new Set(walkIns.map(p => p.id));
  const allShown = [...meeting.expected.filter(p => !walkInIds.has(p.id)), ...walkIns];

  const filtered = useMemo(() => {
    if (!query.trim()) return allShown;
    const q = query.toLowerCase();
    return allShown.filter(p => {
      const hay = [p.name, p.org, p.role, p.func, p.countryName, p.jobRole, p.badge]
        .filter(Boolean).join(' ').toLowerCase();
      return hay.includes(q);
    });
  }, [allShown, query]);

  const toggle = (id) => {
    setCheckedIn(s => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      // Auto-mark occurred when first attendee is checked in.
      if (!n.has(id) === false && n.size === 1) setOccurred(true);
      return n;
    });
  };

  const addWalkIn = (person) => {
    if (allShown.find(p => p.id === person.id)) return;
    setWalkIns(w => [...w, person]);
    setCheckedIn(s => { const n = new Set(s); n.add(person.id); return n; });
    setHighlightId(person.id);
    setTimeout(() => setHighlightId(null), 1200);
    setAddOpen(false);
  };

  const removeWalkIn = (id) => {
    setWalkIns(w => w.filter(p => p.id !== id));
    setCheckedIn(s => { const n = new Set(s); n.delete(id); return n; });
  };

  const checkedCount = checkedIn.size;
  const total = allShown.length;
  const allChecked = total > 0 && checkedCount === total;

  // "occurred" — did the meeting actually take place?
  // Default to true for live / past meetings, false for future ones.
  const defaultOccurred = ['live', 'past', 'done'].includes(meetingStatus(meeting));
  const [occurred, setOccurred] = useState(defaultOccurred);

  // Auto-set occurred=true whenever at least one attendee is checked in.
  useEffect(() => {
    if (checkedIn.size > 0) setOccurred(true);
  }, [checkedIn.size]);

  const toggleSelectAll = () => {
    if (allChecked) {
      setCheckedIn(new Set());
    } else {
      setCheckedIn(new Set(allShown.map(p => p.id)));
    }
  };

  const handleSubmit = () => {
    onSubmit({
      ...meeting,
      checkedIn: [...checkedIn],
      walkIns,
      submitted: true,
      occurred,
    });
  };

  return (
    <div className="screen meeting-screen">
      <header className="meeting-hd">
        <div className="meeting-hd__title-block">
          <h1 className="meeting-hd__title">{meeting.title}</h1>
          <div className="meeting-hd__meta">
            <span>{fmt(meeting.start)} – {fmt(meeting.end)}</span>
            <span>·</span>
            <span>{room?.name}</span>
          </div>
        </div>
        <div>
          <div className="meeting-hd__progress-nums">
            <span className="meeting-hd__progress-cur">{checkedCount}</span>
            <span className="meeting-hd__progress-tot">/ {total}</span>
          </div>
          <div className="meeting-hd__progress-lbl">checked in</div>
        </div>
      </header>

      <div className="meeting-toolbar">
        <button className="meeting-toolbar__back" onClick={onBack} aria-label="Back to schedule">
          <Icon name="arrowLeft" size={18} />
          <span>Schedule</span>
        </button>
        <div className="meeting-toolbar__search">
          <Icon name="search" size={18} />
          <input
            type="text"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button className="meeting-toolbar__clear" onClick={() => setQuery('')} aria-label="Clear">
              <Icon name="x" size={16} />
            </button>
          )}
        </div>
        <div className="meeting-toolbar__actions">
          <button className="btn btn--secondary btn--sm" onClick={toggleSelectAll}>
            {allChecked
              ? <><Icon name="minus" size={16} /> Deselect all</>
              : <><Icon name="check" size={16} /> Select all</>}
          </button>
          <button className="btn btn--secondary btn--sm" onClick={() => setAddOpen(true)}>
            <Icon name="plus" size={16} /> Add walk-in
          </button>
        </div>
      </div>

      <div className="meeting-body">
        {filtered.length === 0 ? (
          <div className="attendee-empty">
            <Icon name="search" size={22} />
            <div>No match for "{query}".</div>
            <button className="btn btn--secondary btn--sm" onClick={() => setAddOpen(true)}>
              Add as walk-in
            </button>
          </div>
        ) : (
          <AttendeeGroups
            people={filtered}
            checkedIn={checkedIn}
            walkIns={walkIns}
            highlightId={highlightId}
            onToggle={toggle}
            onRemoveWalkIn={removeWalkIn}
          />
        )}
      </div>

      <footer className="meeting-foot">
        <button
          className="meeting-foot__occurred"
          data-on={occurred ? '1' : '0'}
          onClick={() => setOccurred(o => !o)}
          type="button"
        >
          <div className="occurred__left">
            <span className="occurred__icon">
              {occurred
                ? <Icon name="checkCircle" size={22} strokeWidth={1.8} />
                : <Icon name="x" size={20} strokeWidth={2} />}
            </span>
            <div>
              <div className="occurred__label">Meeting took place</div>
              <div className="occurred__sub">
                {occurred ? 'Tap to mark as not occurred' : 'Tap to mark as occurred'}
              </div>
            </div>
          </div>
          <span className="occurred__toggle" aria-hidden="true">
            <span className="occurred__toggle-knob" />
          </span>
        </button>

        <div className="meeting-foot__row">
          <div className="meeting-foot__summary">
            <b>{checkedCount}</b> of <b>{total}</b> checked in
          </div>
          <div className="meeting-foot__cta">
            <button className="btn btn--ghost" onClick={onBack}>Cancel</button>
            <button className="btn btn--primary" onClick={handleSubmit}>
              <Icon name="check" size={18} strokeWidth={2.4} />
              Submit
            </button>
          </div>
        </div>
      </footer>

      {addOpen && (
        <AddWalkInOverlay
          excludeIds={allShown.map(p => p.id)}
          onAdd={addWalkIn}
          onClose={() => setAddOpen(false)}
        />
      )}
    </div>
  );
}

// ── Attendee groups (External / Internal) ─────────────────────────────────

function AttendeeGroups({ people, checkedIn, walkIns, highlightId, onToggle, onRemoveWalkIn }) {
  const externals = people.filter(p => p.kind !== 'internal');
  const internals = people.filter(p => p.kind === 'internal');

  const sections = [
    { key: 'external', label: 'External participants', people: externals },
    { key: 'internal', label: 'Internal participants', people: internals },
  ].filter(s => s.people.length > 0);

  return (
    <>
      {sections.map(section => (
        <section className="attendee-section" key={section.key}>
          <div className="attendee-section__hd">
            <span>{section.label}</span>
            <span className="attendee-section__count">
              {section.people.filter(p => checkedIn.has(p.id)).length} / {section.people.length}
            </span>
          </div>
          <div className="attendee-list">
            {section.people.map(p => (
              <AttendeeRow
                key={p.id}
                person={p}
                on={checkedIn.has(p.id)}
                isWalkIn={walkIns.some(w => w.id === p.id)}
                isHighlighted={highlightId === p.id}
                onToggle={() => onToggle(p.id)}
                onRemove={() => onRemoveWalkIn(p.id)}
              />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function AttendeeRow({ person: p, on, isWalkIn, isHighlighted, onToggle, onRemove }) {
  return (
    <button
      className="attendee"
      data-on={on ? '1' : '0'}
      data-highlight={isHighlighted ? '1' : '0'}
      onClick={onToggle}
    >
      <div className="check-box" data-on={on ? '1' : '0'}>
        {on && <Icon name="check" size={18} strokeWidth={2.6} />}
      </div>
      <img
        className="attendee__photo"
        src={photoUrl(p.id)}
        alt=""
        loading="lazy"
      />
      <div className="attendee__text">
        <div className="attendee__name-row">
          <span className="attendee__name">{p.name}</span>
          {isWalkIn && <span className="attendee__walk">Walk-in</span>}
        </div>
        <div className="attendee__sub">{personSubtitle(p)}</div>
      </div>
      {isWalkIn ? (
        <button
          className="attendee__remove"
          onClick={(e) => { e.stopPropagation(); onRemove(); }}
          aria-label="Remove walk-in"
        >
          <Icon name="x" size={16} />
        </button>
      ) : (
        <span />
      )}
    </button>
  );
}

// ── Walk-in picker ─────────────────────────────────────────────────────────

function AddWalkInOverlay({ excludeIds, onAdd, onClose }) {
  const [q, setQ] = useState('');
  const inputRef = useRef(null);
  useEffect(() => { inputRef.current?.focus(); }, []);

  const results = useMemo(() => {
    const pool = PEOPLE.filter(p => !excludeIds.includes(p.id));
    if (!q.trim()) return pool.slice(0, 8);
    const s = q.toLowerCase();
    return pool.filter(p => {
      const hay = [p.name, p.org, p.role, p.func, p.countryName, p.jobRole, p.badge]
        .filter(Boolean).join(' ').toLowerCase();
      return hay.includes(s);
    }).slice(0, 12);
  }, [q, excludeIds]);

  return (
    <div className="overlay">
      <div className="overlay__backdrop" onClick={onClose} />
      <div className="walkin">
        <header className="walkin__hd">
          <h3>Add walk-in</h3>
          <button className="walkin__close" onClick={onClose} aria-label="Close">
            <Icon name="x" size={16} />
          </button>
        </header>
        <div className="walkin__search">
          <Icon name="search" size={18} />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search the registry"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="walkin__results">
          {results.map(p => (
            <button key={p.id} className="walkin__result" onClick={() => onAdd(p)}>
              <img className="walkin__result-photo" src={photoUrl(p.id)} alt="" loading="lazy" />
              <div>
                <div className="walkin__result-name">{p.name}</div>
                <div className="walkin__result-org">{personSubtitle(p)}</div>
              </div>
              <span className="walkin__result-plus">
                <Icon name="plus" size={18} />
              </span>
            </button>
          ))}
          {results.length === 0 && (
            <div className="walkin__empty">No match.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MeetingScreen;
