import { useState } from 'react';

// Handles the repeating "submit -> show field errors / message" pattern of every form.
export function useSubmit(action) {
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const clear = () => { setErrors({}); setMessage(''); };
  const submit = async (e) => {
    e?.preventDefault();
    clear(); setBusy(true);
    try { await action(); }
    catch (err) { setErrors(err.fields || {}); setMessage(err.message); }
    finally { setBusy(false); }
  };
  return { submit, errors, message, busy, clear };
}
