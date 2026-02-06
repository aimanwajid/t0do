# Implementation Plan: Phase II (Frontend First) - Todo Full-Stack Web Application

**Branch**: `1-phase2-web` | **Date**: 2026-02-05 | **Spec**: [link to spec]
**Input**: Feature specification from `/specs/1-phase2-web/spec.md`

## Summary

Implement the frontend for a multi-user todo application with authentication using Better Auth, JWT-based API communication, and comprehensive task CRUD functionality. The focus is on creating a clear, user-friendly UI that ensures tasks are always visible with proper empty, loading, and error states. This plan specifically addresses the core problem of empty screens and unclear feedback identified in previous runs.

## Technical Context

**Language/Version**: TypeScript with React/Next.js 16+
**Primary Dependencies**: Next.js 16+ (App Router), Better Auth, Tailwind CSS
**Storage**: Browser localStorage/sessionStorage for temporary state, API for persistent data
**Testing**: Jest, React Testing Library
**Target Platform**: Web browsers (Chrome, Firefox, Safari, Edge)
**Project Type**: Web application
**Performance Goals**: Sub-2-second page load, instant task operations
**Constraints**: JWT token handling, responsive design, accessibility
**Scale/Scope**: Individual user task management with multi-user backend support

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Specs Are the Source of Truth: Following spec requirements for authentication and task management
- Spec → Plan → Tasks → Implementation: Following the correct sequence
- No Manual Coding: Will generate tasks for implementation
- Monorepo Awareness: Understanding frontend-only scope for this phase

## Project Structure

### Documentation (this feature)

```
specs/1-phase2-web/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
# Web application (when "frontend" detected)
frontend/
├── src/
│   ├── app/                 # Next.js App Router structure
│   │   ├── (auth)/          # Authentication routes
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (main)/          # Main application routes
│   │   │   ├── dashboard/
│   │   │   ├── tasks/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── create/
│   │   │   │   ├── [id]/    # Task detail/edit
│   │   │   │   └── layout.tsx
│   │   │   └── layout.tsx   # Main app layout
│   │   ├── globals.css      # Global styles
│   │   └── providers.tsx    # Context providers
│   ├── components/          # Reusable UI components
│   │   ├── ui/              # Base components (buttons, inputs, etc.)
│   │   ├── auth/            # Authentication components
│   │   ├── tasks/           # Task-specific components
│   │   └── layout/          # Layout components
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   │   ├── api.ts           # API client with JWT injection
│   │   └── auth.ts          # Authentication utilities
│   └── types/               # TypeScript type definitions
└── tests/
    ├── unit/
    ├── integration/
    └── e2e/
```

**Structure Decision**: Web application structure with clear separation between authentication and main application areas, following Next.js App Router conventions.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |

## Phase 0: Research

### Research Tasks

1. **Better Auth Integration Patterns**
   - Task: "Research Better Auth integration with Next.js 16+ App Router"
   - Task: "Research JWT token handling in client-side Next.js applications"

2. **Task Management UI Patterns**
   - Task: "Research best practices for task management UI in React applications"
   - Task: "Research responsive design patterns for task management applications"

3. **API Communication Strategies**
   - Task: "Research optimal API client patterns for JWT token injection in Next.js"
   - Task: "Research optimistic updates vs traditional updates for task operations"

## Phase 1: Design & Contracts

### Data Model

- **User**: id, email, name, createdAt
- **Task**: id, title, description, completed, dueDate, createdAt, updatedAt, userId

### API Contracts

- POST /api/auth/register - Register new user
- POST /api/auth/login - Authenticate user
- GET /api/tasks - Retrieve user's tasks
- POST /api/tasks - Create new task
- PUT /api/tasks/{id} - Update task
- DELETE /api/tasks/{id} - Delete task

## Phase 2: Implementation Plan

### UI Layout & Page Hierarchy

- App shell with header (navigation, user menu), main content area, and footer
- Separate layouts for auth pages vs app pages
- Task list displayed prominently on main dashboard
- Clear navigation between authentication and main application areas

### Task Visibility Strategy

- Tasks rendered in a clean, scannable list format with clear visual hierarchy
- Default sort by creation date (newest first) with option to sort by due date
- Clear visual distinction between completed/incomplete tasks (strikethrough, color)
- User sees their task list immediately after login with appropriate loading states
- Tasks are always visible when they exist, with skeleton loaders during data fetch

### Empty State Design (CRITICAL)

- Friendly illustration with "Welcome!" message when user has zero tasks
- Clear call-to-action button: "Create your first task" with prominent styling
- Helpful tips on how to get started with task management
- No blank screens allowed - always show meaningful content or clear instruction
- Empty state includes a brief tutorial on how to use the application

### Loading State Strategy

- Skeleton loaders for task list items to prevent layout shift
- Global loading indicator during authentication with progress feedback
- Optimistic UI updates where appropriate to improve perceived performance
- Loading states maintain the same layout as content to prevent jumping
- Clear messaging when loading takes longer than expected

### Error State Handling

- User-friendly error messages for API failures with clear remediation steps
- Clear re-authentication flow when JWT expires with seamless transition
- Network error handling with retry option and offline indicators
- Error boundaries to catch unexpected errors and show graceful fallback UI
- Specific error messages for different failure scenarios (401, 403, 500, etc.)

### Authentication UX Flow

- Clean, minimal login/register forms with clear validation feedback
- Redirect to dashboard after successful authentication with loading state
- Protected routes that redirect to login when unauthenticated with clear messaging
- Remember me functionality to maintain session across browser restarts
- Password reset flow for forgotten passwords

### Task Interaction UX

- Inline editing capabilities with clear save/cancel buttons
- Confirmation for destructive actions (deletion) with undo option
- Visual feedback for completion toggling (animation, color change)
- Keyboard shortcuts for common actions (e.g., Enter to save, Esc to cancel)
- Drag-and-drop reordering capability for tasks

### State & Data Refresh Strategy

- Automatic refresh after task operations with optimistic updates
- Real-time updates where possible using polling or WebSocket connections
- Background synchronization to handle offline scenarios
- Smart caching to minimize API calls while keeping data fresh
- Conflict resolution when multiple tabs modify the same data

### Responsive Design Strategy

- Mobile-first approach with touch-friendly controls
- Adaptive layouts for different screen sizes (mobile, tablet, desktop)
- Collapsible navigation for smaller screens
- Touch gestures for common actions (swipe to delete)
- Appropriate font sizes and touch targets for all devices

### Execution Order (UI-FIRST)

1. Set up Next.js project structure with proper routing
2. Implement authentication components and flows with proper loading/error states
3. Create task management UI components with empty/loading/error states
4. Connect to API with JWT handling and error management
5. Add responsive design and accessibility features
6. Implement advanced UX features (optimistic updates, keyboard shortcuts)

### FINAL CHECKLIST

- [x] Tasks will be visible: Confirmed with skeleton loaders and clear visibility strategy
- [x] Empty states exist: Confirmed with detailed empty state design
- [x] Loading states exist: Confirmed with skeleton loaders and global indicators
- [x] Errors are user-friendly: Confirmed with comprehensive error handling strategy
- [x] Ready for sp.tasks: Implementation plan is complete and detailed