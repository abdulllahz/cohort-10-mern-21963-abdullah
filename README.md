# cohort-10-mern-21963-abdullah
Cohort 10 — MERN (NodeJS+ReactJS) assignment for Abdullah Farhan

Notedown. is a notes app where each user signs up, logs in and manages their own rich text notes.

Text, Markdown and Word files can be dropped onto the notes page to import them.

## Stack

- **Client:** React, TypeScript, Vite, TipTap
- **Server:** Node.js, Express, TypeScript, Pino
- **Database:** MySQL
- **Tests:** Mocha and Chai (server), Jest and React Testing Library (client)

## Project layout

```
server/src/routes        URL to handler mapping
server/src/controllers   request validation and responses
server/src/services      business rules
server/src/repositories  SQL queries
server/migrations        database schema
client/src/pages         screens
client/src/components    reusable UI
client/src/api           server calls
```

## API

All note routes need an `Authorization: Bearer <token>` header.

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Get a token |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/auth/me` | Current user |
| GET, POST | `/api/notes` | List or create notes |
| GET, PUT, DELETE | `/api/notes/:id` | Read, update or delete a note |
| GET | `/health` | Server status |

Errors are returned as `{ "error": { "code": "...", "message": "..." } }`.

## Security notes

- Passwords are hashed with bcrypt.
- Every note query is filtered by the owner, and other users' notes return 404.
- Note HTML is sanitized on the server before it is stored.
- Sign-up and login are rate limited.

## Running locally

Requires Node.js 22 and MySQL 8.

```sh
cd server && npm install
cp .env.example .env   # fill in the database credentials and a JWT secret of 32+ characters
npm run migrate && npm run dev
```

```sh
cd client && npm install && npm run dev   # http://localhost:5173
```

## Quality checks

```sh
(cd server && npm run typecheck && npm run coverage)
(cd client && npm run typecheck && npm run coverage)
npm install && npm run lint && npm run format:check
```

### SonarQube

Settings live in `sonar-project.properties`. Start a local server and create a token at
http://localhost:9000 (first login is `admin` / `admin`):

```sh
docker run -d --name sonarqube -p 9000:9000 sonarqube:community
```

Then run from the repository root, after installing dependencies in all three places:

```sh
export SONAR_HOST_URL=http://localhost:9000
export SONAR_TOKEN=<your-token>
npm run coverage
npm run sonar
```

In PowerShell, set the two variables with `$env:SONAR_HOST_URL="..."` instead of `export`.

GitHub Actions runs the same scan when the `SONAR_TOKEN` secret and `SONAR_HOST_URL` variable are
set. The server has to be reachable from GitHub, so a `localhost` address will not work there.
