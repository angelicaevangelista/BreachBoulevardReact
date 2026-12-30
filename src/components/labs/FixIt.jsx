import React, { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../../routing';
import { Icon, Mascot } from '../Interface';
export default function FixIt({ labId, challenge, unlocked, fixed, onFixed, titleRef }) {
  const starter = () => Object.fromEntries(challenge.lines.map((line) => [line.key, line.initial]));
  const [values, setValues] = useState(starter),
    [hints, setHints] = useState(0),
    [result, setResult] = useState(null),
    [busy, setBusy] = useState(false);
  const request = useRef(null);
  useEffect(() => () => request.current?.abort(), []);
  async function check(event) {
    event.preventDefault();
    if (busy) return;
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setResult(null);
    try {
      const response = await fetch(assetUrl(`api/practice/${labId}/fix`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: controller.signal,
      });
      const data = await response.json();
      if (!response.ok || !data.success)
        throw new Error(data.message || 'Your fix could not be checked. Please try again.');
      if (!controller.signal.aborted) {
        setResult(data);
        if (data.fixed) onFixed(labId);
      }
    } catch (error) {
      if (!controller.signal.aborted) setResult({ feedback: error.message });
    } finally {
      if (!controller.signal.aborted) setBusy(false);
    }
  }
  return (
    <section className="bb-panel fix-it" id="fix-it" aria-labelledby="fix-it-title">
      <div className="fix-it-heading">
        <div>
          <span className="bb-challenge-label">
            <Icon name="shield" size={15} /> FIX-IT MODE
          </span>
          <h2 className="bb-challenge-title" id="fix-it-title" ref={titleRef} tabIndex={-1}>
            {challenge.title}
          </h2>
        </div>
        <span className={`bb-tag ${fixed ? 'bb-tag-green' : 'bb-tag-orange'}`}>
          {fixed ? '✓ Fixed' : unlocked ? 'Unlocked' : 'Locked'}
        </span>
      </div>
      {!unlocked ? (
        <p className="fix-it-locked">
          <Icon name="lock" size={18} /> Complete the challenge above first, then come back to
          repair the code.
        </p>
      ) : (
        <>
          <p className="bb-challenge-description">{challenge.intro}</p>
          <form className="bb-form" onSubmit={check}>
            <div className="fix-it-code">
              <code>{challenge.before}</code>
              {challenge.lines.map((line) => (
                <div className="fix-it-line" key={line.key}>
                  <label htmlFor={`fix-${line.key}`}>{line.label}</label>
                  <div>
                    <code>{line.prefix}</code>
                    <textarea
                      id={`fix-${line.key}`}
                      rows={line.initial ? 2 : 1}
                      maxLength={1024}
                      spellCheck={false}
                      autoCapitalize="off"
                      autoCorrect="off"
                      autoComplete="off"
                      value={values[line.key]}
                      onChange={(event) => setValues({ ...values, [line.key]: event.target.value })}
                    />
                    <code>{line.suffix}</code>
                  </div>
                </div>
              ))}
              {challenge.after.map((line) => (
                <code key={line}>{line}</code>
              ))}
            </div>
            <div className="fix-it-actions">
              <button className="bb-button bb-button-primary" disabled={busy}>
                <Icon name={busy ? 'refresh' : 'shield'} size={16} />
                {busy ? 'Checking…' : 'Check my fix'}
              </button>
              <button
                type="button"
                className="bb-button bb-button-quiet"
                disabled={busy}
                onClick={() => {
                  setValues(starter());
                  setResult(null);
                }}
              >
                Start over
              </button>
              <button
                type="button"
                className="bb-button bb-button-quiet"
                disabled={hints === challenge.hints.length}
                onClick={() => setHints((count) => count + 1)}
              >
                {hints === challenge.hints.length ? 'All fix hints shown' : `Fix hint ${hints + 1}`}
              </button>
            </div>
          </form>
          {hints > 0 && (
            <ol className="fix-it-hints">
              {challenge.hints.slice(0, hints).map((hint) => (
                <li key={hint}>{hint}</li>
              ))}
            </ol>
          )}
          <div className="fix-it-result" aria-live="polite" aria-busy={busy}>
            {result && (
              <>
                <Mascot compact className="fix-it-bee" />
                <div>
                  <strong>{result.feedback}</strong>
                  {result.checks && (
                    <ul>
                      {result.checks.map(({ label, passed }) => (
                        <li
                          key={label}
                          className={passed ? 'is-pass' : passed === false ? 'is-fail' : ''}
                        >
                          <b>{passed ? '✓ Pass' : passed === false ? '✗ Fail' : '– Not tested'}</b>
                          {label}
                        </li>
                      ))}
                    </ul>
                  )}
                  {result.fixed && <p>{challenge.lesson}</p>}
                </div>
              </>
            )}
          </div>
        </>
      )}
    </section>
  );
}
