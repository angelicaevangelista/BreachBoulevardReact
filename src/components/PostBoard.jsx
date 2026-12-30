import React, { useRef, useState } from 'react';
import { Icon } from './Interface';
import LabMarkup from './LabMarkup';

const initialPost = {
  id: 0,
  title: 'What’s the best way to learn JavaScript?',
  content:
    'I’m just starting with web development, and I’d love to hear how others learned JavaScript.',
  timestamp: 'Posted by User123 • 2 hours ago',
  votes: 96,
  comments: [
    '<strong>User456:</strong> Start with freeCodeCamp—it’s excellent for beginners!',
    '<strong>DevGuru:</strong> Don’t forget to practice with small projects!',
  ],
};
function Post({ post }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [comments, setComments] = useState(post.comments);
  // Deliberately raw HTML is confined to this original XSS teaching lab.
  return (
    <div className="lab-post">
      <div>
        <LabMarkup html={post.title} title="Post title preview" />
        <p className="lab-post-meta">{post.timestamp}</p>
      </div>
      <LabMarkup html={post.content} title="Post content preview" />
      <div className="lab-post-actions">
        <span>
          <Icon name="heart" size={15} /> {post.votes}
        </span>
        <button
          type="button"
          className="bb-button bb-button-quiet"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          Comments ({comments.length})
        </button>
      </div>
      <div className={`${open ? '' : 'hidden '}bb-form`}>
        <textarea
          rows="2"
          aria-label="Write a comment"
          placeholder="Write a comment..."
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button
          className="bb-button bb-button-soft"
          onClick={() => {
            setComments((value) => [...value, draft]);
            setDraft('');
          }}
        >
          Post Comment
        </button>
        <div className="comments space-y-2">
          {comments.map((comment, index) => (
            <LabMarkup key={index} html={comment} title="Comment preview" />
          ))}
        </div>
      </div>
    </div>
  );
}
export default function PostBoard() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [posts, setPosts] = useState([initialPost]);
  const nextId = useRef(1);
  function submit(event) {
    event.preventDefault();
    const post = {
      id: nextId.current++,
      title,
      content,
      timestamp: 'Posted just now',
      votes: 0,
      comments: [],
    };
    setPosts((value) => [post, ...value]);
    setTitle('');
    setContent('');
  }
  return (
    <>
      <div className="lab-post">
        <h2>Create a Post</h2>
        <form id="postForm" className="bb-form" onSubmit={submit}>
          <input
            type="text"
            id="postTitle"
            placeholder="Title"
            aria-label="Post title"
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <textarea
            id="postContent"
            rows="4"
            placeholder="Content..."
            aria-label="Post content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
          />
          <button type="submit" className="bb-button bb-button-primary">
            Post
          </button>
        </form>
      </div>
      <div id="posts">
        {posts.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </div>
    </>
  );
}
