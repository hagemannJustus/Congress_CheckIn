// Timeline screen — minimal: time · title · room.
import React, { useState, useMemo } from 'react'
import { ROOMS, NOW, meetingStatus, fmt, checkinTone, firstName } from '../data'
import { Icon } from '../components/shared'

// Demo "today" base date. Used to compute prev/next day display.
const BASE_DATE = new Date(2026, 4, 26); // May 26, 2026 (Tuesday)

function dayTitle(offset) {
  if (offset === 0) return 'Today';
  if (offset === 1) return 'Tomorrow';
  if (offset === -1) return 'Yesterday';
  const d = new Date(BASE_DATE);
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString('en-GB', { weekday: 'long' });
}

function dayDateLabel(offset) {
  const d = new Date(BASE_DATE);
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function TimelineScreen({ congress, roomIds, meetings, onOpenMeeting, onEditRooms, onChangeCongress, density = 'regular' }) {
  const [filter, setFilter] = useState('all');
  const [dayOffset, setDayOffset] = useState(0);
  const rooms = ROOMS.filter(r => roomIds.includes(r.id));

  // The demo only has meetings for today (offset 0). Other days show an empty schedule.
  const visible = useMemo(() => {
    if (dayOffset !== 0) return [];
    return meetings
      .filter(m => roomIds.includes(m.roomId))
      .filter(m => {
        if (filter === 'all') return true;
        const s = meetingStatus(m);
        if (filter === 'upcoming') return s === 'upcoming';
        if (filter === 'live') return s === 'live';
        if (filter === 'done') return s === 'done' || s === 'past';
        return true;
      })
      .sort((a, b) => a.start - b.start);
  }, [meetings, roomIds, filter, dayOffset]);

  // Insert the "Now" divider between past and upcoming rows.
  const withDivider = useMemo(() => {
    if (filter !== 'all') return visible.map(m => ({ kind: 'meeting', meeting: m }));
    const out = [];
    let inserted = false;
    for (const m of visible) {
      if (!inserted && m.start >= NOW) {
        out.push({ kind: 'divider' });
        inserted = true;
      }
      out.push({ kind: 'meeting', meeting: m });
    }
    return out;
  }, [visible, filter]);

  return (
    <div className="screen" data-density={density}>
      <header className="timeline-hd">
        <button className="timeline-hd__brand" onClick={onChangeCongress} aria-label="Change congress">
          <div>
            <div className="timeline-hd__congress">{congress.name}</div>
            <div className="timeline-hd__sub">{congress.dates}</div>
          </div>
          <Icon name="chevronDown" size={14} />
        </button>
        <div className="timeline-hd__divider" />
        <button className="timeline-hd__rooms" onClick={onEditRooms} aria-label="Change rooms">
          <div className="timeline-hd__rooms-text">
            <div className="timeline-hd__rooms-names">
              {rooms.map(r => r.name).join(' · ')}
            </div>
            <div className="timeline-hd__rooms-sub">
              {rooms.length} room{rooms.length === 1 ? '' : 's'}
            </div>
          </div>
          <Icon name="chevronDown" size={14} />
        </button>
        <div className="timeline-hd__time">
          <div className="timeline-hd__time-val">{fmt(NOW)}</div>
          <div className="timeline-hd__time-sub">Current time</div>
        </div>
      </header>

      <div className="timeline-toolbar">
        <div className="day-nav">
          <button
            className="day-nav__btn"
            onClick={() => setDayOffset(d => d - 1)}
            aria-label="Previous day"
          >
            <Icon name="chevronLeft" size={22} />
          </button>
          <div className="day-nav__title">
            <h2>{dayTitle(dayOffset)}</h2>
            <div className="timeline-toolbar__date">{dayDateLabel(dayOffset)}</div>
          </div>
          <button
            className="day-nav__btn"
            onClick={() => setDayOffset(d => d + 1)}
            aria-label="Next day"
          >
            <Icon name="chevronRight" size={22} />
          </button>
          {dayOffset !== 0 && (
            <button
              className="day-nav__today"
              onClick={() => setDayOffset(0)}
            >
              Today
            </button>
          )}
        </div>
        <div className="filter-tabs" role="tablist">
          {[
            { id: 'all', label: 'All' },
            { id: 'upcoming', label: 'Upcoming' },
            { id: 'live', label: 'Live' },
            { id: 'done', label: 'Past' },
          ].map(t => (
            <button
              key={t.id} role="tab"
              className="filter-tab"
              data-on={filter === t.id ? '1' : '0'}
              onClick={() => setFilter(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="timeline-body">
        {visible.length === 0 ? (
          <div className="empty">
            <h3>{dayOffset === 0 ? 'Nothing here' : 'No meetings on this day'}</h3>
            <p>{dayOffset === 0 ? 'Try a different filter.' : 'Jump back to today to see the live schedule.'}</p>
          </div>
        ) : (
          <div className="timeline-list">
            {withDivider.map((it, i) =>
              it.kind === 'divider'
                ? (
                  <div key={`d-${i}`} className="now-divider">
                    <span className="now-divider__dot" />
                    <span className="now-divider__lbl">Now · {fmt(NOW)}</span>
                  </div>
                )
                : <MeetingRow key={it.meeting.id} meeting={it.meeting} onOpen={onOpenMeeting} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// Show up to MAX_PREVIEW avatars + names in the meeting row.
const MAX_PREVIEW = 3;

function MeetingRow({ meeting, onOpen }) {
  const status = meetingStatus(meeting);
  const room = ROOMS.find(r => r.id === meeting.roomId);

  const expectedCount = meeting.expected.length;
  const walkInCount = meeting.walkIns?.length || 0;
  const checkedFromExpected = meeting.expected.filter(p => meeting.checkedIn.includes(p.id)).length;

  const showCount = status === 'live' || status === 'past' || status === 'done';
  const tone = showCount ? checkinTone(checkedFromExpected, expectedCount) : 'neutral';

  const previewPeople = status !== 'cancelled' ? meeting.expected.slice(0, MAX_PREVIEW) : [];
  const moreCount = Math.max(0, meeting.expected.length - MAX_PREVIEW);

  return (
    <button
      className={`meeting-row meeting-row--${status}`}
      onClick={() => onOpen(meeting)}
    >
      <div className="meeting-row__time">
        <span className="meeting-row__time-start">{fmt(meeting.start)}</span>
        <span className="meeting-row__time-end">{fmt(meeting.end)}</span>
      </div>

      <div className="meeting-row__body">
        <h3 className="meeting-row__title">{meeting.title}</h3>
        {previewPeople.length > 0 && (
          <div className="meeting-row__people">
            {previewPeople.map(p => firstName(p.name)).join(', ')}
            {moreCount > 0 && (
              <span className="meeting-row__people-more"> +{moreCount}</span>
            )}
          </div>
        )}
      </div>

      <div className="meeting-row__room">{room?.name}</div>

      <div className="meeting-row__end">
        {status === 'no-show' ? (
          <span className="meeting-row__noshow">No show</span>
        ) : showCount ? (
          <CheckinBadge
            checked={checkedFromExpected}
            expected={expectedCount}
            walkIns={walkInCount}
            tone={tone}
            status={status}
          />
        ) : (
          <span className="meeting-row__chev">
            <Icon name="chevronRight" size={20} />
          </span>
        )}
      </div>
    </button>
  );
}

function CheckinBadge({ checked, expected, walkIns, tone, status }) {
  return (
    <span className={`checkin-badge checkin-badge--${tone}`}>
      {status === 'live' && (
        <span className="live-dot live-dot--inline">
          <span className="live-dot__pulse" />
          <span className="live-dot__core" />
        </span>
      )}
      {status === 'done' && (
        <Icon name="check" size={14} strokeWidth={2.6} />
      )}
      <span className="checkin-badge__nums">
        <b>{checked}</b>
        <span className="checkin-badge__div">/</span>
        <span className="checkin-badge__tot">{expected}</span>
        {walkIns > 0 && (
          <span className="checkin-badge__walk">+{walkIns}</span>
        )}
      </span>
    </span>
  );
}

export default TimelineScreen;
