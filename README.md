# CampusConnect

A full-stack web application that serves as a private school forum.

## Installation

1. Clone the repository.
2. Install the dependencies using npm:

```bash
npm install
```

## Available Scripts

In the project directory, you can run:

### `npm run dev`

Runs the app in the development mode.
This will start both the client and server.

### `npm run build`

Builds the app for production to the `dist` folder.
It correctly bundles React in production and optimizes the build for the best performance.

### `npm run start`

Runs the production build of the app.

### `npm run check`

Type-checks the project.

### `npm run db:push`

Pushes the drizzle schema to the database.

## Tech Stack

*   **Frontend:** React, TypeScript, Vite, Tailwind CSS
*   **Backend:** Node.js, Express, TypeScript
*   **Database:** Neon (Postgres) with Drizzle ORM
*   **Authentication:** Passport.js
*   **Real-time:** Socket.IO
