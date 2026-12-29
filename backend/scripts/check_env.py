#!/usr/bin/env python3
"""
Medtech Omne - Safe Environment Variable Checker
Reports whether required backend and frontend environment keys are present
and non-placeholder WITHOUT printing any secret values.
"""

from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent.parent
BACKEND_ENV = ROOT / "backend" / ".env"
FRONTEND_ENV = ROOT / "frontend" / ".env"

PLACEHOLDER_MARKERS = (
    "your-project-id",
    "your-password",
    "your-supabase",
    "your-anon-key",
    "[your-password]",
)


def parse_env_file(path: Path) -> dict[str, str]:
    values: dict[str, str] = {}
    if not path.exists():
        return values
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        values[key.strip()] = val.strip().strip('"').strip("'")
    return values


def check_key(env_map: dict[str, str], key: str) -> str:
    val = env_map.get(key, "")
    if not val:
        return "MISSING"
    lowered = val.lower()
    if any(marker in lowered for marker in PLACEHOLDER_MARKERS):
        return "PLACEHOLDER"
    return "SET"


def main() -> int:
    print("Medtech Omne - Environment Configuration Check")
    print("=" * 56)

    checks = [
        ("Frontend", FRONTEND_ENV, ["VITE_SUPABASE_URL", "VITE_SUPABASE_ANON_KEY"]),
        (
            "Backend",
            BACKEND_ENV,
            ["SUPABASE_URL", "SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_DB_URL"],
        ),
    ]

    all_ready = True
    for label, path, keys in checks:
        print(f"\n[{label}] {path.relative_to(ROOT)} ({'found' if path.exists() else 'missing'})")
        env_map = parse_env_file(path)
        for key in keys:
            status = check_key(env_map, key)
            if status != "SET":
                all_ready = False
            print(f"  - {key:<28} : {status}")

    print("\n" + ("Ready for live Supabase integration." if all_ready else "Incomplete: fill placeholder/missing entries locally."))
    return 0 if all_ready else 1


if __name__ == "__main__":
    sys.exit(main())
