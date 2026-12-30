import React from 'react';
import LabPage from '../components/labs/LabPage';
import PostBoard from '../components/PostBoard';
export default function StoredXss() {
  return (
    <LabPage
      title="A post that keeps on running"
      category="Stored XSS"
      summary="ReadIT saves posts exactly as written, then shows them to everyone who visits."
      site="readit.lab.invalid"
      steps={[
        'Write a normal post.',
        'Write another with <b>bold</b> in the content.',
        'Try <img src=x onerror=alert(1)> in a comment. It runs inside an isolated preview.',
      ]}
      lesson="Escape saved text when you show it, and use a sanitizer if people may write HTML."
      next={['Take on the full lab', '/practice/xss']}
    >
      <PostBoard />
    </LabPage>
  );
}
