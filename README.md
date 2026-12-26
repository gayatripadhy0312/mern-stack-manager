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

## AI Development Experience - CodeZero

CodeZero was used as an AI-assisted development tool
to understand the application, review REST APIs,
analyze database integration, and prepare test cases.

### Activity 1: Application Architecture Analysis

- Used CodeZero to analyze the MERN application
  architecture, frontend, backend, and database.
- Understood how React communicates with Express
  through REST APIs.
- Independently reviewed the project structure
  and source code.
- Outcome: Understood the complete application
  workflow and identified potential improvements.

### Activity 2: REST API Review and Testing

- Used CodeZero to review GET, POST, PUT, and
  DELETE API endpoints.
- Generated test cases for CRUD operations
  and error handling.
- Independently tested adding, viewing, completing,
  and deleting tasks through the application.
- Outcome: Verified the basic CRUD functionality.
  Additional API edge cases were identified
  for future testing.

### Activity 3: MongoDB Integration Verification

- Used CodeZero to analyze the MongoDB connection,
  Mongoose schema, and data persistence.
- Independently verified task creation, completion,
  and deletion using MongoDB Compass.
- Checked document IDs, completion status,
  and timestamps.
- Outcome: Verified that application operations
  were reflected in the MongoDB database.

## Responsible AI Usage

CodeZero was used for analysis, code understanding,
and testing guidance. AI suggestions were reviewed
and application functionality was independently
verified. No source files were modified by CodeZero
during these analysis activities.

## Future Enhancements

- User authentication
- Task priorities and categories
- Due date reminders
- Improved input validation
- Enhanced security and error handling
- Cloud deployment
