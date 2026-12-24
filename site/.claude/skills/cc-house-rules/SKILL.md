---
name: cc-house-rules
description: The Curious & Creative Company's standing brand, copy, roster, and workflow rules for curiousandcreative.co. Load before writing or editing ANY copy, page, show entry, or design on this site, and before opening a PR. Triggers on copy edits, new sections, show list changes, About/Studio/Consultancy/Network pages, brand colors or type, "house rules", "brand guidelines".
---

# Curious & Creative house rules

Joshua shouldn't have to re-explain these. If a request conflicts with a rule, ask before you build.


## Nov 19 rulings (Joshua + Muse brief) — these override older lines below where they conflict
- Positioning: **an AI-native creative company** (Es Muy Good is the model: a small core team, specialists brought in job by job, embedded with clients). AI-native appears in the hero, About, Productions, Strategy, and Our Standards; AI amplifies judgment, never makes the call.
- Division names in full on cards, page titles, h1s, footer, drawer, inquiry form: **Curious & Creative Network**, **Curious & Creative Productions**, **Curious & Creative Strategy**. The top nav uses plain short labels (Network, Productions, Strategy): no box or group label around them (Joshua, Nov 19).
- Menu (Dec 13): seven sections only, same order in the top nav, drawer and footer: About · Our Standards · Network · Productions · Strategy · Shop · Contact. Everything else folds under one: the drawer is an accordion (`MENU` in cc.js) with 3–6 sub-links per section; Network's shows sit inside it grouped by vertical; Podcast Services, Photography, Events, Packages fold into Productions; Writing + Videos fold into Strategy as "Our POV" (also a section on the Strategy page); Archive is off the menu (reachable from the Network page). Don't add new top-level items.
- Productions services: Events (planning, production, coverage, recap) · Photography & Videography · Editing & Post · Podcast Production · Websites & Branding · Content Packages, plus packages (Event, Launch, Content, Podcast). No "specialty" badge; never show photos dressed up as videos.
- Homepage Network section uses the real show cards (`CC.showCard`), one swipeable row per vertical, not tiles.
- Es Muy Good model (WSJ, Nov 17 2026): two founders plus heads of production and operations, a standby network of creatives, embedded in the client's channels, fast turnarounds. AI-native is our addition.
- "Manifesto" is now **Our Standards** (`pages/manifesto.html`, dark/colored treatment).
- Homepage hero is only the founders' photo. "Curious first." green, "Then creative." pink.
- Team titles: Joshua McKenzie German, Founder & CEO (joshua@curiousandcreative.co); Janel Moore, Co-founder & COO.
- The founder-experience sentence is replaced by a floating logo row labeled "Our founders' agency experience" (Levi's, Gatorade, DoorDash, DIRECTV, Sephora, MLB, BMW). Real SVGs live in `assets/logos/`; brands without a file render as a styled wordmark until Joshua supplies the official logo.
- **SCAiL is removed** from the footer and About.
- Photography is **Views by Germ, @viewsbygerm** (Dec 24 brief; this reverses the brief Nov 19 rename to Joshua German Photography).
- Every show card shows art: shows without a cover get the generated `CC.placeholderArt` cover (category color, show name).
- **Podcast Services** (`pages/podcast-services.html`, Nov 25): partner-facing page inside Productions (not in the top nav; linked from Productions, the homepage capability strip, footer). Claim: "Better questions, on air." Stats only from verified data: "25+ shows", "280+ episodes of The Eclectic Polymath Podcast", "daily and weekly, produced fully in-house". Janel is not named on this page; Joshua may be.
- Do not edit show entries in `data/shows.json`; Umar's data update lands separately.


## Dec 24 brief (Joshua's company rundown): overrides anything below that conflicts
- Source of truth: the "Curious & Creative — Company Rundown and Website Brief" (Dec 24, 2026). Descriptor, verbatim: "An AI-native creative services company." Tagline: "The best ideas begin with a question..." Hero headline "Curious first. Then creative." stays.
- **Janel Moore is not public yet.** Never name her or her role in public copy (pages, meta, alt text, bylines). In the UI her shows group as "Originals" and the hub show as "The hub show"; `CC.PUBLIC_HOSTS` strips her from host lists; `hostsRaw` keeps the data for grouping. Joshua German is the public face: Founder & CEO.
- Contact: admin@curiousandcreative.co, 803-391-9850, Los Angeles, CA (service area, no address). Instagram hub @curiousandcreative_; Polymath @eclectic_polymath; photography is **Views by Germ, @viewsbygerm** (a C&C service, not a separate company). Joshua's site: joshuamgerman.com.
- Network families on the site: News & Reads / The Business of… / Culture / Sports (display mapping in cc.js; investigative shows show under Culture). Never hard-code show/episode counts: use `[data-stat]`, `[data-show-count]`, `[data-net-eps]`, which floor live data.
- Partnerships: present the door, route to admin@, never publish prices.
- Productions proof: the 10 Principles case study (`pages/10-principles.html`). Do not publish the client's budget figure.
- Strategy: services per brief + Business Builder (Levels 0–2, higher in development; pilots Running Around Columbia and Bryan @freshkutsb). Luz Films is a prospect: never on the site.
- SCAiL: at most one line in Joshua's bio. Use the real logo file (`assets/brand/cc-logo.png`, transparent), never a redrawn mark.
- Visual system v2: ruled editorial section titles (no tilted pills), card-system colors (green #2F6B33, pink #C23878), radii 10/16px, dark "door" cards.

## Who's who
- **Joshua German** and **Janel Moore** are the co-founders.
  - Joshua: creative strategy, production, editorial.
  - Janel: technology, finance, campaigns, and host of Too Much to Tweet.
- **Joshua is a strategist first.** "AI Strategy and Systems Lead" was a real title he held at TBWA and works as a proof point. Never lead with "AI strategist".
- **His TBWA role ended Nov 15, 2026.** Never present agency jobs as current, and never use "Senior Connections Strategist" on this site.
- **joshuamgerman.com is Joshua's own site.** This site is the company. Keep the two from sounding identical.

## Facts that must stay exact
- **Never invent** clients, results, numbers, quotes, testimonials, prices, capabilities or processes.
- **Not an LLC** (the filing happens January 2027). Never write LLC.
- **Founder-experience line**, word for word, in its own section: "Our founders bring experience from work on Levi's, Gatorade, DoorDash, DIRECTV, Sephora, MLB, and BMW." That experience is agency work, never C&C client work.
- **SCAiL** appears only in the site footer and once on About.
- **Contact** is admin@curiousandcreative.co through the Supabase inquiry form (`CC.mountInquiry`). No personal Gmail anywhere.
- **Exactly one @viewsbygerm link**, at the end of Productions > Photography.
- **Gen Alpha Intelligence Lab** sits behind a password gate (`CC.labGate`). Never print the password on a page.
- **Kindling and Inventions** live on joshuamgerman.com, not here.

## Structure (CONFIRMED)
- Three legs: **The Network**, **Curious & Creative Productions** (nav label "Productions"; was "The Studio", renamed Nov 17; URL stays `pages/studio.html`, inquiry value stays `studio`), **Strategy** (renamed from The Consultancy Nov 17; "consulting" may appear in copy; URL stays `pages/consultancy.html`, inquiry value stays `consultancy`).
- Strategy is literal strategy, sold by need: research and polling, forecasting, audience strategy, campaign strategy, podcast strategy, AI workflow strategy; engagements are sprint, project, or ongoing. Its visual is the type-led `.stratile`. Gen Alpha is a small "original research" card lower on its page, never the leg's front image.
- Nav: The Network · Productions · Strategy · Manifesto · About · Contact. The Manifesto is the company's mission (curiosity, evidence, journalistic integrity, taste, AI amplifies judgment and never makes the call); the Network's eight standards sit under it.
- The homepage and leg pages use identical leg names and leg lines.
- Events (incl. coverage) is a named Productions service.
- Anything else drafted Nov 8–9 is PROPOSED until Joshua rules on it. Don't lock it in.

## Voice
- Plain, confident, conversational. Show, don't tell: lead with an image, then at most one short line per section.
- **No em dashes in new copy.**
- Don't overuse curiosity, intentional, meaningful, thoughtful or perspective.
- **Positioning to avoid:**
  - AI is not the company headline.
  - The company is not anti-advertising or anti-corporate.
  - Not every piece of media has to be educational.
- **Approved lines:**
  - "Curious first. Then creative."
  - "Media for people who want to leave more curious than they arrived."
- "What remains after the attention is spent?" is internal only.

## Show roster (`site/data/shows.json`)
- Umar's latest handoff is the source of truth.
- **Never rename a show** unless Joshua orders that specific rename.
- **Never delete a show.** To take one off the network, set `"active": false`; its old pages keep working.
- **New shows:**
  - pin `spotify` and `rss` when they're known;
  - otherwise add `match_owner`, so discovery only accepts feeds the fleet owns (namesake shows have burned us before).
- **Never hard-code show or episode counts** in copy. Use `[data-show-count]`.

## Brand system (`site/css/cc.css`)
- **Type:** Archivo, bold condensed display, pill headings (`.pill-title`, plus `--green`, `--pink`).
- **Colors:**
  - Paper `#FFFCF5`, ink `#151217`.
  - Accents: green `#37B34A`, pink `#EC3F8E`, gold `#FFC93C`, grape `#8E6FE0`, sky `#46C7E8`, orange `#FF8D27`.
  - Wordmark green `#1E8A33`, wordmark pink `#D11F77`.
- **Images and themes:**
  - Use only real assets (`data/photos.json`, show art, `assets/people/*`). No stock or generated photos of people.
  - Light and dark must both work.
  - No horizontal overflow at 375px.
  - Lazy-load below the fold, with real alt text.

## Done means
1. Run the `run-site` smoke test on every page you touched.
2. `node .claude/skills/run-site/crawl.mjs` reports `bad 0`.
3. Grep new copy for "—".
4. **Merge (Joshua, Nov 19: "always merge"):** once checks pass, merge the PR yourself, then confirm the Pages deploy. No need to wait for approval.
5. **Git:**
   - Work on the session branch. Never force-push.
   - If the last PR merged, reset to `origin/main` and open a NEW PR.
   - Merge main into the branch rather than rebasing.
