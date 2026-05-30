# Elite Fitness Gym — Full-Stack Website

Welcome to the **Elite Fitness Gym** website! This is a modern, responsive, full-stack application featuring a beautiful React landing page integrated with a lightweight Node.js/Express.js backend and local JSON data persistence.

---

## 📂 Project Structure

```text
FUTURE_FS_03/
├── server/                     # Backend API (Node.js/Express)
│   ├── data/
│   │   └── inquiries.json      # Local JSON Database
│   ├── controllers/
│   │   └── inquiryController.js# API Endpoint Logic
│   ├── routes/
│   │   └── inquiryRoutes.js    # Express Routing
│   ├── server.js               # Express Server Entry Point
│   └── .env                    # Backend Environment Variables
│
├── src/                        # Frontend UI (React + Tailwind CSS)
│   ├── components/
│   │   ├── Contact.jsx         # Contact Form with API submission
│   │   └── ... (other pages)
│   └── main.jsx
│
├── .env                        # Frontend Environment Variables
└── package.json
```

---

## 🚀 How to Run Locally

Follow these quick steps to get the frontend and backend running on your machine.

### 1. Start the Backend Server

1. Open your terminal and go to the `server/` directory:
   ```bash
   cd server
   ```
2. Install the server dependencies:
   ```bash
   npm install
   ```
3. Start the Express server:
   ```bash
   npm start
   ```
   *You should see a message saying: `Server running on port 5000`.*

---

### 2. Start the Frontend Website

1. Open a **new** terminal window at the project root directory.
2. Install the website dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the local link shown (usually `http://localhost:5173`).

---

## ⚡ API Endpoints

The backend server runs locally at `http://localhost:5000` and offers these endpoints:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/health` | Simple server health check |
| **POST** | `/api/inquiries` | Submit a new contact form message |
| **GET** | `/api/inquiries` | Fetch all submitted inquiries (newest first) |

---

## 📝 Contact Form Data Schema

When a user submits a contact form message, it is persisted inside `server/data/inquiries.json` with the following attributes:

```json
{
  "id": "mpsp1gabptacu",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+1 555-0199",
  "program": "Personal Training",
  "message": "I'd love to sign up for a personal training trial!",
  "createdAt": "2026-05-30T18:37:59.603Z"
}
```

---

## ☁️ Quick Deployment Guide

* **Frontend (Vercel)**: Connect your repository to Vercel. Set the environment variable `VITE_API_URL` to point to your deployed backend's URL (e.g., `https://your-backend.onrender.com/api`).
* **Backend (Render)**: Deploy the `server/` subdirectory as a **Web Service** on Render. Use `npm install` for the Build command and `npm start` for the Start command. Set the `PORT` environment variable to `10000`.
