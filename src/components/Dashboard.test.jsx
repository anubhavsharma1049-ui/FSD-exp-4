import React from 'react';
import { render } from '@testing-library/react';
import Dashboard from './Dashboard';

describe('Dashboard Component Snapshots', () => {
  it('matches snapshot when in loading state', () => {
    const { asFragment } = render(<Dashboard status="loading" />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('matches snapshot when in error state', () => {
    const { asFragment } = render(<Dashboard status="error" />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('matches snapshot when empty state (no data passed)', () => {
    const { asFragment } = render(<Dashboard status="empty" data={[]} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('matches snapshot when data is fully loaded', () => {
    const mockData = [
      { id: 1, title: 'Item One', description: 'Description one' },
      { id: 2, title: 'Item Two', description: 'Description two' },
    ];
    const { asFragment } = render(<Dashboard status="loaded" data={mockData} />);
    expect(asFragment()).toMatchSnapshot();
  });
});
