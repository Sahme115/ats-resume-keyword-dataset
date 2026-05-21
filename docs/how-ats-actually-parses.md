# How ATS Actually Parses Resumes

Myth-busting for candidates and builders. Based on common ATS behavior (Greenhouse, Lever, Workday, iCIMS patterns) — not vendor secrets.

---

## Myth 1 — "ATS gives you a score out of 100"

**Reality:** Most systems **filter and rank**, not score like a test. A "72% match" UI is often a third-party guess, not the employer's ATS.

**What to do:** Match keywords in real bullets; ignore fake percentage widgets.

---

## Myth 2 — "PDFs always break ATS"

**Reality:** **Text-based PDFs** parse fine on modern systems. **Scanned image PDFs** fail.

**Test:** Select all text in your PDF. If you can't, ATS can't either.

---

## Myth 3 — "Keyword stuffing in white font works"

**Reality:** Many systems strip hidden text; recruiters see it as fraud.

**What to do:** Use [keyword dataset](../data/keywords.json) inside legitimate bullets.

---

## Myth 4 — "Two-column templates are always safe"

**Reality:** Multi-column layouts can scramble read order for parsers.

**What to do:** One column for Experience, Education, Skills.

---

## Myth 5 — "You need to match every JD keyword"

**Reality:** Recruiters care about **top 8–12** role signals. Listing 40 tools reads as spam.

---

## What parsers reliably extract

- Job titles and company names (from Experience headings)
- Dates (YYYY or Month YYYY)
- Plain-text bullets under standard headings
- Skills tokens in a Skills section

## What parsers struggle with

- Tables used for layout
- Headers/footers with contact info repeated
- Icons instead of text for skills
- Graphics-heavy Canva resumes

---

## Practical ATS pass (5 min)

1. Text-selectable PDF
2. Headings: Experience, Education, Skills
3. 8–12 JD keywords appear in bullets
4. Tool names spelled exactly (PostgreSQL not "SQL databases")
5. No hidden text

Full framework: [recruiter-resume-audit-framework](https://github.com/Sahme115/recruiter-resume-audit-framework) Step 3.

---

## See also

- [cvpage.org ATS checker](https://cvpage.org/ats-resume-checker)
- Article: [How ATS actually works](https://cvpage.org/blog/how-ats-actually-works)
- Article: [Resume keyword scanner guide](https://cvpage.org/blog/resume-keyword-scanner-guide)

