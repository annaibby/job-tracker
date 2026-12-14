# Job Application Tracker

A full-stack web app for tracking job applications: add an application, move it through hiring stages, filter the list, and delete entries.

## Features

- Create, list, update, and delete job applications
- Status stages: Applied, Interview, Offer, Rejected
- Filter by status and search by company
- Server-side validation (company and role are required) with clear error messages
- Error handling for unknown routes, invalid IDs, and database errors

## Technologies Used

- **MongoDB Atlas** (database, hosted in AWS Mumbai region)
- **Express.js 5** and **Node.js** (REST API)
- **Mongoose** (schemas and validation)
- **React** with **Vite** (frontend)
- **Axios** (HTTP requests)

## Architecture

```
job-tracker/
├── client/          React frontend (Vite)
│   └── src/App.jsx  Form, filters, and application list
└── server/          Express API
    ├── models/Application.js   Mongoose schema and validation
    ├── routes/applications.js  CRUD endpoints
    └── server.js               App setup, error handlers, DB connection
```

API endpoints (base URL `http://localhost:5000/api/applications`):

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/` | List applications (optional `?status=` and `?search=`) |
| POST | `/` | Create an application |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |

## Setup

### Prerequisites
- Node.js (LTS)
- A MongoDB Atlas cluster and connection string

### 1. Backend
```bash
cd server
npm install
```

Create `server/.env` (this file is git-ignored, so never commit it):
```
PORT=5000
MONGO_URI=your_mongodb_connection_string_with_database_name
```

### 2. Frontend
```bash
cd client
npm install
```

## Running the App

Open two terminals:

```bash
# Terminal 1
cd server
npm run dev
```

```bash
# Terminal 2
cd client
npm run dev
```

Then open http://localhost:5173.



## Code0 AI Development Experience

I used the Code0 VS Code extension (connected through OpenRouter) to review and explain parts of the project. Each activity is recorded in detail in [CODE0_LOG.md](./CODE0_LOG.md):

1. **Schema explanation:** asked Code0 to explain the validation in `Application.js`, and checked each rule against the file.
2. **Route review:** asked Code0 to review `applications.js` for error handling gaps. I verified its claims against `server.js` and `applications.js`, rejected the incorrect ones, and added an escaped regex for the search input.
3. **Frontend explanation:** asked Code0 how `useEffect` and `loadApps` work in `App.jsx`, and confirmed the answer matched the code.

The app itself was written by me, and I used Code0 for explanations and review rather than generating the code.

## Known Limitations

- No authentication; anyone who can reach the API can read and change data
- No automated tests yet
- No edit form for other fields (only status can be changed after creation)
- Dates are stored but not shown in the UI
- Runs locally only; not deployed
