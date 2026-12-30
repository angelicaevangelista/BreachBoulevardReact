import React from 'react';
import LabPage from '../components/labs/LabPage';
import { UploadForm } from '../components/labs/NameForms';
export default function Upload() {
  return (
    <LabPage
      title="Upload a profile picture"
      category="File uploads"
      summary="See what a website does with a file after you press Upload."
      site="pictures.lab.invalid"
      steps={[
        'Choose a small picture, up to 4 MB.',
        'Upload it and read the reply.',
        'Think about which checks you would add before trusting the file.',
      ]}
      lesson="Check the size, type and contents on the server, and only let the owner open the file."
      next={['Try the unsafe upload lab', '/labs/file-upload']}
    >
      <h2>Your picture</h2>
      <p>Uploads are saved to your account. Avoid personal or confidential files.</p>
      <UploadForm action="api/uploads" name="file" label="Select a file to upload" />
    </LabPage>
  );
}
