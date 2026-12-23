# BRIEF.md: Portfolio
Single source of truth for every AI and tool touching this repo. If it isn't here, ask before assuming.

## 1. Goal and audience
- Goal: get shortlisted for internships/placements. Secondary: inbound freelance work.
- Primary reader: a recruiter or engineer with ~90 seconds, probably on a phone.
- Also: hackathon judges, local business owners (via a small "Work with me" block).
- Success test: in 30 seconds the reader knows what I build, has seen one thing running, and can find my contact.

## 2. Positioning
Headline candidates (decide in the design bake-off):
- A: "I build software that works without the usual crutches: no cloud, no network, no babysitting."
- B: "Offline-first systems and autonomous tools, shipped to real users."
Sub-line: Ayush Yadav — 2nd year (3rd sem) B.Tech student at United College of Engineering and Research (AKTU). Open to internships.
Accounts: Personal GitHub `ShadowGeek2006`; studio/team org `Entropy-Studios01` (with 4 collaborators — 5-person team; credit team/org work transparently).

Three proof threads. Every featured project must map to at least one:
1. Works without infrastructure: HyperDrop, SETU, NearSense
2. Runs without supervision: SecureScan+, AdEngine, AI Video Engine, agents
3. Ships to real users: Furniture Web Service, client sites

## 3. Voice
- First person, plain, specific. Numbers over adjectives. Short sentences.
- Say what broke and what I changed. Every case study has "What I'd do differently".
- Banned: passionate, cutting-edge, seamless, leverage, revolutionary, ninja, "I love building...".
- Claim rule: every claim traces to a repo, live URL, test result, benchmark, or a person who can confirm it.
- Status labels, used honestly: Live · Client-used · Prototype · Research. A prototype is never called "production".
- Placeholders: `[TODO: add real metric]` for numbers, `[CONFIRM: ...]` for unverified narrative. Production build fails if either string remains.

## 4. Visual system: "mission control"
Dark by default, follows system theme, with a toggle.

```css
:root {
  --bg:#0B0D12; --surface:#12151C; --border:#222733;
  --text:#E6E8EE; --muted:#8B93A7;
  --accent:#F5A524;   /* signal amber: status dot, link hover, ONE word in the hero */
  --ok:#3DD68C;       /* "Live" status only */
  --danger:#F26D6D;
}
[data-theme="light"] {
  --bg:#FAFAF7; --surface:#FFFFFF; --border:#E4E4DE;
  --text:#14161C; --muted:#5B6275; --accent:#B45309; --ok:#15803D; --danger:#B42318;
}
```
- Fonts via `next/font` (self-hosted): Space Grotesk for display, Geist Sans for text, Geist Mono for labels, status line, metadata.
- Hero size: clamp(2rem, 4.8vw, 4.65rem), tracking -0.055em. Body 16–18px, line-height 1.6.
- Layout: max-width 1100px for reading content and 1360px for the immersive hero, 8px grid, generous whitespace. Cards: 1px border, 12px radius. Accent never fills large areas.
- Motion: one orchestrated hero entrance, 150–250ms UI transitions, and direct manipulation on the 3D model/cards. No parallax, no scroll-jacking, no preloader, no custom cursor.
- One signature element: a lazy-loaded interactive WebGL “resilience engine.” Cutting the cloud severs relay paths and reroutes packets between local nodes. It pauses off-screen/hidden, adapts DPR to performance, and becomes a static SVG under reduced-motion, save-data, low-power, or no-WebGL conditions.

## 5. Structure
1. **Nav**: name wordmark, Work, Lab, About, Contact, Resume. Ctrl+K command palette.
2. **Hero**: status line ("● Open to internships"), headline, sub-line, CTAs (See selected work / Get in touch), proof strip of 3 verified facts.
3. **Selected Work**: 4 cards linking to `/work/[slug]`.
4. **Lab**: small cards grouped in 3 clusters, each with status label and repo link.
5. **Client work**: compact row, shown only with owner permission.
6. **About**: 120–180 words. Skills as tags "used in [project]", no percentage bars.
7. **Contact**: email, LinkedIn, GitHub, resume PDF. Separate "Work with me" line for freelance.
8. **Also**: `/now` page (monthly update).

### Selected Work (v1)
| # | slug | Project | Status | Thread |
|---|------|---------|--------|--------|
| 1 | furniture-web-service | Maa Samay Sitla store + workshop system | Client-used | 3 |
| 2 | securescan | SecureScan+ (v1.3 + FinGuard module) | Prototype/Live [CONFIRM] | 2 |
| 3 | hyperdrop | HyperDrop (Rust P2P transfer) | Prototype [CONFIRM] | 1 |
| 4 | setu | SETU offline disaster mesh | Prototype/Done [CONFIRM assets] | 1 |

Slot #4 confirmed as SETU (done and ready; AdEngine stays in Lab as in progress). Need 2+ real screenshots and a <=60s demo video for SETU by content phase.

### Lab clusters
- **Offline & mobile**: NearSense (82 unit tests, verify count)
- **Media automation**: AdEngine, AI Video Engine, LOBBY Clipper
- **Agents & tooling**: AI Commander (Zombies Aren't Real), Dual-Agent Orchestrator, AGY Remote, Project Echo
- Games/visuals: CTRL+Z, COSMOS (if located; link out, don't embed)

### Not in v1
- entropy-marketing (outreach tooling, reputational risk)
- Neon CDP pipeline (drives a third-party web UI; check that service's terms first)
- maxhub (repo is under another account; include only if confirmed solo/co-built, with credit)
- Internship analytics dashboard (pending path + supervisor permission)

## 6. Budgets (mobile, throttled 4G)
- Lighthouse: Performance >=95; Accessibility, Best Practices, SEO = 100.
- LCP <2.0s, CLS <0.05, home JS <=170KB gzipped. WebGL/3D is lazy-loaded and excluded from this budget.
- Images AVIF/WebP via `next/image`. Videos muted/loop/playsinline, <=3MB each, poster frames.
- Keyboard navigable, visible focus rings, contrast >=4.5:1, `prefers-reduced-motion` respected.

## 7. Tech
Next.js (App Router) + TypeScript + Tailwind + MDX · Framer Motion (minimal) · Three.js + React Three Fiber + Drei (declarative interactive 3D and adaptive rendering) · Playwright (local visual and interaction smoke checks) · Mermaid/SVG diagrams · `next/og` social cards · Vercel + custom domain · Vercel Analytics · JSON-LD Person schema + sitemap.
```
content/work/<slug>.mdx      # case studies
content/projects.json        # Lab cards
public/work/<slug>/          # screenshots, video, posters
```
MDX frontmatter: title, slug, tagline, status, role, year, stack[], links{repo,live,video}, metrics[{label,value,verified}], cover.
Contact: mailto + LinkedIn in v1, no form. Public WhatsApp link only inside "Work with me" (spam risk).

## 8. Rules for all AI collaborators
- AGY is the only writer to the repo. Others propose; AGY integrates.
- Everyone reads this file first. No new dependencies without a one-line justification.
- Never invent facts, metrics, quotes, or client names.
- Never publish customer data, API keys, admin URLs, or auth details in screenshots or text.
