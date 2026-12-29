"""Application settings loaded from environment variables (never hardcoded secrets)."""

from dataclasses import dataclass, field
import os
from pathlib import Path
from typing import List


def _load_dotenv_if_available() -> None:
    env_path = Path(__file__).resolve().parent.parent / ".env"
    if not env_path.exists():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        os.environ.setdefault(key.strip(), val.strip().strip('"').strip("'"))


def _parse_origins(raw: str) -> List[str]:
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


@dataclass(frozen=True)
class Settings:
    environment: str = "development"
    app_host: str = "0.0.0.0"
    app_port: int = 8000
    supabase_url: str = ""
    supabase_db_url: str = ""
    cors_origins: List[str] = field(default_factory=lambda: ["http://localhost:3000"])

    @property
    def is_database_configured(self) -> bool:
        return bool(
            self.supabase_db_url
            and "your-password" not in self.supabase_db_url.lower()
            and "[your-password]" not in self.supabase_db_url.lower()
        )


def get_settings() -> Settings:
    _load_dotenv_if_available()
    raw_origins = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000")
    return Settings(
        environment=os.getenv("ENVIRONMENT", "development"),
        app_host=os.getenv("APP_HOST", "0.0.0.0"),
        app_port=int(os.getenv("APP_PORT", "8000")),
        supabase_url=os.getenv("SUPABASE_URL", ""),
        supabase_db_url=os.getenv("SUPABASE_DB_URL", os.getenv("DATABASE_URL", "")),
        cors_origins=_parse_origins(raw_origins),
    )
