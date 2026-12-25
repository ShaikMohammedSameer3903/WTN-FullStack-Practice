import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <section className="panel">
      <h2>Counter (useState)</h2>
      <p className="muted">Demonstrates immutable state updates and step configuration.</p>

      <div className="counter-display">{count}</div>

      <div className="controls-row">
        <label className="field-inline">
          Step:
          <input
            type="number"
            min="1"
            max="50"
            value={step}
            onChange={(e) => setStep(Math.max(1, Number(e.target.value) || 1))}
          />
        </label>
        <button type="button" onClick={() => setCount((prev) => prev - step)}>
          - {step}
        </button>
        <button type="button" className="primary" onClick={() => setCount((prev) => prev + step)}>
          + {step}
        </button>
        <button type="button" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </section>
  );
}
