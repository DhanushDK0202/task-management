# MERN Task Management Application (White & Orange Theme)

This project is separated into standalone **Frontend** and **Backend** directories.

```
task-management-app/
├── frontend/             # Standalone React + Vite Client (Port 5173)
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── services/api.js
│       └── components/
└── backend/              # Standalone Node.js + Express REST API (Port 5000)
    ├── package.json
    ├── index.js
    ├── config/db.js
    ├── models/Task.js
    └── routes/taskRoutes.js
```

---

## 🎨 1. Frontend (`/frontend`)

- **Tech Stack**: React 19, Vite, Lucide Icons, Canvas Confetti.
- **Theme**: White & Orange (`#FF6B00` accents on `#FFFFFF` / `#F8FAFC` crisp cards).
- **Features**: Kanban Board, List View, Search & Filter Bar, Subtask Checklist Generator, Completion Meter.

### How to Run Frontend Standalone:
```bash
cd frontend
npm run dev
```
Access at: `http://localhost:5173`

---

## ⚙️ 2. Backend (`/backend`)

- **Tech Stack**: Node.js, Express, MongoDB / Mongoose, CORS, Dotenv.
- **API Endpoints**:
  - `GET /api/tasks` - List tasks (supports search, filter, sort)
  - `POST /api/tasks` - Create task with subtasks
  - `PUT /api/tasks/:id` - Full task update
  - `PATCH /api/tasks/:id/status` - Quick status update
  - `DELETE /api/tasks/:id` - Delete task
  - `GET /api/tasks/stats` - Analytics metrics

### How to Run Backend Standalone:
```bash
cd backend
npm run dev
```
Access API at: `http://localhost:5000/api/tasks`

---

## 🌐 Embedding in External Websites

### Option A: HTML IFrame Embed
```html
<iframe
  src="http://localhost:5173"
  width="100%"
  height="750px"
  style="border:none; border-radius:16px;"
></iframe>
```

### Option B: Direct Express REST API Fetch
```javascript
const response = await fetch('http://localhost:5000/api/tasks');
const tasks = await response.json();
```
