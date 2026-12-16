# 🌐 SocioConnect – Social Media Web Application

SocioConnect is a full-stack social media web application developed using the **MERN Stack** and **REST APIs**. The platform allows users to create accounts, share posts, interact with other users, manage their profiles, and build social connections.

This project was developed as part of the **JOVAC Mini Project at GLA University**.

## 🚀 Features

- User Registration and Login
- JWT-Based Authentication
- Create and Share Posts
- Image Upload and Post Captions
- Like and Unlike Posts
- Follow and Unfollow Users
- Suggested Users
- Personalized News Feed
- View Followers and Following
- View and Edit User Profiles
- Responsive User Interface

## 🛠️ Technology Stack

### Frontend

- React.js
- Material UI
- Mantine UI
- CSS
- React Router DOM
- Redux

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs
- JWT Authentication

### Development Tools

- Visual Studio Code
- Git and GitHub
- npm
- MongoDB Atlas

## 🏗️ System Architecture

The application follows a client-server architecture:

**React Frontend → Express REST APIs → MongoDB Database**

The frontend communicates with the backend through REST APIs. The backend handles authentication, business logic, user management, and database operations.

## 📂 Project Structure

- **client/** – React frontend application
- **Server/** – Node.js and Express backend
- **README.md** – Project documentation
- **.gitignore** – Git ignored files configuration

## ⚙️ Prerequisites

Before running the application, ensure that the following are installed:

- Node.js and npm
- Git
- Visual Studio Code
- MongoDB or MongoDB Atlas account

## 💻 Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/varun2spark/JOVAC_Projects.git
cd JOVAC_Projects
```

Navigate to the application directory if the project is inside a subfolder.

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd Server
```

Install the required dependencies:

```bash
npm install
```

Create a `.env` file inside the `Server` directory and configure the following environment variables:

```env
PORT=4000
MONGO_DB=your_mongodb_connection_string
JWT_KEY=your_secure_random_secret_key
```

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Start the backend server:

```bash
npm start
```

The backend will run at:

http://localhost:4000

### 3. Frontend Setup

Open a new terminal from the application root directory:

```bash
cd client
```

Install the required dependencies:

```bash
npm install
```

Create a `.env` file inside the `client` directory:

```env
REACT_APP_PUBLIC_FOLDER=http://localhost:4000/images/
```

Start the frontend application:

```bash
npm start
```

The frontend will run at:

http://localhost:3000

**Note:** Both frontend and backend servers must be running simultaneously.

## 🔐 Security

- JWT-based user authentication
- Environment variables for sensitive credentials
- Server-side authentication and authorization
- Password hashing
- Secure database configuration

Never commit `.env` files, database credentials, or JWT secret keys to GitHub.

## 👥 Project Team

| Team Member | Role |
|---|---|
| Varun Pal | Frontend Developer |
| Nikhil Baghel | Backend Developer |
| Satyesh Dwivedi | Project Leader, Testing and Presentation |

## 🎓 Academic Information

- **University:** GLA University
- **Project Type:** JOVAC Mini Project
- **Project Name:** SocioConnect
- **Domain:** Full Stack Web Development
- **Technology:** MERN Stack

## 🔮 Future Enhancements

- Real-time messaging
- Real-time notifications
- Comment system
- Dark mode
- Video sharing
- Advanced user search
- Cloud-based image storage
- Production deployment

## 🙏 Acknowledgements

This project was developed for educational purposes as part of the JOVAC program at GLA University.

The project builds upon the original open-source social media application by [Faizan2911](https://github.com/Faizan2911/Social-Media-Web-App-Mern-Stack-), with further configuration and development by our team.

---

**SocioConnect — Connect, Share and Interact.**