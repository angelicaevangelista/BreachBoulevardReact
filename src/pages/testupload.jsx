import React from 'react';
import LabPage from '../components/labs/LabPage';
import { UploadForm } from '../components/labs/NameForms';
export default function FileUpload() {
  return (
    <LabPage
      title="An upload box that trusts everyone"
      category="Unrestricted file upload"
      summary="This form accepts any type of file. Script output is simulated and never runs on the server."
      site="dropbox.lab.invalid"
      steps={[
        'Upload a harmless text file and read the reply.',
        'Upload a small .php file that contains an echo line.',
        'Read the simulated result to see what a careless server would have done.',
      ]}
      lesson="Allow only the file types you need, check the contents, rename files, and store them where they can’t run."
      next={['Try the avatar check', '/labs/file-injection']}
    >
      <h2>Share a file</h2>
      <p>Don’t upload anything personal or confidential.</p>
      <UploadForm action="api/labs/file-upload" name="uploaded_file" label="Choose a file" />
    </LabPage>
  );
}
