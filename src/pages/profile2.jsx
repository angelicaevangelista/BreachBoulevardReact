import React from 'react';
import ProfileLab from '../components/labs/ProfileLab';
export default function TrainingProfile() {
  return (
    <ProfileLab
      restrictExtensions={false}
      title="A profile that accepts anything"
      category="File uploads"
      summary="This training profile never checks the file you choose. Changes stay in your browser."
      steps={[
        'Choose Edit profile and change the details.',
        'Pick a file that isn’t a picture as the avatar.',
        'Save it. The page accepts the file without a word.',
      ]}
      lesson="Check files on the server. A browser check helps honest visitors but never stops an attacker."
      next={['Compare one with a check', '/labs/file-injection']}
    />
  );
}
