import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiFetch } from '../api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email.trim() || !form.password.trim()) {
      setMessage('Please enter both email and password.');
      return;
    }

    const res = await apiFetch('/user/login', {
      method: 'POST',
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('farmToken', data.token);
      navigate('/dashboard');
    } else {
      setMessage(data.msg || data.message || 'Login failed');
    }
  };

  return (
    <div className="page">
      <div className="section-card">
        <div className="section-title">
          <div>
            <h2>Farmer Login</h2>
            <p className="caption">Sign in to your dairy farm portal and access your dashboard.</p>
          </div>
          <Link to="/register" className="nav-button">Create account</Link>
        </div>
        <form onSubmit={handleSubmit} className="input-group">
          <label>
            Email address
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
          </label>
          <label>
            Password
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
          </label>
          <button className="full-width" type="submit">Login</button>
        </form>
        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}
