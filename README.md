# Task Management Application

A full-stack task management application with authentication and task CRUD functionality.

## Features

- User authentication (register/login)
- Task management (create, read, update, delete)
- Dashboard showing recent tasks
- Responsive UI with Next.js and Tailwind CSS
- FastAPI backend with PostgreSQL database

## Tech Stack

- Frontend: Next.js 14, React, TypeScript
- Backend: FastAPI, Python
- Database: PostgreSQL (via Neon)
- Authentication: JWT tokens
- Styling: Tailwind CSS

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- PostgreSQL database (or Neon account)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/aimanwajid/task-management-app.git
cd task-management-app
```

2. Install frontend dependencies:

```bash
cd frontend
npm install
```

3. Install backend dependencies:

```bash
cd ../backend
pip install -r requirements.txt
```

### Environment Variables

#### Frontend

Create a `.env.local` file in the `frontend` directory with the following variables:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

#### Backend

Create a `.env` file in the `backend` directory with the following variables:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/task_management
SECRET_KEY=your-super-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Running the Application

1. Start the backend server:

```bash
cd backend
python -m uvicorn main:app --reload
```

2. In a new terminal, start the frontend server:

```bash
cd frontend
npm run dev
```

3. Open your browser to `http://localhost:3000`

## Deployment

### Deploy to Vercel

1. Fork or clone this repository
2. Sign up or log in to [Vercel](https://vercel.com/)
3. Click "New Project" and import your forked repository
4. Configure the following environment variables in Vercel:
   - `NEXTAUTH_URL`: Your deployed URL
   - `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
   - `NEXT_PUBLIC_API_URL`: Your backend API URL
5. Click "Deploy"

### Backend Deployment

The backend API needs to be deployed separately. You can deploy it to platforms like:
- Railway
- Heroku
- AWS
- Google Cloud

Make sure to update the `NEXT_PUBLIC_API_URL` environment variable in the frontend deployment to point to your deployed backend API.

## API Documentation

The backend API is documented with Swagger UI. After starting the backend server, visit `http://127.0.0.1:8000/docs` to view the API documentation.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.