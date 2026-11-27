import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from '.';

const fillAndSubmit = (email, password) => {
  if (email) userEvent.type(screen.getByLabelText(/email address/i), email);
  if (password) userEvent.type(screen.getByLabelText(/password/i), password);
  userEvent.click(screen.getByRole('button', { name: /sign in/i }));
};

test('renders sign in page', () => {
  render(<LoginForm />);
  const signInText = screen.getByText("Sign in");
  expect(signInText).toBeInTheDocument();
});

test('shows the success snackbar when email and password are valid', () => {
  render(<LoginForm />);
  fillAndSubmit('user@example.com', 'Passw0rd!');
  expect(screen.getByText('Login Successful')).toBeInTheDocument();
  expect(screen.getByLabelText(/email address/i)).toHaveAttribute('aria-invalid', 'false');
  expect(screen.getByLabelText(/password/i)).toHaveAttribute('aria-invalid', 'false');
});

test('shows required errors and no success message when the form is empty', () => {
  render(<LoginForm />);
  fillAndSubmit('', '');
  expect(screen.getByText('Email is required')).toBeInTheDocument();
  expect(screen.getByText('Password is required')).toBeInTheDocument();
  expect(screen.queryByText('Login Successful')).not.toBeInTheDocument();
});

test('marks the email field as invalid for a bad email', () => {
  render(<LoginForm />);
  fillAndSubmit('not-an-email', 'Passw0rd!');
  expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
  expect(screen.getByLabelText(/email address/i)).toHaveAttribute('aria-invalid', 'true');
  expect(screen.getByLabelText(/password/i)).toHaveAttribute('aria-invalid', 'false');
  expect(screen.queryByText('Login Successful')).not.toBeInTheDocument();
});

test('marks the password field as invalid for a weak password', () => {
  render(<LoginForm />);
  fillAndSubmit('user@example.com', 'password');
  expect(screen.getByLabelText(/password/i)).toHaveAttribute('aria-invalid', 'true');
  expect(screen.getByText(/Password must contain/)).toBeInTheDocument();
  expect(screen.queryByText('Login Successful')).not.toBeInTheDocument();
});

test('clears errors after the user fixes the input', () => {
  render(<LoginForm />);
  fillAndSubmit('bad', 'weak');
  expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
  userEvent.clear(screen.getByLabelText(/email address/i));
  userEvent.clear(screen.getByLabelText(/password/i));
  fillAndSubmit('user@example.com', 'Passw0rd!');
  expect(screen.queryByText('Please enter a valid email address')).not.toBeInTheDocument();
  expect(screen.getByText('Login Successful')).toBeInTheDocument();
});
