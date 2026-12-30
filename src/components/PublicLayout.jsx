import React from 'react';
import { Link } from '../routing';
import { Brand, Icon, Mascot } from './Interface';
import FaqItem from './FaqItem';
import ThemeToggle from './ThemeToggle';
export function PublicHeader() {
  return (
    <nav className="bb-public-header" aria-label="Main navigation">
      <Brand />
      <div className="bb-home-links">
        <ThemeToggle />
        <Link to="/about">About</Link>
        <Link to="/practice">Labs</Link>
        <Link to="/faq" className="bb-link-faq">
          FAQ
        </Link>
        <Link to="/access" className="bb-button bb-button-primary">
          Get Started
          <Icon name="arrow" size={16} />
        </Link>
      </div>
    </nav>
  );
}
const footerLinks = [
  [
    'Learn',
    [
      ['Practice labs', '/practice'],
      ['Courses', '/courses'],
      ['Story missions', '/missions'],
    ],
  ],
  [
    'Explore',
    [
      ['Community', '/community'],
      ['Your dashboard', '/dashboard'],
      ['Get Started', '/access'],
    ],
  ],
  [
    'Breach Boulevard',
    [
      ['About', '/about'],
      ['Help & FAQ', '/faq'],
      ['Privacy notice', '/privacy'],
    ],
  ],
];
export function PublicFooter() {
  return (
    <footer className="bb-site-footer">
      <div className="bb-site-footer-grid">
        <div>
          <Brand />
          <p>A little practice. A safer tomorrow.</p>
        </div>
        {footerLinks.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <strong>{title}</strong>
            {links.map(([label, to]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <small>Practice only on systems where you have permission.</small>
    </footer>
  );
}
export function JoinBanner({ title = 'Your first discovery is waiting.' }) {
  return (
    <section className="bb-home-section">
      <div className="bb-join">
        <Mascot />
        <div>
          <h2>{title}</h2>
          <p>Sign in, enter your course access code, and start with a beginner lab.</p>
          <div className="bb-hero-actions">
            <Link to="/access" className="bb-button bb-button-primary">
              Get Started
              <Icon name="arrow" size={17} />
            </Link>
            <Link to="/faq" className="bb-button bb-button-secondary">
              Read the FAQ
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export function FaqList({ items }) {
  return (
    <div className="bb-home-faq">
      {items.map(([question, answer]) => (
        <FaqItem
          key={question}
          question={question}
          buttonClass="bb-faq-button"
          iconClass="fa-plus"
          answerClass="bb-faq-answer"
        >
          {answer}
        </FaqItem>
      ))}
    </div>
  );
}
export default function PublicPage({ eyebrow, icon = 'spark', title, intro, children }) {
  return (
    <div className="bb-ui bb-home bb-public-page">
      <PublicHeader />
      <main>
        <header className="bb-home-section bb-public-intro">
          <span className="bb-eyebrow">
            <Icon name={icon} size={15} /> {eyebrow}
          </span>
          <h1>{title}</h1>
          <p>{intro}</p>
        </header>
        {children}
      </main>
      <PublicFooter />
    </div>
  );
}
