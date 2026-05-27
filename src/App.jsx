// App orchestrator — minimal version.
import React, { useState, useEffect } from 'react'
import { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakSelect, TweakButton } from './components/TweaksPanel'
import CongressScreen from './screens/CongressScreen'
import RoomsScreen from './screens/RoomsScreen'
import TimelineScreen from './screens/TimelineScreen'
import MeetingScreen from './screens/MeetingScreen'
import { Icon } from './components/shared'
import { MEETINGS } from './data'

const TWEAK_DEFAULTS = {
  "theme": "light",
  "accent": "brand",
  "density": "regular"
};

const ACCENTS = {
  brand:  { accent: '#1874D0', soft: '#E8F2FC', ink: '#1464C0' },
  teal:   { accent: '#0E8F8F', soft: '#E5F4F4', ink: '#0A6F6F' },
  rose:   { accent: '#D04668', soft: '#FBE8EC', ink: '#A93251' },
  sage:   { accent: '#4F8F5B', soft: '#E8F2EA', ink: '#3E6F47' },
  graphite: { accent: '#3F4146', soft: '#EEEFF1', ink: '#1F1F1F' },
};

function applyTheme(t) {
  const root = document.documentElement;
  root.setAttribute('data-theme', t.theme);
  const a = ACCENTS[t.accent] || ACCENTS.brand;
  root.style.setProperty('--accent', a.accent);
  root.style.setProperty('--accent-soft', a.soft);
  root.style.setProperty('--accent-ink', a.ink);
  root.style.setProperty('--accent-dark', a.ink);
}

function truncate(s, n) {
  return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  useEffect(() => { applyTheme(t); }, [t.theme, t.accent]);

  const [step, setStep] = useState('congress');
  const [congress, setCongress] = useState(null);
  const [roomIds, setRoomIds] = useState([]);
  const [openMeetingId, setOpenMeetingId] = useState(null);
  const [meetings, setMeetings] = useState(MEETINGS);
  const [successToast, setSuccessToast] = useState(null);

  const openMeeting = meetings.find(m => m.id === openMeetingId);

  return (
    <div className="stage">
      <div className="ipad">
        <span className="ipad__camera" />
        <div className="ipad__screen">
          {step === 'congress' && (
            <CongressScreen onPick={(c) => { setCongress(c); setStep('rooms'); }} />
          )}

          {step === 'rooms' && congress && (
            <RoomsScreen
              congress={congress}
              value={roomIds}
              onChange={setRoomIds}
              onBack={() => setStep('congress')}
              onContinue={() => setStep('timeline')}
            />
          )}

          {step === 'timeline' && congress && (
            <>
              <TimelineScreen
                congress={congress}
                roomIds={roomIds}
                meetings={meetings}
                onOpenMeeting={(m) => { setOpenMeetingId(m.id); setStep('meeting'); }}
                onEditRooms={() => setStep('rooms')}
                onChangeCongress={() => setStep('congress')}
                density={t.density}
              />
              {successToast && (
                <div className="toast">
                  <span className="toast__check">
                    <Icon name="check" size={14} strokeWidth={2.6} />
                  </span>
                  <span>
                    <b>{successToast.count}</b> checked into <b>{truncate(successToast.meetingTitle, 36)}</b>
                  </span>
                </div>
              )}
            </>
          )}

          {step === 'meeting' && openMeeting && (
            <MeetingScreen
              meeting={openMeeting}
              onBack={() => { setStep('timeline'); setOpenMeetingId(null); }}
              onSubmit={(updated) => {
                setMeetings(prev => prev.map(m => m.id === updated.id ? updated : m));
                setStep('timeline');
                setOpenMeetingId(null);
                setSuccessToast({
                  meetingTitle: updated.title,
                  count: updated.checkedIn.length,
                });
                setTimeout(() => setSuccessToast(null), 3500);
              }}
            />
          )}
        </div>
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Appearance" />
        <TweakRadio label="Theme" value={t.theme}
          options={['light', 'dark']}
          onChange={(v) => setTweak('theme', v)} />
        <TweakSelect label="Accent" value={t.accent}
          options={[
            { value: 'brand',    label: 'Brand blue (default)' },
            { value: 'teal',     label: 'Teal' },
            { value: 'sage',     label: 'Sage' },
            { value: 'rose',     label: 'Rose' },
            { value: 'graphite', label: 'Graphite (mono)' },
          ]}
          onChange={(v) => setTweak('accent', v)} />
        <TweakRadio label="Density" value={t.density}
          options={['compact', 'regular', 'comfy']}
          onChange={(v) => setTweak('density', v)} />

        <TweakSection label="Demo" />
        <TweakButton label="Reset demo" secondary onClick={() => {
          setMeetings(MEETINGS);
          setStep('congress');
          setCongress(null);
          setRoomIds([]);
          setOpenMeetingId(null);
        }} />
      </TweaksPanel>
    </div>
  );
}

export default App;
