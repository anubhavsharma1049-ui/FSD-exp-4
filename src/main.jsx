import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import Button from './components/Button';
import Form from './components/Form';
import Dashboard from './components/Dashboard';

const mockData = [
  { id: 1, title: 'Revenue', description: '$12,400 this month' },
  { id: 2, title: 'Users', description: '3,200 active users' },
  { id: 3, title: 'Conversion', description: '4.8% conversion rate' },
];

const styles = {
  root: {
    fontFamily: "'Segoe UI', sans-serif",
    background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    minHeight: '100vh',
    color: '#e0e0e0',
    padding: '40px 20px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '48px',
  },
  title: {
    fontSize: '2.4rem',
    fontWeight: '700',
    background: 'linear-gradient(90deg, #a78bfa, #60a5fa)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '8px',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: '1rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '28px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  card: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '16px',
    padding: '28px',
    backdropFilter: 'blur(12px)',
  },
  cardTitle: {
    fontSize: '1rem',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    color: '#a78bfa',
    marginBottom: '4px',
    fontWeight: '600',
  },
  cardLabel: {
    fontSize: '0.75rem',
    color: '#64748b',
    marginBottom: '20px',
  },
  badge: {
    display: 'inline-block',
    fontSize: '0.7rem',
    padding: '2px 10px',
    borderRadius: '999px',
    marginBottom: '6px',
    fontWeight: '600',
    letterSpacing: '0.5px',
  },
  divider: {
    borderColor: 'rgba(255,255,255,0.08)',
    margin: '16px 0',
  },
};

function Section({ title, label, children }) {
  return (
    <div style={styles.card}>
      <div style={styles.cardTitle}>{title}</div>
      <div style={styles.cardLabel}>{label}</div>
      {children}
    </div>
  );
}

function Tag({ color, bg, children }) {
  return (
    <span style={{ ...styles.badge, color, background: bg }}>{children}</span>
  );
}

function App() {
  const [clickCount, setClickCount] = useState(0);

  return (
    <div style={styles.root}>
      <div style={styles.header}>
        <div style={styles.title}>⚛ React Testing Demo</div>
        <div style={styles.subtitle}>
          Jest + React Testing Library — Unit, Form & Snapshot Tests
        </div>
      </div>

      <div style={styles.grid}>
        {/* PART A: Button */}
        <Section title="Part A — Button" label="unit test · click event">
          <Tag color="#4ade80" bg="rgba(74,222,128,0.1)">✓ renders correct text</Tag>
          <br />
          <Tag color="#60a5fa" bg="rgba(96,165,250,0.1)">✓ handles click event</Tag>
          <hr style={styles.divider} />
          <Button onClick={() => setClickCount((c) => c + 1)}>
            Click Me
          </Button>
          {clickCount > 0 && (
            <p style={{ color: '#4ade80', marginTop: '12px', fontSize: '0.9rem' }}>
              🎉 onClick fired! Clicked {clickCount} time{clickCount > 1 ? 's' : ''}.
            </p>
          )}
        </Section>

        {/* PART B: Form */}
        <Section title="Part B — Form" label="RTL · fill · submit · validate">
          <Tag color="#fbbf24" bg="rgba(251,191,36,0.1)">✓ renders inputs</Tag>{' '}
          <Tag color="#f87171" bg="rgba(248,113,113,0.1)">✓ validation alert</Tag>{' '}
          <Tag color="#4ade80" bg="rgba(74,222,128,0.1)">✓ success message</Tag>
          <hr style={styles.divider} />
          <Form />
        </Section>

        {/* PART C: Dashboard — all 4 states */}
        <Section title="Part C — Dashboard: Loading" label="snapshot test · state: loading">
          <Tag color="#60a5fa" bg="rgba(96,165,250,0.1)">✓ snapshot matches</Tag>
          <hr style={styles.divider} />
          <Dashboard status="loading" />
        </Section>

        <Section title="Part C — Dashboard: Error" label="snapshot test · state: error">
          <Tag color="#f87171" bg="rgba(248,113,113,0.1)">✓ snapshot matches</Tag>
          <hr style={styles.divider} />
          <Dashboard status="error" />
        </Section>

        <Section title="Part C — Dashboard: Empty" label="snapshot test · state: empty">
          <Tag color="#fbbf24" bg="rgba(251,191,36,0.1)">✓ snapshot matches</Tag>
          <hr style={styles.divider} />
          <Dashboard status="empty" data={[]} />
        </Section>

        <Section title="Part C — Dashboard: Loaded" label="snapshot test · state: data loaded">
          <Tag color="#4ade80" bg="rgba(74,222,128,0.1)">✓ snapshot matches</Tag>
          <hr style={styles.divider} />
          <Dashboard status="loaded" data={mockData} />
        </Section>
      </div>

      <p style={{ textAlign: 'center', color: '#475569', marginTop: '48px', fontSize: '0.85rem' }}>
        9 tests · 3 suites · 4 snapshots — all passing ✅
      </p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
