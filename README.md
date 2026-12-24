# Campus Facility Complaint Management System

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application that enables students to submit complaints about campus facilities and allows administrators to track, search, filter, update, and resolve them through a modern SaaS-style dashboard.

## Live Application

- [Open the live CampusCare application](https://fsd3-mt2-1-a46l.onrender.com/)

---

## Features

- **Real-time Dashboard**: Displays dynamic counts for Total, Pending, In Progress, and Resolved complaints, category breakdowns, and recent complaints fetched from MongoDB.
- **Submit Complaint**: Validated complaint submission form for students with automatic `Pending` initial status.
- **All Complaints Management**: Searchable by roll number, filterable by category and status, with clear-filters support, details navigation, and deletion.
- **Complaint Details & Status Updates**: View full complaint metadata (`createdAt`, `updatedAt`, description, student details) and update resolution status (`Pending`, `In Progress`, `Resolved`).
- **Responsive UI**: Clean SaaS-inspired interface that adapts across desktop, tablet, and mobile screens.
- **Full Error Handling & Validation**: Client-side and server-side Mongoose validation, invalid ObjectId handling, and graceful API error states.

---

## Technology Stack

- **Frontend**: React.js, Vite, JavaScript, React Hooks, React Router DOM, CSS, Lucide React
- **Backend**: Node.js, Express.js, Mongoose, CORS, dotenv
- **Database**: MongoDB (`CampusComplaintDB` database, `complaints` collection)
- **Communication**: REST APIs via Fetch API

---

## Project Folder Structure

```text
fsd3-mt2/
│
├── frontend/
│   ├── public/
│   │   └── _redirects
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

---

## Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **MongoDB** (MongoDB Atlas cluster or local MongoDB instance)

---

## Installation & Setup

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` based on `backend/.env.example`:

```env
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
PORT=5000
CLIENT_URL=http://localhost:5173
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/` based on `frontend/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## MongoDB Configuration

1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) (or start a local `mongod` instance).
2. Create a database user and allow network access (e.g., `0.0.0.0/0` for development/Render).
3. Copy your connection string into `backend/.env` as `MONGO_URI`.
4. The backend automatically connects to the `CampusComplaintDB` database and uses the `complaints` collection.

---

## API Endpoint Documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Check backend and database connection status |
| `POST` | `/api/complaints` | Submit a new complaint (status defaults to `Pending`) |
| `GET` | `/api/complaints` | Fetch all complaints sorted newest first (supports `?search=`, `?category=`, `?status=`) |
| `GET` | `/api/complaints/:id` | Fetch a single complaint by MongoDB ObjectId |
| `PUT` | `/api/complaints/:id` | Update complaint fields and/or status (`Pending`, `In Progress`, `Resolved`) |
| `DELETE` | `/api/complaints/:id` | Delete a complaint by ID |
| `GET` | `/api/dashboard` | Fetch dynamic complaint counts (`total`, `pending`, `inProgress`, `resolved`), category counts, and recent complaints |

---

## Local Execution

Open two terminals from the project root:

**Terminal 1 — Start Backend:**

```bash
cd backend
npm run dev
```

**Terminal 2 — Start Frontend:**

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Render Deployment Instructions

### 1. Deploy Backend (Web Service on Render)

- **Root Directory**: `backend`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment Variables**:
  - `MONGO_URI`: Your MongoDB Atlas connection string
  - `PORT`: `5000` (or leave default, Render sets `PORT` automatically)
  - `CLIENT_URL`: Your deployed Render frontend URL (e.g. `https://your-frontend.onrender.com`)

### 2. Deploy Frontend (Static Site on Render)

- **Root Directory**: `frontend`
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`
- **Environment Variables**:
  - `VITE_API_URL`: Your deployed Render backend URL + `/api` (e.g. `https://your-backend.onrender.com/api`)
- **SPA Routing**: `frontend/public/_redirects` (`/* /index.html 200`) is already included so refreshing nested routes like `/complaints` works on Render.
