import { useEffect, useState } from 'react';

export default function UseEffectLifecycleDemo({ onLog }) {
  const [count, setCount] = useState(0);
  const [seconds, setSeconds] = useState(0);

  // Equivalent to componentDidMount + componentWillUnmount
  useEffect(() => {
    onLog('Hook useEffect([]): mounted');
    const timer = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
      onLog('Hook useEffect([]): cleanup on unmount (cleared interval)');
    };
  }, [onLog]);

  // Equivalent to componentDidUpdate for `count`
  useEffect(() => {
    if (count > 0) {
      onLog(`Hook useEffect([count]): updated count -> ${count}`);
    }
  }, [count, onLog]);

  return (
    <div className="subpanel">
      <h3>Functional `useEffect` Equivalents</h3>
      <p className="muted">Active timer: {seconds}s | Hook Count: <strong>{count}</strong></p>
      <div className="row" style={{ marginTop: '10px' }}>
        <button type="button" className="primary" onClick={() => setCount((c) => c + 1)}>
          Increment Hook Count
        </button>
      </div>
    </div>
  );
}
