import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Form from './Form';

describe('Form Component', () => {
  it('renders form inputs correctly', () => {
    render(<Form />);
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
  });

  it('shows validation message on empty submit', () => {
    render(<Form />);
    const submitBtn = screen.getByRole('button', { name: /submit/i });
    fireEvent.click(submitBtn);
    
    expect(screen.getByRole('alert')).toHaveTextContent('Both fields are required');
  });

  it('fills inputs, submits, and shows success message', async () => {
    render(<Form />);
    const usernameInput = screen.getByLabelText(/username/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitBtn = screen.getByRole('button', { name: /submit/i });

    // fill input fields
    await userEvent.type(usernameInput, 'testuser');
    await userEvent.type(passwordInput, 'password123');

    // trigger submit
    fireEvent.click(submitBtn);

    // assert success message
    expect(screen.getByRole('status')).toHaveTextContent('Form submitted successfully!');
    // validation error should not exist
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
