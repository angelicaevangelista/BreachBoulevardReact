import React from 'react';
import LabPage from '../components/labs/LabPage';
import { ReflectedForm } from '../components/labs/NameForms';
export default function ReflectedXss() {
  return (
    <LabPage
      title="A greeting that repeats too much"
      category="Reflected XSS"
      summary="This page sends your name to the server, which places it straight into the reply."
      site="hello.lab.invalid"
      steps={[
        'Enter an ordinary name and read the reply.',
        'Go back and wrap your name in a tag, such as <b>Bee</b>.',
        'Notice that the reply treats your text as HTML.',
      ]}
      lesson="Escape every value for the place it appears, so a reply shows < as text and never as a tag."
      next={['Try DOM-based XSS', '/labs/dom-xss']}
    >
      <h2>Welcome!</h2>
      <p>Tell us your name and we’ll say hello.</p>
      <ReflectedForm />
    </LabPage>
  );
}
