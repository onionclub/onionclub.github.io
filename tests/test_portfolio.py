import json
import re
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DATA_FILE = ROOT / "portfolio-data.js"
PORTFOLIO_FILE = ROOT / "portfolio.html"
EXISTING_PAGES = [
    "index.html",
    "library.html",
    "about.html",
    "reading.html",
    "work.html",
    "contact.html",
]

ALLOWED_AFFILIATIONS = {
    "STILLED.", "STILLED ARCHIVE", "GHOST", "N3SS", "NESS", "CONTRIBUTION"
}
ALLOWED_CATEGORIES = {
    "Platforms & Infrastructure",
    "Software & Instruments",
    "Sites & Ventures",
    "Research & Knowledge Tools",
    "Utilities & Automation",
    "Game Development",
}
ALLOWED_STATUSES = {
    "Beta / Active",
    "Mature / Working",
    "Mature / In Use",
    "Live",
    "Working",
    "Prototype",
    "Complete / Retired",
    "Complete",
    "Retired",
    "Early Experiment",
}
ALLOWED_STAGES = {"released", "motion", "internal", "archive", "labs"}


def extract_assignment(text, name):
    match = re.search(rf"window\.{name}\s*=\s*(\[.*?\]);", text, re.S)
    if not match:
        raise AssertionError(f"Missing window.{name} assignment")
    return json.loads(match.group(1))


class PortfolioDataTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = DATA_FILE.read_text(encoding="utf-8")
        cls.projects = extract_assignment(cls.source, "PORTFOLIO_PROJECTS")
        cls.categories = extract_assignment(cls.source, "PORTFOLIO_CATEGORIES")

    def test_public_dataset_has_expected_scope(self):
        self.assertEqual(len(self.projects), 26)
        self.assertEqual({item["name"] for item in self.categories}, ALLOWED_CATEGORIES)

    def test_records_follow_public_contract(self):
        required = {
            "id", "name", "affiliation", "category", "status", "stage",
            "summary", "stack", "problem", "built", "mechanism",
            "decisions", "limitations",
        }
        ids = []
        for project in self.projects:
            self.assertTrue(required.issubset(project), project.get("name"))
            self.assertIn(project["affiliation"], ALLOWED_AFFILIATIONS)
            self.assertIn(project["category"], ALLOWED_CATEGORIES)
            self.assertIn(project["status"], ALLOWED_STATUSES)
            self.assertIn(project["stage"], ALLOWED_STAGES)
            ids.append(project["id"])
        self.assertEqual(len(ids), len(set(ids)))

    def test_corrected_projects_and_maturity_are_preserved(self):
        by_name = {project["name"]: project for project in self.projects}
        self.assertEqual(by_name["Stilled Archive"]["status"], "Beta / Active")
        self.assertEqual(by_name["Zenith"]["status"], "Mature / Working")
        self.assertEqual(by_name["AI Company / Paperclip"]["stage"], "internal")
        self.assertEqual(by_name["AI Company / Paperclip"]["status"], "Retired")
        self.assertEqual(by_name["Ghost"]["domain"], "ASHERSEC.COM")
        self.assertEqual(by_name["Synaptic-cc Extensions"]["affiliation"], "CONTRIBUTION")
        self.assertIn("pipelineTrials", by_name["AI Company / Paperclip"])
        self.assertEqual(len(by_name["AI Company / Paperclip"]["pipelineTrials"]), 3)
        for name in ("State", "Paülse", "EXAM OS", "SIGNAL", "Emberwood", "Roblox Fantasy RPG"):
            self.assertEqual(by_name[name]["stage"], "labs")

    def test_featured_hierarchy_is_explicit(self):
        featured = [project for project in self.projects if project.get("featured")]
        self.assertEqual(len(featured), 11)
        self.assertEqual(
            [project["stage"] for project in featured],
            ["released"] * 4 + ["internal"] + ["motion"] * 6,
        )

    def test_removed_audit_artifacts_are_not_standalone_projects(self):
        names = {project["name"] for project in self.projects}
        removed = {
            "State Architecture Engine", "The Observatory", "Recorder App",
            "Foundry Church", "Chickini", "Practical Innovations", "Topic Pulse",
            "Anna's Archive MCP", "PNGTuber Expression System",
        }
        self.assertTrue(names.isdisjoint(removed))

    def test_public_source_avoids_sensitive_patterns(self):
        lowered = self.source.lower()
        forbidden = [
            "api_key", "secret_key", "bearer ", "password=",
            "c:\\users\\", "d:\\", "permission-bypass", "0.0.0.0",
            "weak credential", "permissive cors",
        ]
        for pattern in forbidden:
            self.assertNotIn(pattern, lowered)
        self.assertIsNone(re.search(r"sk-[a-z0-9]{10,}", lowered))


class PortfolioPageTests(unittest.TestCase):
    def test_portfolio_page_has_required_structure(self):
        source = PORTFOLIO_FILE.read_text(encoding="utf-8")
        for marker in (
            'id="collectionSummary"', 'id="releasedGrid"', 'id="motionGrid"',
            'id="internalGrid"', 'id="archiveSections"', 'id="labsRegister"',
            'id="projectDialog"', 'aria-labelledby="dialogTitle"',
            'id="dialogTrials"',
            'src="portfolio-data.js"',
        ):
            self.assertIn(marker, source)
        self.assertNotRegex(source, r">\s*29\s+(?:projects|artifacts)")

    def test_polished_dossiers_and_controls_are_accessible(self):
        source = PORTFOLIO_FILE.read_text(encoding="utf-8")
        for label in (
            "Purpose", "What I built", "Mechanism / architecture",
            "Why I made it", "Current state", "Tradeoffs / limitations",
        ):
            self.assertIn(f">{label}<", source)
        self.assertIn('aria-haspopup="dialog"', source)
        self.assertIn('aria-expanded="false"', source)
        self.assertIn('data-stage="', source)
        self.assertIn('class="lab-index"', source)
        self.assertIn('class="dossier-index"', source)
        self.assertIn('id="stilledEcosystem"', source)
        self.assertIn("OBJECTIVE DOMAINS", source)

    def test_every_existing_page_links_to_portfolio(self):
        for filename in EXISTING_PAGES:
            source = (ROOT / filename).read_text(encoding="utf-8")
            self.assertIn('href="portfolio.html"', source, filename)

    def test_work_page_keeps_venture_purpose(self):
        source = (ROOT / "work.html").read_text(encoding="utf-8")
        self.assertIn("Ghost Security Services", source)
        self.assertIn("Stilled.", source)
        self.assertIn("/ ventures · 02", source)


if __name__ == "__main__":
    unittest.main()
