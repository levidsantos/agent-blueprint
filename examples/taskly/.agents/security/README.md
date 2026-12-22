# Security

Read when: touching login, tokens, passwords, secrets or user input.

Related: `../architecture/README.md` (login flow); `../database/README.md` (`users.pw_hash`).

## Rules

- The JWT secret must come from the environment, never source code. Current code has a hardcoded value in `backend/auth.py` (to confirm and fix).
- `login` does not check the password against `users.pw_hash` yet (to confirm intended behaviour).
- Token is kept in `localStorage` by the frontend; evaluate the XSS trade-off before shipping (to confirm).
