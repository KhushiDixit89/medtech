"""FastAPI entrypoint for the Medtech Omne backend service."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.routes.health import router as health_router
from app.routes.inventory import router as inventory_router


def create_app() -> FastAPI:
    settings = get_settings()
    application = FastAPI(
        title="Medtech Omne API",
        version="0.1.0",
        description="Medicine inventory, FEFO dispensing, and expiry management API.",
    )

    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    application.include_router(health_router)
    application.include_router(inventory_router)
    return application


app = create_app()
