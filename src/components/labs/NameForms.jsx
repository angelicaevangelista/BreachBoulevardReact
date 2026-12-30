import React, { useState } from 'react';
import { assetUrl } from '../../routing';
import LabMarkup from '../LabMarkup';
export function ReflectedForm() {
  return (
    <form className="bb-form" action={assetUrl('api/labs/reflected-xss')} method="post">
      <div className="bb-field">
        <label htmlFor="name">Enter your name</label>
        <input type="text" id="name" name="name" autoComplete="off" />
      </div>
      <button type="submit" className="bb-button bb-button-primary">
        Say hello
      </button>
    </form>
  );
}
export function DomForm() {
  const [name, setName] = useState(''),
    [greeting, setGreeting] = useState('');
  return (
    <form
      className="bb-form"
      onSubmit={(event) => {
        event.preventDefault();
        setGreeting('Hello, ' + name + '!');
      }}
    >
      <div className="bb-field">
        <label htmlFor="nameInput">Enter your name</label>
        <input
          type="text"
          id="nameInput"
          autoComplete="off"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>
      <button type="submit" id="greetButton" className="bb-button bb-button-primary">
        Greet me
      </button>
      <div id="greeting">
        <LabMarkup html={greeting} title="Isolated DOM XSS preview" />
      </div>
    </form>
  );
}
export function UploadForm({ action, name, id = name, label }) {
  return (
    <form className="bb-form" method="post" encType="multipart/form-data" action={assetUrl(action)}>
      <div className="bb-field">
        <label htmlFor={id}>{label}</label>
        <input type="file" id={id} name={name} required />
      </div>
      <button type="submit" className="bb-button bb-button-primary">
        Upload
      </button>
    </form>
  );
}
