import React from 'react';
import { faqGroups } from '../data/faqs';
import PublicPage, { FaqList, JoinBanner } from '../components/PublicLayout';
export default function Faq() {
  return (
    <PublicPage
      eyebrow="A FEW LITTLE ANSWERS"
      icon="help"
      title="Good questions live here."
      intro="How the labs work, how to get in, and what happens to your progress."
    >
      {faqGroups.map((group) => (
        <section className="bb-home-section bb-faq-group" key={group.title}>
          <h2>{group.title}</h2>
          <FaqList items={group.items} />
        </section>
      ))}
      <JoinBanner title="Ready to look around?" />
    </PublicPage>
  );
}
