import { render, screen } from '@testing-library/react';
import { App } from './App';

test('renders the title', () => {
  render(<App />);
  expect(screen.getByText(/life in weeks/i)).toBeInTheDocument();
});
