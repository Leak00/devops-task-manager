import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../src/App.jsx';
describe('DevOps Task Manager', () => {
  it('renders the initial tasks and summary', () => { render(<App />); expect(screen.getByText('Review CI workflow')).toBeInTheDocument(); expect(screen.getByText('Today’s priorities')).toBeInTheDocument(); });
  it('adds a task', () => { render(<App />); fireEvent.change(screen.getByLabelText('New task'), { target: { value: 'Prepare demo' } }); fireEvent.click(screen.getByRole('button', { name: /add task/i })); expect(screen.getByText('Prepare demo')).toBeInTheDocument(); });
  it('shows validation for an empty task', () => { render(<App />); fireEvent.click(screen.getByRole('button', { name: /add task/i })); expect(screen.getByRole('alert')).toHaveTextContent('Please enter a task name.'); });
  it('filters completed tasks', () => { render(<App />); fireEvent.click(screen.getByRole('button', { name: 'Completed' })); expect(screen.getByText('Write project README')).toBeInTheDocument(); expect(screen.queryByText('Review CI workflow')).not.toBeInTheDocument(); });
  it('deletes a task', () => { render(<App />); fireEvent.click(screen.getByRole('button', { name: 'Delete Review CI workflow' })); expect(screen.queryByText('Review CI workflow')).not.toBeInTheDocument(); });
});
