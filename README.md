# Linkora - URL Shortener

Linkora is a URL Shortener web application that I developed using React, Node.js, Express.js and MongoDB.

The main idea behind this project is to make long URLs shorter and easier to share. I also added some extra features like custom aliases, link expiration and click tracking.

## Features

- **Shorten URL:** Convert long URLs into short links.
- **Custom Alias:** Create a short link with your own preferred name.
- **Link Expiration:** Set an expiry date for a shortened URL.
- **Dashboard:** View all the created short links in one place.
- **Click Tracking:** Check how many times a short link has been clicked.
- **Search URLs:** Search for a particular link in the dashboard.
- **Copy Link:** Copy the shortened URL easily.
- **Analytics:** View details of a particular shortened URL.

## Technologies Used

**Frontend:**
- React.js
- JavaScript
- CSS
- Vite
- Axios
- React Router DOM

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Nanoid

## Project Structure

```text
Linkora/
│
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Analytics.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── .gitignore
```

## How to Run the Project

### Step 1: Clone the repository

```bash
git clone https://github.com/ashcreato/CodeAlpha_Linkora.git
cd CodeAlpha_Linkora
```

### Step 2: Start the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your MongoDB connection details:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Run the backend:

```bash
node server.js
```

### Step 3: Start the Frontend

Open another terminal and run:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in the terminal to use Linkora.

## What I Learned

While working on this project, I got to practice:

- Building frontend pages using React.
- Creating backend APIs using Node.js and Express.js.
- Connecting MongoDB with the backend.
- Sending requests from frontend to backend using Axios.
- Working with URL shortening and custom aliases.
- Managing URL data and tracking link clicks.
- Using Git and GitHub to manage and upload my project.

## Screenshots

### Home Page
![Linkora Home Page](screenshots/home.png)

### Dashboard
![Linkora Dashboard](screenshots/dashboard.png)

### Analytics
![Linkora Analytics](screenshots/analytics.png)

## About Me

**Aashi Verma**

- GitHub: https://github.com/ashcreato
- LinkedIn: https://www.linkedin.com/in/aashi-verma-cs/

