import React from 'react';
import ProfileLab from '../components/labs/ProfileLab';
export default function FileInjection() {
  return (
    <ProfileLab
      restrictExtensions
      title="Can you trust a file name?"
      category="File type checks"
      summary="This profile checks only the ending of the file name. Changes stay in your browser."
      steps={[
        'Choose Edit profile and pick a .txt file as the avatar. It is refused.',
        'Rename the same file so it ends in .png and try again.',
        'It passes, although the contents never changed.',
      ]}
      lesson="Look at what a file contains, not just its name, and make that decision on the server."
      next={['Try the unsafe upload lab', '/labs/file-upload']}
    />
  );
}
