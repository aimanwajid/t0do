from fastapi import FastAPI
from starlette.middleware.cors import CORSMiddleware
from db import create_db_and_tables
from routes import tasks
from routes import auth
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
app.include_router(auth.router, prefix="/api/auth")


@app.get("/")
def read_root():
    return {"message": "Task Management API"}