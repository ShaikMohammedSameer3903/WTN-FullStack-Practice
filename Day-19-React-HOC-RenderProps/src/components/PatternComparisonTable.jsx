const ROWS = [
  {
    aspect: 'Definition',
    normal: 'Plain function component receiving props directly',
    hoc: 'Function taking a component and returning an enhanced component',
    renderProps: 'Component receiving a function prop (`render` / `children`) returning JSX',
  },
  {
    aspect: 'Logic Reuse',
    normal: 'Manual duplication or lifting state up',
    hoc: 'Wraps cross-cutting logic (logging, auth, analytics)',
    renderProps: 'Shares stateful behavior dynamically at render time',
  },
  {
    aspect: 'Prop Transparency',
    normal: 'Explicit props passed directly',
    hoc: 'Risk of prop name collisions & wrapper nesting',
    renderProps: 'Explicit parameters passed to the render callback',
  },
  {
    aspect: 'Composition Time',
    normal: 'Static JSX composition',
    hoc: 'Static at module export / wrap time',
    renderProps: 'Dynamic during every render call',
  },
];

export default function PatternComparisonTable() {
  return (
    <section className="panel">
      <h2>Comparison: Normal Component vs HOC vs Render Props</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Normal Component</th>
              <th>HOC (`withLogger`)</th>
              <th>Render Props</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.aspect}>
                <td><strong>{row.aspect}</strong></td>
                <td>{row.normal}</td>
                <td>{row.hoc}</td>
                <td>{row.renderProps}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
