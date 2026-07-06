# Essentials FastAPI Backend

Backend for the React Router social app.

## Setup

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Set the frontend env to:

```env
VITE_BACKEND_URL=http://127.0.0.1:8000
```

## API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh-token`
- `GET /api/posts`
- `POST /api/posts`
- `GET /api/posts/{post_id}`
- `GET /api/users`
- `GET /api/users/{user_id}`
