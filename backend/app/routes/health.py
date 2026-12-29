"""Health check endpoint reporting service and env readiness without leaking secrets."""

from fastapi import APIRouter

from app.config import get_settings

router = APIRouter(tags=["health"])


@router.get("/health")
def health_check() -> dict[str, object]:
    settings = get_settings()
    return {
        "status": "ok",
        "service": "medtech-omne-api",
        "environment": settings.environment,
        "database_configured": settings.is_database_configured,
    }
