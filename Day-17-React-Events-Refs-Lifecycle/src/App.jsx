import { useCallback, useState } from 'react';
import EventHandlingDemo from './components/EventHandlingDemo';
import RefDemo from './components/RefDemo';
import ClassLifecycleDemo from './components/ClassLifecycleDemo';
import UseEffectLifecycleDemo from './components/UseEffectLifecycleDemo';

export default function App() {
  const [mounted, setMounted] = useState(true);
  const [logs, setLogs] = useState([]);

  const addLog = useCallback((entry) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [`[${time}] ${entry}`, ...prev].slice(0, 15));
  }, []);

  return (
    <main className="container">
      <header className="hero">
        <span className="pill">Day 17 · Events, Refs &amp; Lifecycle</span>
        <h1>React Events, useRef, Class Lifecycle &amp; useEffect</h1>
      </header>

      <EventHandlingDemo onLog={addLog} />
      <RefDemo onLog={addLog} />

      <section className="panel">
        <div className="row-between">
          <h2>3. Class Lifecycle vs `useEffect` Equivalents</h2>
          <button type="button" onClick={() => setMounted((m) => !m)}>
            {mounted ? 'Unmount Lifecycle Widgets' : 'Mount Lifecycle Widgets'}
          </button>
        </div>

        {mounted ? (
          <div className="two-col">
            <ClassLifecycleDemo onLog={addLog} />
            <UseEffectLifecycleDemo onLog={addLog} />
          </div>
        ) : (
          <p className="muted" style={{ marginTop: '12px' }}>
            Widgets unmounted. Check the log below for cleanup execution!
          </p>
        )}
      </section>

      <section className="panel">
        <div className="row-between">
          <h2>Live Event &amp; Lifecycle Log</h2>
          <button type="button" onClick={() => setLogs([])}>Clear Log</button>
        </div>
        <ul className="log-box">
          {logs.length === 0 ? (
            <li className="muted">Interact with buttons, inputs, or toggle mount state...</li>
          ) : (
            logs.map((item, index) => <li key={index}>{item}</li>)
          )}
        </ul>
      </section>
    </main>
  );
}
