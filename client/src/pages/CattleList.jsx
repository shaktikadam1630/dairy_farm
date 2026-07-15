import { useEffect, useState } from 'react';
import { apiFetch } from '../api';

export default function CattleList() {
  const [cattle, setCattle] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('farmToken');
    if (!token) return;

    (async () => {
      try {
        const res = await apiFetch('/cattle/list', { headers: { 'x-auth-token': token } });
        const data = await res.json();
        setCattle(data);
      } catch (err) {
        setMessage('Could not load cattle list');
      }
    })();
  }, []);

  return (
    <div className="page">
      <div className="section-card">
        <div className="section-title">
          <div>
            <h2>Registered Cattle</h2>
            <p className="caption">Track each animal with its tag ID, breed, health status, and milk performance.</p>
          </div>
          <p>{cattle.length} animals</p>
        </div>
        {message && <p className="message">{message}</p>}
        {cattle.length === 0 ? (
          <p>No cattle found. Add your first animal now.</p>
        ) : (
          <div className="grid grid-2">
            {cattle.map((item) => (
              <div key={item._id} className="card">
                <div className="section-title">
                  <div>
                    <h3>{item.animalId}</h3>
                    <p className="caption">{item.type}</p>
                  </div>
                  <span>{item.breed}</span>
                </div>
                <p><strong>Age:</strong> {item.age} yrs</p>
                <p><strong>Milk:</strong> {item.milk} kg</p>
                <p><strong>Fat:</strong> {item.fat}%</p>
                <p className="caption">Health: {item.health}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
