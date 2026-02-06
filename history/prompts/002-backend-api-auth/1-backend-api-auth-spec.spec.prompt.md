---
id: 1
title: backend-api-auth-spec
stage: spec
date: 2026-02-06
surface: agent
model: Qwen
feature: backend-api-auth
branch: 002-backend-api-auth
user: user
command: sp.specify
labels: [specification,backend,jwt,authentication,tasks]
links:
  spec: ../specs/002-backend-api-auth/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - ../specs/002-backend-api-auth/spec.md
  - ../specs/002-backend-api-auth/checklists/requirements.md
  - ../history/prompts/002-backend-api-auth/
tests:
---

## Prompt

sp.specify Project: hackathon-todo (Phase II – Backend) Context: This is a Spec-Kit driven monorepo. Backend code lives in `/backend`. Follow all rules defined in: - /CLAUDE.md - /backend/CLAUDE.md - @specs/overview.md - @specs/features/task-crud.md - @specs/features/authentication.md - @specs/api/rest-endpoints.md - @specs/database/schema.md Goal: Implement a complete FastAPI backend with JWT-based authentication (Better Auth compatible), task CRUD operations, and Neon PostgreSQL persistence. The backend must integrate cleanly with a Next.js frontend. Tech Stack (MANDATORY): - Python 3.11+ - FastAPI - SQLModel - PostgreSQL (Neon Serverless) - PyJWT (or equivalent) for JWT verification Environment Variables: - BETTER_AUTH_SECRET → shared JWT signing secret - DATABASE_URL → Neon PostgreSQL connection string Do NOT hardcode secrets. -------------------------------------------------- Backend Responsibilities -------------------------------------------------- 1. Application Setup - Create FastAPI app in `main.py` - Enable CORS for frontend usage - Load environment variables - Auto-create database tables on startup 2. Database Layer - Use SQLModel - Create models in `models.py`: - Task model: - id (int, primary key) - user_id (string, indexed) - title (string, required, max 200) - description (text, optional) - completed (boolean, default false) - created_at (timestamp) - updated_at (timestamp) - Create database engine in `db.py` - Use dependency-injected sessions 3. Authentication (CRITICAL) - Implement JWT verification dependency: - Read `Authorization: Bearer <token>` header - Verify signature using BETTER_AUTH_SECRET - Decode token payload - Extract authenticated user id - Reject invalid or missing token with HTTP 401 - Enforce security rule: - `{user_id}` in URL MUST match authenticated user id - If mismatch → HTTP 403 Forbidden 4. API Routes All routes must live under `/api/` Implement the following endpoints: GET /api/{user_id}/tasks POST /api/{user_id}/tasks GET /api/{user_id}/tasks/{id} PUT /api/{user_id}/tasks/{id} DELETE /api/{user_id}/tasks/{id} PATCH /api/{user_id}/tasks/{id}/complete Rules: - All endpoints require valid JWT - All DB queries must be filtered by `user_id` - Users must never access another user's tasks - Return JSON responses only 5. Business Logic - Create task → title required - Update task → partial updates allowed - Toggle completion → flips boolean - Delete task → permanent delete - Return 404 if task does not belong to user 6. Error Handling - 401 → missing/invalid JWT - 403 → user_id mismatch - 404 → task not found - 422 → validation errors 7. Code Quality - Follow FastAPI + SQLModel best practices - Use Pydantic schemas for request/response - Keep routes modular (`routes/tasks.py`) - Add docstrings where useful -------------------------------------------------- Deliverables -------------------------------------------------- - Fully working FastAPI backend - Database models + migrations via SQLModel - JWT-secured REST API - Ready for frontend integration - No mock logic - No placeholder code End Result: Running `uvicorn main:app --reload` should start a production-ready backend that works with a Next.js frontend authenticated via Better Auth JWT tokens.

## Response snapshot

# Feature Specification: Backend API with Authentication and Task Management

