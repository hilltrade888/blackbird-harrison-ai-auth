# Harrison.ai Login Validation

A React + Material UI sign-in form with email and password validation and Jest unit tests.

This was built for the **"Build and Verify Your Code with Harrison.ai"** task of the Blackbird *Software Engineering for Startups* job simulation on Forage. It starts from the public template project [juliusarden/blackbird-harrison-ai](https://github.com/juliusarden/blackbird-harrison-ai).

## What it does

- **Email:** checked with the [`email-validator`](https://www.npmjs.com/package/email-validator) package.
- **Password:** must have
  1. at least 8 characters
  2. both an uppercase and a lowercase letter
  3. at least 1 number (0-9)
  4. at least 1 special character (`!@#$%^&*`, etc.)
- **Success:** the existing "Login Successful" snackbar is shown only when both fields are valid.
- **Errors:** an invalid field uses the Material UI `TextField` error state and shows a message under it.

## Run it locally

```bash
npm install
npm start      # http://localhost:3000
npm test       # Jest in watch mode
CI=true npm test -- --watchAll=false   # run the tests once
```

## Project layout

| File | Purpose |
| --- | --- |
| `src/components/LoginForm/validation.js` | Pure validation functions (`validateEmail`, `validatePassword`, `validateLoginForm`, `isFormValid`) |
| `src/components/LoginForm/index.js` | The sign-in form; wires validation to the TextField error state and the success snackbar |
| `src/components/LoginForm/validation.test.js` | Unit tests for every validation rule |
| `src/components/LoginForm/LoginForm.test.js` | Component tests that type into the form and check the UI feedback |

## Tests

30 tests, all passing:

- valid and invalid email formats, including empty and whitespace-only input
- each password rule on its own, the 8-character boundary, and a password that fails several rules at once
- the form: the success snackbar for valid input, red fields with messages for invalid input, and errors clearing once the input is fixed

See [docs/PROCESS.md](docs/PROCESS.md) for the step-by-step process used to build this.
