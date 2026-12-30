import React, { useEffect, useRef, useState } from 'react';
const steps = [
  {
    title: 'Step 1',
    description:
      "Enter ' (a single quote) into the username field. This simulates injecting a simple SQL statement to cause an error.",
    action: 'username',
    answer: "'",
    feedback: 'Great! You’ve entered a single quote. Proceed to the next step.',
  },
  {
    title: 'Step 2',
    description:
      'Click the login button to see the result. This simulates attempting to bypass authentication.',
    action: 'submit-btn',
    feedback: 'Login attempt failed. Let’s learn why.',
  },
  {
    title: 'Step 3',
    description:
      "Enter ' OR 1=1-- into the username field. This exploits the SQL query to bypass login authentication.",
    action: 'username',
    answer: "' OR 1=1--",
    feedback: 'Success! You’ve bypassed the login using SQL Injection.',
  },
];
export default function SqlTutorial() {
  const [index, setIndex] = useState(0);
  const [username, setUsername] = useState('');
  const [feedback, setFeedback] = useState('');
  const field = useRef(null),
    button = useRef(null);
  const step = steps[index];
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => {
      setFeedback('');
      setIndex((value) => value + 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [feedback]);
  useEffect(() => {
    if (index === 0) return;
    if (step?.action === 'username') field.current.focus();
    else if (step) button.current.focus();
  }, [index]);
  function change(event) {
    setUsername(event.target.value);
    if (step?.action === 'username' && !feedback && event.target.value.trim() === step.answer)
      setFeedback(step.feedback);
  }
  const active = step?.action;
  return (
    <>
      <div className="lab-step" aria-live="polite">
        <span>{step ? `${index + 1} of ${steps.length}` : 'Done'}</span>
        <h2 id="step-title">{step?.title || 'Tutorial Completed!'}</h2>
        <p id="step-description">
          {step?.description || 'You’ve successfully completed the tutorial.'}
        </p>
      </div>
      <form id="tutorial-form" className="bb-form" onSubmit={(event) => event.preventDefault()}>
        <div className="bb-field">
          <label htmlFor="username">Username</label>
          <input
            ref={field}
            type="text"
            id="username"
            className={active === 'username' ? 'is-target' : ''}
            autoComplete="off"
            placeholder="Enter username"
            disabled={active !== 'username'}
            value={username}
            onChange={change}
          />
        </div>
        <div className="bb-field">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" placeholder="Not needed here" disabled />
        </div>
        <button
          type="button"
          ref={button}
          id="submit-btn"
          className={`bb-button bb-button-primary ${active === 'submit-btn' ? 'is-target' : ''}`}
          disabled={active !== 'submit-btn'}
          onClick={() => {
            if (!feedback && step) setFeedback(step.feedback);
          }}
        >
          Login
        </button>
      </form>
      <p id="feedback" role="status">
        {feedback}
      </p>
    </>
  );
}
