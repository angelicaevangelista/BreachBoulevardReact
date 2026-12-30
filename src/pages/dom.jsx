import React from 'react';
import LabPage from '../components/labs/LabPage';
import { DomForm } from '../components/labs/NameForms';
export default function DomXss() {
  return (
    <LabPage
      title="The greeting built in your browser"
      category="DOM-based XSS"
      summary="This time the browser builds the message itself. Your text goes directly into the page."
      site="greeter.lab.invalid"
      steps={[
        'Enter your name and watch the greeting appear.',
        'Try <b>Bee</b> and compare the result.',
        'Try <img src=x onerror=alert(1)>. It runs inside an isolated preview.',
      ]}
      lesson="Write untrusted text with textContent, not innerHTML. If you need HTML, sanitize it first."
      next={['Try stored XSS', '/labs/xss']}
    >
      <h2>Hello there!</h2>
      <DomForm />
    </LabPage>
  );
}
