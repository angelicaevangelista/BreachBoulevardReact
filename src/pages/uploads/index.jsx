import React from 'react';
import LabPage from '../../components/labs/LabPage';
import { DomForm, ReflectedForm } from '../../components/labs/NameForms';
export default function CompareXss() {
  return (
    <LabPage
      title="Two greetings, two weaknesses"
      category="Cross-Site Scripting"
      summary="Compare a reply built by the server with one built in your browser."
      site="compare.lab.invalid"
      steps={[
        'Send <b>Bee</b> through the server form.',
        'Come back and send the same text through the browser form.',
        'Think about where each one should have made your text safe.',
      ]}
      lesson="Escape output on the server, and use textContent in the browser. Fixing one does not fix the other."
      next={['Back to practice labs', '/practice']}
    >
      <h2>Built by the server</h2>
      <ReflectedForm />
      <hr />
      <h2>Built by the browser</h2>
      <DomForm />
    </LabPage>
  );
}
