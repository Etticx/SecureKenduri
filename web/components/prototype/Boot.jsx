'use client';
import { useEffect, useState } from 'react';
import DitherArt from '@/components/DitherArt';
import { useProto } from './ui';

// Launch screen drawn inside the device frame. It also covers the moment the saved demo loads in.
// Shown each time the demo is opened and when switching between phone and web. Click or any key skips it.
const HOLD = 1300; // ms on screen once the demo is ready

export default function Boot({ ready }) {
  const [s, , , t] = useProto();
  const [state, setState] = useState('on'); // on -> out (fading) -> gone

  useEffect(() => {
    if (!ready) return;
    const ids = [setTimeout(() => setState('out'), HOLD), setTimeout(() => setState('gone'), HOLD + 450)];
    const skip = () => { ids.forEach(clearTimeout); setState('gone'); };
    addEventListener('keydown', skip);
    return () => { ids.forEach(clearTimeout); removeEventListener('keydown', skip); };
  }, [ready]);

  if (state === 'gone') return null;
  const web = s.view === 'web';
  return (
    <div className={`boot ${web ? 'boot-web' : 'boot-phone'}${state === 'out' ? ' out' : ''}`} onClick={() => setState('gone')} aria-hidden="true">
      {web && <span className="boot-load" />}
      <div className="boot-mid">
        <DitherArt className="boot-art" art="shield" />
        <p className="boot-name">SecureKenduri</p>
        <p className="boot-tag mono">{t('Verified caterers. Protected payments.')}</p>
        {web && (
          <ol className="boot-log mono">
            <li>{t('Verified caterers')}<i /><b>ok</b></li>
            <li>{t('Curlec payment hold')}<i /><b>ok</b></li>
            <li>{t('Booking agreement')}<i /><b>ok</b></li>
            <li className="go">{t('Opening the app')}<span className="caret" /></li>
          </ol>
        )}
      </div>
      {!web && (
        <div className="boot-foot">
          <span className="boot-dots">{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--i': i }} />)}</span>
          <p className="mono">{t('by Amanah Kenduri')}</p>
        </div>
      )}
    </div>
  );
}