**Feature Branch**: `002-backend-api-auth`
**Created**: 2026-02-06
**Status**: Draft
**Input**: User description: "Project: hackathon-todo (Phase II – Backend) Context: This is a Spec-Kit driven monorepo. Backend code lives in `/backend`. Follow all rules defined in: - /CLAUDE.md - /backend/CLAUDE.md - @specs/overview.md - @specs/features/task-crud.md - @specs/features/authentication.md - @specs/api/rest-endpoints.md - @specs/database/schema.md Goal: Implement a complete FastAPI backend with JWT-based authentication (Better Auth compatible), task CRUD operations, and Neon PostgreSQL persistence. The backend must integrate cleanly with a Next.js frontend. Tech Stack (MANDATORY): - Python 3.11+ - FastAPI - SQLModel - PostgreSQL (Neon Serverless) - PyJWT (or equivalent) for JWT verification Environment Variables: - BETTER_AUTH_SECRET → shared JWT signing secret - DATABASE_URL → Neon PostgreSQL connection string Do NOT hardcode secrets. -------------------------------------------------- Backend Responsibilities -------------------------------------------------- 1. Application Setup - Create FastAPI app in `main.py` - Enable CORS for frontend usage - Load environment variables - Auto-create database tables on startup 2. Database Layer - Use SQLModel - Create models in `models.py`: - Task model: - id (int, primary key) - user_id (string, indexed) - title (string, required, max 200) - description (text, optional) - completed (boolean, default false) - created_at (timestamp) - updated_at (timestamp) - Create database engine in `db.py` - Use dependency-injected sessions 3. Authentication (CRITICAL) - Implement JWT verification dependency: - Read `Authorization: Bearer <token>` header - Verify signature using BETTER_AUTH_SECRET - Decode token payload - Extract authenticated user id - Reject invalid or missing token with HTTP 401 - Enforce security rule: - `{user_id}` in URL MUST match authenticated user id - If mismatch → HTTP 403 Forbidden 4. API Routes All routes must live under `/api/` Implement the following endpoints: GET /api/{user_id}/tasks POST /api/{user_id}/tasks GET /api/{user_id}/tasks/{id} PUT /api/{user_id}/tasks/{id} DELETE /api/{user_id}/tasks/{id} PATCH /api/{user_id}/tasks/{id}/complete Rules: - All endpoints require valid JWT - All DB queries must be filtered by `user_id` - Users must never access another user's tasks - Return JSON responses only 5. Business Logic - Create task → title required - Update task → partial updates allowed - Toggle completion → flips boolean - Delete task → permanent delete - Return 404 if task does not belong to user 6. Error Handling - 401 → missing/invalid JWT - 403 → user_id mismatch - 404 → task not found - 422 → validation errors 7. Code Quality - Follow FastAPI + SQLModel best practices - Use Pydantic schemas for request/response - Keep routes modular (`routes/tasks.py`) - Add docstrings where useful -------------------------------------------------- Deliverables -------------------------------------------------- - Fully working FastAPI backend - Database models + migrations via SQLModel - JWT-secured REST API - Ready for frontend integration - No mock logic - No placeholder code End Result: Running `uvicorn main:app --reload` should start a production-ready backend that works with a Next.js frontend authenticated via Better Auth JWT tokens."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Authenticate and Access Personal Tasks (Priority: P1)

A user wants to securely access their personal task list through the API using JWT authentication. They should be able to perform CRUD operations on their tasks only, with the system preventing access to other users' tasks.

**Why this priority**: This is the foundational functionality that enables all other task operations while ensuring security and privacy.

**Independent Test**: Can be fully tested by authenticating with a valid JWT and performing CRUD operations on tasks, verifying that users cannot access other users' tasks.

**Acceptance Scenarios**:

1. **Given** user has a valid JWT token, **When** user requests their task list, **Then** system returns only tasks belonging to that user
2. **Given** user has a valid JWT token, **When** user attempts to access another user's tasks, **Then** system returns HTTP 403 Forbidden
3. **Given** user has an invalid/expired JWT token, **When** user requests their task list, **Then** system returns HTTP 401 Unauthorized

---

### User Story 2 - Create New Tasks (Priority: P1)

An authenticated user wants to create new tasks with a title and optional description, which will be associated with their user ID and stored in the database.

**Why this priority**: Creating tasks is a core functionality that users need to derive value from the system.

**Independent Test**: Can be fully tested by authenticating and creating tasks with various inputs, verifying they are stored correctly and accessible only to the owner.

**Acceptance Scenarios**:

1. **Given** user is authenticated with valid JWT, **When** user creates a task with a title, **Then** task is saved with user ID and returns success response
2. **Given** user is authenticated with valid JWT, **When** user creates a task without a title, **Then** system returns HTTP 422 validation error
3. **Given** user is authenticated with valid JWT, **When** user creates a task with title exceeding 200 characters, **Then** system returns HTTP 422 validation error

