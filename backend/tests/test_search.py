"""Unit tests for brand-agnostic medicine search matching."""

import sys
from pathlib import Path
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app.services.search import MedicineRecord, search_medicine_records  # noqa: E402


class TestMedicineSearch(unittest.TestCase):
    def setUp(self) -> None:
        self.catalog = [
            MedicineRecord(
                "m1",
                "Dolo 650 Tablet",
                "Paracetamol",
                "Paracetamol (650mg)",
                "Dolo",
            ),
            MedicineRecord(
                "m2",
                "Crocin 650 Advance",
                "Paracetamol",
                "Paracetamol (650mg)",
                "Crocin",
            ),
            MedicineRecord(
                "m3",
                "Combiflam Tablet",
                "Ibuprofen + Paracetamol",
                "Ibuprofen (400mg) + Paracetamol (325mg)",
                "Combiflam",
            ),
            MedicineRecord(
                "m4",
                "Azee 500 Tablet",
                "Azithromycin",
                "Azithromycin (500mg)",
                "Azee",
            ),
        ]

    def test_salt_search_matches_all_paracetamol_brands(self) -> None:
        results = search_medicine_records(self.catalog, "paracetamol")
        names = [match.record.medicine_name for match in results]
        self.assertEqual(len(names), 3)
        self.assertIn("Dolo 650 Tablet", names)
        self.assertIn("Crocin 650 Advance", names)
        self.assertIn("Combiflam Tablet", names)
        self.assertNotIn("Azee 500 Tablet", names)

    def test_brand_query_prioritizes_exact_brand(self) -> None:
        results = search_medicine_records(self.catalog, "dolo")
        self.assertEqual(results[0].record.medicine_name, "Dolo 650 Tablet")
        self.assertEqual(results[0].match_source, "medicine_name")

    def test_multi_token_search_across_fields(self) -> None:
        results = search_medicine_records(self.catalog, "ibuprofen 325mg")
        self.assertEqual(len(results), 1)
        self.assertEqual(results[0].record.medicine_name, "Combiflam Tablet")

    def test_empty_query_returns_empty_list(self) -> None:
        self.assertEqual(search_medicine_records(self.catalog, "   "), [])


if __name__ == "__main__":
    unittest.main()
