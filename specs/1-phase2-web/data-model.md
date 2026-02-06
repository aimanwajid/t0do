# Data Model: Phase II (Frontend First) - Todo Full-Stack Web Application

## User Entity

- **id**: string (unique identifier)
- **email**: string (user's email address, unique)
- **name**: string (user's display name)
- **createdAt**: Date (timestamp of account creation)
- **updatedAt**: Date (timestamp of last update)

**Validation rules**:
- Email must be valid email format
- Email must be unique
- Name must be 1-50 characters
- All fields except updatedAt are required

## Task Entity

- **id**: string (unique identifier)
- **title**: string (task title, max 100 characters)
- **description**: string (optional task description, max 500 characters)
- **completed**: boolean (completion status)
- **dueDate**: Date (optional deadline)
- **createdAt**: Date (timestamp of task creation)
- **updatedAt**: Date (timestamp of last update)
- **userId**: string (foreign key to User.id)

**Validation rules**:
- Title must be 1-100 characters
- Description can be empty or 1-500 characters
- Completed defaults to false
- Due date can be null
- All fields except description and dueDate are required
- userId must reference an existing User

## State Transitions

### Task State Transitions
- Active → Completed (when user marks task as complete)
- Completed → Active (when user unmarks task completion)

### User Authentication States
- Unauthenticated → Authenticating (during login process)
- Authenticating → Authenticated (after successful login)
- Authenticating → Unauthenticated (after failed login)
- Authenticated → Unauthenticated (after logout or token expiration)