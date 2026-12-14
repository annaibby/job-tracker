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

I used the Code0 VS Code extension during development for:

1. **Schema design:** asked it to explain Mongoose validation rules for `Application.js`. Verified by testing the POST route with a missing company field (returned 400).
2. **Routes:** used it to draft the CRUD routes in `applications.js`. Read each handler and tested them with PowerShell requests.
3. **Debugging:** used it to diagnose the Vite "multiple default exports" error caused by a duplicate paste. Fixed by replacing the whole file.
4. **Filter feature:** used it to add query-based filtering. Verified by searching by company and by status.
5. **Frontend state:** used it to explain React `useEffect` and state updates. Verified by checking the list refreshes after add, update, and delete.


## Known Limitations

- No authentication; anyone who can reach the API can read and change data
- No automated tests yet
- No edit form for other fields (only status can be changed after creation)
- Dates are stored but not shown in the UI
- Runs locally only; not deployed
