# Full-Stack Auth App (React + Express + MySQL)

This repository includes:
- `backend/` (Node.js + Express + MySQL2 + JWT, MVC architecture)
- `frontend/` (React + Vite + TailwindCSS + Axios)

## 1) Backend Setup

```bash
cd backend
npm install
```

Create and update `.env` in `backend/`:

```env
DB_HOST=mysql-3b350695-mallikarjunharsoor28.i.aivencloud.com
DB_PORT=26631
DB_USER=avnadmin
DB_PASSWORD=YOUR_AIVEN_PASSWORD
DB_NAME=defaultdb
JWT_SECRET=replace_with_long_random_secret
PORT=5000
DB_SSL_CA_PATH=./ca.pem
DB_SSL_REJECT_UNAUTHORIZED=true
```

Create table:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Run backend:

```bash
npm run dev
```

## 2) Aiven MySQL Secure SSL Connection

1. In Aiven console, open your MySQL service and download the CA certificate.
2. Save it as `backend/ca.pem`.
3. Ensure `DB_SSL_CA_PATH=./ca.pem` and `DB_SSL_REJECT_UNAUTHORIZED=true` in `.env`.
4. Backend uses MySQL2 SSL options from `backend/config/db.js`.

## 3) Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and calls backend at `http://localhost:5000/api`.

## 4) API Endpoints

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/dashboard` (requires `Authorization: Bearer <token>`)

## 5) Deployment (Basic)

### Backend
- Deploy `backend` on services like Render/Railway/Fly.io.
- Set environment variables from `.env` in provider settings.
- Upload `ca.pem` securely or inject CA content via secret file mechanism.

### Frontend
- Deploy `frontend` on Vercel/Netlify.
- If backend URL differs in production, update Axios base URL (`frontend/src/services/api.js`) or move it to `VITE_API_BASE_URL` env var.

## 6) Security Notes

- Do not commit real secrets in git.
- Use a strong `JWT_SECRET`.
- Rotate exposed DB password immediately if it was shared publicly.
- Keep CORS restricted to known frontend origins in production.
