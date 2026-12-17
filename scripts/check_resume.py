"""Check the public PDF against shared facts; --built also checks generated HTML."""
import argparse
from html.parser import HTMLParser
import json
from pathlib import Path
import re

import pdfplumber

ROOT = Path(__file__).resolve().parents[1]
facts = json.loads((ROOT / "lib/profile-facts.json").read_text(encoding="utf-8"))
projects = json.loads((ROOT / "lib/project-facts.json").read_text(encoding="utf-8"))
args = argparse.ArgumentParser()
args.add_argument("--built", action="store_true", help="Check .next output after npm run build")
options = args.parse_args()

def normalized(text):
    return " ".join(text.split())

def require(condition, message):
    if not condition:
        raise SystemExit("FAIL: " + message)

require(len(facts["coreSkills"]) == 7, "Expected seven core skill groups")
all_projects = projects["office"] + projects["personal"]
require(len({p["slug"] for p in all_projects}) == len(all_projects), "Duplicate project identifiers")

with pdfplumber.open(ROOT / "public/Maruthi_Yenumula_Resume.pdf") as document:
    require(len(document.pages) == 1, "Resume must fit on one page")
    text = normalized(" ".join(page.extract_text() or "" for page in document.pages))
    require("(cid:" not in text, "Unreadable PDF glyphs")
    require(facts["employmentRole"] in text, "Employment title differs from shared facts")
    require(facts["employmentPeriod"].replace("–", "-") in text, "Employment date differs from shared facts")
    require(facts["email"] in text, "Contact email differs from shared facts")
    require(not re.search(r"\b(?:Intern|Trainee)\b", text, re.I), "Outdated role wording")
    for skill in facts["coreSkills"]:
        require(skill in text, "Missing resume skill: " + skill)
    for project in projects["office"]:
        require(project["name"] in text, "Missing office project: " + project["name"])
        for bullet in project["resumeBullets"]:
            require(normalized(bullet["text"]) in text, "Stale office project bullet: " + bullet["label"])
    uris = {link["uri"] for page in document.pages for link in page.hyperlinks if link.get("uri")}
    for project in projects["personal"]:
        require(project["name"] in text and normalized(project["summary"]) in text, "Stale personal project: " + project["name"])
        require(project["repo"] in uris, "Missing project source link: " + project["name"])
        if project["live"]:
            require(project["live"] in uris, "Missing project demo link: " + project["name"])
    require(all(0 <= c["x0"] < c["x1"] <= page.width and 0 <= c["top"] < c["bottom"] <= page.height for page in document.pages for c in page.chars), "Text extends beyond a page")

if options.built:
    class VisibleText(HTMLParser):
        def __init__(self):
            super().__init__()
            self.parts = []
            self.skip = 0

        def handle_starttag(self, tag, attributes):
            if tag in ("script", "style"):
                self.skip += 1

        def handle_endtag(self, tag):
            if tag in ("script", "style"):
                self.skip -= 1

        def handle_data(self, data):
            if not self.skip:
                self.parts.append(data)

    parser = VisibleText()
    parser.feed((ROOT / ".next/server/app/index.html").read_text(encoding="utf-8"))
    site_text = normalized(" ".join(parser.parts))
    for project in all_projects:
        require(project["name"] in site_text, "Missing website project: " + project["name"])
        require(normalized(project["summary"]) in site_text, "Website summary differs: " + project["name"])
    require(facts["employmentStartLabel"] in site_text, "Website joining date differs")
    require(facts["email"] in site_text, "Website contact differs")
    require(not re.search(r"\b(?:Intern|Trainee)\b", site_text, re.I), "Outdated website role wording")
    print("PASS: generated website and PDF match all four shared projects, dates and contact details")

print("PASS: one-page resume, seven skills, project links, readable text and page bounds")
