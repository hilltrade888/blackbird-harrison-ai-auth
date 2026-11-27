import * as EmailValidator from 'email-validator';

// Returns an error message for the email, or an empty string when it is valid.
export function validateEmail(email) {
  const value = (email || '').trim();
  if (!value) {
    return 'Email is required';
  }
  if (!EmailValidator.validate(value)) {
    return 'Please enter a valid email address';
  }
  return '';
}

// Returns an error message for the password, or an empty string when it is valid.
// Rules:
//   1. Minimum of 8 characters
//   2. Contains both an uppercase and a lowercase letter
//   3. Minimum of 1 numerical digit (0-9)
//   4. Minimum of 1 special character (!@#$%^&*, etc)
export function validatePassword(password) {
  const value = password || '';
  if (!value) {
    return 'Password is required';
  }
  const errors = [];
  if (value.length < 8) {
    errors.push('at least 8 characters');
  }
  if (!/[A-Z]/.test(value) || !/[a-z]/.test(value)) {
    errors.push('both uppercase and lowercase letters');
  }
  if (!/[0-9]/.test(value)) {
    errors.push('at least 1 number');
  }
  if (!/[^A-Za-z0-9]/.test(value)) {
    errors.push('at least 1 special character');
  }
  if (errors.length > 0) {
    return `Password must contain ${errors.join(', ')}`;
  }
  return '';
}

// Validates both fields and returns { email, password } error messages.
export function validateLoginForm(email, password) {
  return {
    email: validateEmail(email),
    password: validatePassword(password),
  };
}

export function isFormValid(errors) {
  return !errors.email && !errors.password;
}
