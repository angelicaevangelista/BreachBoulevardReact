import React, { useEffect, useRef, useState } from 'react';
import { Link, assetUrl, useRouter } from '../routing';
import { practiceLabs, findPracticeLab } from '../data/practice-labs';
import AppShell, { Icon, Mascot } from '../components/Interface';
import useLabProgress from '../hooks/useLabProgress';
import TargetWebsite from '../components/labs/TargetWebsite';
import { learnerTimeZoneHeaders } from '../data/learner-timezone';
import { fixChallenges } from '../data/fix-challenges';
import FixIt from '../components/labs/FixIt';
import { findMission } from '../data/missions';
export const labIcons = ['terminal', 'code', 'key', 'eye', 'shield', 'book'];
function Challenge({ lab, onComplete, solved, caseReturn, fixed, onFixed }) {
  const [values, setValues] = useState(() => ({
    ...Object.fromEntries(lab.fields.map((field) => [field.key, field.initial])),
    ...(lab.difficulty === 'Hard' ? { stage: 'discover' } : {}),
  }));
  const [hints, setHints] = useState(0),
    [result, setResult] = useState(null),
    [busy, setBusy] = useState(false);
  const request = useRef(null),
    fixTitle = useRef(null);
  const [proof, setProof] = useState(''),
    [flagAttempt, setFlagAttempt] = useState('');
  useEffect(() => () => request.current?.abort(), []);
  async function attempt(payload) {
    if (busy) return;
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setResult(null);
    try {
      const response = await fetch(assetUrl(`api/practice/${lab.id}`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...learnerTimeZoneHeaders() },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const data = await response.json();
      if (!response.ok || !data.success)
        throw new Error(data.message || 'The attempt could not be checked. Please try again.');
      if (!controller.signal.aborted) {
        setResult(data);
        if (data.proof) {
          setProof(data.proof);
          setValues((previous) => ({ ...previous, stage: 'exploit' }));
        }
        if (data.completed) onComplete(lab.id, data.completedLabs, data.streak);
      }
    } catch (error) {
      if (!controller.signal.aborted) setResult({ feedback: error.message });
    } finally {
      if (!controller.signal.aborted) setBusy(false);
    }
  }
  function submit(event) {
    event.preventDefault();
    attempt(
      lab.track === 'ctf' ? { ...values, action: 'interact', ...(proof ? { proof } : {}) } : values
    );
  }
  function captureFlag(event) {
    event.preventDefault();
    attempt({ action: 'submit-flag', flag: flagAttempt });
  }
  const next =
    practiceLabs[(practiceLabs.findIndex((item) => item.id === lab.id) + 1) % practiceLabs.length];
  return (
    <>
      <Link to="/practice" className="bb-breadcrumb">
        <Icon name="back" size={16} /> All practice labs
      </Link>
      <div className="bb-page-heading">
        <div>
          <span className="bb-eyebrow">{lab.category}</span>
          <h1>{lab.title}</h1>
          <p>{lab.summary}</p>
        </div>
        <span className={`bb-tag ${solved ? 'bb-tag-green' : 'bb-tag-orange'}`}>
          {fixed
            ? '✓ Broken & fixed'
            : solved
              ? '✓ Completed'
              : `${lab.difficulty} · ${lab.minutes} min`}
        </span>
      </div>
      {lab.difficulty === 'Hard' && (
        <div className="lab-phase-bar" aria-label="Challenge phase">
          {[
            ['discover', '01', 'Investigate'],
            ['exploit', '02', 'Exploit the chain'],
          ].map(([stage, number, label]) => (
            <button
              type="button"
              key={stage}
              aria-pressed={values.stage === stage}
              className={values.stage === stage ? 'is-active' : ''}
              onClick={() => setValues((previous) => ({ ...previous, stage }))}
            >
              <span>{number}</span>
              {label}
              {stage === 'exploit' && proof && <Icon name="check" size={16} />}
            </button>
          ))}
          <span>
            {proof
              ? 'Discovery ticket attached to this account'
              : 'Complete discovery to unlock a signed ticket'}
          </span>
        </div>
      )}
      <TargetWebsite
        lab={lab}
        values={values}
        setValues={setValues}
        onSubmit={submit}
        busy={busy}
        result={result}
      />
      <div className="bb-challenge-grid lab-inspection-grid">
        <section className="bb-panel">
          <span className="bb-challenge-label">
            <Icon name="flag" size={15} /> YOUR MISSION
          </span>
          <h2 className="bb-challenge-title">Mission & request inspector</h2>
          <p className="bb-challenge-description">{lab.objective}</p>
          <form className="bb-form" onSubmit={submit}>
            {lab.fields.map((field) => (
              <div className="bb-field" key={field.key}>
                <label htmlFor={field.key}>{field.label}</label>
                {field.type === 'textarea' ? (
                  <textarea
                    id={field.key}
                    rows={5}
                    maxLength={4096}
                    value={values[field.key]}
                    onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
                  />
                ) : (
                  <input
                    id={field.key}
                    type={field.type || 'text'}
                    autoComplete="off"
                    maxLength={4096}
                    value={values[field.key]}
                    onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
                  />
                )}
              </div>
            ))}
            <button disabled={busy} className="bb-button bb-button-primary bb-button-wide">
              <Icon name={busy ? 'refresh' : 'terminal'} size={17} />
              {busy ? 'Checking…' : lab.track === 'ctf' ? 'Send request' : 'Run attempt'}
            </button>
          </form>
          <div className="bb-hints">
            <div className="bb-hints-heading">
              <Mascot compact />
              <div>
                <h3>A little nudge?</h3>
                <p>Honey has a hint when you need one.</p>
              </div>
            </div>
            <ol>
              {lab.hints.slice(0, hints).map((hint) => (
                <li key={hint}>{hint}</li>
              ))}
            </ol>
            <button
              disabled={hints === lab.hints.length}
              onClick={() => setHints((count) => count + 1)}
            >
              {hints === lab.hints.length ? 'All hints revealed' : `Reveal hint ${hints + 1}`}
            </button>
          </div>
        </section>
        <section className="bb-panel bb-response" aria-live="polite" aria-busy={busy}>
          <div className="bb-response-header">
            <div className="bb-code-dots">
              <i />
              <i />
              <i />
            </div>
            <span>lab-response.console</span>
            <Icon name="terminal" size={16} />
          </div>
          {result ? (
            <div className="bb-response-content">
              <h2 className="bb-challenge-title">Lab response</h2>
              <p>
                {result.completed ? 'Challenge completed! ' : ''}
                {result.feedback}
              </p>
              {result.output && <pre>{JSON.stringify(result.output, null, 2)}</pre>}
              {result.completed && (
                <div className="bb-completion">
                  <strong>
                    <Icon name="check" size={17} /> Nicely done. Flag captured!
                  </strong>
                  <code>{result.flag}</code>
                  {result.streak?.activeToday && (
                    <Link className="streak-lab-reward" to="/dashboard">
                      <Icon name="spark" size={20} />
                      <span>
                        <strong>Day {result.streak.current}! Your garden bloomed.</strong>
                        <small>Honey saved today’s flower. Visit your streak garden →</small>
                      </span>
                    </Link>
                  )}
                  <h3>How to prevent it</h3>
                  <p>{lab.lesson}</p>
                  {fixChallenges[lab.id] && !fixed && (
                    <button
                      type="button"
                      className="bb-button bb-button-primary"
                      onClick={() => {
                        fixTitle.current?.scrollIntoView({ block: 'center' });
                        fixTitle.current?.focus({ preventScroll: true });
                      }}
                    >
                      <Icon name="shield" size={15} /> Now fix the code
                    </button>
                  )}
                  <Link
                    className="bb-button bb-button-soft"
                    to={caseReturn || `/practice/${next.id}`}
                  >
                    {caseReturn ? 'Return to my case desk' : 'Try the next lab'}{' '}
                    <Icon name="arrow" size={15} />
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="bb-response-empty">
              <Mascot />
              <h3>{busy ? 'Following the clues…' : 'Your discovery goes here.'}</h3>
              <p>
                {busy
                  ? 'Checking your attempt. Hang tight!'
                  : 'Run an attempt to inspect the simulated response.'}
              </p>
            </div>
          )}
          {lab.track === 'ctf' && (
            <form className="lab-flag-form bb-form" onSubmit={captureFlag}>
              <span className="bb-eyebrow">
                <Icon name="flag" size={15} /> CAPTURE THE FLAG
              </span>
              <p>
                Recover the flag from the website response, then submit it here. Only a valid flag
                records completion.
              </p>
              <div className="bb-field">
                <label htmlFor="ctfFlag">Recovered flag</label>
                <input
                  id="ctfFlag"
                  value={flagAttempt}
                  onChange={(event) => setFlagAttempt(event.target.value)}
                  maxLength={256}
                  autoComplete="off"
                  placeholder="BB{…}"
                  required
                />
              </div>
              <button className="bb-button bb-button-primary bb-button-wide" disabled={busy}>
                {busy ? 'Checking flag…' : 'Submit flag'}
                <Icon name="flag" size={16} />
              </button>
            </form>
          )}
          <p className="bb-response-footnote">
            <Icon name="shield" size={15} /> Fictional data. A safe space to experiment.
          </p>
        </section>
      </div>
      {fixChallenges[lab.id] && (
        <FixIt
          labId={lab.id}
          challenge={fixChallenges[lab.id]}
          titleRef={fixTitle}
          unlocked={solved}
          fixed={fixed}
          onFixed={onFixed}
        />
      )}
    </>
  );
}
export default function Practice() {
  const router = useRouter(),
    location = router?.location || window.location.pathname;
  const id = location.split(/[?#]/)[0].match(/\/practice\/([^/]+)\/?$/)?.[1],
    lab = findPracticeLab(id);
  const missionParams = new URLSearchParams(location.split('?')[1] || '');
  const mission = findMission(missionParams.get('mission'));
  const missionChapter = mission?.chapters.find(
    (c) => c.id === missionParams.get('chapter') && c.labId === id
  );
  const caseReturn = missionChapter
    ? `/missions?case=${mission.id}&chapter=${mission.chapters.indexOf(missionChapter) + 1}`
    : null;
  const { progress, loading, error, completed, recordCompletion, fixed, recordFix, reload } =
    useLabProgress();
  const [query, setQuery] = useState(''),
    [difficulty, setDifficulty] = useState('all'),
    [status, setStatus] = useState('all');
  const [track, setTrack] = useState('all');
  useEffect(() => {
    if (!id) {
      const selected = new URLSearchParams(location.split('?')[1] || '').get('track');
      setTrack(['ctf', 'guided'].includes(selected) ? selected : 'all');
    }
  }, [location, id]);
  const trackLabs = practiceLabs.filter((item) => track === 'all' || item.track === track);
  const trackCompleted = trackLabs.filter((item) => progress[item.id]).length;
  const filtered = trackLabs.filter(
    (item) =>
      `${item.title} ${item.category} ${item.summary} ${item.platform.name}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (difficulty === 'all' || item.difficulty === difficulty) &&
      (status === 'all' || (status === 'completed' ? progress[item.id] : !progress[item.id]))
  );
  return (
    <AppShell active="labs" title="Practice labs" eyebrow="A little curiosity goes a long way">
      {error && (
        <p className="bb-notice" role="alert">
          {error}
          <button onClick={reload}>Try again</button>
        </p>
      )}
      {id ? (
        lab ? (
          <>
            {caseReturn && (
              <div className="mission-lab-context">
                <Icon name="book" size={19} />
                <div>
                  <span>STORY MISSION · CASE {mission.number}</span>
                  <strong>
                    {mission.title} / {missionChapter.title}
                  </strong>
                </div>
                <Link to={caseReturn}>
                  Return to case desk
                  <Icon name="back" size={14} />
                </Link>
              </div>
            )}
            <Challenge
              key={id}
              lab={lab}
              solved={Boolean(progress[id])}
              onComplete={recordCompletion}
              caseReturn={caseReturn}
              fixed={fixed.includes(id)}
              onFixed={recordFix}
            />
          </>
        ) : (
          <div className="bb-empty">
            <Mascot />
            <h1>Lab not found</h1>
            <Link className="bb-button bb-button-primary" to="/practice">
              Browse practice labs
            </Link>
          </div>
        )
      ) : (
        <>
          <div className="bb-page-heading">
            <div>
              <span className="bb-eyebrow">
                <Icon name="flask" size={14} /> LEARN BY DOING
              </span>
              <h1>
                Small labs. Big discoveries<span className="bb-orange">.</span>
              </h1>
              <p>
                Pick something that sparks your curiosity. Try, explore, and ask Honey for a hint
                along the way.
              </p>
            </div>
            <span className="bb-tag bb-tag-orange" role="status">
              {loading
                ? 'Loading progress…'
                : `${completed.length} of ${practiceLabs.length} completed`}
            </span>
          </div>
          <div className="lab-tracks" aria-label="Lab collection">
            {[
              ['all', 'All experiences', 21],
              ['guided', 'Guided practice', 6],
              ['ctf', 'CTF challenges', 15],
            ].map(([value, label, count]) => (
              <button
                type="button"
                key={value}
                aria-pressed={track === value}
                className={track === value ? 'is-active' : ''}
                onClick={() => {
                  setTrack(value);
                  setDifficulty('all');
                }}
              >
                {label}
                <span>{count}</span>
              </button>
            ))}
          </div>
          <div className="ctf-levels">
            {[
              ['Easy', 'A first little flag', '5 focused challenges'],
              ['Medium', 'Connect the clues', '5 deeper investigations'],
              ['Hard', 'Follow the whole chain', '5 multi-stage missions'],
            ].map(([level, title, note]) => (
              <button
                type="button"
                key={level}
                onClick={() => {
                  setTrack('ctf');
                  setDifficulty(level);
                }}
              >
                <span className={'ctf-level-dot is-' + level.toLowerCase()} />
                <div>
                  <strong>{level} CTFs</strong>
                  <h3>{title}</h3>
                  <p>{note}</p>
                </div>
                <Icon name="arrow" size={18} />
              </button>
            ))}
          </div>
          <div className="bb-lab-toolbar">
            <label className="bb-search">
              <Icon name="search" size={18} />
              <input
                aria-label="Search labs"
                type="search"
                placeholder="Find your next challenge…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <select
              className="bb-filter-select"
              aria-label="Lab difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="all">All difficulties</option>
              {[...new Set(trackLabs.map((item) => item.difficulty))].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
            <Link className="bb-button bb-button-quiet" to="/dashboard">
              <Icon name="grid" size={16} /> My progress
            </Link>
          </div>
          <div className="bb-tabs" aria-label="Filter labs by completion">
            {[
              ['all', 'All labs', trackLabs.length],
              ['new', 'Not started', trackLabs.length - trackCompleted],
              ['completed', 'Completed', trackCompleted],
            ].map(([value, label, count]) => (
              <button
                key={value}
                aria-pressed={status === value}
                className={status === value ? 'is-active' : ''}
                onClick={() => setStatus(value)}
              >
                {label}
                <span>{count}</span>
              </button>
            ))}
          </div>
          <p className="bb-lab-count" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'lab' : 'labs'} to explore · Progress is
            saved to your account.
          </p>
          <div className="bb-lab-grid">
            {filtered.map((item) => {
              const index = practiceLabs.indexOf(item);
              return (
                <article className="bb-lab-card" key={item.id}>
                  <Link
                    to={`/practice/${item.id}`}
                    aria-label={`${progress[item.id] ? 'Practice again' : 'Start lab'}: ${item.title}`}
                  >
                    <div className="bb-lab-card-top">
                      <span
                        className={`bb-lab-icon ${index % 3 === 1 ? 'is-purple' : index % 3 === 2 ? 'is-mint' : ''}`}
                      >
                        <Icon name={labIcons[index % labIcons.length]} size={23} />
                      </span>
                      <span className={`bb-tag ${progress[item.id] ? 'bb-tag-green' : ''}`}>
                        {fixed.includes(item.id)
                          ? '✓ Broken & fixed'
                          : progress[item.id]
                            ? '✓ Completed'
                            : item.difficulty}
                      </span>
                    </div>
                    <p className="bb-lab-category">
                      {item.platform.name} / {item.category}
                    </p>
                    <h2>{item.title}</h2>
                    <p className="bb-lab-summary">{item.summary}</p>
                    <div className="bb-lab-meta">
                      <span className="lab-track-badge">
                        {item.track === 'ctf' ? 'CTF' : 'Guided'}
                      </span>
                      <span>
                        <Icon name="clock" size={13} />
                        {item.minutes} min
                      </span>
                      <span>
                        <Icon name="help" size={13} />
                        Hints included
                      </span>
                    </div>
                    <span className="bb-card-action">
                      {progress[item.id] ? 'Practice again' : 'Start lab'}
                      <Icon name="arrow" size={17} />
                    </span>
                  </Link>
                </article>
              );
            })}
          </div>
          {!filtered.length && (
            <div className="bb-panel bb-empty">
              <Mascot />
              <h3>No labs in this little corner yet.</h3>
              <p>Try another search or clear your filters to explore all 21 challenges.</p>
              <button
                className="bb-button bb-button-secondary"
                onClick={() => {
                  setQuery('');
                  setStatus('all');
                  setDifficulty('all');
                  setTrack('all');
                }}
              >
                Clear filters
              </button>
            </div>
          )}
          <div className="bb-catalog-banner">
            <div>
              <h3>New to this? You’re in the right place.</h3>
              <p>Start with a beginner lab. Every challenge comes with hints and a lesson.</p>
            </div>
            <Mascot compact />
            <Link className="bb-button bb-button-soft" to="/practice/sql-injection">
              Try your first lab <Icon name="arrow" size={16} />
            </Link>
          </div>
        </>
      )}
    </AppShell>
  );
}
