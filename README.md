# 📝 NoteStack

A modern, full-stack note-taking application built with React and Django.

![NoteStack](https://img.shields.io/badge/Status-Live-success)
![React](https://img.shields.io/badge/React-19.2.0-blue)
![Django](https://img.shields.io/badge/Django-6.0-green)
![Tailwind](https://img.shields.io/badge/Tailwind-4.x-38bdf8)

## ✨ Features

- 🔐 **User Authentication** - Secure JWT-based authentication
- 📝 **Create & Manage Notes** - Easy note creation, editing, and deletion
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- 👁️ **Password Visibility Toggle** - User-friendly password input
- 🌐 **RESTful API** - Clean Django REST Framework backend
- ⚡ **Fast & Responsive** - Built with React + Vite for optimal performance

## 🚀 Tech Stack

### Frontend
- React 19.2.0
- Vite 7.2.4
- Tailwind CSS 4.x
- React Router DOM
- Axios
- Font Awesome Icons

### Backend
- Django 6.0
- Django REST Framework
- Simple JWT Authentication
- PostgreSQL (Production)
- SQLite (Development)

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- Python 3.11+
- Git

### Backend Setup

```bash
cd Backend

# Create virtual environment
python -m venv env
source env/bin/activate  # On Windows: env\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Run migrations
python manage.py migrate

# Create superuser (optional)
python manage.py createsuperuser

# Run development server
python manage.py runserver
```

Backend will run on `http://localhost:8000`

### Frontend Setup

```bash
cd Frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend will run on `http://localhost:5173`

## 🌐 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

**Quick Deploy:**
- **Backend:** [Render.com](https://render.com) (Free)
- **Frontend:** [Vercel.com](https://vercel.com) (Free)

## 📁 Project Structure

```
NoteStack/
├── Backend/
│   ├── config/          # Django settings
│   ├── notes/           # Notes app
│   ├── manage.py
│   ├── requirements.txt
│   └── Procfile
│
└── Frontend/
    ├── src/
    │   ├── features/    # Feature-based components
    │   │   ├── auth/   # Login, Register, ProtectedRoute
    │   │   └── notes/  # Home, Note components
    │   ├── utils/      # API, constants
    │   ├── App.jsx
    │   └── main.jsx
    ├── public/
    └── package.json
```

## 🔑 Environment Variables

### Backend (.env)
```env
DEBUG=True
SECRET_KEY=your-secret-key
DATABASE_URL=your-database-url
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:8000
```

## 🛠️ API Endpoints

### Authentication
- `POST /api/user/register/` - Register new user
- `POST /api/token/` - Login (get JWT tokens)
- `POST /api/token/refresh/` - Refresh access token

### Notes
- `GET /api/notes/` - Get all user notes
- `POST /api/notes/` - Create new note
- `DELETE /api/notes/delete/{id}/` - Delete note

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Mohammed Mahmoud**

- GitHub: [@Mohammed-Mahmoud0](https://github.com/Mohammed-Mahmoud0)
- Repository: [Notes-Stack](https://github.com/Mohammed-Mahmoud0/Notes-Stack)

## 🙏 Acknowledgments

- React & Vite teams for amazing tools
- Django & DRF for robust backend framework
- Tailwind CSS for beautiful styling
- Font Awesome for icons

---

Made with ❤️ by Mohammed Mahmoud
