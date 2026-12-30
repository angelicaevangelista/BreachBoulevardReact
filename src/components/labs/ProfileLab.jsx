import React from 'react';
import { assetUrl } from '../../routing';
import useProfile from '../../hooks/useProfile';
import LabPage from './LabPage';
const fields = [
  ['name', 'Name', 'text'],
  ['email', 'Email', 'email'],
  ['bio', 'Bio', 'textarea'],
];
export default function ProfileLab({ restrictExtensions, ...page }) {
  const profile = useProfile(
    {
      name: 'John Doe',
      email: 'john.doe@example.com',
      bio: 'This is a bio.',
      avatar: assetUrl('avatars/explorer-bee.svg'),
    },
    restrictExtensions
  );
  const shown = profile.profile;
  return (
    <LabPage {...page} site="profileapp.lab.invalid">
      <div className="lab-profile">
        <img id="avatarPreview" alt="User avatar" src={shown.avatar} />
        <div id="profileDisplay" className={profile.editing ? 'hidden' : undefined}>
          <h2 id="displayName">{shown.name}</h2>
          <p id="displayEmail">{shown.email}</p>
          <p id="displayBio">{shown.bio}</p>
          <button id="editButton" className="bb-button bb-button-primary" onClick={profile.edit}>
            Edit profile
          </button>
        </div>
      </div>
      <form
        id="profileForm"
        encType="multipart/form-data"
        className={profile.editing ? 'bb-form' : 'bb-form hidden'}
        onSubmit={profile.save}
      >
        {fields.map(([key, label, type]) => (
          <div className="bb-field" key={key}>
            <label htmlFor={key}>{label}</label>
            {type === 'textarea' ? (
              <textarea id={key} name={key} rows={3} {...profile.field(key)} />
            ) : (
              <input id={key} name={key} type={type} {...profile.field(key)} />
            )}
          </div>
        ))}
        <div className="bb-field">
          <label htmlFor="avatar">Upload avatar</label>
          <input
            type="file"
            id="avatar"
            name="avatar"
            onChange={(event) => profile.setFile(event.target.files[0] || null)}
          />
        </div>
        <button type="submit" className="bb-button bb-button-primary">
          Save profile
        </button>
      </form>
    </LabPage>
  );
}
