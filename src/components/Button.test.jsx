import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

describe('Button Component', () => {
  it('renders the correct text', () => {
    render(<Button>Click Me</Button>);
    const buttonElement = screen.getByTestId('custom-button');
    expect(buttonElement).toHaveTextContent('Click Me');
  });

  it('handles click event', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click Me</Button>);
    const buttonElement = screen.getByTestId('custom-button');
    fireEvent.click(buttonElement);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
