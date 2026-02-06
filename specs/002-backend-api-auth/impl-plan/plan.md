# Implementation Plan: Backend API with Authentication and Task Management

**Feature Branch**: `002-backend-api-auth`
**Created**: 2026-02-06
**Status**: Draft
**Input**: User description: "Project: hackathon-todo (Phase II – Backend) Context: This is a Spec-Kit driven monorepo. Backend code lives in `/backend`. Follow all rules defined in: - /CLAUDE.md - /backend/CLAUDE.md - @specs/overview.md - @specs/features/task-crud.md - @specs/features/authentication.md - @specs/api/rest-endpoints.md - @specs/database/schema.md Goal: Implement a complete FastAPI backend with JWT-based authentication (Better Auth compatible), task CRUD operations, and Neon PostgreSQL persistence. The backend must integrate cleanly with a Next.js frontend. Tech Stack (MANDATORY): - Python 3.11+ - FastAPI - SQLModel - PostgreSQL (Neon Serverless) - PyJWT (or equivalent) for JWT verification Environment Variables: - BETTER_AUTH_SECRET → shared JWT signing secret - DATABASE_URL → Neon PostgreSQL connection string Do NOT hardcode secrets. -------------------------------------------------- Backend Responsibilities -------------------------------------------------- 1. Application Setup - Create FastAPI app in `main.py` - Enable CORS for frontend usage - Load environment variables - Auto-create database tables on startup 2. Database Layer - Use SQLModel - Create models in `models.py`: - Task model: - id (int, primary key) - user_id (string, indexed) - title (string, required, max 200) - description (text, optional) - completed (boolean, default false) - created_at (timestamp) - updated_at (timestamp) - Create database engine in `db.py` - Use dependency-injected sessions 3. Authentication (CRITICAL) - Implement JWT verification dependency: - Read `Authorization: Bearer <token>` header - Verify signature using BETTER_AUTH_SECRET - Decode token payload - Extract authenticated user id - Reject invalid or missing token with HTTP 401 - Enforce security rule: - `{user_id}` in URL MUST match authenticated user id - If mismatch → HTTP 403 Forbidden 4. API Routes All routes must live under `/api/` Implement the following endpoints: GET /api/{user_id}/tasks POST /api/{user_id}/tasks GET /api/{user_id}/tasks/{id} PUT /api/{user_id}/tasks/{id} DELETE /api/{user_id}/tasks/{id} PATCH /api/{user_id}/tasks/{id}/complete Rules: - All endpoints require valid JWT - All DB queries must be filtered by `user_id` - Users must never access another user's tasks - Return JSON responses only 5. Business Logic - Create task → title required - Update task → partial updates allowed - Toggle completion → flips boolean - Delete task → permanent delete - Return 404 if task does not belong to user 6. Error Handling - 401 → missing/invalid JWT - 403 → user_id mismatch - 404 → task not found - 422 → validation errors 7. Code Quality - Follow FastAPI + SQLModel best practices - Use Pydantic schemas for request/response - Keep routes modular (`routes/tasks.py`) - Add docstrings where useful -------------------------------------------------- Deliverables -------------------------------------------------- - Fully working FastAPI backend - Database models + migrations via SQLModel - JWT-secured REST API - Ready for frontend integration - No mock logic - No placeholder code End Result: Running `uvicorn main:app --reload` should start a production-ready backend that works with a Next.js frontend authenticated via Better Auth JWT tokens."

## Technical Context

- **Language**: Python 3.11+
- **Framework**: FastAPI
- **Database**: PostgreSQL (Neon Serverless) via SQLModel
- **Authentication**: JWT tokens compatible with Better Auth
- **Environment**: Production-ready backend service
- **Dependencies**: fastapi, uvicorn, sqlmodel, psycopg2-binary, python-jose or PyJWT, python-dotenv
- **Environment Variables**:
  - DATABASE_URL: Neon PostgreSQL connection string
  - BETTER_AUTH_SECRET: JWT signing secret

## Constitution Check

