import React from 'react';
import { Link } from '../../routing';
import AppShell, { Icon } from '../Interface';
export default function LabPage({
  title,
  category,
  summary,
  site,
  steps = [],
  lesson,
  next,
  children,
}) {
  return (
    <AppShell active="courses" title={category} eyebrow="Courses">
      <Link to="/courses" className="bb-breadcrumb">
        <Icon name="back" size={16} /> All courses
      </Link>
      <div className="bb-page-heading">
        <div>
          <span className="bb-eyebrow">{category}</span>
          <h1>{title}</h1>
          <p>{summary}</p>
        </div>
      </div>
      <div className="lab-page-grid">
        <section className="lab-window" aria-label={`${title} practice site`}>
          <div className="lab-window-bar">
            <span className="bb-code-dots">
              <i />
              <i />
              <i />
            </span>
            <span>
              <Icon name="lock" size={12} /> {site}
            </span>
          </div>
          <div className="lab-window-body">{children}</div>
        </section>
        <aside className="bb-panel lab-guide">
          {steps.length > 0 && (
            <>
              <h2>Try this</h2>
              <ol>
                {steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </>
          )}
          {lesson && (
            <>
              <h2>How to prevent it</h2>
              <p>{lesson}</p>
            </>
          )}
          {next && (
            <Link className="bb-button bb-button-soft" to={next[1]}>
              {next[0]} <Icon name="arrow" size={15} />
            </Link>
          )}
          <p className="lab-guide-note">
            <Icon name="shield" size={15} /> Fictional data. A safe space to experiment.
          </p>
        </aside>
      </div>
    </AppShell>
  );
}
