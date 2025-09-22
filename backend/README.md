## Backend (Express + Sequelize) with Auth
1. Masuk ke folder backend:
   ```
   cd backend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Copy .env.example ke .env dan isi kredensial MySQL & JWT_SECRET:
   ```
   cp .env.example .env
   ```
4. Jalankan server (development):
   ```
   npm run dev
   ```
Server akan berjalan di PORT yang ada di .env (default 3000).

## Endpoints penting
- POST /api/auth/register  -> register user (username,password,role)
- POST /api/auth/login     -> login, returns token
- Protected routes require Authorization: Bearer <token>
