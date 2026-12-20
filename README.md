# Nexa – Login & Dashboard System

Nexa is a responsive full-stack login application built using React and Node.js. It allows users to log in with predefined credentials and access a personalized dashboard.

## Live Demo

- **Frontend:** https://nexa-login-system.vercel.app
- **Backend API:** https://nexa-login-system.onrender.com

## Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM

**Backend**
- Node.js
- Express.js
- CORS

**Deployment**
- Vercel – Frontend
- Render – Backend
- GitHub – Version Control

## Features

- Responsive login interface
- Email validation
- Password validation
- Login API integration
- Error handling and loading state
- Dashboard navigation after successful login
- Logout functionality

## Test Credentials

```text
Email: test@example.com
Password: test@123
```

## Project Structure

```text
Nexa/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## API Endpoint

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/login` | Authenticate user credentials |


