"""Generate the template-style, text-selectable resume. Requires ReportLab."""
import json
from pathlib import Path
from shutil import copy2
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Flowable

ROOT = Path(__file__).resolve().parents[1]
FACTS = json.loads((ROOT / "lib" / "profile-facts.json").read_text(encoding="utf-8"))
PROJECTS = json.loads((ROOT / "lib" / "project-facts.json").read_text(encoding="utf-8"))
OUTPUT = ROOT / "public" / "Maruthi_Yenumula_Resume.pdf"
BACKUP = ROOT / "tmp" / "pdfs" / "resume-before-reference-format-2026-12-17.pdf"
if OUTPUT.exists() and not BACKUP.exists():
    BACKUP.parent.mkdir(parents=True, exist_ok=True)
    copy2(OUTPUT, BACKUP)

# Embedded serif text resembles the supplied template and remains selectable.
FONT_DIR = Path("C:/Windows/Fonts")
if (FONT_DIR / "times.ttf").exists():
    for font, filename in [("ResumeSerif", "times.ttf"), ("ResumeSerif-Bold", "timesbd.ttf"), ("ResumeSerif-Italic", "timesi.ttf"), ("ResumeSerif-BoldItalic", "timesbi.ttf")]:
        pdfmetrics.registerFont(TTFont(font, str(FONT_DIR / filename)))
    pdfmetrics.registerFontFamily("ResumeSerif", normal="ResumeSerif", bold="ResumeSerif-Bold", italic="ResumeSerif-Italic", boldItalic="ResumeSerif-BoldItalic")
    FONT = "ResumeSerif"
else:
    FONT = "Times-Roman"

BOLD = "ResumeSerif-Bold" if FONT == "ResumeSerif" else "Times-Bold"
BODY = ParagraphStyle("Body", fontName=FONT, fontSize=10.8, leading=13.8, textColor=colors.black, spaceAfter=5)
BULLET = ParagraphStyle("Bullet", parent=BODY, leftIndent=25, firstLineIndent=0, bulletIndent=13, bulletFontName=FONT, bulletFontSize=8, spaceAfter=5)
PROJECT = ParagraphStyle("Project", parent=BODY, leftIndent=11, firstLineIndent=0, bulletIndent=0, bulletFontName=FONT, bulletFontSize=10)
HEADING = ParagraphStyle("Heading", parent=BODY, fontName=BOLD, spaceBefore=3, spaceAfter=3, keepWithNext=True)

class SectionRule(Flowable):
    def __init__(self, title):
        super().__init__()
        self.title = title
        self.height = 25
        self.keepWithNext = True

    def wrap(self, available_width, available_height):
        self.width = available_width
        return self.width, self.height

    def draw(self):
        self.canv.setFillColor(colors.black)
        self.canv.setFont(FONT, 11.5)
        self.canv.drawString(0, 10, self.title.upper())
        self.canv.setLineWidth(.5)
        self.canv.line(0, 6, self.width, 6)

class Header(Flowable):
    def __init__(self):
        super().__init__()
        self.height = 66

    def wrap(self, available_width, available_height):
        self.width = available_width
        return self.width, self.height

    def draw(self):
        canvas = self.canv
        canvas.setFillColor(colors.black)
        canvas.setFont(BOLD, 18)
        canvas.drawString(0, 47, "Maruthi Yenumula")
        canvas.setFont(FONT, 10.5)
        label = "maruthi-portfolio-iota.vercel.app"
        canvas.drawString(0, 30, label)
        canvas.linkURL("https://maruthi-portfolio-iota.vercel.app/", (0, 28, pdfmetrics.stringWidth(label, FONT, 10.5), 41), relative=1)
        email = FACTS["email"]
        canvas.setFont(FONT, 10)
        canvas.drawRightString(self.width, 48, "Email: " + email)
        canvas.linkURL("mailto:" + email, (self.width - pdfmetrics.stringWidth("Email: " + email, FONT, 10), 46, self.width, 59), relative=1)
        canvas.drawRightString(self.width, 31, "Mobile: +91 84979 87514")
        links = [
            ("github.com/maruthi-user", "https://github.com/maruthi-user"),
            ("LinkedIn", "https://www.linkedin.com/in/maruthi-y-5512a4423"),
        ]
        x = 0
        for index, (label, url) in enumerate(links):
            if index:
                canvas.drawString(x, 12, " | ")
                x += pdfmetrics.stringWidth(" | ", FONT, 10)
            canvas.drawString(x, 12, label)
            width = pdfmetrics.stringWidth(label, FONT, 10)
            canvas.linkURL(url, (x, 10, x + width, 23), relative=1)
            x += width

class EntryHeading(Flowable):
    """Two text rows: institution/employer and location, degree/role and dates."""
    def __init__(self, title, detail, location, period):
        super().__init__()
        self.title, self.detail, self.location, self.period = title, detail, location, period
        self.height = 37
        self.keepWithNext = True

    def wrap(self, available_width, available_height):
        self.width = available_width
        return self.width, self.height

    def draw(self):
        canvas = self.canv
        canvas.setFillColor(colors.black)
        canvas.circle(2, 24, 1.7, stroke=0, fill=1)
        canvas.setFont(BOLD, 11)
        canvas.drawString(11, 24, self.title)
        canvas.setFont(FONT, 10.8)
        canvas.drawRightString(self.width, 24, self.location)
        canvas.setFont("ResumeSerif-Italic" if FONT == "ResumeSerif" else "Times-Italic", 10.5)
        canvas.drawString(11, 10, self.detail)
        canvas.drawRightString(self.width, 10, self.period)

story = [Header()]

def p(text, style=BODY):
    story.append(Paragraph(text, style))

def b(text):
    story.append(Paragraph(text, BULLET, bulletText="○"))

def section(title):
    story.append(SectionRule(title))

def link(url, label):
    return f'<link href="{url}">{escape(label)}</link>'

section("Education")
story.append(EntryHeading("Mohan Babu University", "Master of Computer Applications (MCA)", "Tirupati, India", "2023 - 2025"))
story.append(EntryHeading("Acharya Nagarjuna University", "Bachelor of Science in Computer Science", "Guntur, India", "2020 - 2023"))

section("Experience")
story.append(EntryHeading("First Partner Consulting", FACTS["employmentRole"], "Hyderabad, India", FACTS["employmentPeriod"].replace("–", "-")))
for office_project in PROJECTS["office"]:
    for bullet in office_project["resumeBullets"]:
        b("<b>" + escape(bullet["label"]) + ":</b> " + escape(bullet["text"]))
b("<b>Deployment:</b> Deployed frontend and backend applications on AWS and DigitalOcean, using Git and GitHub for version control.")

section("Projects")
for personal_project in PROJECTS["personal"]:
    text = "<b>" + link(personal_project["repo"], personal_project["name"]) + ":</b> " + escape(personal_project["summary"])
    if personal_project["live"]:
        text += " " + link(personal_project["live"], "Live demo")
    story.append(Paragraph(text, PROJECT, bulletText="•"))

section("Programming Skills")
p(" | ".join(escape(skill) for skill in FACTS["coreSkills"][:4]))
p(" | ".join(escape(skill) for skill in FACTS["coreSkills"][4:]))

doc = SimpleDocTemplate(str(OUTPUT), pagesize=A4, rightMargin=42, leftMargin=42, topMargin=32, bottomMargin=32, title="Maruthi Yenumula - Java Full Stack Developer", author="Maruthi Yenumula")
doc.build(story)
print(OUTPUT)
