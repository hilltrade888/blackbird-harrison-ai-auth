import { validateEmail, validatePassword, validateLoginForm, isFormValid } from './validation';

describe('validateEmail', () => {
  test.each([
    'user@example.com',
    'first.last@harrison.ai',
    'user+tag@sub.domain.org',
  ])('accepts valid email %s', (email) => {
    expect(validateEmail(email)).toBe('');
  });

  test('requires an email', () => {
    expect(validateEmail('')).toBe('Email is required');
    expect(validateEmail('   ')).toBe('Email is required');
    expect(validateEmail(null)).toBe('Email is required');
  });

  test.each([
    'plainaddress',
    'missing-at.example.com',
    '@example.com',
    'user@',
    'user@example',
    'user@@example.com',
    'user name@example.com',
  ])('rejects invalid email %s', (email) => {
    expect(validateEmail(email)).toBe('Please enter a valid email address');
  });
});

describe('validatePassword', () => {
  test('accepts a password that meets every rule', () => {
    expect(validatePassword('Passw0rd!')).toBe('');
  });

  test('accepts a password of exactly 8 characters', () => {
    expect(validatePassword('Pa0!abcd')).toBe('');
  });

  test('requires a password', () => {
    expect(validatePassword('')).toBe('Password is required');
    expect(validatePassword(null)).toBe('Password is required');
  });

  test('rejects a password shorter than 8 characters', () => {
    expect(validatePassword('Pa0!abc')).toBe('Password must contain at least 8 characters');
  });

  test('rejects a password without an uppercase letter', () => {
    expect(validatePassword('passw0rd!')).toBe('Password must contain both uppercase and lowercase letters');
  });

  test('rejects a password without a lowercase letter', () => {
    expect(validatePassword('PASSW0RD!')).toBe('Password must contain both uppercase and lowercase letters');
  });

  test('rejects a password without a number', () => {
    expect(validatePassword('Password!')).toBe('Password must contain at least 1 number');
  });

  test('rejects a password without a special character', () => {
    expect(validatePassword('Passw0rd')).toBe('Password must contain at least 1 special character');
  });

  test('lists every rule that fails', () => {
    expect(validatePassword('abc')).toBe(
      'Password must contain at least 8 characters, both uppercase and lowercase letters, at least 1 number, at least 1 special character'
    );
  });
});

describe('validateLoginForm', () => {
  test('returns no errors for valid input', () => {
    const errors = validateLoginForm('user@example.com', 'Passw0rd!');
    expect(errors).toEqual({ email: '', password: '' });
    expect(isFormValid(errors)).toBe(true);
  });

  test('returns an email error only', () => {
    const errors = validateLoginForm('bad-email', 'Passw0rd!');
    expect(errors.email).not.toBe('');
    expect(errors.password).toBe('');
    expect(isFormValid(errors)).toBe(false);
  });

  test('returns a password error only', () => {
    const errors = validateLoginForm('user@example.com', 'short');
    expect(errors.email).toBe('');
    expect(errors.password).not.toBe('');
    expect(isFormValid(errors)).toBe(false);
  });

  test('returns errors for both fields', () => {
    const errors = validateLoginForm('', '');
    expect(errors).toEqual({ email: 'Email is required', password: 'Password is required' });
    expect(isFormValid(errors)).toBe(false);
  });
});
