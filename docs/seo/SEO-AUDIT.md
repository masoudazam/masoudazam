# Portfolio audit

Baseline masoudazam/masoudazam main d1fe95838c3a31264a2456dae10eb1bd4b3dd2a0. Pages serves the root of gh-pages b61fdb2 at https://masoudazam.github.io/masoudazam/. The live homepage matched the main docs copy. SECURITY.md governs publishing. No repository README, AGENTS, package build, manifest or deployment workflow was present.

Static UTF-8 HTML uses inline Bootstrap utilities and custom CSS, vanilla JS, local Manrope and Estedad, WebP previews, and shared gallery code. The noindex dashboard uses Chart.js and optional Google APIs. The homepage loads analytics only with consent. The contact form opens a draft. No server or database is required.

| Severity | Finding and location | Action |
|---|---|---|
| Critical | None observed in scope | Preserve CSP and consent tests |
| High | No canonical on any public content page. Demo query strings can duplicate the homepage. No project sitemap | Use four absolute trailing-slash URLs and submit XML |
| High | Persian text depends on JS and stored preference on all four pages | Localize browser metadata now. Plan separate static routes if Persian search is a priority |
| Medium | No entity graph or X cards. Only home had Open Graph | Connect profile, website, article and demos. Use existing public previews |
| Medium | Late inline consent changed mobile layout by 0.0852 at 412px when measurement.js was delayed | Resolve the panel in the initial UI script |
| Medium | Homepage C++ chip contrast 4.31 and language accessible names did not include visible labels | Adjust badge blue and include ENG and PRS |
| Low | Generic project actions and uneven page titles | Include project name in accessible labels and describe each topic |
| Low | Root robots.txt returned 404. Project sitemap also returned 404 | Publish sitemap. Only host owner can manage root policy |

Direct HTTPS GETs for home, pharmacy/, inventory/, stock-guide/ and analytics/ returned 200 without redirects. Observed TTFB in seconds was 0.433, 0.378, 0.178, 0.301 and 0.301 respectively. These are single measurements through the test environment. GitHub profile returned 200. The pages have viewport metadata, one H1 each, semantic landmarks and static English body copy. Project section headings and the stock example support the relevant queries. No invented employment, business entity, prices, ratings or deployed customer outcomes are justified. No index status or ranking data was available.

Baseline Lighthouse estimated 23,229 bytes of unused CSS at first paint and no JS byte savings. RTL, form, breakpoint and animation states need additional rules. Do not purge solely from one viewport. The inline stylesheet and Manrope increase initial HTML size. The existing responsive hero is prioritized, card images lazy and project previews keep intrinsic dimensions. Pages returned a 600-second cache lifetime on a sampled preview. Third-party analytics remains optional.
