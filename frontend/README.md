# Todo App Frontend

This is the frontend for the Todo application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- User authentication (registration and login)
- Task management (create, read, update, delete)
- Task completion toggling
- Responsive design
- JWT-based authentication

## Tech Stack

- Next.js 16+ with App Router
- TypeScript
- Tailwind CSS
- Better Auth
- React Hook Form (for form validation)
- Zod (for schema validation)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```text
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

## Environment Variables

Create a `.env.local` file in the frontend directory with the following:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXTAUTH_URL=http://localhost:3000
```

## Learn More

To learn more about the technologies used in this project, check out the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Tailwind CSS](https://tailwindcss.com/docs) - rapidly build modern websites.
- [TypeScript](https://www.typescriptlang.org/docs/) - strongly typed programming language.