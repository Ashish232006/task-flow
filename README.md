## TaskFlow – Simple Task Management

TaskFlow is a minimal full-stack task management app built with:
- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Storage**: JSON file (no external DB)

### Project Structure

- **`client/`**: React + Vite frontend
- **`server/`**: Express backend with JSON file storage

### Prerequisites

- **Node.js** (version 18+ recommended)
- **npm** (comes with Node)

### Setup

From the project root (`TaskFlow`):

```bash
cd server
npm install

cd ../client
npm install
```

### Running the App Locally

In one terminal, start the backend (port `5000`):

```bash
cd server
npm run dev
```

In another terminal, start the frontend (port `5173` by default):

```bash
cd client
npm run dev
```

Then open the URL shown by Vite (typically `http://localhost:5173`) in your browser.

The frontend is configured to proxy API requests from `/api` to `http://localhost:5000`.

### API Overview

- **GET** `/api/tasks` – Get all tasks
- **POST** `/api/tasks` – Create a task  
  - Body: `{ "title": "Task title" }`
- **DELETE** `/api/tasks/:id` – Delete a task by ID

### JSON Storage

The backend stores tasks in `server/src/data/tasks.json`.  
This is a simple JSON file with an array of task objects like:

```json
[
  {
    "id": "1",
    "title": "Sample task",
    "createdAt": "2026-02-25T00:00:00.000Z"
  }
]
```

