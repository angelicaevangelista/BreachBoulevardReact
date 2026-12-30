import React from 'react';
import LabPage from '../../components/labs/LabPage';
import SqlTutorial from '../../components/SqlTutorial';
export default function SqlWalkthrough() {
  return (
    <LabPage
      title="Your first injection, step by step"
      category="Guided SQL walkthrough"
      summary="Follow three short steps to see how a login form can be tricked."
      site="login.lab.invalid"
      lesson="A parameterized query sends your text separately, so a quote can’t change what the query means."
      next={['Now try it on your own', '/practice/sql-injection']}
    >
      <SqlTutorial />
    </LabPage>
  );
}
