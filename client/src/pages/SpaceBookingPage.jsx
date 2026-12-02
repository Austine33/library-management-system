import { useState } from 'react';

const SPACES = ['Study Room A', 'Study Room B', 'Computer Lab', 'Meeting Room'];
const EMPTY = { space: SPACES[0], date: '', startTime: '', endTime: '' };

export default function SpaceBookingPage() {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState('');

  // one handler for all fields, using each input's name attribute
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setConfirmation('');

    if (form.endTime <= form.startTime) {
      setError('End time must be after start time.');
      return;
    }
    setConfirmation(`Booked ${form.space} on ${form.date} from ${form.startTime} to ${form.endTime}.`);
    setForm(EMPTY);
  }

  return (
    <main className="container narrow">
      <h1>Book a space</h1>
      <form onSubmit={handleSubmit} className="form">
        <label htmlFor="space">Space</label>
        <select id="space" name="space" value={form.space} onChange={handleChange}>
          {SPACES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>

        <label htmlFor="date">Date</label>
        <input id="date" name="date" type="date" value={form.date} onChange={handleChange} required />

        <label htmlFor="startTime">Start time</label>
        <input id="startTime" name="startTime" type="time" value={form.startTime} onChange={handleChange} required />

        <label htmlFor="endTime">End time</label>
        <input id="endTime" name="endTime" type="time" value={form.endTime} onChange={handleChange} required />

        {error && <p className="status error">{error}</p>}
        {confirmation && <p className="status success">{confirmation}</p>}
        <button type="submit">Book space</button>
      </form>
    </main>
  );
}