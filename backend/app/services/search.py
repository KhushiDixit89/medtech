"""Brand-agnostic medicine search matching salt composition, generic, and brand names."""

from dataclasses import dataclass
from typing import Iterable, List, Optional


@dataclass(frozen=True)
class MedicineRecord:
    medicine_id: str
    medicine_name: str
    generic_name: str
    salt_composition: str
    brand_name: Optional[str] = None


@dataclass(frozen=True)
class MedicineSearchMatch:
    record: MedicineRecord
    match_source: str
    score: int


def search_medicine_records(
    records: Iterable[MedicineRecord],
    query: str,
) -> List[MedicineSearchMatch]:
    """
    Search medicines across salt composition, generic name, medicine name, and brand name.
    Higher score indicates a stronger match so searching 'Paracetamol' surfaces exact
    generic formulations and all combination brands containing Paracetamol.
    """
    normalized = query.strip().lower()
    if not normalized:
        return []

    tokens = [token for token in normalized.split() if token]
    matches: List[MedicineSearchMatch] = []

    for record in records:
        name = record.medicine_name.lower()
        generic = record.generic_name.lower()
        salt = record.salt_composition.lower()
        brand = (record.brand_name or "").lower()

        best_score = 0
        source = "medicine_name"

        if normalized in name:
            best_score, source = (100 if name.startswith(normalized) else 85), "medicine_name"
        if normalized in brand and brand:
            brand_score = 90 if brand.startswith(normalized) else 80
            if brand_score > best_score:
                best_score, source = brand_score, "brand_name"
        if normalized in generic:
            generic_score = 95 if generic == normalized else 82
            if generic_score > best_score:
                best_score, source = generic_score, "generic_name"
        if normalized in salt:
            salt_score = 92 if salt.startswith(normalized) else 78
            if salt_score > best_score:
                best_score, source = salt_score, "salt_composition"

        if best_score == 0 and len(tokens) > 1:
            combined = f"{name} {brand} {generic} {salt}"
            if all(token in combined for token in tokens):
                best_score, source = 60, "multi_field"

        if best_score > 0:
            matches.append(
                MedicineSearchMatch(record=record, match_source=source, score=best_score)
            )

    return sorted(matches, key=lambda item: (-item.score, item.record.medicine_name.lower()))
