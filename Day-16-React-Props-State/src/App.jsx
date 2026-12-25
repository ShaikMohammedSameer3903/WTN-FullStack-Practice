import { useState } from 'react';
import Counter from './components/Counter';
import MarksCalculator from './components/MarksCalculator';
import StudentSearch from './components/StudentSearch';

const TABS = [
  { id: 'search', label: 'StudentCard & Search' },
  { id: 'counter', label: 'Counter (useState)' },
  { id: 'calculator', label: 'Marks Calculator' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('search');

  return (
    <main className="container">
      <header className="hero">
        <span className="pill">Day 16 · Props &amp; State</span>
        <h1>React Props, useState, Marks Calculator &amp; Search</h1>
        <nav className="tabs" aria-label="Day 16 Exercises">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={activeTab === tab.id ? 'tab active' : 'tab'}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      {activeTab === 'search' && <StudentSearch />}
      {activeTab === 'counter' && <Counter />}
      {activeTab === 'calculator' && <MarksCalculator />}
    </main>
  );
}
