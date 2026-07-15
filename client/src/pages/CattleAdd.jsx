import { useState } from 'react';
import { apiFetch } from '../api';
import { useNavigate } from 'react-router-dom';

export default function CattleAdd() {
  const [form, setForm] = useState({ animalId: '', breed: '', age: '', type: 'Cow', health: '', notes: '', milk: '', fat: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('farmToken');
    const res = await apiFetch('/cattle/add', {
      method: 'POST',
      headers: { 'x-auth-token': token },
      body: JSON.stringify({ ...form, age: Number(form.age), milk: Number(form.milk), fat: Number(form.fat) })
    });
    const data = await res.json();
    if (res.ok) {
      setMessage('Cattle registered');
      navigate('/cattle');
    } else {
      setMessage(data.message || 'Registration failed');
    }
  };

  return (
    <div className="page">
      <div className="section-card">
        <div className="section-title">
          <div>
            <h2>Register New Cattle</h2>
            <p className="caption">Add a unique tagged animal to your herd and keep all health details in one place.</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="input-group">
          <label>
            Unique Tag ID
            <input name="animalId" placeholder="Unique Tag ID" value={form.animalId} onChange={handleChange} />
          </label>
          <label>
            Breed
            <input name="breed" placeholder="Breed" value={form.breed} onChange={handleChange} />
          </label>
          <div className="grid grid-2">
            <label>
              Age
              <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} />
            </label>
            <label>
              Type
              <select name="type" value={form.type} onChange={handleChange}>
                <option value="Cow">Cow</option>
                <option value="Buffalo">Buffalo</option>
              </select>
            </label>
          </div>
          <label>
            Health status
            <input name="health" placeholder="Health status" value={form.health} onChange={handleChange} />
          </label>
          <label>
            Notes
            <textarea name="notes" placeholder="Notes" value={form.notes} onChange={handleChange} />
          </label>
          <div className="grid grid-2">
            <label>
              Milk (kg)
              <input name="milk" type="number" step="0.1" placeholder="Milk kg" value={form.milk} onChange={handleChange} />
            </label>
            <label>
              Fat (%)
              <input name="fat" type="number" step="0.1" placeholder="Fat %" value={form.fat} onChange={handleChange} />
            </label>
          </div>
          <button className="full-width" type="submit">Save Cattle</button>
        </form>
        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}
