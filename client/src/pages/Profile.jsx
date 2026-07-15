import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('farmToken');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    apiFetch('/user/get', {
      headers: {
        'x-auth-token': token,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data || data.message) {
          setMessage(data.message || 'Unable to load profile');
          return;
        }
        setProfile(data);
      })
      .catch(() => setMessage('Unable to load profile'));
  }, [navigate, token]);

  if (!profile) {
    return (
      <div className="page">
        <div className="section-card">
          <h2>Farmer Profile</h2>
          <p className="caption">Loading your profile information...</p>
          {message && <p className="message">{message}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="section-card">
        <div className="section-title">
          <div>
            <h2>Farmer Profile</h2>
            <p className="caption">View and manage your registration information for the dairy farm portal.</p>
          </div>
        </div>
        <div className="profile-grid">
          <div className="card">
            <h3>{profile.name}</h3>
            <p><strong>Email:</strong> {profile.email}</p>
            <p><strong>Mobile:</strong> {profile.mobile}</p>
            <p><strong>State:</strong> {profile.state}</p>
          </div>
          <div className="card">
            <h3>Livestock</h3>
            <p><strong>Cows:</strong> {profile.livestockCount?.cow || 0}</p>
            <p><strong>Buffalo:</strong> {profile.livestockCount?.buffalo || 0}</p>
          </div>
        </div>
        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}
