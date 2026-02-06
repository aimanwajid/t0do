from sqlmodel import create_engine, Session
from models import Task, SQLModel
from config import settings
import asyncio


# Create database engine
engine = create_engine(settings.database_url, echo=True)


def get_session():
    with Session(engine) as session:
        yield session


async def create_db_and_tables():
    """Create database tables asynchronously"""
    SQLModel.metadata.create_all(engine)