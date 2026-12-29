"""PostgreSQL connection helper for Supabase using psycopg."""

from contextlib import contextmanager
from typing import Iterator

from app.config import get_settings


class DatabaseNotConfiguredError(RuntimeError):
    """Raised when SUPABASE_DB_URL is missing or still contains placeholders."""


@contextmanager
def get_db_connection() -> Iterator[object]:
    """Yield a psycopg connection or raise explicitly if unconfigured."""
    settings = get_settings()
    if not settings.is_database_configured:
        raise DatabaseNotConfiguredError(
            "SUPABASE_DB_URL is not configured in backend/.env. "
            "No database operation was performed."
        )

    import psycopg

    with psycopg.connect(settings.supabase_db_url) as conn:
        yield conn
