import { useEffect, useState } from 'react';
import { apiFetch } from '../api';
import { Link } from 'react-router-dom';

export default function Forum() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ title: '', body: '' });
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('farmToken');

  useEffect(() => {
    (async () => {
      try {
        const res = await apiFetch('/forum/list');
        const data = await res.json();
        setPosts(data);
      } catch (e) {
        setMessage('Could not load posts');
      }
    })();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      setMessage('Please login to post in the forum.');
      return;
    }
    if (!form.title.trim() || !form.body.trim()) {
      setMessage('Please enter both title and message.');
      return;
    }

    const res = await apiFetch('/forum/create', {
      method: 'POST',
      headers: { 'x-auth-token': token },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (res.ok) {
      setMessage('Post created');
      setForm({ title: '', body: '' });
      const updated = await apiFetch('/forum/list');
      const list = await updated.json();
      setPosts(list);
    } else {
      setMessage(data.message || 'Could not create post');
    }
  };

  return (
    <div className="page">
      <div className="section-card">
        <div className="section-title">
          <div>
            <h2>Community Forum</h2>
            <p className="caption">Share questions and ideas with other dairy farmers. All farmers can read posts and authenticated members can contribute.</p>
          </div>
        </div>
        {token ? (
          <form onSubmit={handleSubmit} className="input-group">
            <label>
              Post title
              <input name="title" placeholder="Post title" value={form.title} onChange={handleChange} />
            </label>
            <label>
              Your message
              <textarea name="body" placeholder="Write your post" value={form.body} onChange={handleChange} />
            </label>
            <button className="full-width" type="submit">Submit Post</button>
          </form>
        ) : (
          <div className="section-card" style={{ marginBottom: '24px' }}>
            <p className="caption">Login to create a new forum post and connect with other farmers.</p>
            <div className="topnav">
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </div>
          </div>
        )}
        {message && <p className="message">{message}</p>}
        <div className="grid grid-2">
          {posts.map((post) => (
            <div className="card" key={post._id}>
              <div className="section-title">
                <div>
                  <h3>{post.title}</h3>
                  <p className="caption">By {post.author?.name || 'Unknown'}</p>
                </div>
              </div>
              <p>{post.body}</p>
              <div className="caption" style={{ marginTop: '16px' }}>
                <p><strong>Email:</strong> {post.author?.email || 'N/A'}</p>
                <p><strong>Mobile:</strong> {post.author?.mobile || 'N/A'}</p>
                <p><strong>State:</strong> {post.author?.state || 'N/A'}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
