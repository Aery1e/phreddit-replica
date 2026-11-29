# Phreddit

Phreddit is a full-stack community discussion app for browsing topic-based communities, publishing posts, and having threaded conversations.

## Features

- Browse posts as a guest or create an account to participate
- Create and join communities, then publish posts with link flairs
- Reply to comments with nested discussion threads
- Search posts and comments, sort posts, and vote
- View profiles and manage community content
- Responsive layout with accessible form controls and keyboard focus states

## Technology

- **Client:** React, Create React App, Axios
- **API:** Node.js, Express
- **Database:** MongoDB, Mongoose
- **Password storage:** bcrypt
- **Tests:** Jest, Supertest, React Testing Library

## Run locally

Requirements: Node.js/npm and MongoDB.

Install the client and API dependencies from the repository root:

```powershell
npm --prefix server ci
npm --prefix client ci
```

Start MongoDB in its own terminal. For a local data directory:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\phreddit-data"
mongod --dbpath "$env:USERPROFILE\phreddit-data"
```

In another terminal, configure and start the API:

```powershell
$env:MONGODB_URI = "mongodb://127.0.0.1:27017/phreddit"
$env:PORT = "8000"
npm run start:server
```

The client uses `http://localhost:8000/api` by default. To point it elsewhere, copy `client/.env.example` to `client/.env`, edit `REACT_APP_API_URL`, then start it from the repository root:

```powershell
Copy-Item client\.env.example client\.env
npm run start:client
```

The development server opens the app in a browser. Stop the API and MongoDB terminals with Ctrl+C.

## Initialize sample content

The seed command creates a configurable admin account and sample communities, posts, comments, and flairs. **It deletes all existing records in the MongoDB database you specify. Use a disposable local database only.**

From PowerShell, set an admin password when prompted and run the seed script:

```powershell
$env:ADMIN_PASSWORD = Read-Host "Choose an admin password"
npm --prefix server run seed -- mongodb://127.0.0.1:27017/phreddit admin@example.com AdminUser --reset
Remove-Item Env:ADMIN_PASSWORD
```

The `--reset` flag is required to make the data replacement explicit. Sample content accounts are not login accounts; register a user in the app to participate.

## Tests and build

Run the client and API test suites and create a production client build:

```powershell
npm test
npm run build
```

The optional MongoDB integration test requires MongoDB and drops the `phredditTest` database when it finishes. Only use it with a disposable test database:

```powershell
npm run test:db
```

## Dependency security

The client still uses the legacy Create React App/Jest toolchain, whose development dependencies produce npm audit findings. The production-only audits for the client and API currently report no advisories, and the full API audit is clean. Avoid applying `npm audit fix --force` to the client: its suggested Create React App fix is not a valid upgrade path. Revisit the client findings as part of a dedicated migration to a maintained build and test toolchain.

## Project structure

```text
client/   React application and client tests
server/   Express API, Mongoose models, seed script, and API tests
images/   Design diagrams
```

## Scope

This is a portfolio/demo application intended to run locally. Passwords are hashed, but the API does not yet enforce authenticated ownership or admin authorization on protected operations. Do not expose it to untrusted networks or use real personal data until server-side authorization and deployment hardening are added.
