import { useState } from 'react';

const INITIAL_SUBJECTS = {
  java: 86,
  springBoot: 90,
  react: 88,
  sql: 82,
};

export default function MarksCalculator() {
  const [marks, setMarks] = useState(INITIAL_SUBJECTS);

  const handleChange = (subject, value) => {
    const clamped = Math.max(0, Math.min(100, Number(value) || 0));
    setMarks((prev) => ({ ...prev, [subject]: clamped }));
  };

  const scores = Object.values(marks);
  const total = scores.reduce((sum, score) => sum + score, 0);
  const average = scores.length ? total / scores.length : 0;
  const allSubjectsPassed = scores.every((score) => score >= 40);
  const result = allSubjectsPassed && average >= 40 ? 'Pass' : 'Fail';

  return (
    <section className="panel">
      <h2>Marks Calculator (useState)</h2>
      <p className="muted">Enter subject scores (0-100) to compute total, average, and Pass/Fail.</p>

      <div className="form-grid">
        {Object.entries(marks).map(([subject, score]) => (
          <label key={subject} className="field">
            <span className="field-label">{subject}</span>
            <input
              type="number"
              min="0"
              max="100"
              value={score}
              onChange={(e) => handleChange(subject, e.target.value)}
            />
          </label>
        ))}
      </div>

      <div className="summary-strip">
        <div>
          <span className="muted">Total</span>
          <strong>{total} / {scores.length * 100}</strong>
        </div>
        <div>
          <span className="muted">Average</span>
          <strong>{average.toFixed(2)}%</strong>
        </div>
        <div>
          <span className="muted">Result</span>
          <strong className={result === 'Pass' ? 'badge-pass' : 'badge-fail'}>{result}</strong>
        </div>
      </div>
    </section>
  );
}
