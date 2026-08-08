import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
REFINED = ["index.html", "about.html", "work.html", "reading.html", "library.html", "contact.html"]


class SiteRefinementTests(unittest.TestCase):
    def test_non_portfolio_pages_use_shared_shell(self):
        for filename in REFINED:
            source = (ROOT / filename).read_text(encoding="utf-8")
            self.assertIn('assets/site-shell.css', source, filename)
            self.assertIn('assets/site-shell.js', source, filename)

    def test_contact_preserves_closed_form_state(self):
        source = (ROOT / "contact.html").read_text(encoding="utf-8")
        self.assertIn('id="contactForm" hidden', source)
        shell = (ROOT / "assets" / "site-shell.css").read_text(encoding="utf-8")
        self.assertIn('[hidden]{display:none!important}', shell)

    def test_library_remains_horizontal_gallery(self):
        source = (ROOT / "library.html").read_text(encoding="utf-8")
        self.assertIn('class="gallery-guide"', source)
        self.assertIn('scroll-snap-type:x mandatory', source)

    def test_page_specific_structures_remain_distinct(self):
        about = (ROOT / "about.html").read_text(encoding="utf-8")
        work = (ROOT / "work.html").read_text(encoding="utf-8")
        reading = (ROOT / "reading.html").read_text(encoding="utf-8")
        self.assertIn('counter-reset:about-section', about)
        self.assertIn('class="fork-label"', work)
        self.assertEqual(work.count('class="v-card reveal"'), 2)
        self.assertIn('class="book-category"', reading)


if __name__ == "__main__":
    unittest.main()
