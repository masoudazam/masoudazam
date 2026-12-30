# Masoud Azam

Software developer and founder of **Azam Technologies**, based in Afghanistan.

I build websites, desktop software, and business management systems for practical workflows: inventory, sales, reporting, and data-driven decisions.

## Selected work

- **[Personal portfolio](https://masoudazam.github.io/masoudazam/)** — English and Dari project showcases, services, and technical work.
- [Pharmacy PRO](https://masoudazam.github.io/masoudazam/pharmacy/) — a pharmacy-management application in development; current trial is for synthetic data only.
- [Inventory PRO](https://masoudazam.github.io/masoudazam/inventory/) — inventory and stock-management software.
- Azam VIN Checker and Azam Business Core — ongoing automotive and business software projects.

## Technologies

C# · .NET · ASP.NET Core · SQL Server · SQLite · HTML · CSS · JavaScript

[Portfolio](https://masoudazam.github.io/masoudazam/) · [Azam Technologies links](https://masoudazam.github.io/azam-link/) · [GitHub](https://github.com/masoudazam)

---

## About this repository

This repository also maintains the bilingual static portfolio.

- `docs/`: site source and assets. `docs/seo/` holds engineering documentation, not deployment content.
- `scripts/`: offline SEO validation and integrity-hash maintenance.
- `tests/seo/`: historical screenshots documenting SEO changes.
- [Security and release guidance](SECURITY.md).

Run from the repository root with Python 3.10 or newer:

```sh
python3 scripts/check_seo.py
```

After editing scripts or inline styles, run `python3 scripts/refresh_integrity.py`, inspect the changes, then rerun validation. Follow [release and maintenance guidance](docs/seo/SEO-MAINTENANCE.md); publish reviewed website content only, excluding engineering notes.
