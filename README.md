# NoteStack

A modern, full-stack note-taking app built with React (Vite) and Django REST Framework.

## Features
- User authentication (JWT)
- Create, and delete notes
- Responsive UI with Tailwind CSS
- RESTful API

---

## Tech Stack
- **Frontend:** React 19, Vite, Tailwind CSS, Axios
- **Backend:** Django 6, Django REST Framework, SimpleJWT, Gunicorn.
- **Database:** PostgreSQL (production), SQLite (development)

---

## Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/Mohammed-Mahmoud0/Notes-Stack.git
cd Notes-Stack
```

### 2. Backend Setup
```bash
cd Backend
python -m venv env
# Activate your environment
# Windows:
./env/Scripts/Activate.ps1
# Linux/Mac:
source env/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
- Access API: `http://localhost:8000/api/notes/`

### 3. Frontend Setup
```bash
cd ../Frontend
npm install
npm run dev
```
- Access app: `http://localhost:5173`

---



```bash
# Backend
python manage.py createsuperuser
python manage.py runserver
# Frontend
npm run build
npm run preview
```
---

## Links
[GitHub Repo](https://github.com/Mohammed-Mahmoud0/Notes-Stack)
---

## Author
Mohammed Mahmoud

---

