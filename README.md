# ATS Resume Keyword Dataset

> Structured ATS keywords by role — with synonyms and example bullets that parse cleanly and read like a human wrote them.

Open dataset for job seekers, resume tools, and researchers. **120+ entries** across 10 roles. MIT licensed.

## Downloads

- [ATS keyword cheat sheet (PDF)](downloads/ats-keyword-cheatsheet.pdf) — 8 role families, one page
- [Same cheat sheet as Markdown](downloads/ats-keyword-cheatsheet.md)

## Live tool preview

This dataset feeds the keyword-match step at [cvpage.org/ats-resume-checker](https://cvpage.org/ats-resume-checker):

![ATS Resume Checker UI](screenshots/ats-checker.png)

![Companion humanizer flow](screenshots/humanizer-empty.png)

---

## Schema

```json
{
  "role": "software-engineer",
  "level": "mid",
  "category": "technical",
  "keyword": "Kubernetes",
  "synonyms": ["k8s", "EKS", "GKE"],
  "example_bullet": "Ran production workloads on EKS with Helm charts."
}
```

| Field | Description |
| --- | --- |
| `role` | Role slug (see `data/by-role/`) |
| `level` | junior · mid · senior |
| `category` | Domain grouping (technical, soft, channel, etc.) |
| `keyword` | Primary ATS token |
| `synonyms` | Alternate spellings/tools |
| `example_bullet` | Credible bullet using the keyword in context |

---

## Files

| File | Purpose |
| --- | --- |
| [data/keywords.json](data/keywords.json) | Full dataset |
| [data/keywords.csv](data/keywords.csv) | CSV export |
| [data/by-role/*.json](data/by-role/) | Per-role splits |
| [docs/methodology.md](docs/methodology.md) | How entries were sourced |
| [docs/how-ats-actually-parses.md](docs/how-ats-actually-parses.md) | ATS myth-busting |
| [scripts/validate.mjs](scripts/validate.mjs) | Schema validator |

---

## Quick use

```bash
node scripts/validate.mjs
```

```python
import json
data = json.load(open("data/keywords.json"))
se = [e for e in data if e["role"] == "software-engineer"]
```

**Rule:** Put keywords inside real bullets — never a hidden keyword footer.

---

## Roles covered

- software-engineer · product-manager · data-analyst · marketing · sales · design · operations · finance · customer-success · engineering-management

## ATS pass vs fail

- [examples/ats-pass-vs-fail/](examples/ats-pass-vs-fail/) — 3 pass, 3 fail patterns
- [docs/keyword-density.md](docs/keyword-density.md) — 8–12 keywords in bullets, not footers

---

## License

MIT. Commercial use OK. No warranty on hiring outcomes.

<!-- ===== SHARED FOOTER — copy verbatim into the bottom of every repo README ===== -->

---

## Related repositories

Part of an open resource set for resume credibility, ATS, and recruiter-grade rewriting:

- [ai-resume-humanizer-prompts](https://github.com/Sahme115/ai-resume-humanizer-prompts) — prompt library for rewriting AI-sounding resumes
- [chatgpt-resume-before-after-examples](https://github.com/Sahme115/chatgpt-resume-before-after-examples) — annotated bad-vs-improved resume samples
- [recruiter-resume-audit-framework](https://github.com/Sahme115/recruiter-resume-audit-framework) — 5-step framework recruiters actually use
- [ats-resume-keyword-dataset](https://github.com/Sahme115/ats-resume-keyword-dataset) — structured ATS keyword dataset by role
- [awesome-ai-resume-resources](https://github.com/Sahme115/awesome-ai-resume-resources) — curated list of prompts, tools, and recruiter resources

## Live tool

Try the full recruiter-grade audit pipeline (Analyze → Critique → Rewrite, no fabricated metrics):

**[https://cvpage.org](https://cvpage.org)**

Specific tools:

- [Resume Humanizer](https://cvpage.org/resume-humanizer) — rewrite ChatGPT-sounding bullets
- [ATS Resume Checker](https://cvpage.org/ats-resume-checker) — keyword + parse audit
- [Resume Credibility Checker](https://cvpage.org/resume-credibility-checker) — recruiter-style audit
- [ChatGPT Resume Fix](https://cvpage.org/chatgpt-resume-fix) — fix AI-generated drafts
- [Rewrite Resume Bullets](https://cvpage.org/rewrite-resume-bullets) — line-by-line rewriter

## Further reading

Deep-dive articles that pair with this repository:

- [Why recruiters hate AI-generated resumes](https://cvpage.org/blog/why-recruiters-hate-ai-generated-resumes)
- [Signs your resume sounds like ChatGPT](https://cvpage.org/blog/signs-your-resume-sounds-like-chatgpt)
- [How recruiters spot fake resumes](https://cvpage.org/blog/how-recruiters-spot-fake-resumes)
- [What recruiters notice in 6 seconds](https://cvpage.org/blog/what-recruiters-notice-in-6-seconds)
- [How ATS actually works](https://cvpage.org/blog/how-ats-actually-works)
- [How to rewrite weak bullet points](https://cvpage.org/blog/how-to-rewrite-weak-bullet-points)
- [Resume credibility signals](https://cvpage.org/blog/resume-credibility-signals)

## License

[MIT](./LICENSE) — free to fork, adapt, and use commercially. Attribution appreciated but not required.

## Contributing

Issues and PRs welcome. Please keep the quality bar high: examples must be realistic, prompts must be tested, and no keyword-stuffed contributions.

