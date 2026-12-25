import { useState } from 'react';

export default function EventHandlingDemo({ onLog }) {
  const [note, setNote] = useState('');
  const [clicks, setClicks] = useState(0);
  const [submissions, setSubmissions] = useState([]);

  const handleClick = () => {
    const next = clicks + 1;
    setClicks(next);
    onLog(`onClick triggered (total clicks: ${next})`);
  };

  const handleChange = (e) => {
    setNote(e.target.value);
    onLog(`onChange input -> "${e.target.value}"`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    setSubmissions((prev) => [note.trim(), ...prev]);
    onLog(`onSubmit prevented reload & saved "${note.trim()}"`);
    setNote('');
  };

  return (
    <section className="panel">
      <h2>1. Synthetic Events (`onClick`, `onChange`, `onSubmit`)</h2>
      <div className="row">
        <button type="button" className="primary" onClick={handleClick}>
          Click Counter ({clicks})
        </button>
      </div>

      <form onSubmit={handleSubmit} className="row" style={{ marginTop: '12px' }}>
        <input
          type="text"
          placeholder="Type a student remark..."
          value={note}
          onChange={handleChange}
        />
        <button type="submit" className="primary">Save Remark</button>
      </form>

      {submissions.length > 0 && (
        <ul className="list">
          {submissions.map((item, idx) => (
            <li key={`${item}-${idx}`}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
