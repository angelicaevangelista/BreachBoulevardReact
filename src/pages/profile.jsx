import React from 'react';
import { assetUrl } from '../routing';
import LabPage from '../components/labs/LabPage';
export default function ProfileUpload() {
  return (
    <LabPage
      title="Set up a training profile"
      category="File uploads"
      summary="Send a profile form with a picture and follow what comes back."
      site="profileapp.lab.invalid/setup"
      steps={[
        'Fill in fictional details.',
        'Attach a small picture and save.',
        'Read the reply and find where the file is stored.',
      ]}
      lesson="Treat every part of a form as untrusted, including file names and file types."
      next={['Edit a training profile', '/profile']}
    >
      <h2>Your profile</h2>
      <p>Uploads are saved to your account. Use fictional details only.</p>
      <form
        id="profileForm"
        className="bb-form"
        encType="multipart/form-data"
        action={assetUrl('api/uploads')}
        method="post"
      >
        <div className="bb-field">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" autoComplete="off" />
        </div>
        <div className="bb-field">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" autoComplete="off" />
        </div>
        <div className="bb-field">
          <label htmlFor="avatar">Upload avatar</label>
          <input type="file" id="avatar" name="avatar" />
        </div>
        <button type="submit" className="bb-button bb-button-primary">
          Save
        </button>
      </form>
    </LabPage>
  );
}
