# Team Task Manager — Full-Stack Task Management System

A production-ready task management application with role-based access control, built with **FastAPI**, **React**, and **MySQL**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | FastAPI (Python 3.11) |
| Frontend | React 18 + Vite |
| Database | MySQL 8 |
| Auth | JWT (python-jose + bcrypt) |
| ORM | SQLAlchemy 2.0 |
| Validation | Pydantic v2 |
| Charts | Recharts |
| HTTP Client | Axios |

---

## Project Structure

```
team-task-manager/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── deps.py              # Auth dependencies & RBAC guards
│   │   │   └── routes/
│   │   │       ├── auth.py          # /signup, /login, /me
│   │   │       ├── users.py         # User management (admin)
│   │   │       ├── projects.py      # Project CRUD
│   │   │       ├── tasks.py         # Task CRUD with filters
│   │   │       ├── dashboard.py     # Stats & summaries
│   │   │       └── activity.py      # Activity log
│   │   ├── core/
│   │   │   ├── config.py            # App settings (pydantic-settings)
│   │   │   └── security.py          # JWT + bcrypt utilities
│   │   ├── db/
│   │   │   └── database.py          # SQLAlchemy engine & session
│   │   ├── models/
│   │   │   ├── user.py              # User model (id, name, email, role)
│   │   │   ├── project.py           # Project model
│   │   │   ├── task.py              # Task model (status, priority, due_date)
│   │   │   └── activity_log.py      # ActivityLog model
│   │   ├── schemas/
│   │   │   ├── auth.py              # Pydantic request/response schemas
│   │   │   ├── project.py
│   │   │   ├── task.py
│   │   │   ├── activity_log.py
│   │   │   └── dashboard.py
│   │   ├── services/
│   │   │   ├── auth_service.py      # Signup/login logic
│   │   │   ├── project_service.py   # Project business logic
│   │   │   ├── task_service.py      # Task business logic + RBAC
│   │   │   ├── dashboard_service.py # Aggregation queries
│   │   │   └── activity_service.py  # Log writer
│   │   └── main.py                  # FastAPI app + CORS + lifespan
│   ├── schema.sql                   # Raw SQL schema (optional)
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   ├── client.js            # Axios instance + interceptors
    │   │   ├── auth.js
    │   │   ├── projects.js
    │   │   ├── tasks.js
    │   │   └── index.js             # users, dashboard, activity
    │   ├── context/
    │   │   └── AuthContext.jsx      # Global auth state
    │   ├── hooks/
    │   │   ├── useFetch.js          # Generic data fetching hook
    │   │   └── usePagination.js
    │   ├── components/
    │   │   ├── auth/
    │   │   │   └── ProtectedRoute.jsx
    │   │   ├── layout/
    │   │   │   ├── Sidebar.jsx      # Navigation + role-aware menu
    │   │   │   └── AppLayout.jsx
    │   │   ├── common/
    │   │   │   ├── Badge.jsx        # Status/priority/role badges
    │   │   │   ├── Modal.jsx
    │   │   │   ├── ConfirmDialog.jsx
    │   │   │   ├── EmptyState.jsx
    │   │   │   ├── Pagination.jsx
    │   │   │   └── Spinner.jsx
    │   │   ├── projects/
    │   │   │   └── ProjectForm.jsx
    │   │   └── tasks/
    │   │       └── TaskForm.jsx
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── SignupPage.jsx
    │   │   ├── DashboardPage.jsx    # Charts + stats overview
    │   │   ├── ProjectsPage.jsx     # Project cards grid
    │   │   ├── TasksPage.jsx        # Table with filters + search
    │   │   ├── UsersPage.jsx        # Admin user management
    │   │   └── ActivityPage.jsx     # Timeline of actions
    │   ├── App.jsx                  # Router + routes
    │   ├── main.jsx
    │   └── index.css                # Design system / CSS variables
    ├── vite.config.js
    ├── package.json
    └── Dockerfile
```

---

## Quick Start

### Option A: Docker Compose (Recommended)

```bash
git clone <repo>
cd team-task-manager
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Option B: Manual Setup

#### 1. MySQL Database

```sql
CREATE DATABASE team_task_manager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### 2. Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your DB credentials and SECRET_KEY

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Tables are auto-created on first startup via SQLAlchemy.

#### 3. Frontend

```bash
cd frontend
cp .env.example .env
# VITE_API_URL=http://localhost:8000/api

npm install
npm run dev
```

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login, get JWT |
| GET | `/api/auth/me` | Current user info |

### Projects (Admin: full CRUD, Member: read)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | List (paginated) |
| POST | `/api/projects` | Create (admin) |
| PATCH | `/api/projects/{id}` | Update (admin) |
| DELETE | `/api/projects/{id}` | Delete (admin) |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | List with filters |
| POST | `/api/tasks` | Create |
| PATCH | `/api/tasks/{id}` | Update |
| DELETE | `/api/tasks/{id}` | Delete (admin) |

**Task filters:** `status`, `priority`, `assigned_to`, `project_id`, `due_before`, `due_after`, `search`, `page`, `page_size`

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/stats` | Overview counts |
| GET | `/api/dashboard/user-summaries` | Per-user task counts (admin) |
| GET | `/api/dashboard/project-summaries` | Per-project task counts |

### Users (Admin only)
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | `/api/users` | List all users |
| PATCH | `/api/users/{id}` | Update role/status |
| DELETE | `/api/users/{id}` | Delete user |
| GET | `/api/users/members` | All users (for assignment dropdown) |

### Activity
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/activity` | Logs (filter by project_id, user_id, task_id) |

---

## Role-Based Access Control

| Action | Admin | Member |
|--------|-------|--------|
| Create/edit/delete projects | ✅ | ❌ |
| View all tasks | ✅ | ❌ |
| View own tasks | ✅ | ✅ |
| Create tasks | ✅ | ✅ |
| Update any task | ✅ | ❌ |
| Update own tasks | ✅ | ✅ |
| Delete tasks | ✅ | ❌ |
| Assign tasks to others | ✅ | ❌ |
| Manage users | ✅ | ❌ |
| View dashboard | ✅ | ✅ (own data) |
| View activity log | ✅ | ✅ |

---

## Environment Variables

### Backend `.env`
```
DATABASE_URL=mysql+pymysql://root:password@localhost:3306/team_task_manager
SECRET_KEY=your-super-secret-key-min-32-chars
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
CORS_ORIGINS=["http://localhost:3000"]
```

### Frontend `.env`
```
VITE_API_URL=http://localhost:8000/api
```

---

## Database Schema

```
users           id, name, email, password(bcrypt), role, is_active, created_at
projects        id, name, description, created_by(FK→users), created_at
tasks           id, title, description, status, priority, due_date,
                project_id(FK→projects), assigned_to(FK→users), created_by(FK→users)
activity_logs   id, action, details, user_id, task_id, project_id, created_at
```

---

## Security Notes

- Passwords hashed with bcrypt (cost factor 12)
- JWT signed with HS256, configurable expiry
- All endpoints require valid JWT (except `/signup`, `/login`)
- RBAC enforced at service layer, not just route layer
- SQL injection prevented by SQLAlchemy ORM
- CORS restricted to configured origins

---

## API Documentation

FastAPI auto-generates interactive docs:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
