# Data Model: Task Management System

## Entity: Task

### Fields
- **id** (Integer)
  - Type: int
  - Constraints: Primary Key, Auto-increment
  - Description: Unique identifier for each task

- **user_id** (String)
  - Type: str
  - Constraints: Indexed, Required
  - Description: Identifier of the user who owns this task
  - Foreign Key Reference: User.id (conceptual)

- **title** (String)
  - Type: str
  - Constraints: Required, Max Length 200
  - Description: Brief title of the task

- **description** (Text)
  - Type: str (optional)
  - Constraints: Optional
  - Description: Detailed description of the task

- **completed** (Boolean)
  - Type: bool
  - Constraints: Required, Default False
  - Description: Flag indicating whether the task is completed

- **created_at** (DateTime)
  - Type: datetime
  - Constraints: Required, Auto-generated
  - Description: Timestamp when the task was created

- **updated_at** (DateTime)
  - Type: datetime
  - Constraints: Required, Auto-generated
  - Description: Timestamp when the task was last updated

### Relationships
- **Owner**: Each task belongs to a user (identified by user_id)
- **Access Control**: Users can only access tasks where user_id matches their authenticated ID

### Validation Rules
- title must be between 1 and 200 characters
- user_id must match the authenticated user's ID for access
- completed defaults to False when creating a new task
- created_at and updated_at are automatically set by the system

### Indexes
- Primary Key: id
- Secondary Index: user_id (for efficient querying by user)

## Entity: User (Conceptual)
- **user_id** (String): Unique identifier from JWT token
- Note: User entity is managed by Better Auth; we only store user_id in our tasks

## State Transitions
- **Creation**: When a task is created, completed=False, created_at and updated_at are set to current time
- **Update**: When a task is updated, updated_at is set to current time
- **Completion Toggle**: The completed flag can be toggled between True and False
- **Deletion**: Task is permanently removed from the system