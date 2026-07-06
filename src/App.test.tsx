import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche la marque NexusTrade', () => {
  render(<App />);
  const brandElement = screen.getAllByText(/NexusTrade/i)[0];
  expect(brandElement).toBeInTheDocument();
});
