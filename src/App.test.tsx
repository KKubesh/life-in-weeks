import { render, screen, fireEvent } from '@testing-library/react';
import { App, SAMPLE_AGE } from './App';

test('opens on a sample person with the grid already showing', () => {
  const { container } = render(<App />);
  expect(screen.getByText(new RegExp(`someone who is ${SAMPLE_AGE}`))).toBeInTheDocument();
  expect(container.querySelectorAll('.CurrentBox')).toHaveLength(1);
});

test('moving the slider makes it about you', () => {
  render(<App />);
  const slider = screen.getByLabelText(/born in/i);
  fireEvent.change(slider, { target: { value: String(new Date().getFullYear() - 20) } });
  expect(screen.getByText(/You are (19|20)\./)).toBeInTheDocument();
});
