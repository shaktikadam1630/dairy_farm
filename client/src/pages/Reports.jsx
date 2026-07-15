import { useEffect, useState } from 'react';
import { apiFetch } from '../api';

export default function Reports() {
  const [report, setReport] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const token = localStorage.getItem('farmToken');
        const res = await apiFetch('/reports/summary', { headers: { 'x-auth-token': token } });
        const data = await res.json();
        setReport(data);
      } catch (e) {
        setMessage('Could not load report');
      }
    })();
  }, []);

  return (
    <div className="page">
      <div className="section-card">
        <div className="section-title">
          <div>
            <h2>Farm Insights</h2>
            <p className="caption">Quick summary of your herd and milk production performance.</p>
          </div>
        </div>
        {message && <p className="message">{message}</p>}
        {report ? (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total cattle</h3>
              <p>{report.totalCattle}</p>
            </div>
            <div className="stat-card">
              <h3>Average milk</h3>
              <p>{report.averageMilkProduction} kg</p>
            </div>
          </div>
        ) : (
          <p>Loading report...</p>
        )}
      </div>
    </div>
  );
}
