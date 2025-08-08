Backend API for the Task Manager application with Express, MongoDB and JWT authentication.

-Node.js installed
-MongoDB installed and running locally (or MongoDB Atlas account)


-cd backend
-npm init -y
-npm install express mongoose cors dotenv

Rename .env.example to .env (already done)
Update MongoDB connection string in .env if needed

The server will start on port 5000 (or the port specified in your .env file)



API Endpoints
Authentication
POST /api/auth/register - Register a user

{
  "name": "nisam",
  "email": "nisam@example.com",
  "password": "password123"
}
POST /api/auth/login - Login a user

{
  "email": "nisam@example.com",
  "password": "password123"
}
GET /api/auth/me - Get logged in user (requires JWT token)

Tasks
GET /api/tasks - Get all tasks for logged in user
GET /api/tasks/:id - Get single task
POST /api/tasks - Create new task
{
  "title": "Complete project",
  "description": "Finish the task manager project",
  "priority": "high",
  "status": "in-progress",
  "dueDate": "2023-08-15"
}
PUT /api/tasks/:id - Update task
DELETE /api/tasks/:id - Delete task
GET /api/tasks/stats - Get task statistics by status




Authentication
The API uses JWT (JSON Web Tokens) for authentication. To access protected routes:

1-Login to receive a token
2-Include the token in the Authorization header:

Authorization: Bearer <token>