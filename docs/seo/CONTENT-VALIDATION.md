# Content acceptance · baseline 6617892

All checks below concern the review branch. The deployment architecture remains unchanged.

|Criterion|Status|Evidence / bounds|
|---|---|---|
|English copy, grammar and spelling|PASS|Editorial review of public content, forms, captions, consent, titles and English analytics messages.|
|Dari copy, grammar, spelling and tone|PASS|Reviewed the four page pairs, localized messages, control labels, compounds, financial terms and examples.|
|Literary clarity and branding|PASS|Replaced generic promises with workflows. Preserved the student introduction, stack and contacts.|
|Keywords and intent|PASS|See KEYWORD-STRATEGY. No volumes or rank claims.|
|Project accuracy and equivalent facts|PASS|Compared the portfolio's documented screens and examples. Pharmacy 100 − 64 − 5 = 31 AFN. Inventory 65 − 42 − 5 = 18 USD. SSH remains a lab.|
|Independent verification of desktop binaries|NOT VERIFIED|This review covers portfolio evidence only.|
|Calls to action and contact|PASS|Both project links through to correct demo subjects in each language at 390 and 1440. Checked required fields and mailto construction with synthetic values. No email sent.|
|Heading hierarchy, metadata, schema, links|PASS|One H1 per page. Inspected section and example headings. Compared page entity names and descriptions to head fields and identifiers to baseline. python check_seo.py validated 9 pages, 232 references and 8 sitemap URLs.|
|Preserve earlier SEO and speed work|PASS|Canonical links, alternates, robots, structured IDs and inline styles compared with baseline. Sitemap, images, CSS and fonts unchanged.|
|JS, CSP and script integrity|PASS|Node syntax checks for inline and external scripts. Regenerated hashes with refresh_integrity.py and verified repeat run produced no diff. No CSP or script errors in tested flows.|
|Responsive layout and translation|PASS|Chromium local fixtures at 375, 390, 768, 1024, 1440 and 1920 CSS px. Loaded all eight public URLs at each width. Both switch directions, title and description, mobile menu where visible, card and button bounds, no horizontal overflow. Text ink extended 4–6 px outside some line boxes with visible overflow. No clipping detected.|
|Galleries|PASS|Both project pages in both languages. Selected dark and light, opened viewer, cycled through all six images and checked decoding.|
|Consent|PASS|Local files served through Playwright interception at the production hostname. Denial suppressed tag requests. Footer opt-in initiated a stubbed tag request, revocation cleared the active tag on reload. No live analytics sent.|
|No functional or visual regressions observed in these checks|PASS|Test environment used reduced motion. No CSS changes.|
|Physical devices, screen readers, other engines, field metrics and search ranking|NOT VERIFIED|No claims beyond these tests.|
|Content documentation|PASS|Original and revised text, source scope, reasons and benefits in CONTENT-CHANGELOG.md.|
|GitHub review|PASS|Posted the [follow-up](https://github.com/masoudazam/masoudazam/pull/1#issuecomment-7926530022) on merged #1. [PR #2](https://github.com/masoudazam/masoudazam/pull/2) is open for review on the same branch.|
|No production release|PASS|Changes target the existing feature branch only.|

## Performance

Lighthouse 12.8.2 mobile performance, headless Chromium, local gzip servers under /masoudazam/. One baseline, one intermediate and one final run per language. The small sample cannot establish causation or steady-state speed.

|Build|Score|FCP ms|LCP ms|TBT ms|CLS|
|---|---:|---:|---:|---:|---:|
|English baseline|100|1225|1583|57|0|
|English intermediate|100|1203|1503|90|0|
|English final|99|1207|1582|122|0|
|Dari baseline|82|1656|1963|679|0|
|Dari intermediate|99|1652|1952|0|0|
|Dari final|99|1656|1956|0|0.0002|

PASS for final lab LCP below 2.5 s, CLS below 0.1 and TBT below 200 ms. NOT VERIFIED for stable improvement. Repeat the English run on a quiet machine before attributing the TBT difference to the revision.
