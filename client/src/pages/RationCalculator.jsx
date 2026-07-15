import { useState } from 'react';
import { apiFetch } from '../api';

export default function RationCalculator() {
  const [form, setForm] = useState({ bodyWeight: '', milk: '', fat: '', concentrateType: 'White Jowar', greenType: 'Lobia (Cow Pea) Green', dryType: 'Berseem Hay' });
  const [result, setResult] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('farmToken');
    const res = await apiFetch('/ration/calculate', {
      method: 'POST',
      headers: { 'x-auth-token': token },
      body: JSON.stringify({
        bodyWeight: Number(form.bodyWeight),
        milk: Number(form.milk),
        fat: Number(form.fat),
        concentrateType: form.concentrateType,
        greenType: form.greenType,
        dryType: form.dryType
      })
    });
    const data = await res.json();
    if (res.ok) setResult(data);
    else setResult({ error: data.message });
  };

  return (
    <div className="page">
      <div className="section-card">
        <div className="section-title">
          <div>
            <h2>Nutrition Calculator</h2>
            <p className="caption">Use your herd’s details to calculate the feed and water requirements with a clean, easy layout.</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="input-group">
          <div className="grid grid-3">
            <label>
              Body Weight (kg)
              <input name="bodyWeight" type="number" placeholder="Body Weight" value={form.bodyWeight} onChange={handleChange} />
            </label>
            <label>
              Milk (kg)
              <input name="milk" type="number" placeholder="Milk" value={form.milk} onChange={handleChange} />
            </label>
            <label>
              Fat (%)
              <input name="fat" type="number" placeholder="Fat" value={form.fat} onChange={handleChange} />
            </label>
          </div>
          <div className="grid grid-3">
            <label>
              Concentrate
              <select name="concentrateType" value={form.concentrateType} onChange={handleChange}>
                <option>White Jowar</option>
                <option>Maize</option>
                <option>Barley</option>
              </select>
            </label>
            <label>
              Green Roughage
              <select name="greenType" value={form.greenType} onChange={handleChange}>
                <option>Lobia (Cow Pea) Green</option>
                <option>Alfalfa</option>
              </select>
            </label>
            <label>
              Dry Roughage
              <select name="dryType" value={form.dryType} onChange={handleChange}>
                <option>Berseem Hay</option>
                <option>Oat Straw</option>
              </select>
            </label>
          </div>
          <button className="full-width" type="submit">Calculate Nutrition</button>
        </form>
        {result && (
          <div className="section-card">
            {result.error ? <p className="message">{result.error}</p> : (
              <div className="grid grid-2">
                <div>
                  <p><strong>Selected Concentrate Feed:</strong> {result.selectedConcentrate}</p>
                  <p><strong>Selected Green Roughage:</strong> {result.selectedGreen}</p>
                  <p><strong>Selected Dry Roughage:</strong> {result.selectedDry}</p>
                </div>
                <div>
                  <p><strong>DM Requirement:</strong> {result.dmRequirement} kg</p>
                  <p><strong>Water Intake:</strong> {result.waterIntake}</p>
                  <p><strong>Protein Requirement:</strong> {result.proteinRequirement} kg</p>
                  <p><strong>Concentrate:</strong> {result.concentrate} kg</p>
                  <p><strong>Green Roughage:</strong> {result.greenRoughage} kg</p>
                  <p><strong>Dry Roughage:</strong> {result.dryRoughage} kg</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
