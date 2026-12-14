import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { allowed, start, view, track, handleLink } from '../lib/analytics.js';
export default function Consent() {
  const { pathname } = useLocation();
  const [decision, set] = useState('loading');
  useEffect(() => {
    document.addEventListener('click', handleLink, true);
    document.addEventListener('auxclick', handleLink, true);
    if (allowed) {
      let saved;
      try {
        saved = localStorage.getItem('analytics');
      } catch {
        saved = 'no';
      }
      if (saved === 'yes') start();
      set(saved);
    }
    return () => {
      document.removeEventListener('click', handleLink, true);
      document.removeEventListener('auxclick', handleLink, true);
    };
  }, []);
  useEffect(() => {
    view();
    let next = 25;
    const scroll = () => {
      const percent = (100 * window.scrollY) / (document.documentElement.scrollHeight - innerHeight);
      while (percent >= next && next <= 100) {
        track('scroll_depth', next);
        next += 25;
      }
    };
    const timer = setTimeout(() => {
      if (!document.hidden) track('session_engagement');
    }, 10000);
    window.addEventListener('scroll', scroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', scroll);
    };
  }, [pathname]);
  if (!allowed || decision === 'loading') return null;
  function choose(v) {
    try {
      localStorage.setItem('analytics', v);
    } catch {
      return;
    }
    set(v);
    if (v === 'yes') start();
    else location.reload();
  }
  return (
    <aside className="bg-white p-4 text-center">
      {decision ? (
        <button onClick={() => set('')}>Analytics settings</button>
      ) : (
        <div className="fixed inset-x-0 bottom-0 z-[80] bg-white p-5 shadow-lg">
          Allow optional usage analytics and masked session recordings to improve this site?{' '}
          <button className="mx-4 underline" onClick={() => choose('yes')}>
            Allow
          </button>
          <button className="underline" onClick={() => choose('no')}>
            Decline
          </button>
        </div>
      )}
    </aside>
  );
}
