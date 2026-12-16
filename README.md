# Project Organisation: solution

This branch holds the solution to the Routing and cleanup exercise. The `main` branch is the starter: the whole API in `src/app.ts`. Here the same API is split into feature folders, and every endpoint responds as it does on `main`.

## Setup

You need the latest LTS of Node.js and a MongoDB connection string.

```bash
git clone -b solution https://github.com/WebDev-WBSCodingSchool/project-organisation.git
cd project-organisation
npm install
```

Create `.env.development.local` in the project root:

```bash
MONGO_URI=mongodb://localhost:27017
```

Start the development server:

```bash
npm run dev
```

The API listens on `http://localhost:8080` and stores its data in the `blog` database.

## Project structure

```bash
src
├── app.ts                  # Entry point, mounts the routers
├── db
│   └── index.ts            # MongoDB connection (shared, #db)
├── posts                   # Feature: posts
│   ├── posts.controller.ts
│   ├── posts.model.ts
│   └── posts.routes.ts
└── users                   # Feature: users
    ├── users.controller.ts
    ├── users.model.ts
    └── users.routes.ts
```

Imports inside and between features are relative and keep the `.ts` extension. The shared `db` folder is reached through the `#db` alias in the `imports` field of `package.json`.

## Endpoints

| Method | Path                       | Description             |
| ------ | -------------------------- | ----------------------- |
| GET    | `/users`, `/posts`         | List all users or posts |
| POST   | `/users`, `/posts`         | Create a user or a post |
| GET    | `/users/:id`, `/posts/:id` | Get one user or post    |
| PUT    | `/users/:id`, `/posts/:id` | Update a user or a post |
| DELETE | `/users/:id`, `/posts/:id` | Delete a user or a post |

## Scripts

| Command         | Description                                                          |
| --------------- | -------------------------------------------------------------------- |
| `npm run dev`   | Run `src/app.ts` with Node and restart on save                       |
| `npm run build` | Compile `src/` to JavaScript in `dist/`                              |
| `npm start`     | Run `dist/app.js` after `npm run build` with `.env.production.local` |
