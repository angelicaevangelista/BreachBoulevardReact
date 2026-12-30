import React, { useState } from 'react';
import { accountRequest } from '../components/LearnerGate';
import PublicPage from '../components/PublicLayout';
import { assetUrl } from '../routing';
export default function ResetPassword() {
  const [password, setPassword] = useState(''),
    [confirmation, setConfirmation] = useState(''),
    [pending, setPending] = useState(false),
    [message, setMessage] = useState('');
  async function submit(event) {
    event.preventDefault();
    if (password !== confirmation) {
      setMessage('Passwords must match.');
      return;
    }
    setPending(true);
    try {
      await accountRequest('password', { password });
      window.location.assign(assetUrl('access?password_updated=true'));
    } catch (error) {
      setMessage(error.message);
      setPending(false);
    }
  }
  return (
    <PublicPage
      eyebrow="YOUR ACCOUNT"
      icon="key"
      title="Choose a new password"
      intro="Use 12–128 characters and a password unique to this website."
    >
      <section className="bb-home-section">
        <div className="bb-panel bb-reset">
          <form onSubmit={submit} className="bb-form">
            {[
              ['newPassword', 'New password', password, setPassword],
              ['confirmPassword', 'Confirm password', confirmation, setConfirmation],
            ].map(([id, label, value, setValue]) => (
              <div className="bb-field" key={id}>
                <label htmlFor={id}>{label}</label>
                <input
                  id={id}
                  type="password"
                  required
                  minLength={12}
                  maxLength={128}
                  autoComplete="new-password"
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                />
              </div>
            ))}
            <button disabled={pending} className="bb-button bb-button-primary bb-button-wide">
              {pending ? 'Saving…' : 'Save password'}
            </button>
          </form>
          <p role="status">{message}</p>
        </div>
      </section>
    </PublicPage>
  );
}
