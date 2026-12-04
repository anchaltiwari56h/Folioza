# Folioza

**Build your professional portfolio. Showcase your work. Create your digital identity.**

Folioza is a portfolio-building platform that helps developers, students, designers, and other creators create and manage professional portfolios.

## Features

- User authentication and account management
- Create and manage multiple portfolios
- Customizable portfolio themes and layouts
- Add projects, skills, education, and experience
- Public portfolio pages
- Portfolio PDF export
- Explore public portfolios
- AI-powered portfolio assistance

## Tech Stack

### Frontend
- React
- Vite
- React Router
- CSS
- Three.js

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

### Additional Services
- Cloudinary
- Google Gemini API
- Nodemailer

## Project Structure

```text
portfolio-platform/
├── backend/
│   ├── src/
│   ├── server.js
│   └── package.json
├── public/
├── src/
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd portfolio-platform
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create the required environment configuration files for the backend and frontend.

Use the environment variable names expected by the application. Never commit actual credentials or secrets.

### 5. Run the backend

From the `backend` directory:

```bash
npm start
```

### 6. Run the frontend

Open another terminal in the project root:

```bash
npm run dev
```

## Development Commands

| Command | Description |
|---|---|
| `npm run dev` | Start frontend development server |
| `npm run build` | Create production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |
| `npm start` | Start backend (from backend directory) |

## Project Status

Folioza is under active development.

---

**Built with React, Node.js, and MongoDB.**
