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