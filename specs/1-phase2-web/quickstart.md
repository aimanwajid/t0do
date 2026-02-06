# Quickstart Guide: Phase II (Frontend First) - Todo Full-Stack Web Application

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Access to the backend API (assumed to be running)

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. **Navigate to the frontend directory**
   ```bash
   cd frontend
   ```

3. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

4. **Set up environment variables**
   Create a `.env.local` file in the frontend directory with the following:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:3000/api
   NEXTAUTH_URL=http://localhost:3000
   ```

5. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000) to see the application

## Key Features

### Authentication
- Register a new account at `/register`
- Log in to your account at `/login`
- Protected routes automatically redirect unauthenticated users

### Task Management
- View your task list at `/tasks`
- Create new tasks using the "Add Task" button
- Edit tasks by clicking on them
- Mark tasks as complete/incomplete with the checkbox
- Delete tasks using the delete icon

## Folder Structure

```
frontend/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── (auth)/          # Authentication pages
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (main)/          # Main application pages
│   │   │   ├── dashboard/
│   │   │   ├── tasks/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── create/
│   │   │   │   └── [id]/
│   │   │   └── layout.tsx
│   │   ├── globals.css      # Global styles
│   │   └── providers.tsx    # Context providers
│   ├── components/          # Reusable UI components
│   │   ├── ui/              # Base components
│   │   ├── auth/            # Authentication components
│   │   └── tasks/           # Task-specific components
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   │   ├── api.ts           # API client with JWT injection
│   │   └── auth.ts          # Authentication utilities
│   └── types/               # TypeScript type definitions
```

## API Integration

The application uses a centralized API client located at `src/lib/api.ts` that automatically injects JWT tokens into all authenticated requests. All API calls follow the contracts defined in the specification.

## Running Tests

- Unit tests: `npm run test` or `yarn test`
- Integration tests: `npm run test:integration` or `yarn test:integration`
- End-to-end tests: `npm run test:e2e` or `yarn test:e2e`