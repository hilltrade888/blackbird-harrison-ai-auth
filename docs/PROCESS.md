# Process and steps

This document records how the task was done, from the template to the final submission.

## 1. Understand the requirements

The task brief asked for:

- email validation using the `email-validator` library
- password rules: at least 8 characters, uppercase and lowercase letters, at least 1 digit, at least 1 special character
- a success message using the template's existing snackbar, which showed on every submit and had no logic yet
- error messages using the Material UI `TextField` validation (error) state
- unit tests for the validation logic, written with Jest

## 2. Set up the project

```bash
git clone https://github.com/juliusarden/blackbird-harrison-ai
cd blackbird-harrison-ai
git checkout -b justin          # branch from master named after the developer
npm install
npm install email-validator --save
npm start
```

## 3. Separate the logic from the UI

The rules went into their own module, `src/components/LoginForm/validation.js`, instead of living inside the component. This has three benefits:

- the rules can be unit tested without rendering React
- the tests double as documentation: reading `validation.test.js` shows exactly what is accepted and rejected
- the rules can be reused by other forms, such as sign-up or password reset

Each validator returns an error message, or an empty string when the input is valid. A password that breaks several rules gets one message that lists all of them, so the user can fix everything at once.

## 4. Connect it to the form

In `src/components/LoginForm/index.js`:

1. `validateForm` reads the email and password from the submitted form, runs `validateLoginForm`, stores the errors in state, and returns whether the form is valid.
2. `handleSubmit` shows the "Login Successful" snackbar only when the form is valid. The template used to show it on every click.
3. Each `TextField` gets `error={Boolean(errors.x)}` and `helperText={errors.x}`, so an invalid field turns red and shows its message.
4. The snackbar's `open` prop is passed as a boolean. This fixes a prop-type warning from the template.

## 5. Write the tests

- **Unit tests** (`validation.test.js`) use `test.each` to cover valid and invalid emails. They test each password rule on its own, test the 8-character boundary, and test the combined form result.
- **Component tests** (`LoginForm.test.js`) use React Testing Library and `user-event` to type into the real form. They check:
  - the success snackbar
  - `aria-invalid` on each field
  - the helper text messages
  - that errors clear after the input is corrected

```bash
CI=true npm test -- --watchAll=false
# Test Suites: 2 passed, 2 total
# Tests:       30 passed, 30 total
```

## 6. Commit and submit

```bash
git add -A
git commit -m "Add email and password validation with unit tests"
```

For submission, the project folder was zipped without `node_modules` and uploaded to Forage.

## Tools used

React 17 · Material UI 5 · email-validator · Jest · React Testing Library · Create React App
