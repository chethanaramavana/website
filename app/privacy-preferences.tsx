'use client';

import { useEffect, useState } from 'react';
import { privacyPreferenceEvent, privacyPreferenceKey, readPrivacyPreferences } from '@/lib/privacy-preferences';

export default function PrivacyPreferences() {
  const [analytics, setAnalytics] = useState(false);
  const [message, setMessage] = useState('');
  const [restricted, setRestricted] = useState(false);
  useEffect(() => {
    setRestricted(navigator.doNotTrack === '1' || Boolean((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl));
    try { setAnalytics(readPrivacyPreferences(localStorage.getItem(privacyPreferenceKey)).analytics); } catch { /* Default off. */ }
  }, []);
  function save(enabled: boolean) {
    const allowed = enabled && !restricted;
    setAnalytics(allowed);
    try {
      localStorage.setItem(privacyPreferenceKey, JSON.stringify({ version: 1, analytics: allowed }));
      if (!allowed) sessionStorage.removeItem('rmc_analytics');
      window.dispatchEvent(new Event(privacyPreferenceEvent));
      setMessage(allowed ? 'Saved. Optional website statistics are allowed on this browser.' : 'Saved. Optional website statistics are off on this browser.');
    } catch {
      setMessage('Your browser could not save this choice. Your previous saved choice is unchanged; without saved permission, optional statistics stay off.');
    }
  }
  return (
    <section id="privacy-choices" aria-labelledby="privacy-choices-heading">
      <h2 id="privacy-choices-heading">Privacy choices</h2>
      <p>Advertising is off. No advertising cookies or Google ad scripts are loaded. These choices do not enable advertising.</p>
      <p>Essential login, security and payment features stay available. Optional website statistics are off unless you allow them. You can change your choice here at any time.</p>
      <p><label><input type="checkbox" checked={analytics && !restricted} disabled={restricted} onChange={event => setAnalytics(event.target.checked)} /> Allow optional website statistics</label></p>
      {restricted && <p>Your browser’s privacy signal keeps optional statistics off.</p>}
      <p style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <button type="button" className="rmc-button" onClick={() => save(false)}>Reject optional statistics</button>
        <button type="button" className="rmc-button" onClick={() => save(analytics)}>Save my choice</button>
      </p>
      <p role="status" aria-live="polite">{message}</p>
    </section>
  );
}
