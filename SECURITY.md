# Portfolio security
GitHub Pages publishes the gh-pages root. Only copy reviewed public files from docs. All scripts and configuration are public. Never publish credentials, personal records, real invoices or access tokens. Use synthetic data for gallery screenshots. If a secret is committed, revoke it at its provider immediately.

Run python3 scripts/refresh_integrity.py after editing JS, inline CSS, inline scripts or ga-config.js. Check the diff, including integrity hashes, before publishing. Run gitleaks dir --redact . and gitleaks git --log-opts=--all --redact . before release. Keep local script line endings LF.

The analytics page is a public client. Google controls report access. Use the GA4 Viewer role for read-only staff and restrict OAuth origins to a dedicated trusted HTTPS origin. Other projects on the same GitHub Pages hostname share its origin. Review their trust before enabling OAuth. Use a separate origin for private tools. A robots directive does not enforce authorization.

GitHub Pages controls response headers and traffic quotas. To require anti-framing, serve through a host supporting a Content-Security-Policy response header with frame-ancestors 'none', plus X-Content-Type-Options nosniff and a restrictive Permissions-Policy. Preserve the OAuth popup flow. Enforce request limits at the edge if needed.
