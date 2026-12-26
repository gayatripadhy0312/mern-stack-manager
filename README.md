# MERN Stack Task Manager

## Project Description

A full-stack Task Manager web application developed
using the MERN stack. It helps users organize and
manage their daily tasks efficiently.

## Features

- Add new tasks
- View all tasks
- Mark tasks as completed
- Delete tasks
- Store tasks permanently in MongoDB
- User-friendly interface
- Error handling

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Vite

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Development Tools
- Visual Studio Code
- MongoDB Compass

## Project Structure

mern-task-manager/
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
└── README.md

## How to Run the Project

Make sure Node.js and MongoDB are installed
and the MongoDB service is running.

### Start Backend

Open a terminal in the project folder.

```bash
cd backend
npm install
node server.js
```

### Start Frontend

Open another terminal in the project folder.

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in the browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | View tasks |
| POST | /api/tasks | Add task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Conclusion

This project demonstrates full-stack web development,
REST API integration, database connectivity and CRUD
operations using the MERN stack.