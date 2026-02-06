from fastapi import APIRouter, HTTPException, status, Depends
from jose import jwt
from datetime import datetime, timedelta, timezone
from sqlmodel import Session, select
from models import User
from schemas import UserLogin, Token
from db import get_session
from auth import verify_token
from config import settings
import bcrypt
import uuid


router = APIRouter()


@router.post("/login", response_model=Token)
def login(user_login: UserLogin, session: Session = Depends(get_session)):
    # Find user by email
    statement = select(User).where(User.email == user_login.email)
    user = session.exec(statement).first()

    if not user or not bcrypt.checkpw(user_login.password.encode('utf-8'), user.hashed_password.encode('utf-8')):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Create JWT token
    expire = datetime.now(timezone.utc) + timedelta(minutes=settings.access_token_expire_minutes)
    to_encode = {
        "sub": user.id,
        "exp": expire.timestamp()
    }
    encoded_jwt = jwt.encode(to_encode, settings.better_auth_secret, algorithm="HS256")

    return {"access_token": encoded_jwt, "token_type": "bearer"}


@router.post("/register", response_model=Token)
def register(user_data: UserLogin, session: Session = Depends(get_session)):
    # Check if user already exists
    statement = select(User).where(User.email == user_data.email)
    existing_user = session.exec(statement).first()

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists"
        )

    # Generate a unique user ID
    user_id = str(uuid.uuid4())

    # Hash the password
    hashed_password = bcrypt.hashpw(user_data.password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

    # Create new user
    user = User(id=user_id, email=user_data.email, hashed_password=hashed_password)
    session.add(user)
    session.commit()
    session.refresh(user)

    # Create JWT token
    expire = datetime.now(timezone.utc) + timedelta(minutes=settings.access_token_expire_minutes)
    to_encode = {
        "sub": user.id,
        "exp": expire.timestamp()
    }
    encoded_jwt = jwt.encode(to_encode, settings.better_auth_secret, algorithm="HS256")

    return {"access_token": encoded_jwt, "token_type": "bearer"}


@router.get("/me")
def get_current_user(token_data: dict = Depends(verify_token)):
    user_id = token_data["user_id"]
    return {"user_id": user_id}