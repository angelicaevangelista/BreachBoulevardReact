import React from 'react';
import LabPage from '../components/labs/LabPage';
import NetworkTerminal from '../components/NetworkTerminal';
export default function NetworkPage() {
  return (
    <LabPage
      title="Look around a network"
      category="Network terminal"
      summary="Practice reading what a port scan tells you. The scan result is a prepared example."
      site="network.lab.invalid"
      steps={[
        'Type nmap and press Enter.',
        'Find the three open ports.',
        'Match each port to its service: SSH, HTTP and HTTPS.',
      ]}
      lesson="Close the ports you don’t need, and keep the services behind the open ones up to date."
      next={['Try the Linux terminal', '/terminal/linux']}
    >
      <NetworkTerminal />
    </LabPage>
  );
}
