# Methodology

## How entries were created

1. **Job description sampling** — common requirements from public postings (2024–2026) for each role family.
2. **Recruiter vocabulary** — terms that appear in phone-screen rubrics, not just JD buzzwords.
3. **Parse safety** — keywords chosen as plain ASCII tokens ATS parsers reliably extract.
4. **Bullet pairing** — every keyword has an example bullet that passes credibility rules (no invented metrics).

## What we excluded

- White-text / hidden keyword stuffing patterns
- Generic soft skills without tool anchors ("team player")
- Duplicates that differ only by hyphenation

## Levels

- **junior** — IC0–2, internship-to-early
- **mid** — IC3–5, owns features
- **senior** — IC6+, owns systems or teams

## Extending the dataset

1. Fork the repo
2. Add entries to `data/keywords.json`
3. Regenerate role split: filter by `role` slug
4. Run `node scripts/validate.mjs`
5. Open PR with source (posting link or rubric reference)

## Limitations

- English-only
- US/EU-centric tool names
- Not a guarantee of ATS match score — parsing ≠ ranking