- ✅ Specs Are the Source of Truth: Following the feature specification exactly
- ✅ Spec → Plan → Tasks → Implementation: Following the correct sequence
- ✅ No Manual Coding: Will generate code via implementation steps
- ✅ Monorepo Awareness: Understanding backend context for frontend integration
- ✅ Authoritative Source Mandate: Using existing files and requirements as source
- ✅ Execution Flow: Using CLI commands where appropriate

## Gates

- **GATE 1: Dependencies Available** - Verify all required packages are available
  - [ ] fastapi
  - [ ] uvicorn
  - [ ] sqlmodel
  - [ ] psycopg2-binary
  - [ ] python-jose or PyJWT
  - [ ] python-dotenv

- **GATE 2: Environment Setup** - Verify environment variables can be loaded
  - [ ] DATABASE_URL can be loaded
  - [ ] BETTER_AUTH_SECRET can be loaded

- **GATE 3: Database Connection** - Verify connection to Neon PostgreSQL
  - [ ] Connection to Neon database can be established
  - [ ] Tables can be auto-created on startup

- **GATE 4: JWT Verification** - Verify JWT token validation works
  - [ ] JWT tokens can be parsed from Authorization header
  - [ ] Tokens can be verified using BETTER_AUTH_SECRET
  - [ ] User ID can be extracted from JWT payload

## Phase 0: Outline & Research

### Research Findings

#### Decision: JWT Library Choice
- **Decision**: Use python-jose for JWT handling
- **Rationale**: Better Auth typically generates JWTs that are compatible with python-jose. It's well-maintained and commonly used with FastAPI.
- **Alternatives considered**: PyJWT, authlib

#### Decision: Database Connection Pooling
- **Decision**: Use SQLModel's built-in connection management with Neon's connection pooling
- **Rationale**: Neon PostgreSQL provides serverless connection pooling, so we'll rely on SQLModel's session management.
- **Alternatives considered**: SQLAlchemy connection pools, manual connection management

#### Decision: CORS Configuration
- **Decision**: Configure CORS to allow all origins during development, with option to restrict in production
- **Rationale**: Frontend integration requires flexible CORS settings
- **Alternatives considered**: Restrictive CORS from the start

## Phase 1: Design & Contracts

### Data Model: Task Entity

**Entity**: Task
- **id**: int, primary key, auto-generated
- **user_id**: str, indexed, required (foreign key to user)
- **title**: str, required, max 200 characters
- **description**: str, optional
- **completed**: bool, default false
- **created_at**: datetime, auto-generated
- **updated_at**: datetime, auto-generated

**Validation Rules**:
- title must be 1-200 characters
- user_id must match authenticated user
- completed defaults to false

### API Contracts

#### GET /api/{user_id}/tasks
- **Auth Required**: Yes
- **Method**: GET
- **Path Params**: user_id (str)
- **Query Params**: None
- **Request Body**: None
- **Response**: Array of Task objects
- **Status Codes**: 200 (success), 401 (unauthorized), 403 (forbidden), 404 (not found)

#### POST /api/{user_id}/tasks
- **Auth Required**: Yes
- **Method**: POST
- **Path Params**: user_id (str)
- **Query Params**: None
- **Request Body**: {title: str, description?: str}
- **Response**: Created Task object
- **Status Codes**: 201 (created), 401 (unauthorized), 403 (forbidden), 422 (validation error)

#### GET /api/{user_id}/tasks/{id}
- **Auth Required**: Yes
- **Method**: GET
- **Path Params**: user_id (str), id (int)
- **Query Params**: None
- **Request Body**: None
- **Response**: Task object
- **Status Codes**: 200 (success), 401 (unauthorized), 403 (forbidden), 404 (not found)

#### PUT /api/{user_id}/tasks/{id}
- **Auth Required**: Yes
- **Method**: PUT
- **Path Params**: user_id (str), id (int)
- **Query Params**: None
- **Request Body**: {title?: str, description?: str, completed?: bool}
- **Response**: Updated Task object
- **Status Codes**: 200 (success), 401 (unauthorized), 403 (forbidden), 404 (not found), 422 (validation error)

