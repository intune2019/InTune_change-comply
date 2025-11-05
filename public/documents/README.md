How to add canonical PDFs

- Place your PDF files in this folder (public/documents).
- Use the slug-based filename convention matching the LegalOverview slugs. Examples:
  - privacy.pdf
  - terms.pdf
  - cookies.pdf
  - pentest-report.pdf
  - soc2-report.pdf
  - security-whitepaper.pdf

- After adding files, update index.json mapping to reference the filename for each slug, for example:
  {
    "privacy": "privacy.pdf",
    "terms": "terms.pdf"
  }

- Files placed in public/documents will be served statically by the app at /documents/<filename>.
- Keep AATL-signed letterhead PDFs here if you want them downloadable from the Legal & Reports page.
