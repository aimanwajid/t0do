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

- [X] T001 Create backend directory structure in `/backend`
- [X] T002 [P] Install required dependencies: fastapi, uvicorn, sqlmodel, psycopg2-binary, python-jose[cryptography], python-dotenv
- [X] T003 [P] Create requirements.txt with all dependencies
- [X] T004 Create .env file with environment variables placeholders

## Phase 2: Foundational Components

- [X] T005 Create config.py to load environment variables (DATABASE_URL, BETTER_AUTH_SECRET)
- [X] T006 Create db.py with SQLModel engine initialization and session dependency
- [X] T007 Create models.py with Task SQLModel entity
- [X] T008 Create schemas.py with TaskCreate, TaskUpdate, TaskRead Pydantic models
- [X] T009 Create auth.py with JWT verification dependency
- [X] T010 Create main.py with FastAPI app and CORS configuration

## Phase 3: User Story 1 - Authenticate and Access Personal Tasks (Priority: P1)

**Story Goal**: Enable users to securely access their personal task list through the API using JWT authentication, preventing access to other users' tasks.

**Independent Test**: Authenticate with a valid JWT and perform CRUD operations on tasks, verifying that users cannot access other users' tasks.

- [X] T011 [P] [US1] Implement GET /api/{user_id}/tasks endpoint to list tasks for authenticated user
- [X] T012 [P] [US1] Add user ID validation in routes to ensure URL user_id matches JWT user_id
- [X] T013 [US1] Implement 403 Forbidden response when user_id mismatch occurs
- [X] T014 [US1] Add 401 Unauthorized response for invalid/missing JWT tokens
- [X] T015 [US1] Ensure all database queries filter by user_id for security

## Phase 4: User Story 2 - Create New Tasks (Priority: P1)

**Story Goal**: Allow authenticated users to create new tasks with a title and optional description, associating them with their user ID.

**Independent Test**: Authenticate and create tasks with various inputs, verifying they are stored correctly and accessible only to the owner.

- [X] T016 [P] [US2] Implement POST /api/{user_id}/tasks endpoint to create new tasks
- [X] T017 [US2] Add validation to ensure title is required (1-200 characters)
- [X] T018 [US2] Add 422 validation error response for invalid titles
- [X] T019 [US2] Associate created tasks with authenticated user_id
- [X] T020 [US2] Return appropriate success response with created task details

## Phase 5: User Story 3 - Manage Task Completion Status (Priority: P2)

**Story Goal**: Allow authenticated users to mark their tasks as complete or incomplete.

**Independent Test**: Authenticate and toggle task completion status, verifying the change is persisted correctly.

- [X] T021 [P] [US3] Implement PATCH /api/{user_id}/tasks/{id}/complete endpoint to toggle completion status
- [X] T022 [US3] Add logic to update only the completed field of a task
- [X] T023 [US3] Ensure completion toggle respects user ownership
- [X] T024 [US3] Return updated task with new completion status

## Phase 6: User Story 4 - Update and Delete Tasks (Priority: P2)

**Story Goal**: Allow authenticated users to update task details (title, description) or delete tasks they own.

**Independent Test**: Authenticate and perform update/delete operations on owned tasks, verifying proper access controls.

- [X] T025 [P] [US4] Implement PUT /api/{user_id}/tasks/{id} endpoint to update task details
- [X] T026 [P] [US4] Implement DELETE /api/{user_id}/tasks/{id} endpoint to delete tasks
- [X] T027 [US4] Add validation for partial updates in PUT endpoint
- [X] T028 [US4] Ensure deletion is permanent and respects user ownership
- [X] T029 [US4] Add 404 response when task doesn't exist or belong to user
- [X] T030 [US4] Add 204 No Content response for successful deletions

## Phase 7: Additional Endpoints for Complete CRUD

- [X] T031 [P] Implement GET /api/{user_id}/tasks/{id} endpoint to retrieve specific task
- [X] T032 [P] Enhance PUT endpoint to support partial updates of title, description, and completion status

## Phase 8: Error Handling and Validation

- [X] T033 Implement consistent error responses using FastAPI HTTPException
- [X] T034 Add proper HTTP status codes (200, 201, 204, 401, 403, 404, 422) as specified
- [X] T035 Add validation for all request parameters with 422 responses
- [X] T036 Add 404 response when requesting a task that doesn't exist or belong to user

## Phase 9: Database and Startup Configuration

- [X] T037 Add startup event to auto-create database tables on application startup
- [X] T038 Add connection pooling configuration for Neon PostgreSQL
- [X] T039 Implement proper datetime handling with timezone awareness in UTC

## Phase 10: Backend-Frontend Contract Validation

- [X] T040 Verify endpoint paths exactly match specifications
- [X] T041 Verify JSON response shapes match frontend expectations
- [X] T042 Verify JWT header handling works with Better Auth tokens
- [X] T043 Verify all HTTP status codes are returned as specified

## Phase 11: Final Verification

- [X] T044 Test all endpoints with valid JWT tokens
- [X] T045 Confirm Neon DB persistence works correctly
- [X] T046 Confirm multi-user isolation prevents unauthorized access
- [X] T047 Run application with `uvicorn main:app --reload` to ensure it starts without errors
- [X] T048 Validate that no secrets are hardcoded in the codebase