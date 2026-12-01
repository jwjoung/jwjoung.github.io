# Technical Blog Platforms, Tech Stacks & Distribution Channels (global, 2025–2026)

Scope note: research date 2026-11-30. Global/English scope; Korean platforms, AI search/SEO and writing style are out of scope (covered by other researchers). Items marked **[background]** predate 2025. Items marked **[own data]** were pulled directly by me on 2026-11-30 from the npm downloads API (`https://api.npmjs.org/downloads/point/<range>/<pkg>`) and the GitHub REST API (`https://api.github.com/repos/<owner>/<repo>`); they are primary measurements but subject to the caveats stated.

---

## 1. Hosted platforms: current state and trajectory (Medium, Substack, Ghost, Hashnode, dev.to, Beehiiv, Buttondown, Bear Blog, WordPress.com, Write.as/micro.blog)

### Takeaway
2025–2026 was a year of consolidation and tightening: the newsletter platforms (Substack, Beehiiv, Ghost) grew and pushed into video/podcast/social-network features, while the developer-community platforms changed hands or moved "ownership" features behind paywalls (dev.to acquired by Major League Hacking, Feb 2026; Hashnode moved custom domains, API/headless mode and GitHub backup to a paid Pro tier, June 2026). Ghost 6.0 (Aug 2025) is now the most "open-web" hosted option (built-in ActivityPub plus first-party analytics, also self-hostable), and WordPress, Micro.blog and Leaflet-style apps now publish into Bluesky's AT Protocol via the Standard.site lexicons (May 2026).

### Cited Findings

