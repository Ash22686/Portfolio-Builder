# Portfolio Architect

A powerful web application that generates complete, customizable portfolio websites from your resume using AI (Google Gemini). Built with a **modern monorepo structure** for independent frontend (Vercel) and backend (Render) deployment.

---

## 📦 Project Structure

```
portfolio-builder/
├── frontend/                    # React SPA for Vercel deployment
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── services/            # API & AI services
│   │   ├── test/                # Sandbox testing utilities
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json             # Frontend dependencies only
│   ├── vite.config.ts           # Vite configuration
│   ├── tsconfig.json
│   ├── index.html
│   ├── .env.local               # Local dev environment
│   ├── .env.production          # Production environment
│   └── vercel.json              # Vercel deployment config
│
├── backend/                     # Express API for Render deployment
│   ├── server.ts                # Express server entry point
│   ├── routes/                  # API route handlers
│   ├── middleware/              # Express middleware (auth, etc.)
│   ├── models/                  # MongoDB schemas
│   ├── package.json             # Backend dependencies only
│   ├── tsconfig.json            # Backend TypeScript config
│   ├── .env.local               # Local dev environment
│   └── render.yaml              # Render deployment config
│
├── package.json                 # Root monorepo package.json
├── .gitignore
└── README.md
```

---

## 🛠 Tech Stack

### Frontend
- **Framework:** React 19 with TypeScript
- **Build Tool:** Vite 6.2
- **Styling:** Tailwind CSS 4.1
- **Animations:** Framer Motion
- **Code Highlighting:** Prism React Renderer
- **Deployment:** Vercel (SPA Hosting)

### Backend
- **Runtime:** Node.js 20+ (ES modules)
- **Server:** Express.js 4.21
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Authentication:** JWT + bcryptjs
- **Deployment:** Render (API Server)

### AI & Sandbox
- **AI Generation:** Google Gemini API
- **Sandbox Execution:** WebContainer API (Stackblitz)
- **Code Export:** jszip for project download

---

## 🚀 Local Development Setup

### Prerequisites
- Node.js v18+
- npm or yarn
- MongoDB Atlas account (optional for local testing)

### Installation

1. **Clone and navigate to project**
   ```bash
   git clone <repository-url>
   cd Portfolio-Builder
   ```

2. **Install dependencies for all packages**
   ```bash
   npm run install:all
   ```

3. **Setup Frontend Environment**
   ```bash
   # frontend/.env.local
   VITE_API_URL=http://localhost:5001
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Setup Backend Environment**
   ```bash
   # backend/.env.local
   PORT=5001
   MONGO_URI=mongodb://localhost:27017/portfolio-builder
   JWT_SECRET=your_jwt_secret_here
   CORS_ORIGIN=http://localhost:5173
   NODE_ENV=development
   ```

5. **Start both servers in separate terminals**
   
   **Terminal 1 - Backend:**
   ```bash
   cd backend
   npm run dev
   # Server runs on http://localhost:5001
   ```

   **Terminal 2 - Frontend:**
   ```bash
   cd frontend
   npm run dev
   # App runs on http://localhost:5173
   ```

6. **Access the application**
   - Open `http://localhost:5173` in your browser
   - Create an account to get started

---

## 🔐 Authentication Flow

```
User → Frontend (localStorage JWT) → Backend API (CORS)
                                      └─ MongoDB (user validation)
```

- **Sign Up:** Create account with email, password, name
- **Login:** Authenticate and receive JWT token
- **Token Storage:** JWT persisted in browser localStorage
- **API Calls:** JWT included in `Authorization: Bearer <token>` header
- **Logout:** Clear token from localStorage

---

## 📡 API Endpoints

All endpoints prefixed with `/api`:

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/signup` | ❌ | Create new user account |
| POST | `/auth/login` | ❌ | Authenticate user |
| GET | `/auth/me` | ✅ | Get current user profile |
| GET | `/health` | ❌ | Health check endpoint |

---

## 🚀 Deployment

### Frontend (Vercel)

1. **Connect repository to Vercel**
   ```bash
   vercel
   ```

2. **Configure build settings**
   - Build Command: `npm run build` (from `frontend/` directory)
   - Output Directory: `dist`
   - Root Directory: `frontend`

3. **Set environment variables in Vercel Dashboard**
   ```
   VITE_API_URL=https://portfolio-builder-api.onrender.com
   VITE_GEMINI_API_KEY=<your-gemini-key>
   ```

### Backend (Render)

1. **Create new Web Service on Render**
   - Connect GitHub repository

2. **Configure build and start commands**
   ```
   Build: npm run build
   Start: npm start
   ```

3. **Set environment variables**
   ```
   PORT=5001
   MONGO_URI=<MongoDB Atlas URI>
   JWT_SECRET=<secure-random-secret>
   CORS_ORIGIN=https://<your-vercel-domain>.vercel.app
   NODE_ENV=production
   ```

4. **Update Frontend**
   - Change `VITE_API_URL` in Vercel to Render backend URL

---

## 🧪 Testing

### Local Testing Checklist

- [ ] Both servers start without errors
- [ ] Frontend loads at `http://localhost:5173`
- [ ] Backend health check: `http://localhost:5001/api/health`
- [ ] Create account and log in
- [ ] Generate a portfolio
- [ ] View code in Code tab
- [ ] Preview live project (HTML or WebContainer)
- [ ] Download project as ZIP

### Browser Console
- Check for CORS errors
- Verify API calls in Network tab
- Inspect JWT token in localStorage

---

## 🔑 Environment Variables Checklist

### Frontend (`frontend/.env.local` and `frontend/.env.production`)
- `VITE_API_URL` - Backend API URL
- `VITE_GEMINI_API_KEY` - Google Gemini API key

### Backend (`backend/.env.local` and `.env` for production)
- `PORT` - Server port (default: 5001)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT signing
- `CORS_ORIGIN` - Allowed frontend domain
- `NODE_ENV` - Development or production

---

## 📝 Available Scripts

### Root Level
```bash
npm run install:all    # Install dependencies in all folders
npm run build          # Build both frontend and backend
npm run lint           # Run linters for both projects
```

### Frontend
```bash
cd frontend
npm run dev            # Start Vite dev server (port 5173)
npm run build          # Build for production
npm run preview        # Preview production build locally
npm run lint           # TypeScript type checking
```

### Backend
```bash
cd backend
npm run dev            # Start with tsx (auto-reload)
npm run build          # Compile TypeScript to dist/
npm run start          # Run compiled JavaScript
npm run lint           # TypeScript type checking
```

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| **CORS errors in frontend** | Ensure `CORS_ORIGIN` in backend matches frontend URL |
| **MongoDB connection failed** | Check `MONGO_URI` validity and network access in Atlas |
| **Port 5001 already in use** | Change `PORT` in `backend/.env.local` |
| **API calls return 401** | Verify JWT token in localStorage and `Authorization` header |
| **WebContainer fails to boot** | Clear browser cache, ensure valid `package.json` in generated project |
| **Gemini API errors** | Verify `VITE_GEMINI_API_KEY` and API quota in Google Cloud Console |

---

## 📄 License

MIT License - Feel free to use for personal and commercial projects.

## 🤝 Contributing

Contributions welcome! Please open issues and submit pull requests.

---

## 📚 Additional Resources

- [Vercel Deployment Guide](./DEPLOYMENT.md#vercel)
- [Render Deployment Guide](./DEPLOYMENT.md#render)
- MongoDB Atlas: https://www.mongodb.com/atlas
- Google Gemini API: https://ai.google.dev
- WebContainer: https://webcontainers.io