---

### User Story 3 - Manage Task Completion Status (Priority: P2)

An authenticated user wants to mark their tasks as complete or incomplete, updating the task's completion status in the database.

**Why this priority**: Task completion is a fundamental feature that allows users to track their progress and organize their work.

**Independent Test**: Can be fully tested by authenticating and toggling task completion status, verifying the change is persisted correctly.

**Acceptance Scenarios**:

1. **Given** user has a task in the system, **When** user marks the task as complete, **Then** task's completed status is updated to true
2. **Given** user has a completed task, **When** user marks the task as incomplete, **Then** task's completed status is updated to false
3. **Given** user attempts to update another user's task, **When** user sends completion request, **Then** system returns HTTP 403 Forbidden

---

### User Story 4 - Update and Delete Tasks (Priority: P2)

An authenticated user wants to update task details (title, description) or delete tasks they own, with appropriate error handling for unauthorized access.

**Why this priority**: Allows users to maintain their task lists by editing or removing outdated information.

**Independent Test**: Can be fully tested by authenticating and performing update/delete operations on owned tasks, verifying proper access controls.

**Acceptance Scenarios**:

1. **Given** user owns a task, **When** user updates the task details, **Then** task is updated with new information
2. **Given** user owns a task, **When** user deletes the task, **Then** task is removed from the system
3. **Given** user attempts to update/delete another user's task, **When** user sends request, **Then** system returns HTTP 403 Forbidden

---

### Edge Cases

- What happens when a user tries to access a task that doesn't exist?
- How does the system handle malformed JWT tokens?
- What occurs when the database is temporarily unavailable during API requests?
- How does the system behave when a user ID in the URL doesn't match the authenticated user ID?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST verify JWT tokens in Authorization header using BETTER_AUTH_SECRET
- **FR-002**: System MUST reject requests with invalid or missing JWT tokens with HTTP 401
- **FR-003**: Users MUST be able to create tasks with a required title (max 200 chars) and optional description
- **FR-004**: System MUST enforce user ID matching between JWT claims and URL parameters with HTTP 403 if mismatched
- **FR-005**: System MUST persist tasks to Neon PostgreSQL database using SQLModel
- **FR-006**: Users MUST be able to retrieve their own tasks via GET /api/{user_id}/tasks endpoint
- **FR-007**: Users MUST be able to update their tasks via PUT /api/{user_id}/tasks/{id} endpoint
- **FR-008**: Users MUST be able to delete their tasks via DELETE /api/{user_id}/tasks/{id} endpoint
- **FR-009**: Users MUST be able to toggle task completion via PATCH /api/{user_id}/tasks/{id}/complete endpoint
- **FR-010**: System MUST return HTTP 404 when requesting a task that doesn't exist or belong to the user
- **FR-011**: System MUST validate all request parameters and return HTTP 422 for validation errors
- **FR-012**: System MUST enable CORS to allow frontend integration
- **FR-013**: System MUST auto-create database tables on startup

### Key Entities *(include if feature involves data)*

- **Task**: Represents a user's task with id, user_id, title, description, completion status, and timestamps
- **User**: Identified by user ID extracted from JWT token, owns zero or more tasks
- **Authentication Token**: JWT token containing user identity information, validated against BETTER_AUTH_SECRET

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can authenticate via JWT and perform CRUD operations on their tasks with 99% success rate
- **SC-002**: System prevents unauthorized access to other users' tasks with 100% accuracy
- **SC-003**: API responds to requests within 500ms under normal load conditions
- **SC-004**: All API endpoints return appropriate HTTP status codes (200, 401, 403, 404, 422) as specified
- **SC-005**: Database operations complete successfully with 99.5% reliability
- **SC-006**: Frontend can successfully integrate with the backend API for all required operations

## Outcome

- ✅ Impact: Created comprehensive feature specification for backend API with authentication and task management
- 🧪 Tests: Specification includes testable user scenarios and acceptance criteria
- 📁 Files: Created spec.md and requirements checklist in specs/002-backend-api-auth/
- 🔁 Next prompts: Ready for planning phase (/sp.plan) or clarification (/sp.clarify)
- 🧠 Reflection: Specification addresses all requirements from the original feature description with proper security considerations

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): PASS - Specification meets all requirements
- Prompt variant (if applicable): Standard specification generation
- Next experiment (smallest change to try): Proceed with technical planning