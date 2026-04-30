# Deployment Guide

This guide covers deploying Portfolio Architect to Vercel (Frontend) and Render (Backend).

---

## Table of Contents
1. [Vercel Frontend Deployment](#vercel-frontend-deployment)
2. [Render Backend Deployment](#render-backend-deployment)
3. [Environment Variables Setup](#environment-variables-setup)
4. [Post-Deployment Testing](#post-deployment-testing)
5. [Troubleshooting](#troubleshooting)

---

## Vercel Frontend Deployment

### Step 1: Prepare Repository

1. Ensure all frontend code is committed:
   ```bash
   cd frontend
   git add .
   git commit -m "Prepare frontend for Vercel deployment"
   cd ..
   ```

2. Verify `frontend/vercel.json` exists with correct config:
   ```json
   {
     "buildCommand": "npm run build",
     "outputDirectory": "dist",
     "framework": "vite"
   }
   ```

### Step 2: Connect to Vercel

1. **Via Vercel Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New..." → "Project"
   - Select your GitHub repository

2. **Or via CLI**
   ```bash
   cd frontend
   vercel --prod
   ```

### Step 3: Configure Build Settings

1. **Root Directory:** `frontend`
2. **Build Command:** `npm run build`
3. **Output Directory:** `dist`
4. **Install Command:** `npm install`

### Step 4: Set Environment Variables

In Vercel Dashboard → Project Settings → Environment Variables:

```
VITE_API_URL = https://portfolio-builder-api.onrender.com
VITE_GEMINI_API_KEY = your_google_gemini_api_key
```

**How to get Gemini API Key:**
1. Go to [Google AI Studio](https://ai.google.dev)
2. Click "Get API Key"
3. Create new API key
4. Copy and paste into Vercel

### Step 5: Deploy

- Vercel will automatically deploy on push to main branch
- Or manually click "Deploy" in Vercel Dashboard

### Step 6: Verify Deployment

- Check deployment URL (e.g., `https://portfolio-builder-xyz.vercel.app`)
- Frontend should load successfully
- **Do not test login yet** - backend must be deployed first

---

## Render Backend Deployment

### Step 1: Create MongoDB Atlas Database

1. **Go to [MongoDB Atlas](https://www.mongodb.com/atlas)**
2. **Create Free Cluster**
   - Choose cloud provider (AWS recommended)
   - Select region closest to you
   - Create cluster (takes 2-3 minutes)

3. **Create Database User**
   - Go to Database Access → Add New User
   - Username: `portfolio_user` (or your choice)
   - Password: Generate secure password (save it!)
   - Roles: `readWriteAnyDatabase`

4. **Allow Network Access**
   - Go to Network Access
   - Click "Add IP Address"
   - Select "Allow Access from Anywhere" (for dev) or add Render IPs
   - Click Confirm

5. **Get Connection String**
   - Click "Connect" on cluster
   - Choose "Connect your application"
   - Copy connection string format:
   ```
   mongodb+srv://portfolio_user:PASSWORD@cluster.mongodb.net/portfolio-builder?retryWrites=true&w=majority
   ```
   - Replace `PASSWORD` with actual password

### Step 2: Prepare Repository

1. Ensure all backend code is committed:
   ```bash
   cd backend
   git add .
   git commit -m "Prepare backend for Render deployment"
   cd ..
   ```

2. Verify `backend/render.yaml` exists with correct config

### Step 3: Connect to Render

1. **Go to [Render Dashboard](https://dashboard.render.com)**
2. **Create New Web Service**
   - Connect GitHub account
   - Select your repository
   - Select branch: `main`

3. **Configure Service**
   - **Name:** `portfolio-builder-api`
   - **Runtime:** `Node`
   - **Root Directory:** `backend`
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
   - **Plan:** Free (or paid if you prefer)

### Step 4: Set Environment Variables

In Render Dashboard → Service Settings → Environment:

```
PORT=5001
MONGO_URI=mongodb+srv://portfolio_user:PASSWORD@cluster.mongodb.net/portfolio-builder?retryWrites=true&w=majority
JWT_SECRET=your_long_random_secret_string_here
CORS_ORIGIN=https://portfolio-builder-xyz.vercel.app
NODE_ENV=production
```

**Generate JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Step 5: Deploy

- Render will automatically deploy on push to main
- Or manually trigger deploy in Render Dashboard
- Initial deployment takes 3-5 minutes

### Step 6: Verify Deployment

1. Check backend URL (e.g., `https://portfolio-builder-api.onrender.com`)
2. Test health endpoint:
   ```
   https://portfolio-builder-api.onrender.com/api/health
   ```
   Should return: `{"status": "ok", "timestamp": "..."}`

---

## Environment Variables Setup

### Summary Checklist

#### Frontend (Vercel)
- [ ] `VITE_API_URL` = Backend URL from Render
- [ ] `VITE_GEMINI_API_KEY` = Google Gemini API key

#### Backend (Render)
- [ ] `MONGO_URI` = MongoDB Atlas connection string
- [ ] `JWT_SECRET` = Random 32+ character string
- [ ] `CORS_ORIGIN` = Vercel frontend URL
- [ ] `NODE_ENV` = `production`
- [ ] `PORT` = `5001`

### Generating Secure Secrets

```bash
# Generate JWT_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Or use online generator
# https://randomkeygen.com/
```

---

## Post-Deployment Testing

### Test 1: Health Check
```bash
curl https://portfolio-builder-api.onrender.com/api/health
```
Expected: `{"status":"ok"}`

### Test 2: Create Account
1. Open frontend URL
2. Click "Sign Up"
3. Enter email, password, name
4. Should create account without errors

### Test 3: Login
1. Click "Sign In"
2. Use same credentials
3. Should authenticate and show portfolio form

### Test 4: Generate Portfolio
1. Fill in resume text (or use sample)
2. Select tech stack
3. Click "Generate My Portfolio"
4. View code and live preview

### Test 5: Download Project
1. Click "Download ZIP"
2. Extract and verify files

---

## Troubleshooting

### Frontend Issues

**"Cannot POST /api/auth/signup"**
- [ ] Verify `VITE_API_URL` in Vercel environment variables
- [ ] Verify backend URL is accessible
- [ ] Check browser Network tab for CORS errors

**"Blank page or 404"**
- [ ] Verify Vercel deployment completed
- [ ] Check build logs in Vercel Dashboard
- [ ] Verify `vercel.json` has correct config

**"API calls failing"**
- [ ] Open browser DevTools → Network
- [ ] Check request URL matches backend
- [ ] Verify `CORS_ORIGIN` in backend includes frontend URL

### Backend Issues

**"MongoDB connection failed"**
- [ ] Verify `MONGO_URI` in Render environment
- [ ] Check MongoDB Atlas network access includes Render IPs
- [ ] Test connection string locally first
- [ ] Verify credentials in connection string

**"CORS errors"**
- [ ] Update `CORS_ORIGIN` to match Vercel URL exactly
- [ ] Restart Render service after changing env variables
- [ ] Check backend is responding to OPTIONS requests

**"Cannot find module"**
- [ ] Verify `npm run build` succeeds locally
- [ ] Check Render build logs
- [ ] Ensure all dependencies listed in `backend/package.json`

**"Port 5001 already in use"**
- [ ] Render manages port automatically
- [ ] Check `PORT` environment variable is not conflicting

### Common Solutions

1. **Clear caches**
   - Vercel: Redeploy from dashboard
   - Render: Restart Web Service
   - Browser: Clear cookies and localStorage

2. **Rebuild and redeploy**
   ```bash
   # Frontend
   cd frontend && npm run build && npm run preview
   
   # Backend
   cd backend && npm run build && npm start
   ```

3. **Verify environment variables**
   - Frontend: Check Vercel Dashboard
   - Backend: Check Render Dashboard
   - Ensure no extra spaces or quotes

4. **Check logs**
   - Vercel: Deployments → Logs
   - Render: Service → Logs
   - Browser: DevTools → Console

---

## Monitoring & Maintenance

### Uptime Monitoring
- Render includes uptime monitoring
- Set up alerts in Render Dashboard
- Monitor `/api/health` endpoint

### Database Maintenance
- MongoDB Atlas free tier has 512MB storage limit
- Monitor usage in Atlas Dashboard
- Clean up test data regularly

### Cost Optimization
- Vercel: Free tier covers most use cases
- Render: Free tier sleeps after 15 min inactivity
- Upgrade to paid for production reliability

---

## Rolling Back Deployment

### Vercel
1. Go to Deployments
2. Find previous successful deployment
3. Click "Promote to Production"

### Render
1. Go to Service → Events
2. Find previous successful deploy
3. Click "Redeploy" on that version

---

## Next Steps

- [ ] Test all features in production
- [ ] Share URL with others
- [ ] Collect feedback
- [ ] Monitor logs regularly
- [ ] Plan scaling if needed

