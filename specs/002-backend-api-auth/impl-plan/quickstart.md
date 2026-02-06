# Quickstart Guide: Backend API with Authentication and Task Management

## Prerequisites

- Python 3.11 or higher
- pip package manager
- Access to a PostgreSQL database (Neon Serverless recommended)
- Better Auth JWT secret key

## Setup Instructions

### 1. Clone and Navigate to Backend Directory

```bash
# If you have the full repository
cd hackathon-todo/backend

# Or create a new directory for the backend
mkdir hackathon-todo-backend
cd hackathon-todo-backend
```

### 2. Create Virtual Environment

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install fastapi uvicorn sqlmodel psycopg2-binary python-jose[cryptography] python-dotenv
```

### 4. Set Up Environment Variables

Create a `.env` file in your project root with the following variables:

```env
DATABASE_URL=postgresql://username:password@host:port/database
BETTER_AUTH_SECRET=your_jwt_secret_key_here
```

### 5. Create Project Structure

Create the following directory structure:

```
backend/
├── main.py
├── config.py
├── db.py
├── models.py
├── schemas.py
├── auth.py
└── routes/
    └── tasks.py
```

### 6. Implement Core Files

#### main.py
```python
from fastapi import FastAPI
from starlette.middleware.cors import CORSMiddleware
from db import engine, create_db_and_tables
from routes import tasks
import os

def get_application():
    app = FastAPI(title="Task Management API", version="1.0.0")
    
    # CORS configuration
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],  # Configure appropriately for production
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    
    return app

app = get_application()

@app.on_event("startup")
async def startup_event():
    await create_db_and_tables()

# Include routes
app.include_router(tasks.router, prefix="/api")

@app.get("/")
def read_root():
    return {"message": "Task Management API"}
```

#### config.py
```python
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str
    better_auth_secret: str

    class Config:
        env_file = ".env"

settings = Settings()
```

#### db.py
```python
from sqlmodel import create_engine, Session
from models import Task, SQLModel
from config import settings

# Create database engine
engine = create_engine(settings.database_url, echo=True)

def get_session():
    with Session(engine) as session:
        yield session

async def create_db_and_tables():
    SQLModel.metadata.create_all(engine)
```

#### models.py
```python
from sqlmodel import SQLModel, Field
from datetime import datetime
from typing import Optional

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: str = Field(index=True)
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = None
    completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
```

#### schemas.py
```python
from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    completed: Optional[bool] = False

class TaskCreate(TaskBase):
    title: str
    pass

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None

class TaskRead(TaskBase):
    id: int
    user_id: str
    created_at: datetime
    updated_at: datetime
```

#### auth.py
```python
from fastapi import HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import JWTError, jwt
from config import settings
from typing import Dict

security = HTTPBearer()

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)) -> Dict:
    token = credentials.credentials
    try:
        # Decode the JWT token
        payload = jwt.decode(token, settings.better_auth_secret, algorithms=["HS256"])
        user_id = payload.get("userId") or payload.get("sub")
        
        if user_id is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Could not validate credentials",
                headers={"WWW-Authenticate": "Bearer"},
            )
        return {"user_id": user_id}
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
```

#### routes/tasks.py
```python
from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from sqlmodel import Session, select
from db import get_session
from models import Task
from schemas import TaskCreate, TaskRead, TaskUpdate
from auth import verify_token

router = APIRouter()

@router.get("/{user_id}/tasks", response_model=List[TaskRead])
def get_tasks(user_id: str, token_data: dict = Depends(verify_token), session: Session = Depends(get_session)):
    # Verify user_id matches authenticated user
    if token_data["user_id"] != user_id:
        raise HTTPException(status_code=403, detail="Forbidden")
    
    # Query tasks for the user
    tasks = session.exec(select(Task).where(Task.user_id == user_id)).all()
    return tasks


@router.post("/{user_id}/tasks", response_model=TaskRead, status_code=status.HTTP_201_CREATED)
def create_task(user_id: str, task: TaskCreate, token_data: dict = Depends(verify_token), session: Session = Depends(get_session)):
    # Verify user_id matches authenticated user
    if token_data["user_id"] != user_id:
        raise HTTPException(status_code=403, detail="Forbidden")
    
    # Create new task
    db_task = Task(user_id=user_id, **task.model_dump())
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task


@router.get("/{user_id}/tasks/{id}", response_model=TaskRead)
def get_task_by_id(user_id: str, id: int, token_data: dict = Depends(verify_token), session: Session = Depends(get_session)):
    # Verify user_id matches authenticated user
    if token_data["user_id"] != user_id:
        raise HTTPException(status_code=403, detail="Forbidden")
    
    # Query specific task
    task = session.get(Task, id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if task.user_id != user_id:
        raise HTTPException(status_code=404, detail="Task not found")
    
    return task


@router.put("/{user_id}/tasks/{id}", response_model=TaskRead)
def update_task(user_id: str, id: int, task_update: TaskUpdate, token_data: dict = Depends(verify_token), session: Session = Depends(get_session)):
    # Verify user_id matches authenticated user
    if token_data["user_id"] != user_id:
        raise HTTPException(status_code=403, detail="Forbidden")
    
    # Get the task
    db_task = session.get(Task, id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    if db_task.user_id != user_id:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Update task
    task_data = task_update.model_dump(exclude_unset=True)
    for key, value in task_data.items():
        setattr(db_task, key, value)
    
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task


@router.delete("/{user_id}/tasks/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(user_id: str, id: int, token_data: dict = Depends(verify_token), session: Session = Depends(get_session)):
    # Verify user_id matches authenticated user
    if token_data["user_id"] != user_id:
        raise HTTPException(status_code=403, detail="Forbidden")
    
    # Get the task
    db_task = session.get(Task, id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    if db_task.user_id != user_id:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Delete task
    session.delete(db_task)
    session.commit()
    return


@router.patch("/{user_id}/tasks/{id}/complete", response_model=TaskRead)
def toggle_task_completion(user_id: str, id: int, completed: bool, token_data: dict = Depends(verify_token), session: Session = Depends(get_session)):
    # Verify user_id matches authenticated user
    if token_data["user_id"] != user_id:
        raise HTTPException(status_code=403, detail="Forbidden")
    
    # Get the task
    db_task = session.get(Task, id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    if db_task.user_id != user_id:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Update completion status
    db_task.completed = completed
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task
```

### 7. Run the Application

```bash
# Run the application
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`.

## API Endpoints

Once running, the following endpoints will be available:

- `GET /api/{user_id}/tasks` - Get all tasks for a user
- `POST /api/{user_id}/tasks` - Create a new task for a user
- `GET /api/{user_id}/tasks/{id}` - Get a specific task
- `PUT /api/{user_id}/tasks/{id}` - Update a specific task
- `DELETE /api/{user_id}/tasks/{id}` - Delete a specific task
- `PATCH /api/{user_id}/tasks/{id}/complete` - Toggle task completion status

## Testing the API

To test the API, you'll need a valid JWT token from Better Auth. You can use tools like curl, Postman, or Insomnia:

```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
     -H "Content-Type: application/json" \
     http://localhost:8000/api/user123/tasks
```

## Production Considerations

- Restrict CORS origins in production
- Use HTTPS in production
- Implement proper logging
- Add rate limiting
- Set up monitoring and alerting
- Use a more robust authentication system for production