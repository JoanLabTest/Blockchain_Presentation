#!/usr/bin/env python3
"""Checks for the static reference files under /api/v1/."""

import json
import os
import unittest

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = os.path.join(BASE, "api", "v1")
SEARCH_FILES = ["entities.json", "narratives.json", "research.json", "system.json"]
BANNED = ["dcm core telemetry", "\"observed\"", "peer-reviewed internal", "high conviction", "10.5281", "grade a"]


def load(name):
    with open(os.path.join(API, name), encoding="utf-8") as f:
        return json.load(f)


class TestApiV1(unittest.TestCase):
    def test_all_files_parse(self):
        for name in os.listdir(API):
            if name.endswith(".json"):
                load(name)

    def test_catalog_lists_existing_files(self):
        files = load("metadata.json")["data"]["files"]
        for entry in files.values():
            for path in entry.get("paths", [entry.get("path")]):
                self.assertTrue(os.path.exists(os.path.join(BASE, path.lstrip("/"))), path)

    def test_no_fabricated_labels(self):
        for name in os.listdir(API):
            if name.endswith(".json"):
                text = open(os.path.join(API, name), encoding="utf-8").read().lower()
                for word in BANNED:
                    self.assertNotIn(word, text, f"{name} contains '{word}'")

    def test_search_entries_point_to_pages(self):
        for name in SEARCH_FILES:
            for item in load(name)["data"]:
                url = item["urlPath"]
                for lang in ("en", "fr"):
                    path = url[lang] if isinstance(url, dict) else url
                    full = os.path.join(BASE, lang, path)
                    self.assertTrue(os.path.exists(full), f"{name}:{item['id']} -> {lang}/{path}")

    def test_lcr_values_have_source(self):
        lcr = load("lcr-velocity.json")
        self.assertIn("BCBS 238", lcr["source"])


if __name__ == "__main__":
    unittest.main()
