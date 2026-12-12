import { useState } from 'react';
import { authApi } from '@/api/auth';
import { useAuth } from '@/context/AuthContext';
import { Notice } from '@/components/common';

// Toggles save immediately
export default function PreferencesCard() {
  const { user, setUser } = useAuth();
  const [msg, setMsg] = useState('');

  const toggle = (key) => async (e) => {
    setMsg('');
    try {
      const r = await authApi.updateProfile({
        full_name: user.full_name, email: user.email,
        notifications_enabled: user.notifications_enabled, dark_mode: user.dark_mode, [key]: e.target.checked,
      });
      setUser(r.user);
    } catch (err) { setMsg(err.message); }
  };

  return (
    <section className="card">
      <h2>Preferences</h2>
      <Notice>{msg}</Notice>
      <label className="switch"><span>Budget alerts</span><input type="checkbox" checked={user.notifications_enabled} onChange={toggle('notifications_enabled')} /></label>
      <label className="switch"><span>Dark mode</span><input type="checkbox" checked={user.dark_mode} onChange={toggle('dark_mode')} /></label>
    </section>
  );
}
