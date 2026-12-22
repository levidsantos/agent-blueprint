# Database

Read when: changing the schema, queries or anything that stores user or task data.

Related: `../security/README.md` (password hashes in `users`); `../architecture/README.md` (which routes read these tables).

## Schema

`db/schema.sql` defines `users` (id, name, pw_hash) and `tasks` (id, user_id, title, done). Engine and migration strategy: to confirm (see `../product/open-questions.md`).
