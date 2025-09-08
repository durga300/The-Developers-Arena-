# Django Blog API (DRF)

Simple RESTful API for managing blog posts using Django REST Framework, with a minimal client UI.

## Quickstart (Windows PowerShell)

1) Create and activate virtualenv

```powershell
py -m venv venv
./venv/Scripts/Activate.ps1
```

2) Install dependencies

```powershell
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

If you don't have `requirements.txt`, install directly:

```powershell
python -m pip install django djangorestframework django-cors-headers
```

3) Run migrations

```powershell
python manage.py migrate
```

4) (Optional) Create admin superuser

```powershell
python manage.py createsuperuser
```

5) Run the dev server

```powershell
python manage.py runserver
```

Now open:
- Client UI: `http://127.0.0.1:8000/`
- API root (browsable): `http://127.0.0.1:8000/api/`
- Posts endpoint: `http://127.0.0.1:8000/api/posts/`
- Admin: `http://127.0.0.1:8000/admin/`

## API Endpoints

- `GET /api/posts/` — list posts
- `POST /api/posts/` — create post
- `GET /api/posts/{id}/` — retrieve post
- `PUT/PATCH /api/posts/{id}/` — update post
- `DELETE /api/posts/{id}/` — delete post

Request/response JSON fields:

```json
{
  "id": 1,
  "title": "My Post",
  "content": "Body...",
  "created_at": "2025-01-01T12:00:00Z",
  "updated_at": "2025-01-01T12:30:00Z"
}
```

## Project Structure

- `blog_api/settings.py` — settings (DRF, CORS, templates, static)
- `blog_api/urls.py` — routes (`/api/`, client `/`)
- `posts/models.py` — `Post` model
- `posts/serializers.py` — DRF serializer
- `posts/views.py` — DRF viewset
- `templates/index.html` — minimal client UI
- `static/styles.css` — styles for client UI

## CORS
CORS is open for local development (`CORS_ALLOW_ALL_ORIGINS=True`). Tighten for production.

## Notes
- Uses SQLite by default. Change `DATABASES` in `settings.py` for other DBs.
- Static files served by Django in dev only. Use proper static hosting in production.

