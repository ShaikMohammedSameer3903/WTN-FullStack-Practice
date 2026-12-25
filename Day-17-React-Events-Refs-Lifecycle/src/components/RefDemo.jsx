import { useRef, useState } from 'react';

export default function RefDemo({ onLog }) {
  const inputRef = useRef(null);
  const boxRef = useRef(null);
  const renderCountRef = useRef(1);
  const [readValue, setReadValue] = useState('');
  const [boxMetrics, setBoxMetrics] = useState('');

  renderCountRef.current += 1;

  const focusInput = () => {
    inputRef.current?.focus();
    onLog('useRef: Focused input element imperatively');
  };

  const readInputDomValue = () => {
    const val = inputRef.current?.value ?? '';
    setReadValue(val);
    onLog(`useRef: Read DOM value "${val}" without controlled state`);
  };

  const inspectDomBox = () => {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    boxRef.current.classList.toggle('highlighted');
    const summary = `${Math.round(rect.width)}px × ${Math.round(rect.height)}px (top: ${Math.round(rect.top)}px)`;
    setBoxMetrics(summary);
    onLog(`useRef: Measured DOM box ${summary}`);
  };

  return (
    <section className="panel">
      <h2>2. `useRef` (Focus, Read Value &amp; DOM Access)</h2>
      <p className="muted">Render count tracked via mutable ref: {renderCountRef.current}</p>

      <div className="row" style={{ marginTop: '12px' }}>
        <input ref={inputRef} type="text" placeholder="Uncontrolled input via ref..." defaultValue="WTN-CSE-101" />
        <button type="button" className="primary" onClick={focusInput}>Focus Input</button>
        <button type="button" onClick={readInputDomValue}>Read Value</button>
        <button type="button" onClick={inspectDomBox}>Inspect &amp; Toggle DOM Box</button>
      </div>

      {readValue && <p className="info-line">Read via <code>inputRef.current.value</code>: <strong>{readValue}</strong></p>}

      <div ref={boxRef} className="dom-box">
        DOM Target Element {boxMetrics ? `— ${boxMetrics}` : '(click Inspect to measure & highlight)'}
      </div>
    </section>
  );
}
