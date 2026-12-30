import React from 'react';
import LabPage from '../../components/labs/LabPage';
import LinuxTerminal from '../../components/LinuxTerminal';
export default function LinuxPage() {
  return (
    <LabPage
      title="Say hello to the command line"
      category="Linux terminal"
      summary="A small practice terminal. Commands stay on this page and can’t change your computer."
      site="linux.lab.invalid"
      steps={[
        'Type help to list the commands.',
        'Type info on its own to see how it is used.',
        'Type clear to tidy the screen.',
      ]}
      next={['Try the network terminal', '/terminal/network']}
    >
      <LinuxTerminal />
    </LabPage>
  );
}
