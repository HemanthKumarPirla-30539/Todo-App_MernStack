# TaskFlow – Task Management System

## 1. Project Description

TaskFlow is a simple task management application developed using the MERN stack. It helps users create, view, update, delete and track their daily tasks.

## 2. Features

- Add new tasks with title and description.
- View all tasks.
- Edit existing tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Filter tasks by status.
- Store tasks permanently in MongoDB.
- Validate task input and handle API errors.

## 3. Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- CSS
- Vite

## 4. Project Architecture

TaskFlow/
client/ - React frontend
server/
config/ - Database connection
models/ - MongoDB models
routes/ - REST API routes
server.js - Backend entry point
README.md
.gitignore

## 5. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Community Server

### Clone the repository

(https://github.com/HemanthKumarPirla-30539/Todo-App_MernStack.git)

cd TaskFlow

### Backend setup

cd server

npm install

Create a .env file:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow

Start backend:

npm run dev

### Frontend setup

cd client

npm install

npm run dev

Open http://localhost:5173/

## 6. API Endpoints

| Method | Endpoint       | Description   |
| ------ | -------------- | ------------- |
| GET    | /api/tasks     | Get all tasks |
| POST   | /api/tasks     | Create a task |
| PUT    | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## 7. Screenshots

in Screenshots folder All application related outputs are inserted

## 8. Testing

The application was tested for:

- Creating tasks
- Retrieving tasks
- Updating tasks
- Deleting tasks
- Task status filtering
- Data persistence after refreshing the browser
- Invalid input handling

## 9. AI Development Experience – Code0

1.React Dashboard:Used Code0 to assist with the dashboard UI and verified it by running the React application.

2. Backend APIs:Used Code0 to assist with Express CRUD APIs and verified them using Talend API Tester.

3. MongoDB Integration: Used Code0 for Mongoose integration guidance and verified that tasks were saved and retrieved successfully.

## 10. Known Limitations

- No user authentication.
- Tasks are not separated by individual users.
- MongoDB runs locally in the current development setup.
