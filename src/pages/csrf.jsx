import React from 'react';
import { assetUrl } from '../routing';
import LabPage from '../components/labs/LabPage';
export default function Csrf() {
  return (
    <LabPage
      title="One innocent-looking button"
      category="Cross-Site Request Forgery"
      summary="A prize page hides a money transfer behind its button. No real money or account is involved."
      site="free-prizes.lab.invalid"
      steps={[
        'Look at the prize page, then open the hidden form below the button.',
        'Press the button. It sends a fictional transfer and opens an empty reply.',
        'Ask yourself how the bank could tell that you never meant to do this.',
      ]}
      lesson="Require a secret, per-session token with every change, and set cookies to SameSite. Ask again before sensitive actions."
      next={['Explore the courses', '/courses']}
    >
      <h2>You’ve won a jar of honey!</h2>
      <p>Press the button to claim your prize.</p>
      <form className="bb-form" action={assetUrl('api/labs/csrf')} method="post">
        <input type="hidden" name="action" defaultValue="transfer_funds" />
        <input type="hidden" name="amount" defaultValue="100" />
        <button type="submit" className="bb-button bb-button-primary">
          Claim my prize
        </button>
      </form>
      <details>
        <summary>Inspect the hidden form</summary>
        <pre>{'action = transfer_funds\namount = 100'}</pre>
      </details>
    </LabPage>
  );
}
