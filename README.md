# N'Saha Radio 96.3 FM — Full-Stack MERN System

A production-hardened news and radio platform built with the MERN stack (MongoDB, Express, React, Node.js).

## 🚀 Features
- **Full CMS:** Manage posts, categories, tags, and media.
- **Authentication:** Secure JWT-based auth with access/refresh tokens and role-based access control (Admin, Editor, Author, Subscriber).
- **Newsletter System:** Subscriber management and email campaigns via SendGrid/Nodemailer.
- **Ad Management:** Track impressions and clicks for internal advertisements.
- **Analytics Dashboard:** Real-time stats on traffic, views, and engagement.
- **SEO Optimized:** Automated sitemaps, robots.txt, and Open Graph meta tags.
- **Image Optimization:** Automated WebP conversion and responsive scaling via Cloudinary.

## 🛠️ Installation

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account
- Cloudinary account
- SendGrid API Key (optional for emails)

### 1. Clone & Install
```bash
git clone <repo-url>
cd nsaha-radio
npm run install:all
```

### 2. Environment Setup
Create `server/.env`:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret
JWT_REFRESH_SECRET=your_refresh_secret
CLOUDINARY_CLOUD_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
EMAIL_FROM=verified_sender@email.com
SENDGRID_API_KEY=your_sg_key
CLIENT_URL=http://localhost:8080
ADMIN_SEED_EMAIL=admin@nsaharadio.com
ADMIN_SEED_PASSWORD=Password123!
```

Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed Database
```bash
npm run seed
```

### 4. Run Development
```bash
npm run dev
```
Frontend: http://localhost:8080
Backend: http://localhost:5000

## 📦 Production Deployment

### Backend
1. Build: `npm run build --prefix server`
2. Start: `node server/dist/server.js`

### Frontend
1. Build: `npm run build --prefix client`
2. Deploy the `client/dist` folder to Vercel/Netlify.
3. Ensure SPA routing is enabled (using the provided `_redirects` file).

## 🧪 Testing
- Backend tests: `npm test --prefix server`
- Frontend tests: `npm test --prefix client`
