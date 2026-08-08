import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
NODE = shutil.which("node")


def check_local_references():
    missing = []
    for page in ROOT.glob("*.html"):
        text = page.read_text(encoding="utf-8")
        for attribute in ("href", "src"):
            for reference in re.findall(rf'{attribute}="([^"]+)"', text):
                if reference.startswith(("http:", "https:", "mailto:", "#", "data:")):
                    continue
                if "${" in reference:
                    continue
                target = ROOT / reference.split("#", 1)[0]
                if not target.exists():
                    missing.append((page.name, reference))
    if missing:
        raise AssertionError(f"Missing local references: {missing}")


def check_javascript():
    if not NODE:
        raise RuntimeError("Node.js is required for JavaScript syntax validation")
    subprocess.run([NODE, "--check", ROOT / "portfolio-data.js"], check=True)
    portfolio = (ROOT / "portfolio.html").read_text(encoding="utf-8")
    scripts = re.findall(r"<script(?: [^>]*)?>(.*?)</script>", portfolio, re.S)
    with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as handle:
        handle.write("\n".join(scripts))
        script_path = Path(handle.name)
    try:
        subprocess.run([NODE, "--check", script_path], check=True)
    finally:
        script_path.unlink(missing_ok=True)


if __name__ == "__main__":
    check_local_references()
    check_javascript()
    print(f"Checked {len(list(ROOT.glob('*.html')))} HTML pages; local references and JavaScript syntax are valid.")
