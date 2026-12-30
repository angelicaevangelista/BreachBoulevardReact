import React from 'react';
import { Link } from '../../routing';
import AppShell, { Icon, Mascot } from '../../components/Interface';
export default function Welcome() {
  return (
    <AppShell active="dashboard" title="Welcome" eyebrow="You’re signed in">
      <div className="bb-panel bb-empty">
        <Mascot />
        <h1>You’re in. Where to first?</h1>
        <p>Pick a lab, browse the courses, or carry on from your dashboard.</p>
        <div className="bb-hero-actions">
          <Link to="/practice" className="bb-button bb-button-primary">
            Find a lab <Icon name="arrow" size={16} />
          </Link>
          <Link to="/courses" className="bb-button bb-button-secondary">
            Browse courses
          </Link>
          <Link to="/dashboard" className="bb-button bb-button-quiet">
            My dashboard
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