#### DELETE /api/{user_id}/tasks/{id}
- **Auth Required**: Yes
- **Method**: DELETE
- **Path Params**: user_id (str), id (int)
- **Query Params**: None
- **Request Body**: None
- **Response**: Empty
- **Status Codes**: 204 (deleted), 401 (unauthorized), 403 (forbidden), 404 (not found)

#### PATCH /api/{user_id}/tasks/{id}/complete
- **Auth Required**: Yes
- **Method**: PATCH
- **Path Params**: user_id (str), id (int)
- **Query Params**: None
- **Request Body**: {completed: bool}
- **Response**: Updated Task object
- **Status Codes**: 200 (success), 401 (unauthorized), 403 (forbidden), 404 (not found), 422 (validation error)

### Quickstart Guide

1. Clone the repository
2. Navigate to the backend directory
3. Create a virtual environment: `python -m venv venv`
4. Activate the virtual environment: `source venv/bin/activate` (Linux/Mac) or `venv\Scripts\activate` (Windows)
5. Install dependencies: `pip install fastapi uvicorn sqlmodel psycopg2-binary python-jose[cryptography] python-dotenv`
6. Set environment variables:
   - DATABASE_URL="postgresql://username:password@host:port/database"
   - BETTER_AUTH_SECRET="your-secret-key"
7. Run the application: `uvicorn main:app --reload`

## Phase 2: Implementation Steps

### Step 1: Project Initialization
- [ ] Create backend directory structure
- [ ] Set up Python virtual environment
- [ ] Install required dependencies
- [ ] Create requirements.txt

### Step 2: Environment Configuration
- [ ] Create .env file with environment variables
- [ ] Create config module to load environment variables
- [ ] Add validation for required environment variables

### Step 3: Database Setup
- [ ] Create db.py with SQLModel engine initialization
- [ ] Implement session dependency
- [ ] Add startup event to create tables

### Step 4: Data Models
- [ ] Create models.py with Task SQLModel
- [ ] Add proper constraints and defaults

### Step 5: Pydantic Schemas
- [ ] Create schemas.py with TaskCreate, TaskUpdate, TaskRead
- [ ] Add validation rules

### Step 6: Authentication Layer
- [ ] Create auth.py with JWT verification dependency
- [ ] Implement token decoding and user extraction
- [ ] Add error handling for invalid tokens

### Step 7: Authorization Enforcement
- [ ] Add user ID validation in routes
- [ ] Implement 403 Forbidden responses for mismatches

### Step 8: API Router Setup
- [ ] Create routes/tasks.py with APIRouter
- [ ] Implement dependency injection for DB session and auth

### Step 9: Task CRUD Endpoints
- [ ] Implement GET /api/{user_id}/tasks
- [ ] Implement POST /api/{user_id}/tasks
- [ ] Implement GET /api/{user_id}/tasks/{id}
- [ ] Implement PUT /api/{user_id}/tasks/{id}
- [ ] Implement DELETE /api/{user_id}/tasks/{id}
- [ ] Implement PATCH /api/{user_id}/tasks/{id}/complete

### Step 10: Query Safety
- [ ] Ensure all database queries filter by user_id
- [ ] Add 404 responses for tasks that don't belong to user

### Step 11: Error Handling
- [ ] Implement consistent error responses
- [ ] Add proper HTTP status codes

### Step 12: CORS Configuration
- [ ] Configure CORS middleware in main.py

### Step 13: Application Assembly
- [ ] Create main.py with FastAPI app
- [ ] Register routes
- [ ] Add startup/shutdown events

### Step 14: Backend-Frontend Contract Validation
- [ ] Verify endpoint paths match specification
- [ ] Test response formats
- [ ] Validate JWT handling

### Step 15: Final Verification
- [ ] Test all endpoints with valid JWT
- [ ] Verify database persistence
- [ ] Confirm user isolation works correctly

## Re-evaluated Constitution Check Post-Design

- ✅ All implementation steps follow the specification exactly
- ✅ No manual coding assumption violated (steps define what to generate)
- ✅ All decisions documented in the plan
- ✅ Dependencies and technologies align with requirements