import React from 'react';
import { Icon } from '../components/Interface';
import PublicPage, { JoinBanner } from '../components/PublicLayout';
const values = [
  [
    'shield',
    'Integrity',
    'Honesty and responsibility guide everything we do. We teach these skills ethically, for use with permission.',
  ],
  [
    'heart',
    'Empowerment',
    'We help learners build the tools and confidence to protect themselves and their organizations.',
  ],
  [
    'spark',
    'Innovation',
    'Interactive simulations turn an idea on a page into something you can try for yourself.',
  ],
];
const steps = [
  ['Break it', 'Explore a fictional website and find out what goes wrong.'],
  ['Understand it', 'Read the response and learn why the weakness exists.'],
  ['Fix it', 'See how to prevent it. In Fix-it mode, you repair the code yourself.'],
];
export default function About() {
  return (
    <PublicPage
      eyebrow="ABOUT BREACH BOULEVARD"
      icon="heart"
      title="The best defense starts with curiosity."
      intro="Breach Boulevard is a hands-on place to learn cybersecurity. We believe you defend better when you understand how attackers think."
    >
      <section className="bb-home-section">
        <h2>What we care about</h2>
        <div className="bb-home-features">
          {values.map(([icon, title, copy]) => (
            <article className="bb-home-feature" key={title}>
              <span className="bb-stat-icon">
                <Icon name={icon} />
              </span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bb-home-section">
        <h2>How you’ll learn</h2>
        <ol className="bb-about-steps">
          {steps.map(([title, copy]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </section>
      <JoinBanner />
    </PublicPage>
  );
}
