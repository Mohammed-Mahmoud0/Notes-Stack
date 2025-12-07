# Deployment Guide - NoteStack

## 🚀 Free Deployment Options

### Backend (Django) - Render.com

**Steps:**

1. **Push your code to GitHub** (if not already done)

2. **Go to [Render.com](https://render.com)** and sign up/login

3. **Create a New Web Service:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `Notes-Stack` repository
   - Configure:
     - **Name:** `notestack-backend` (or your choice)
     - **Region:** Choose closest to you
     - **Branch:** `main`
     - **Root Directory:** `Backend`
     - **Runtime:** `Python 3`
     - **Build Command:** `./build.sh`
     - **Start Command:** `gunicorn config.wsgi:application`
     - **Instance Type:** `Free`

4. **Add Environment Variables:**
   Click "Advanced" → "Add Environment Variable":
   ```
   DEBUG=False
   SECRET_KEY=<generate-a-random-secret-key>
   ALLOWED_HOSTS=<your-app-name>.onrender.com
   CORS_ALLOWED_ORIGINS=https://<your-frontend-url>.vercel.app
   DATABASE_URL=<will-be-auto-created>
   ```

5. **Add PostgreSQL Database:**
   - In Render dashboard, click "New +" → "PostgreSQL"
   - Name: `notestack-db`
   - Select Free tier
   - After creation, copy the "Internal Database URL"
   - Add it as `DATABASE_URL` environment variable in your web service

6. **Deploy:** Click "Create Web Service"

7. **Note your backend URL:** `https://<your-app-name>.onrender.com`

---

### Frontend (React + Vite) - Vercel

**Steps:**

1. **Update the API URL:**
   - In `Frontend/src/utils/api.js`, the app already uses `VITE_API_BASE_URL`
   - We'll set this in Vercel

2. **Go to [Vercel.com](https://vercel.com)** and sign up/login

3. **Import Project:**
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Select `Notes-Stack`

4. **Configure Build Settings:**
   - **Framework Preset:** Vite
   - **Root Directory:** `Frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

5. **Add Environment Variable:**
   - Go to "Environment Variables"
   - Add:
     ```
     VITE_API_BASE_URL=https://<your-backend-url>.onrender.com
     ```

6. **Deploy:** Click "Deploy"

7. **Your app will be live at:** `https://<your-app>.vercel.app`

8. **Update Backend CORS:**
   - Go back to Render
   - Update `CORS_ALLOWED_ORIGINS` with your Vercel URL
   - Example: `https://notestack.vercel.app`

---

## 🔄 Alternative: Railway (Backend + Database)

**Railway.app** (Great alternative to Render):

1. Go to [Railway.app](https://railway.app)
2. Create new project
3. Deploy from GitHub
4. Add PostgreSQL plugin
5. Set environment variables (same as above)
6. Railway auto-detects Django and handles deployment

---

## 🔄 Alternative: Netlify (Frontend)

Same as Vercel but on [Netlify.com](https://netlify.com):

1. Import from Git
2. Build settings:
   - Base directory: `Frontend`
   - Build command: `npm run build`
   - Publish directory: `Frontend/dist`
3. Add environment variable: `VITE_API_BASE_URL`

---

## 📝 Post-Deployment Checklist

### Backend:
- [ ] Database migrated successfully
- [ ] Admin panel accessible at `/admin`
- [ ] API endpoints working (`/api/notes/`, `/api/token/`, etc.)
- [ ] Create superuser: 
  ```bash
  # In Render shell or Railway
  python manage.py createsuperuser
  ```

### Frontend:
- [ ] Login page loads
- [ ] Can register new user
- [ ] Can create/delete notes
- [ ] All API calls working
- [ ] Icons and styles loading correctly

---

## 🐛 Troubleshooting

### Backend Issues:
- **500 Error:** Check Render logs
- **Database Error:** Verify DATABASE_URL is set
- **CORS Error:** Update CORS_ALLOWED_ORIGINS with frontend URL
- **Static files not loading:** Run `python manage.py collectstatic`

### Frontend Issues:
- **API not connecting:** Check VITE_API_BASE_URL
- **Build fails:** Ensure all dependencies in package.json
- **404 on routes:** Vercel/Netlify handle React routing automatically

---

## 💰 Free Tier Limits

**Render:**
- 750 hours/month (enough for 1 always-on app)
- 512 MB RAM
- Sleeps after 15 min of inactivity (wakes in ~30 seconds)

**Vercel:**
- Unlimited personal projects
- 100 GB bandwidth/month
- Fast global CDN

**Railway (Alternative):**
- $5 free credit/month
- No sleep on inactivity
- 500 hours execution time

---

## 🔐 Security Notes

1. **Never commit `.env` files**
2. **Generate strong SECRET_KEY** for production
3. **Set DEBUG=False** in production
4. **Use environment variables** for all secrets
5. **Enable HTTPS** (Render and Vercel provide this automatically)

---

## 📚 Useful Commands

```bash
# Backend - Test locally before deploying
python manage.py runserver

# Frontend - Test production build locally
npm run build
npm run preview

# Backend - Make build.sh executable (Linux/Mac)
chmod +x build.sh
```

---

## 🎉 You're Done!

Your NoteStack app should now be live and accessible to anyone with the URL!

**Backend:** `https://<your-app>.onrender.com`
**Frontend:** `https://<your-app>.vercel.app`
