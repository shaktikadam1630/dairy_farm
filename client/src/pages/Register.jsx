import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiFetch } from '../api';

export default function Register() {
  const [form, setForm] = useState({ name: '', mobile: '', email: '', password: '', state: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.mobile.trim() || !form.email.trim() || !form.password.trim() || !form.state.trim()) {
      setMessage('Please fill in all fields.');
      return;
    }
    if (!form.email.includes('@')) {
      setMessage('Please enter a valid email address.');
      return;
    }

    const res = await apiFetch('/user/register', {
      method: 'POST',
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (res.ok) {
      setMessage('Registration successful');
      navigate('/login');
    } else {
      setMessage(data.msg || data.message || 'Registration failed');
    }
  };

  return (
    <div className="page">
      <div className="section-card">
        <div className="section-title">
          <div>
            <h2>Farmer Registration</h2>
            <p className="caption">Create your farm account to begin managing cattle, nutrition, and community activity.</p>
          </div>
          <Link to="/login" className="nav-button">Already have an account</Link>
        </div>
        <form onSubmit={handleSubmit} className="input-group">
          <label>
            Farmer name
            <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} />
          </label>
          <label>
            Contact mobile
            <input name="mobile" placeholder="Mobile number" value={form.mobile} onChange={handleChange} />
          </label>
          <label>
            Email address
            <input name="email" placeholder="Email" type="email" value={form.email} onChange={handleChange} />
          </label>
          <label>
            Password
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
          </label>
          <label>
            State
            <input name="state" placeholder="State" value={form.state} onChange={handleChange} />
          </label>
          <button className="full-width" type="submit">Create Account</button>
        </form>
        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}
