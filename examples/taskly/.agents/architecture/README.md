# Architecture

Read when: adding or changing routes, pages, modules or project layout.

Related: `../security/README.md` (auth lives in `backend/auth.py`); `../database/README.md` (tasks and users tables).

## Layout

- `backend/`: API entry `main.py`; auth logic in `auth.py`.
- `frontend/`: static page and script, calls the API with `fetch`.
- `db/`: SQL schema only; no migration tool found (to confirm).

## Flow

Login: frontend `app.js` -> `POST /login` -> `auth.login` -> token returned and stored client-side. `GET /tasks` is a stub (returns empty list).
