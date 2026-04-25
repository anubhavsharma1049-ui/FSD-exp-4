import React from 'react';

const Dashboard = ({ status, data }) => {
  if (status === 'loading') {
    return <div data-testid="dashboard-loading">Loading Dashboard Data...</div>;
  }

  if (status === 'error') {
    return <div data-testid="dashboard-error" style={{ color: 'red' }}>Error loading data. Please try again later.</div>;
  }

  if (status === 'empty' || !data || data.length === 0) {
    return <div data-testid="dashboard-empty">No data available to display in the dashboard.</div>;
  }

  if (status === 'loaded') {
    return (
      <div data-testid="dashboard-loaded" style={{ padding: '20px' }}>
        <h2>Dashboard</h2>
        <ul>
          {data.map((item) => (
            <li key={item.id}>
              <strong>{item.title}</strong>: {item.description}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return <div>Unknown Status</div>;
};

export default Dashboard;
