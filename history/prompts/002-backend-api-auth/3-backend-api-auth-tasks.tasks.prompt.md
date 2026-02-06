---
id: 3
title: backend-api-auth-tasks
stage: tasks
date: 2026-02-06
surface: agent
model: Qwen
feature: backend-api-auth
branch: 002-backend-api-auth
user: user
command: sp.tasks
labels: [tasks,backend,jwt,authentication,tasks]
links:
  spec: ../specs/002-backend-api-auth/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - ../specs/002-backend-api-auth/tasks.md
tests:
---

## Prompt

$ARGUMENTS

## Response snapshot

# Implementation Tasks: Backend API with Authentication and Task Management

**Feature**: Backend API with Authentication and Task Management
**Feature Branch**: `002-backend-api-auth`
**Created**: 2026-02-06
**Status**: Task List

## Dependencies

- **User Story 1 (P1)**: Authenticate and Access Personal Tasks - Foundation for all other stories
- **User Story 2 (P1)**: Create New Tasks - Depends on User Story 1
- **User Story 3 (P2)**: Manage Task Completion Status - Depends on User Story 1
- **User Story 4 (P2)**: Update and Delete Tasks - Depends on User Story 1

## Parallel Execution Examples

- **Per Story Parallelism**: Within each user story, model, service, and endpoint tasks can often run in parallel
- **Cross-Story Parallelism**: Stories 2, 3, and 4 can be developed in parallel once Story 1 is complete

## Implementation Strategy

- **MVP Scope**: Complete User Story 1 (Authentication and Access) with minimal CRUD operations
- **Incremental Delivery**: Each user story builds on the previous, allowing for iterative development and testing

---

## Phase 1: Project Setup

- [ ] T001 Create backend directory structure in `/backend`
- [ ] T002 [P] Install required dependencies: fastapi, uvicorn, sqlmodel, psycopg2-binary, python-jose[cryptography], python-dotenv
- [ ] T003 [P] Create requirements.txt with all dependencies
- [ ] T004 Create .env file with environment variables placeholders

## Phase 2: Foundational Components

- [ ] T005 Create config.py to load environment variables (DATABASE_URL, BETTER_AUTH_SECRET)
- [ ] T006 Create db.py with SQLModel engine initialization and session dependency
- [ ] T007 Create models.py with Task SQLModel entity
- [ ] T008 Create schemas.py with TaskCreate, TaskUpdate, TaskRead Pydantic models
- [ ] T009 Create auth.py with JWT verification dependency
- [ ] T010 Create main.py with FastAPI app and CORS configuration

## Phase 3: User Story 1 - Authenticate and Access Personal Tasks (Priority: P1)

**Story Goal**: Enable users to securely access their personal task list through the API using JWT authentication, preventing access to other users' tasks.

**Independent Test**: Authenticate with a valid JWT and perform CRUD operations on tasks, verifying that users cannot access other users' tasks.

- [ ] T011 [P] [US1] Implement GET /api/{user_id}/tasks endpoint to list tasks for authenticated user
- [ ] T012 [P] [US1] Add user ID validation in routes to ensure URL user_id matches JWT user_id
- [ ] T013 [US1] Implement 403 Forbidden response when user_id mismatch occurs
- [ ] T014 [US1] Add 401 Unauthorized response for invalid/missing JWT tokens
- [ ] T015 [US1] Ensure all database queries filter by user_id for security

## Phase 4: User Story 2 - Create New Tasks (Priority: P1)

**Story Goal**: Allow authenticated users to create new tasks with a title and optional description, associating them with their user ID.

**Independent Test**: Authenticate and create tasks with various inputs, verifying they are stored correctly and accessible only to the owner.

- [ ] T016 [P] [US2] Implement POST /api/{user_id}/tasks endpoint to create new tasks
- [ ] T017 [US2] Add validation to ensure title is required (1-200 characters)
- [ ] T018 [US2] Add 422 validation error response for invalid titles
- [ ] T019 [US2] Associate created tasks with authenticated user_id
- [ ] T020 [US2] Return appropriate success response with created task details

## Phase 5: User Story 3 - Manage Task Completion Status (Priority: P2)

**Story Goal**: Allow authenticated users to mark their tasks as complete or incomplete.

**Independent Test**: Authenticate and toggle task completion status, verifying the change is persisted correctly.

- [ ] T021 [P] [US3] Implement PATCH /api/{user_id}/tasks/{id}/complete endpoint to toggle completion status
- [ ] T022 [US3] Add logic to update only the completed field of a task
- [ ] T023 [US3] Ensure completion toggle respects user ownership
- [ ] T024 [US3] Return updated task with new completion status

## Phase 6: User Story 4 - Update and Delete Tasks (Priority: P2)

**Story Goal**: Allow authenticated users to update task details (title, description) or delete tasks they own.

**Independent Test**: Authenticate and perform update/delete operations on owned tasks, verifying proper access controls.

- [ ] T025 [P] [US4] Implement PUT /api/{user_id}/tasks/{id} endpoint to update task details
- [ ] T026 [P] [US4] Implement DELETE /api/{user_id}/tasks/{id} endpoint to delete tasks
- [ ] T027 [US4] Add validation for partial updates in PUT endpoint
- [ ] T028 [US4] Ensure deletion is permanent and respects user ownership
- [ ] T029 [US4] Add 404 response when task doesn't exist or belong to user
- [ ] T030 [US4] Add 204 No Content response for successful deletions

## Phase 7: Additional Endpoints for Complete CRUD

- [ ] T031 [P] Implement GET /api/{user_id}/tasks/{id} endpoint to retrieve specific task
- [ ] T032 [P] Enhance PUT endpoint to support partial updates of title, description, and completion status

## Phase 8: Error Handling and Validation

- [ ] T033 Implement consistent error responses using FastAPI HTTPException
- [ ] T034 Add proper HTTP status codes (200, 201, 204, 401, 403, 404, 422) as specified
- [ ] T035 Add validation for all request parameters with 422 responses
- [ ] T036 Add 404 response when requesting a task that doesn't exist or belong to user

## Phase 9: Database and Startup Configuration

- [ ] T037 Add startup event to auto-create database tables on application startup
- [ ] T038 Add connection pooling configuration for Neon PostgreSQL
- [ ] T039 Implement proper datetime handling with timezone awareness in UTC

## Phase 10: Backend-Frontend Contract Validation

- [ ] T040 Verify endpoint paths exactly match specifications
- [ ] T041 Verify JSON response shapes match frontend expectations
- [ ] T042 Verify JWT header handling works with Better Auth tokens
- [ ] T043 Verify all HTTP status codes are returned as specified

## Phase 11: Final Verification

- [ ] T044 Test all endpoints with valid JWT tokens
- [ ] T045 Confirm Neon DB persistence works correctly
- [ ] T046 Confirm multi-user isolation prevents unauthorized access
- [ ] T047 Run application with `uvicorn main:app --reload` to ensure it starts without errors
- [ ] T048 Validate that no secrets are hardcoded in the codebase

## Outcome

- ✅ Impact: Created comprehensive task list for backend API implementation with authentication and task management
- 🧪 Tests: Tasks include testable user stories and verification steps
- 📁 Files: Created tasks.md in specs/002-backend-api-auth/ with 48 individual tasks
- 🔁 Next prompts: Ready for implementation phase
- 🧠 Reflection: Tasks follow proper format with IDs, story labels, and file paths

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): PASS - Tasks follow required format and cover all requirements
- Prompt variant (if applicable): Standard task generation workflow
- Next experiment (smallest change to try): Begin implementation of Phase 1 tasks