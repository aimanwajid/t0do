# API Contracts: Phase II (Frontend First) - Todo Full-Stack Web Application

## Authentication Endpoints

### POST /api/auth/register
Register a new user account

**Request Body**:
```json
{
  "email": "string",
  "password": "string",
  "name": "string"
}
```

**Response (201 Created)**:
```json
{
  "user": {
    "id": "string",
    "email": "string",
    "name": "string",
    "createdAt": "ISO 8601 date string"
  },
  "token": "JWT string"
}
```

**Response (400 Bad Request)**:
```json
{
  "error": "string"
}
```

### POST /api/auth/login
Authenticate a user

**Request Body**:
```json
{
  "email": "string",
  "password": "string"
}
```

**Response (200 OK)**:
```json
{
  "user": {
    "id": "string",
    "email": "string",
    "name": "string",
    "createdAt": "ISO 8601 date string"
  },
  "token": "JWT string"
}
```

**Response (401 Unauthorized)**:
```json
{
  "error": "Invalid credentials"
}
```

### POST /api/auth/logout
Logout the current user

**Headers**:
```
Authorization: Bearer <JWT_TOKEN>
```

**Response (200 OK)**:
```json
{
  "message": "Logged out successfully"
}
```

## Task Management Endpoints

### GET /api/tasks
Retrieve the authenticated user's tasks

**Headers**:
```
Authorization: Bearer <JWT_TOKEN>
```

**Response (200 OK)**:
```json
{
  "tasks": [
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "completed": "boolean",
      "dueDate": "ISO 8601 date string or null",
      "createdAt": "ISO 8601 date string",
      "updatedAt": "ISO 8601 date string",
      "userId": "string"
    }
  ]
}
```

**Response (401 Unauthorized)**:
```json
{
  "error": "Unauthorized"
}
```

### POST /api/tasks
Create a new task

**Headers**:
```
Authorization: Bearer <JWT_TOKEN>
```

**Request Body**:
```json
{
  "title": "string",
  "description": "string",
  "dueDate": "ISO 8601 date string or null"
}
```

**Response (201 Created)**:
```json
{
  "task": {
    "id": "string",
    "title": "string",
    "description": "string",
    "completed": "boolean",
    "dueDate": "ISO 8601 date string or null",
    "createdAt": "ISO 8601 date string",
    "updatedAt": "ISO 8601 date string",
    "userId": "string"
  }
}
```

**Response (400 Bad Request)**:
```json
{
  "error": "string"
}
```

**Response (401 Unauthorized)**:
```json
{
  "error": "Unauthorized"
}
```

### PUT /api/tasks/{id}
Update an existing task

**Headers**:
```
Authorization: Bearer <JWT_TOKEN>
```

**Request Body**:
```json
{
  "title": "string",
  "description": "string",
  "completed": "boolean",
  "dueDate": "ISO 8601 date string or null"
}
```

**Response (200 OK)**:
```json
{
  "task": {
    "id": "string",
    "title": "string",
    "description": "string",
    "completed": "boolean",
    "dueDate": "ISO 8601 date string or null",
    "createdAt": "ISO 8601 date string",
    "updatedAt": "ISO 8601 date string",
    "userId": "string"
  }
}
```

**Response (401 Unauthorized)**:
```json
{
  "error": "Unauthorized"
}
```

**Response (404 Not Found)**:
```json
{
  "error": "Task not found"
}
```

### DELETE /api/tasks/{id}
Delete a task

**Headers**:
```
Authorization: Bearer <JWT_TOKEN>
```

**Response (200 OK)**:
```json
{
  "message": "Task deleted successfully"
}
```

**Response (401 Unauthorized)**:
```json
{
  "error": "Unauthorized"
}
```

**Response (404 Not Found)**:
```json
{
  "error": "Task not found"
}
```