**Medium**
- Medium reportedly went from losing ~$2.6M per month to its first profitable month in August 2024, after 13 years of losses, under CEO Tony Stubblebine **[background]**. Medium's "Boost" human-curation program is credited as a driver. — [Fast Company interview](https://www.fastcompany.com/91407562/medium-ceo-tony-stubblebine-interview); [Nieman Lab](https://www.niemanlab.org/reading/fell-in-a-hole-got-out-how-medium-returned-to-profitability-after-a-near-death-experience/)
- Medium has passed 1M paying subscribers and is profitable (per podcast description). — [Talk Freelance To Me podcast](https://www.buzzsprout.com/2150154/episodes/15732187-behind-medium-s-growth-ceo-tony-stubblebine-on-helping-writers-thrive)
- AI policy **[background, effective May 1 (2024)]**: AI-generated writing is banned from the paywalled Partner Program whether or not it is disclosed; disclosed AI writing outside the paywall gets only "General Distribution" (no Boost); undisclosed AI writing gets "Network Only" distribution (followers only); AI images must be captioned. — [Plagiarism Today](https://www.plagiarismtoday.com/?p=42690); [Medium blog: "New Partner Program incentives focus on high-quality human writing"](https://blog.medium.com/new-partner-program-incentives-focus-on-high-quality-human-writing-7335f8557f6e)
- Sept 2025: Semafor reported on how Medium plans to use AI to pay creators "fairly" (i.e., AI as an internal ranking/compensation tool, not as content). — [Semafor, 2025-09-19](https://www.semafor.com/article/09/19/2025/how-medium-plans-to-use-ai-to-pay-creators-fairly)
- 2026 Partner Program changes (secondary writer summaries, not official): a "Member Growth Earnings" program paying writers for stories that convert new members (Feb 2026; one writer estimates ~$1.67 per new member and calls it too low); an editor bonus where writers keep 100% and the assigned editor gets an extra 25% (from June 1, 2026). — [Bin Jiang, Feb 2026](https://thebinjiang.substack.com/p/medium-partner-program-update-for); [Bin Jiang, June 2026](https://thebinjiang.substack.com/p/some-thoughts-about-the-latest-medium)
- Official help page: non-boosted stories now receive a larger share of Partner Program earnings than before; earnings update daily (UTC). — [Medium Help: Partner Program earnings calculation](https://help.medium.com/hc/en-us/articles/360036691193)

**Substack**
- 5M+ paid subscriptions across the platform (announced March 2025), up from 2M in 2023. No newer official figure found. — [AOL/syndicated report](https://www.aol.com/substack-surpasses-5-million-paid-193615026.html)
- July 2025: raised $100M (Chernin Group, BOND) at a reported $1.1B valuation (Reuters-reported). — [AOL/Variety syndication](https://www.aol.com/entertainment/substack-raises-100-million-chernin-142026745.html); [Blog Herald commentary](https://blogherald.com/blogging-news/n-substacks-1-1-billion-valuation-says-more-about-media-desperation-than-newsletter-potential/)
- Third-party estimate: ~$45M annualized revenue as of July 2025. — [Sacra](https://sacra.com/c/substack)
- Product direction is video/app-network: TikTok-like vertical video feed in the app (Mar 2025); TV apps for Apple TV/Google TV (Jan 2026); Lists, "creator match", audience-specific content, note scheduling, post templates (2026). — [TechCrunch, 2025-03-31](https://techcrunch.com/2025/03/31/substack-is-rolling-out-a-tiktok-like-video-feed-in-its-app); [Nieman Lab, Jan 2026](https://www.niemanlab.org/2026/01/substacks-pivot-to-video-is-now-on-your-tv/); [Dataconomy, 2026-01-23](https://dataconomy.com/2026/01/23/substack-goes-for-the-living-room-with-beta-tv-app-launch/); [AlternativeTo, Aug 2026](https://alternativeto.net/news/2026/8/substack-unveils-creator-match-audience-specific-content-global-reply-rules-and-more/); [AlternativeTo, Apr 2026](https://alternativeto.net/news/2026/4/substack-adds-note-scheduling-post-templates-drop-caps-new-livestream-options-and-more)
- Substack has shipped an MCP integration and "Subscriber Perks" (official changelog post; date not confirmed). — [On Substack](https://on.substack.com/p/new-on-substack-subscriber-perks)
- In-app network effect: Substack reportedly added 32M new subscribers from inside the app over a three-month period (secondary report; period not confirmed). — [Blog Herald](https://blogherald.com/blog-platforms-tools/n-substack-reported-32-million-new-subscribers-from-inside-the-app-in-three-months-most-bloggers-are-missing-what-that-means/)
- Some veteran writers criticize the TV/video push as diluting the written-word focus. — [Blog Herald](https://blogherald.com/blog-platforms-tools/n-substack-is-quietly-becoming-a-video-platform-writers-should-pay-attention/)

**Ghost**
- Ghost 6.0 released Aug 4, 2025. Headline: "social web" (ActivityPub). Readers on Bluesky, Mastodon, Threads, Flipboard, WordPress and other Ghost sites can follow, like and reply; built-in social reader in admin; free on all 6.0 sites, both Ghost(Pro) and self-hosted. — [Ghost changelog 6.0](https://ghost.org/changelog/6/); [TechCrunch, 2025-08-05](https://techcrunch.com/2025/08/05/substack-rival-ghost-connects-to-the-open-social-web-with-its-latest-public-release); [Nieman Lab, Aug 2025](https://www.niemanlab.org/2025/08/ghost-makes-it-easier-to-publish-to-the-social-web/)
- Ghost 6.0 also added first-party analytics (web, newsletter, membership; filter by public/free/paid) built on Tinybird/ClickHouse; self-hosters need their own (free) Tinybird account. — [Ghost changelog 6.0](https://ghost.org/changelog/6/)
- Ghost(Pro) repricing: entry plans rose from $9/$25 to $15/$29 per month; large-list plans cut by up to 50%; existing customers whose price would rise keep old pricing. — [Ghost changelog 6.0](https://ghost.org/changelog/6/)
- Self-hosting: remains free and open source; Docker Compose in developer preview, slated to become the default in Ghost 7.0; official production stack Ubuntu 24 / Node 22 / MySQL 8. — [Ghost changelog 6.0](https://ghost.org/changelog/6/)
- Business scale (self-reported): Ghost annual revenue > $8.5M; cumulative publisher earnings > $100M. — [Ghost changelog 6.0](https://ghost.org/changelog/6/)
- ActivityPub team grew from 3 to 8 people in 2025. No adoption counts published. — [Ghost ActivityPub blog: "Ramping up for expansion"](https://activitypub.ghost.org/ramping-up-for-expansion/)
- A community feature request exists for native AT Protocol support via Standard.site lexicons (status unknown). — [Ghost Forum](https://forum.ghost.org/t/native-at-proto-support-via-standard-site-lexicons/62413)
- **[own data]** TryGhost/Ghost: 55,958 GitHub stars, actively pushed (2026-11-30). — [GitHub](https://github.com/TryGhost/Ghost)

**Hashnode**
- June 11, 2026 "Hashnode Pro": custom domains, GraphQL API and headless-CMS mode, AI writing assist, webhooks, GitHub backups, bulk Markdown import, branding removal, scheduled publishing, up to 10 blogs; free accounts limited to one blog; seat-based pricing (no list price on page); publications that already had custom domain/webhooks/GitHub backup before launch are grandfathered. — [Hashnode changelog, 2026-06-11](https://hashnode.com/changelog/2026-06-11-introducing-hashnode-pro)
- Community reaction: "Hashnode's free blog platform quietly paywalled its entire API" (June 2026). — [DEV post](https://dev.to/thefreetier/hashnodes-free-blog-platform-quietly-paywalled-its-entire-api-4f92)
- Redesigns: Feb 24, 2026 homepage with live 24h counts of articles/active writers; June 22, 2026 "writing-first" redesign, dark mode by default; anti-spam rebuild. — [Hashnode changelog 2026-02-24](https://hashnode.com/changelog/2026-02-24-a-fresh-new-look); [Hashnode changelog 2026-06-22](https://hashnode.com/changelog/2026-06-22-writing-first-redesign)

**dev.to (DEV Community / Forem)**
- Feb 18, 2026: Major League Hacking (MLH) acquired DEV. DEV described as a ~3M-member community; combined MLH+DEV reach ~5M developers; MLH and DEV become stewards of Forem (the open-source software behind DEV). Ben Halpern promised community-first changes (e.g., revamped Trusted Moderator program), not sales initiatives. — [MLH press release](https://news.mlh.io/major-league-hacking-acquires-dev-to-feb-18-2026-02-18-2026); [DEV team post](https://dev.to/devteam/a-new-chapter-dev-is-joining-forces-with-major-league-hacking-mlh-3kfd); [Fortune press release](https://www.fortune.com/press-releases/mlh-dev-acquisition-largest-software-community-2026-02-18)
- Commentary: MLH may bring resources and curation, but growth pressure could amplify existing quality/spam concerns. — [ShiftMag](https://shiftmag.dev/dev-to-got-acquired-whats-in-it-for-you-as-a-developer-8172/)

**Beehiiv**
- Jan 2026 (Reuters, via secondary coverage): Beehiiv expects ~$50M revenue in 2026, nearly double the prior year. — [Siècle Digital, 2026-01-22](https://siecledigital.fr/2026/01/22/beehiiv-vise-les-50-millions-de-dollars-et-defie-substack/); [Media Confidential, 2026-01-21](https://mediaconfidential.blogspot.com/2026/01/substack-challenger-beehiiv-expects.html?m=0)
- Paid subscriptions generated $19M for Beehiiv creators in 2025 vs $8M in 2024 (company report). — [beehiiv: State of Newsletters 2026](https://www.beehiiv.com/blog/the-state-of-newsletters-2026)
- Expansion into website builder (AI website building, Nov 2025) and podcast hosting (Apr 2026, no revenue cut on podcasts). — [TechCrunch, 2025-11-13](https://techcrunch.com/2025/11/13/newsletter-platform-beehiiv-adds-ai-website-building-creator-tools-in-major-expansion); [Tubefilter, 2026-04-02](https://www.tubefilter.com/2026/04/02/beehiiv-podcast-hosting-distribution-audio-revenue-stream/)
- Third-party estimate: ~$30M annualized revenue June 2025. — [Sacra](https://sacra.com/c/beehiiv/)

**Buttondown**
- Apr 20, 2026: metadata, transactional email and integrations moved behind the paywall for new accounts (existing users exempt). — [Buttondown blog](https://buttondown.com/blog/2026-04-20-paywall-changes)
- Jan 2025 pricing update made two core features cheaper. — [Buttondown blog](https://buttondown.com/blog/2025-pricing-update)

**WordPress.com / Automattic**
- April 2025: Automattic laid off ~16% of staff (headcount ~1,774 → ~1,495). — [TechCrunch, 2025-04-02](https://techcrunch.com/2025/04/02/wordpress-maker-automattic-lays-off-16-of-staff); [heise](https://heise.de/en/news/Wordpress-org-Automattic-lays-off-16-percent-of-its-employees-10338238.html)
- May 2026: Automattic released the official "ATmosphere" plugin, publishing WordPress posts to Bluesky / AT Protocol and storing the full article in the author's AT account (Standard.site records); single-site design; Bluesky replies/reposts are not pulled back into WordPress; latest v1.1.0 (requires PHP 8.2, tested to WP 7.0). — [heise](https://heise.de/-11303030); [WordPress.org plugin page](https://ja.wordpress.org/plugins/atmosphere/); [TechCrunch, 2026-05-28](https://techcrunch.com/2026/05/28/bluesky-embraces-long-form-content-to-counter-x-articles/)
- Separate ActivityPub plugin (fediverse) has existed since 2023 **[background]**. — [TechCrunch, 2023-09-14](https://techcrunch.com/2023/09/14/wordpress-blogs-can-now-be-followed-in-the-fediverse-including-mastodon/amp); [WordPress.org ActivityPub plugin](https://wordpress.org/plugins/activitypub/)

**AT Protocol / Bluesky-native long-form (Leaflet, pckt, Offprint, WhiteWind, Weaver)**
- May 28, 2026: Bluesky app v1.122 integrates Standard.site, so articles/blog posts/newsletters from the "Atmosphere" appear in timelines as enhanced link cards ("a first step"). Bluesky ~44.5M registered users. Positioned against X Articles (paid/business only). — [TechCrunch, 2026-05-28](https://techcrunch.com/2026/05/28/bluesky-embraces-long-form-content-to-counter-x-articles/); [atproto blog: "Now in your timeline: Standard.site"](https://atproto.com/blog/standard-site-bluesky-timeline)
- Standard.site = shared lexicons (e.g., `site.standard.publication`) for long-form on atproto, co-governed by Leaflet, pckt and Offprint. — [atproto "Off Protocol" ep. 6](https://atproto.com/off-protocol/do-this-together-standard-site); [Piccalilli](https://piccalil.li/blog/publishing-on-the-atmosphere-with-standardsite/)
- Micro.blog shipped initial Standard.site support (May 30, 2026), after work began Jan 2026. — [Manton Reece, 2026-05-30](https://www.manton.org/2026/05/30/standardsite-in-microblog.html); [Manton Reece, 2026-01-02](https://www.manton.org/2026/01/02/working-on-support-for-httpsstandardsite.html)
- Ecosystem also includes Weaver (long-form app server that can render WhiteWind and Leaflet posts). — [Weaver docs](https://tangled.org/nonbinary.computer/weaver/raw/main/docs/index.html)

**Bear Blog / Write.as / WriteFreely**
- **[own data]** HermanMartinus/bearblog: 5,236 stars, pushed 2026-11-25; writefreely/writefreely (engine behind Write.as): 5,299 stars, pushed 2026-11-26 — both alive but niche. — [GitHub bearblog](https://github.com/HermanMartinus/bearblog); [GitHub writefreely](https://github.com/writefreely/writefreely)
- Write.as lists ~$1/blog/month extra personal blogs, $5/blog/month team blogs (third-party listing). — [Capterra](https://www.capterra.com/p/176780/Write-as/pricing/)

### Inferences
- **Trajectory by platform** (my synthesis): Substack = growing, becoming an app/video network (best for *audience discovery*, worst for *site ownership/customization*); Beehiiv = fast-growing, ad/monetization-centric, little dev-blog culture; Ghost = steady, open-source, most POSSE/fediverse-friendly hosted option; Medium = stable/profitable, strongly anti-AI-slop curation, but paywall and SEO are platform-controlled; Hashnode = *declining value for "free custom-domain dev blog"*, which was its main differentiator; dev.to = new owner, uncertain direction, still useful as a syndication target; WordPress = fragmenting politically but leading on protocol bridges (ActivityPub + AT Proto plugins).
- The general pattern — free tiers losing ownership features (Hashnode custom domains/API; Buttondown integrations; Netlify credits, see §2) — strengthens the case for owning the canonical site and treating hosted platforms as syndication targets.
- AT Protocol long-form (Standard.site) is the most significant new distribution channel of 2026, but it is <1 year old and link cards are a "first step"; treat it as an experiment, not a pillar.

### Gaps
- No official 2026 subscriber/user figures for Substack, Medium, Hashnode or dev.to were found; PitchBook lists a Jan 2026 Substack financing entry without amount.
- A Feb 2026 statement attributed to Stubblebine (two-thirds of Medium stories not paywalled; AI filler to be demoted/removed) appeared in search summaries but I could not pin it to a primary URL.
- Search summaries say Ghost's Bluesky connectivity runs through the Bridgy Fed bridge; Ghost's own 6.0 changelog lists Bluesky without mentioning a bridge — not verified either way.
- Platform fee rates (e.g., Substack's commonly cited 10% cut, Ghost's "0% fees") were not verified on primary pages in this session.
- WhiteWind is described in secondary results as an early, now-inactive atproto blog lexicon; no primary confirmation.
- WP Engine v. Automattic litigation status as of late 2026: not found.
- Bear Blog pricing page returned 404; no 2025–2026 Bear Blog/Micro.blog business news found.

---

## 2. Self-hosted / static site generators and hosting (Astro, Hugo, Next.js, Eleventy, Zola, Quartz, Jekyll; Cloudflare, GitHub Pages, Netlify, Vercel, AWS)

### Takeaway
Astro is the momentum leader for content sites: top satisfaction in State of JS 2025, Cloudflare acquired its company in Jan 2026 (stays MIT, host-agnostic), Astro 6 shipped March 2026, and its npm share is roughly doubling relative to Next.js and React. Hugo remains the most-starred non-JS SSG and a frequent HN pick; Jekyll survives through GitHub Pages; Eleventy is in an awkward rebrand to "Build Awesome" under Font Awesome; Gatsby is in absolute decline. On hosting, the notable 2025–2026 changes are AWS CloudFront's flat-rate plans (incl. a $0 Free plan, Nov 2025), Netlify's switch to credit-based pricing (Sept 2025), and Cloudflare steering static sites from Pages to Workers static assets.

### Cited Findings

**Astro / Starlight**
- Jan 16, 2026: Cloudflare acquired The Astro Technology Company; team became Cloudflare employees; Astro stays open source (MIT) and usable on any host; terms undisclosed; Astro Ecosystem Fund continues with Webflow, Netlify, Wix, Sentry; ~1M weekly downloads at the time. — [Cloudflare press release, 2026-01-16](https://www.cloudflare.com/press/press-releases/2026/cloudflare-acquires-astro-to-accelerate-the-future-of-high-performance-web-development/); [Cloudflare blog](https://blog.cloudflare.com/astro-joins-cloudflare/); [The New Stack](https://thenewstack.io/cloudflare-acquires-team-behind-open-source-framework-astro/); [heise](https://heise.de/-11145912)
- Astro 6 stable (March 2026): redesigned dev server that can run on workerd (the Cloudflare Workers runtime), stable Live Content Collections (request-time content), stable CSP API, built-in Fonts API, experimental Rust compiler. — [Astro blog: Astro 6](https://astro.build/blog/astro-6); [Astro 6 beta](https://astro.build/blog/astro-6-beta/); [InfoQ, Feb 2026](https://www.infoq.com/news/2026/02/astro-v6-beta-cloudflare); [heise](https://heise.de/-11207142); [AlternativeTo, Mar 2026](https://alternativeto.net/news/2026/3/astro-6-0-brings-new-astro-dev-built-in-fonts-api-live-content-collections-and-csp-api)
- State of JS 2025 (fielded Sept–Nov 2025, published early 2026, ~13,002 respondents): Astro has the top satisfaction ranking among meta-frameworks; Next.js still dominates usage but trails Astro by 39 points on satisfaction; top pain points "cognitive overload" (462) and "Next.js issues" (302); TanStack Start was the top write-in (235); Eleventy had 11 write-ins. — [State of JS 2025: meta-frameworks](https://2025.stateofjs.com/en-US/libraries/meta-frameworks/); [InfoQ, Mar 2026](https://www.infoq.com/news/2026/03/state-of-js-survey-2025); [@IT (ITmedia), Mar 2026](https://atmarkit.itmedia.co.jp/ait/spv/2603/11/news053.html)

**[own data] npm monthly downloads (Oct 2025 → Oct 2026)** — source: [npm downloads API](https://api.npmjs.org/downloads/point/2026-10-01:2026-10-31/astro)

| Package | Oct 2025 | Oct 2026 | YoY × | Share vs `react` (Oct25 → Oct26) |
|---|---|---|---|---|
| react (baseline) | 216.8M | 927.1M | 4.3× | — |
| next | 64.6M | 334.2M | 5.2× | 29.8% → 36.0% |
| astro | 3.79M | 37.65M | 9.9× | 1.75% → 4.06% |
| @astrojs/starlight | 0.50M | 7.43M | 14.8× | — |
| @docusaurus/core | 2.64M | 7.25M | 2.7× | — |
| vitepress | 1.79M | 6.59M | 3.7× | — |
| gatsby | 1.52M | 1.23M | 0.81× (absolute decline) | — |
| @11ty/eleventy | 0.55M | 1.06M | 1.9× | 0.254% → 0.114% |
| hexo | 173k | 157k | 0.91× | — |

  - Astro's monthly series: Jan 2025 1.50M → Oct 2025 3.79M → Jan 2026 4.59M → Apr 2026 9.24M → Jul 2026 18.06M → Oct 2026 37.65M; astro/next ratio rose from 5.9% to 11.3% over the year.
  - **Caveat:** even `react` grew 4.3× in a year, so 2026 npm numbers are heavily inflated by automated installs (CI, sandboxes, AI coding agents — my hypothesis, not verified). Compare *ratios*, not absolute growth.

**[own data] GitHub stars, 2026-11-30** (cumulative; a popularity/longevity signal, not a trend)

| Repo | Stars | Last push |
|---|---|---|
| vercel/next.js | 143,859 | 2026-11-30 |
| gohugoio/hugo | 90,599 | 2026-11-27 |
| meta/docusaurus | 66,819 | 2026-11-27 |
| withastro/astro | 64,328 | 2026-11-30 |
| gatsbyjs/gatsby | 55,921 | 2026-11-25 |
| jekyll/jekyll | 51,802 | 2026-10-13 |
| 11ty/buildawesome (was 11ty/eleventy) | 20,063 | 2026-11-27 |
| vuejs/vitepress | 18,537 | 2026-11-12 |
| getzola/zola | 17,630 | 2026-11-24 |
| jackyzha0/quartz | 13,642 | 2026-11-30 |
| withastro/starlight | 9,679 | 2026-11-27 |

  — [GitHub REST API](https://api.github.com/repos/withastro/astro) (one call per repo)

**Eleventy → "Build Awesome"**
- Font Awesome acquired Eleventy and hired creator Zach Leatherman in Sept 2024 **[background]**. — [Font Awesome blog](https://blog.fontawesome.com/eleventy-joins-font-awesome/)
- March 2026: "Eleventy is now Build Awesome"; Eleventy v4 = Build Awesome v4; full plugin compatibility promised; optional paid "Build Awesome Pro"; Kickstarter to raise $40k. Stable release 3.1.8; 4.0.0 in alpha. — [11ty.dev blog: Build Awesome](https://www.11ty.dev/blog/build-awesome/); [11ty.dev blog index](https://www.11ty.dev/blog/); [Manton Reece, 2026-03-04](https://www.manton.org/2026/03/04/naming-is-hard-new-kickstarter.html)
- Conflict: a 2026-03-17 report says the Kickstarter and rename were "paused" after backlash — [Disassociated](https://disassociated.com/font-awesome-cans-eleventy-renaming/); but the official blog kept posting Build Awesome Kickstarter updates in Apr–May 2026 and the GitHub repo now resolves to `11ty/buildawesome` ([11ty.dev blog](https://www.11ty.dev/blog/); [GitHub](https://github.com/11ty/buildawesome)), suggesting the rebrand resumed. Community reaction mixed/negative. — [Juha-Matti Santala, "Au revoir Eleventy"](https://hamatti.org/posts/au-revoir-eleventy/)

**What HN commenters actually use (2025–2026)** — [own data] regex count of comments mentioning each tool (small n, rough; a comment may name several tools):
- "Ask HN: What's your blog / portfolio stack?" (2025-03-05, 46 comments): Markdown 20, Jekyll 8, Netlify 7, VPS/self-host 7, Quartz/Obsidian 6, own/custom SSG 6, GitHub Pages 6, Cloudflare 6, Hugo 5, Astro 3, Next.js 3, Vercel 3, S3/CloudFront 3, WordPress 2. — [HN 43264531](https://news.ycombinator.com/item?id=43264531)
- "Ask HN: Do you still self-host a blog? What's your publishing stack?" (2025-04-01, 29 comments): GitHub Pages 9, Jekyll 7, Astro 5, Hugo 4, VPS 4, Next.js 3, Cloudflare 3, Ghost 2. — [HN 43542213](https://news.ycombinator.com/item?id=43542213)
- "Ask HN: Is maintaining a personal blog still worth it?" (2025-01-13, 217 pts, 161 comments): own/custom SSG 16, Substack 7, RSS 7, Medium 7 (may include the adjective), Quartz/Obsidian 4, Mastodon/fediverse 4, Hugo 3, Bear Blog 3. — [HN 42685534](https://news.ycombinator.com/item?id=42685534)
- Recurring HN advice: use your own domain; any mainstream SSG is sufficient; if the goal is writing, use something off-the-shelf. — [HN mirror of 43542213](https://hn-git-fork-pripramot-main-svelte.vercel.app/item/43542213); [LibHunt digest of 43264531](https://www.libhunt.com/posts/1416377-ask-hn-what-s-your-blog-portfolio-stack)

**Hosting**
- **AWS CloudFront flat-rate plans (Nov 2025):** Free $0/mo, Pro $15, Business $200, Premium $1,000; no overage charges; bundle CDN + AWS WAF + DDoS protection + Route 53 DNS + CloudWatch Logs ingestion + edge compute; Free plan = 1M requests and 100 GB transfer/month, up to three Free plans per account, plus S3 storage credits; the 1 TB/month perpetual free tier still applies to pay-as-you-go. — [AWS What's New, Nov 2025](https://aws.amazon.com/about-aws/whats-new/2025/11/aws-flat-rate-pricing-plans); [AWS Networking blog](https://aws.amazon.com/blogs/networking-and-content-delivery/introducing-flat-rate-pricing-plans-with-no-overages); [CloudFront Developer Guide](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/flat-rate-pricing-plan.html); [AWS free web apps page](https://aws.amazon.com/free/webapps). Conflict: a Pricing Plan Manager page says AWS Free Tier (credit-based) accounts cannot use flat-rate plans — [AWS Pricing Plan Manager docs](https://docs.aws.amazon.com/PricingPlanManager/latest/UserGuide/plans.html). Later feature expansion — [AWS blog: new features](https://aws.amazon.com/blogs/networking-and-content-delivery/amazon-cloudfront-flat-rate-pricing-plans-new-features-and-expanded-capabilities)
- **Cloudflare Pages → Workers static assets:** official "Migrate from Pages to Workers" guide; static-asset requests are free on both; Workers serves assets before the Worker script by default; `_redirects`/`_headers` supported on both; Workers needs manual `not_found_handling = "404-page"` and an `.assetsignore`; **Workers custom domains require Cloudflare-managed nameservers, whereas Pages supports external DNS via CNAME**; the docs do not formally deprecate Pages (Workers Sites *is* deprecated in Wrangler v4). "Pages is deprecated" claims come from third-party blogs. — [Cloudflare docs: migrate from Pages](https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/); [Cloudflare compatibility matrix](https://developers.cloudflare.com/workers/static-assets/compatibility-matrix); [DEV: Pages vs Workers in 2026](https://dev.to/rickcogley/cloudflare-pages-vs-workers-in-2026-migration-guide-ka7)
- **Netlify:** credit-based plans for all new accounts since Sept 4, 2025 (legacy plans unchanged); April 2026 free unlimited seats on Pro and updated credit rates; July 2026 rebalancing for AI inference usage. Critics note projects pause when credits run out. — [Netlify blog: new pricing](https://www.netlify.com/blog/new-pricing-credits); [Netlify changelog, 2026-04-14](https://www.netlify.com/changelog/2026-04-14-pricing-updates-april-2026/); [DEV critique](https://dev.to/pavel-hostim/netlifys-new-credit-pricing-when-cloud-rent-comes-due-dod); [Netlify forum](https://answers.netlify.com/t/credit-based-billing-is-terrible/158457)
- **Vercel Hobby (docs updated 2026-11-12):** free; 100 GB Fast Data Transfer, 1M CDN requests, 1M function invocations, 50k Web Analytics events/month; "if you exceed your usage limits on the Hobby plan, you will have to wait until 30 days have passed before you can use the feature again." — [Vercel docs: Hobby plan](https://vercel.com/docs/plans/hobby)

### Inferences
- For a *content* blog, Astro is the default "modern" pick in 2026 (content collections, MDX, Shiki/Expressive Code, Starlight for docs-style series); Hugo is the default "zero-JS-toolchain, single binary, fastest builds" pick. Next.js is overkill for a static blog and has the worst satisfaction trend. Eleventy is technically fine but carries governance/branding uncertainty; Gatsby should be avoided.
- Cloudflare owning Astro creates mild vendor-gravity risk (Cloudflare-first features like workerd dev server), but the MIT license and static output keep it portable to S3+CloudFront, Netlify, GitHub Pages.
- For an AWS-oriented engineer, S3 (private, OAC) + CloudFront + ACM + Route 53 on the CloudFront Free flat-rate plan is now cost-predictable (no surprise bill from an HN spike), and doubles as a portfolio piece (Terraform/CDK, GitHub Actions OIDC deploy, CloudFront Functions for redirects/`index.html` rewriting). Watch: 100 GB/1M requests cap on the Free plan and the Free-Tier-account eligibility conflict.
- Cloudflare Workers static assets is the cheapest "it just works" alternative, but requires moving DNS to Cloudflare for a custom domain on Workers — a real trade-off if the domain lives in Route 53. Vercel/Netlify free tiers carry "pause" risk (30-day wait or credit exhaustion) on traffic spikes.

### Gaps
- No Jamstack/Netlify community survey for 2025–2026 was found (the last widely cited Jamstack survey is older); State of JS 2025 does not cover Hugo/Jekyll/Zola (non-JS).
- Could not verify whether Astro 6's prerendered builds run through workerd in the final stable release.
- No 2025–2026 data on GitHub Pages or AWS Amplify Hosting changes was collected.
- Quartz v5 / Obsidian Publish status not researched.

---

## 3. Ownership & distribution philosophy (POSSE, IndieWeb, RSS/Atom, newsletters, fediverse, Bluesky/AT Protocol, LinkedIn, HN/Lobsters/Reddit)

### Takeaway
The practical 2026 consensus is POSSE: publish canonically on your own domain, then syndicate. What changed in 2025–2026 is that syndication became more *protocol-native*: Ghost 6 and WordPress speak ActivityPub, WordPress/Micro.blog/Leaflet speak AT Protocol via Standard.site, and Bluesky renders these articles in-timeline (May 2026). RSS is steady rather than "reviving" (94% of the most-followed sites still publish working feeds), newsletters remain the strongest owned channel, and the aggregators (HN, Lobsters) have explicit anti-self-promotion norms. LinkedIn's outbound-link penalty is widely claimed but poorly measured.

### Cited Findings
- POSSE ("Publish (on your) Own Site, Syndicate Elsewhere") is the IndieWeb principle of publishing canonically on your own domain and pushing copies/links to silos. — [IndieWeb wiki: POSSE](https://indieweb.org/POSSE)
- **RSS (Feeder "State of RSS", Q4 2026, first edition, data Jul–Sep 2026):** 942 of the 1,000 most-followed websites publish a working feed (94.2%); 82.2% posted within 30 days; format split RSS 2.0 86.1% / Atom 10.2% / RSS 1.0 3.6% / JSON Feed 0%; only 35% of feeds send full text; 66.8% support ETag/Last-Modified; 3.1% announce WebSub; 89.9% of new follows were generic RSS/Atom feeds (1.6% Substack); new GitHub `rss-reader` projects rose from 58 (Q4 2025) to 197 (Q3 2026); Wikipedia's RSS article views down ~4% YoY; **Reddit plans to end its RSS feeds on Nov 13, 2026**. — [Feeder: State of RSS 2026 Q4](https://feeder.co/state-of-rss/2026-q4)
- RSS "revival" coverage in 2026 is mostly opinion/SEO pieces; a data snapshot calls feed readers "a minority habit, but a remarkably resilient one"; one personal-site owner says most of his traffic still comes from feeds. — [DEV: Feed reader usage in 2026](https://dev.to/stanlymt/feed-reader-usage-in-2026-a-data-snapshot-c1); [PC Gamer, 2026](https://www.pcgamer.com/software/kill-the-algorithm-in-your-head-lets-set-up-rss-readers-and-get-news-we-actually-want-in-2026); [CogDogBlog, Mar 2026: "Blogs are back"](https://cogdogblog.com/2026/03/blogs-are-back/)
- **Fediverse:** Ghost 6.0 makes every Ghost site followable from Mastodon/Threads/Flipboard/WordPress/Bluesky (free, incl. self-hosted) — [Ghost changelog 6.0](https://ghost.org/changelog/6/); WordPress ActivityPub plugin — [WordPress.org](https://wordpress.org/plugins/activitypub/). Bridgy Fed (the ActivityPub↔AT Proto bridge) is actively maintained (**[own data]** snarfed/bridgy-fed 1,259 stars, pushed 2026-11-29). — [GitHub](https://github.com/snarfed/bridgy-fed)
- **AT Protocol:** Bluesky v1.122 (2026-05-28) renders Standard.site long-form as link cards; WordPress ATmosphere plugin (May 2026); Micro.blog Standard.site support (2026-05-30). — [TechCrunch](https://techcrunch.com/2026/05/28/bluesky-embraces-long-form-content-to-counter-x-articles/); [heise](https://heise.de/-11303030); [Manton Reece](https://www.manton.org/2026/05/30/standardsite-in-microblog.html). A static-site author can publish Standard.site records from their own site (worked example). — [Piccalilli: Publishing on the Atmosphere with Standard.site](https://piccalil.li/blog/publishing-on-the-atmosphere-with-standardsite/)
- **Lobsters:** invitation-only; "self-promo should be less than a quarter of one's stories and comments in the last year"; new users (first 70 days) cannot submit self-promo, cannot submit domains never seen before, and cannot use `show`/`announce` tags. — [Lobsters About](https://lobste.rs/about)
- **Hacker News:** guidelines ask users not to use HN primarily for promotion (own content is OK "part of the time"). — [HN guidelines](https://news.ycombinator.com/newsguidelines.html). Demand signal: "Ask HN: What are the best engineering blogs with real-world depth?" (2025-12-23) drew 474 points/141 comments; "Is starting a personal blog still worth it in the age of AI?" (2025-12-14) 63 points/83 comments. — [HN 46363921](https://news.ycombinator.com/item?id=46363921); [HN 46268055](https://news.ycombinator.com/item?id=46268055)
- **Newsletters as primary channel:** Substack's in-app network reportedly drove 32M new subscribers in three months — [Blog Herald](https://blogherald.com/blog-platforms-tools/n-substack-reported-32-million-new-subscribers-from-inside-the-app-in-three-months-most-bloggers-are-missing-what-that-means/); Beehiiv creators' paid-subscription revenue more than doubled 2024→2025 — [beehiiv](https://www.beehiiv.com/blog/the-state-of-newsletters-2026); a DEV post claims every newsletter platform ships RSS by default in 2026 — [DEV: The RSS renaissance](https://dev.to/stanlymt/the-rss-renaissance-is-here-1c8e).
- **LinkedIn link penalty — conflicting:** many marketing sources claim ~50–60% lower reach for posts with an external link in the body — [Agility PR](https://www.agilitypr.com/pr-news/social-media-influencer-marketing/the-linkedin-link-tax-why-sharing-your-blog-is-costing-you-60-percent-of-your-audience/); [Sendible](https://www.sendible.com/insights/linkedin-algorithm?hs_amp=true); a more rigorous-sounding figure attributed to Richard van der Blom's 2026 Algorithm Insights Report (~1.3M posts) is an 18.8% median reach reduction for one body link, quoted in — [DEV: "The reach you did not earn"](https://dev.to/vivian-voss/the-reach-you-did-not-earn-how-linkedins-architecture-decides-who-sees-you-300) (snippet attribution not fully verified); Ordinal ran its own link-penalty study — [Ordinal](https://www.tryordinal.com/blog/linkedin-link-penalty-study). LinkedIn has not confirmed a formal penalty.

### Inferences
- Recommended distribution stack for a new infra-focused blog (my synthesis): canonical post on own domain → full-text RSS/Atom (most feeds don't send full text; doing so is a differentiator) → email (either self-run via Buttondown/Ghost, or RSS-to-email) → cross-post with `rel=canonical` to dev.to/Hashnode/Medium for discovery → short native post on LinkedIn (put the substance in the post; link is secondary) → Bluesky/Mastodon post; optionally publish Standard.site records so the article renders natively on Bluesky.
- HN/Lobsters reward depth and punish self-promotion cadence; deep, specific infra write-ups (postmortems, cost breakdowns, benchmarks) match the "real-world depth" demand. Submit sparingly and participate otherwise.
- Reddit dropping RSS (Nov 2026) and Hashnode paywalling API/custom domains are further evidence that silos withdraw open interfaces; owned RSS + email are the durable channels.

### Gaps
- No reliable quantitative data on referral share by channel (HN vs LinkedIn vs Bluesky vs RSS) for individual tech blogs in 2025–2026.
- No 2025–2026 data on Mastodon/fediverse active-user trends or Ghost ActivityPub adoption counts.
- Reddit submission dynamics for tech blogs not researched beyond the RSS change; LinkedIn's official stance is contested across sources.

---

## 4. Features readers and writers now expect (dark mode, OG images, RSS, search, comments, analytics, MDX, code highlighting, diagrams)

### Takeaway
The 2026 baseline for a credible tech blog is: dark mode, Shiki-quality syntax highlighting (often via Expressive Code: copy button, titles, diffs), auto-generated OG images, a full-text RSS/Atom feed, client-side static search (Pagefind), privacy-friendly analytics (Umami/Plausible/GoatCounter/Cloudflare Web Analytics), diagrams-as-code (Mermaid/D2), and optionally comments via GitHub Discussions (giscus) or Bluesky threads. npm data shows all of these Astro-ecosystem building blocks growing faster than the inflated npm baseline.

### Cited Findings
- **[own data] npm Oct 2025 → Oct 2026** (baseline `react` 4.3×): shiki 17.5M → 129.5M (7.4×); expressive-code 0.64M → 7.71M (12.1×); @astrojs/mdx 1.13M → 14.05M (12.4×); @astrojs/rss 0.56M → 4.11M (7.4×); pagefind 1.05M → 11.69M (11.1×); satori (OG-image generation) 1.92M → 22.67M (11.8×); mermaid 8.58M → 89.68M (10.4×); @giscus/react 0.42M → 2.04M (4.8×). — [npm downloads API](https://api.npmjs.org/downloads/point/2026-10-01:2026-10-31/shiki)
- **[own data] GitHub stars 2026-11-30:** mermaid 91,313; umami 40,486; plausible/analytics 29,972; d2lang/d2 25,996; decap-cms 19,510; vercel/satori 14,229; shiki 13,959; giscus 12,250 (last push 2026-05-26); utterances 9,709 (**last push 2024-08-15 — effectively unmaintained**); GoatCounter 6,206; umputun/remark42 5,656; Pagefind 5,587; sveltia-cms 3,123; expressive-code 972. — [GitHub REST API](https://api.github.com/repos/giscus/giscus)
- **Bluesky as a comment system:** Matt Kane's `<bluesky-comments>` web component renders all replies to a linked Bluesky post as a comment thread — [Frontend Masters blog](https://frontendmasters.com/blog/?p=4962); `bsky-comments` (~3 kB gzipped, works in React/Vue/Svelte/Astro/plain HTML) — [CSS Script](https://www.cssscript.com/embed-bluesky-comment-threads/); [DEV](https://dev.to/jqueryscript/bsky-comments-embed-bluesky-threads-anywhere-19k1); Kuba Suder's 2026 write-up auto-discovers Bluesky threads about a post via the Constellation backlink index (no data before Jan 2025) — [mackuba.eu, 2026-07-13](https://mackuba.eu/2026/07/13/social-comments/); public Bluesky API needs no auth for reading replies — [zerokspot, 2025-01-26](https://zerokspot.com/weblog/2025/01/26/integrating-bluesky-into-static-websites-using-samara/).
- **Webmentions** remain the IndieWeb route (e.g., webmention.io + rebuild hook on a static host), but don't capture Bluesky replies by themselves. — [DEV: Setting up webmentions on my static site](https://dev.to/alexhyettdev/setting-up-webmentions-on-my-static-site-22e3); [DEV: Webmentions revisited 5 yrs later](https://dev.to/jswhisperer/webmentions-revisited-5yrs-later-cdn)
- **Analytics built into platforms:** Ghost 6.0 native analytics (Tinybird/ClickHouse) — [Ghost changelog 6.0](https://ghost.org/changelog/6/); Vercel Hobby includes 50k Web Analytics events/month — [Vercel docs](https://vercel.com/docs/plans/hobby).
- **Dark mode as default:** Hashnode switched its app to dark mode by default (June 2026). — [Hashnode changelog](https://hashnode.com/changelog/2026-06-22-writing-first-redesign)
- **Security headers:** Astro 6 made its Content Security Policy API stable. — [Astro blog: Astro 6](https://astro.build/blog/astro-6)
- **Feed quality:** only 35% of popular feeds send full text; 66.8% support conditional GET (ETag/Last-Modified). — [Feeder State of RSS Q4 2026](https://feeder.co/state-of-rss/2026-q4)
- HN "Most beautiful personal blog UI you have ever seen?" (2026-03-08, 153 points) and "Favorite text heavy blogs that are a joy to read?" (2026-06-09, 122 points) show reader interest in typography/readability over features. — [HN 47302553](https://news.ycombinator.com/item?id=47302553); [HN 48466488](https://news.ycombinator.com/item?id=48466488)

### Inferences
- Recommended feature set for an infra blog (synthesis): Astro + MDX, Expressive Code (Shiki) for HCL/YAML/shell with diff highlighting, Mermaid or D2 for architecture diagrams (D2 suits infra diagrams), satori/astro-og-canvas OG images, Pagefind search, full-text Atom/RSS, giscus comments (audience already has GitHub accounts) or Bluesky comments if building a Bluesky presence; avoid utterances (unmaintained).
- Analytics: on AWS, CloudFront standard logs + Athena is zero-JS and fits the "cloud engineer" persona; otherwise Cloudflare Web Analytics (free) or self-hosted Umami/GoatCounter.

### Gaps
- No survey quantifying reader expectations (e.g., % of readers using dark mode, comment usage) for tech blogs in 2025–2026.
- Cloudflare Web Analytics and Plausible 2025–2026 pricing/feature changes not checked.
- OG-image practices (satori vs. static) and search tooling adoption beyond npm counts not surveyed.

---

## 5. Monetization realities for individual tech bloggers (sponsorships, paid newsletters, GitHub Sponsors, books/courses)

### Takeaway
Money is concentrated in newsletters (paid subscriptions and sponsorships), not blogs: Substack has 5M+ paid subscriptions platform-wide, Beehiiv creators earned $19M from paid subs in 2025, Ghost publishers have earned $100M+ cumulatively, and Medium pays per member reading time. Developer audiences command premium sponsorship CPMs, but only at scale; for a new individual infra blog, the realistic return is career capital (hiring, consulting, talks, a future book/course), with direct revenue as a lagging, optional layer.

### Cited Findings
- Substack: 5M+ paid subscriptions (Mar 2025). — [AOL/syndicated](https://www.aol.com/substack-surpasses-5-million-paid-193615026.html)
- Beehiiv: $19M creator paid-subscription revenue in 2025 vs $8M in 2024. — [beehiiv State of Newsletters 2026](https://www.beehiiv.com/blog/the-state-of-newsletters-2026); Press Gazette (Feb 2026) reports Beehiiv creators collectively making ~$5M per month from paid subs and pre-sold ads. — [Press Gazette](https://pressgazette.co.uk/newsletters/beehiiv-ceo-tyler-denk-interview-substack-newsletters-platform/)
- Ghost: cumulative publisher earnings > $100M (Aug 2025). — [Ghost changelog 6.0](https://ghost.org/changelog/6/)
- Medium: Partner Program pays from member reading; 2026 additions (member-growth bonus, editor bonus) per writer summaries. — [Medium Help](https://help.medium.com/hc/en-us/articles/360036691193); [Bin Jiang](https://thebinjiang.substack.com/p/medium-partner-program-update-for)
- Developer newsletter sponsorship benchmarks (vendor/publisher-stated, not audited): specialized B2B/tech/developer CPMs ~$50–$150+ vs $15–$35 for consumer topics; TLDR quoted around $3,500 per placement at ~275k subscribers (~$12 CPM) in one listing, 470k subscribers in another (different dates); ByteByteGo 1M+ readers; Pointer ~55–60k; Quastor ~40k. — [Dupple: Best developer newsletters to advertise in (2026)](https://dupple.com/learn/best-developer-newsletters-to-advertise-in); [daily.dev](https://daily.dev/blog/best-developer-newsletters-to-sponsor); [Dupple: newsletter advertising pricing 2026](https://dupple.com/blog/advertising-in-newsletters)
- Counter-example: The Pragmatic Engineer (one of the largest paid engineering newsletters) offers *no* sponsorships on newsletter/site/socials — only the podcast (500k+ views/listens per episode) is sponsorable; i.e., top-tier engineering writers monetize via paid subscriptions, not ads. — [Pragmatic Engineer sponsor page](https://blog.pragmaticengineer.com/sponsor/)
- Developer-tool companies run structured newsletter-ad programs (buyer side of sponsorships). — [PostHog handbook: newsletter ads](https://posthog.com/handbook/content/newsletter-ads)
- OSS-tooling monetization example (not a blogger): Eleventy/Build Awesome Kickstarter targeting $40k for a "Pro" tier. — [11ty.dev](https://www.11ty.dev/blog/build-awesome/)

### Inferences
- Synthesis for a new cloud/infra engineer blog: (1) start with own-domain blog + free email capture (no paywall); (2) monetize indirectly — consulting/hiring leverage, conference talks, an eventual book/course or paid deep-dive series once there is a few-thousand-subscriber list; (3) sponsorships only become viable at tens of thousands of engaged subscribers, and infra/DevOps vendors are the natural buyers; (4) platform choice matters less than list ownership — Ghost (self-host or Pro) and Buttondown keep the list/billing exportable; Substack trades some ownership for its discovery network.

#### Consolidated recommendation (for a cloud/infra engineer starting a new personal tech blog, 2026)
- **Default:** Astro (or Hugo if avoiding Node) → GitHub repo (Markdown/MDX) → GitHub Actions (OIDC) → S3 + CloudFront (Free flat-rate plan) + ACM + Route 53, all in Terraform/CDK; giscus or Bluesky comments; Pagefind; full-text RSS; CloudFront logs/Athena or Umami for analytics. Rationale: ownership, near-zero predictable cost, and the infra itself is portfolio content ("how I built my blog on AWS" is a natural first post).
- **Lower-effort alternative:** Cloudflare Workers static assets (requires Cloudflare DNS for a custom domain) or GitHub Pages.
- **If newsletter/membership is a near-term goal:** self-hosted or Ghost(Pro) Ghost 6 (ActivityPub, analytics, email built in) — accept running Node/MySQL (or paying $15+/mo).
- **Syndication:** canonical-linked cross-posts to dev.to/Hashnode/Medium; LinkedIn native summaries; Bluesky/Mastodon; selective HN/Lobsters submissions respecting self-promo limits.
- **Avoid as the canonical home:** Hashnode free tier (custom domain now Pro-only for new users), Medium/Substack (platform-controlled paywall/discovery), Gatsby and utterances (declining/unmaintained).

### Gaps
- No reliable 2025–2026 data on GitHub Sponsors earnings distribution for individual writers, or on book/course revenue for tech bloggers.
- No primary data on Substack's take rate changes or the share of tech-category newsletters among paid publications.
- Sponsorship CPM figures come from vendor/publisher marketing pages and conflict; treat as order-of-magnitude only.
