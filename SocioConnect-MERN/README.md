# SocioConnect – Social Media Web Application Using MERN Stack

**Submitted by:**
- Varun Pal (Roll No. 2415001754) — Frontend Developer (UI, Components, Redux)
- Satyesh Dwivedi (Roll No. 2415001442) — Project Leader, Testing & Presentation
- Nikhil Baghel (Roll No. 2415001026) — Backend Developer (System Design, REST API, Integration)

**Submitted to:**
- Dr. Praveen Mittal, Associate Professor, Department of CEA

---

## Features
- **JWT Authentication**: Secure registration (`/register`) and login (`/login`) with `bcryptjs` password hashing and Bearer JWT tokens.
- **Post Sharing**: Create posts with text captions (and optional image URLs) via `POST /api/posts`.
- **Feed & Explore**: View posts from followed users on the Following Feed (`GET /api/posts/feed`) and discover all community posts on Explore (`GET /api/posts/explore`).
- **Reactions & Comments**: Like/unlike posts (`PUT /api/posts/:id/like`), add comments (`POST /api/posts/:id/comments`), and delete your own posts/comments.
- **Follow Network & Suggested Users**: Follow/unfollow users (`PUT /api/users/:id/follow`), browse Suggested Users (`GET /api/users/suggested`), and search users (`GET /api/users/search`).
- **Profile Management**: View follower/following counts and lists, and update profile details (`PUT /api/users/profile`).

## Tech Stack
- **Frontend**: React.js, Material-UI (MUI), CSS3, React Router DOM, Redux Toolkit, Axios
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JSON Web Token (JWT)

## Setup & Running Locally

### 1. Install Dependencies
```bash
npm install
npm --prefix server install
npm --prefix client install
```

### 2. Configure Environment
Update `server/.env` if needed (defaults to `mongodb://127.0.0.1:27017/socioconnect` and port `5000`).

### 3. Ensure MongoDB is Running
Start your local MongoDB server on port `27017` (for example, `mongod --dbpath .mongodb-data`).

### 4. Run Both Frontend & Backend
```bash
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

### 5. Demo Accounts (Auto-seeded on first start)
- `nikhil@socioconnect.dev` / `password123`
- `varun@socioconnect.dev` / `password123`
- `satyesh@socioconnect.dev` / `password123`
