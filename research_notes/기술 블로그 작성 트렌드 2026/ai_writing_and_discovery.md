# Generative AI and Technical Blogging, Late 2026: AI-Assisted Writing Norms and the Shift from SEO to AI Search

Research date: 2026-11-30. Evidence labels used throughout:
- **[P]** primary source, read directly (fully or in part) during this research
- **[S]** secondary or aggregator source, or a vendor/SEO-industry study (commercial interest likely)
- **[U]** seen only in search-result snippets or a single secondary write-up, and not checked against the primary source. Treat as unconfirmed.
- "Background" means pre-2025 evidence or 2025 evidence that has since been superseded.

---

## 1. AI-assisted writing: how respected engineer-writers, communities, platforms and Google treat it (2025–2026)

### Takeaway
Respected engineer-writers have settled on a common norm: **the LLM works as editor, critic, proofreader or fact-checker, and never as the author's voice.** Opinions, first-person experience and "why" reasoning are written by the human. Proofreading, adversarial critique and boilerplate docs can be AI-assisted, provided the human verifies the result. Communities hardened their rules in 2026. Hacker News's guidelines now prohibit generated text and AI-edited text in posts and comments, and Lobsters is debating an "AI generated" flag. Medium limits paywall eligibility and distribution for AI-generated work. Google does not penalize AI use as such. Its targets are scaled, low-value content and unchecked facts.

### Cited Findings

**Engineer-writers' practices**
- **Simon Willison** published "My current policy on AI writing for my blog" on 1 Mar 2026. Any text that expresses opinions or uses "I" pronouns is written by him: "I don't let LLMs speak for me in this way." [P]
  - He uses LLMs to proofread and has published his proofreading prompt.
  - LLMs may draft code documentation and READMEs. He then edits out rationale the model invented. His example is removing "This is designed to help make code easier to maintain" as "an expression of a rationale that the LLM just made up."
  - His stated reason for the policy is that he writes so much about LLMs, and uses an em-dash text replacement, that "a lot of people assume" his posts are LLM-generated.
  - Source: [simonwillison.net, 2026-03-01](https://simonwillison.net/2026/Mar/1/ai-writing/)
- More Willison statements [U, from snippets]:
  - His proofreader prompt page says "I don't let LLMs write text for my blog." ([prompts page](https://simonwillison.net/guides/agentic-engineering-patterns/prompts/))
  - His Agentic Engineering Patterns intro (23 Feb 2026) states "a strong personal policy of not publishing AI-generated writing under my own name." ([post](https://simonwillison.net/2026/Feb/23/agentic-engineering-patterns/))
  - His writing tag describes LLM use for fact-checking, spelling and grammar, and as an occasional thesaurus. ([tag page](https://simonwillison.net/tags/writing/))
  - Other bloggers have adopted his proofreader approach, for example [naveegator.in, 2026-03-08](https://naveegator.in/2026/03/08/proofreader/).
- **Sean Goedecke**, "How I use LLMs as a staff engineer in 2026" (May 2026) [U, snippet]. Source: [seangoedecke.com](https://www.seangoedecke.com/how-i-use-llms-in-2026/)
  - He still does not use LLMs to write blog posts, but he runs each draft through one for feedback.
  - He writes his own PR descriptions, because LLMs "over-communicate" and miss the core idea.
  - Agents now draft most of his code changes.
- **Max Woolf (minimaxir)**, May 2025 (background) [U, snippet]: he uses the LLM as a critic. He feeds it a near-final post and asks it to write comments as cynical Hacker News commenters. Source: [minimaxir.com, 2025-05](https://minimaxir.com/2025/05/llm-use/)
- **Alex Gude** (undated, about 2024, background) [U]: an LLM does an early editing pass with a "keep my voice" prompt, followed by a human pass. Source: [alexgude.com](https://alexgude.com/blog/how-i-write-with-llms-revised/)
- **Pattern across these writers:** the AI-assisted parts are proofreading, critique (red-teaming a draft), research and docs. The human-only parts are voice, opinion and experience claims. No respected engineer-writer found here advocates publishing AI-drafted prose under their own name.

**Community rules and reactions**
- **Hacker News guidelines, current text** [P] ([newsguidelines.html](https://news.ycombinator.com/newsguidelines.html)):
  - Submissions: "Please don't put generated text in HN posts. Write your text yourself—HN is for sharing between humans."
  - Comments: "Don't post generated text or AI-edited text. HN is for conversation between humans."
  - There is no separate rule about linked AI-written articles. The submission rule covers text posted on HN itself, such as Ask HN and Show HN text.
- **When and how the HN rule arrived** [S]:
  - It was added around March 2026. See the [HN discussion thread, item 47340079](https://news.ycombinator.com/item?id=47340079), [Cybernews](https://cybernews.com/ai-news/hacker-news-bans-ai-generated-and-edited-comments/) and [Agent Wars, 2026-03-14](https://agent-wars.com/insights/2026-03-14-hacker-news-bans-ai-comments).
  - One user reported that moderator dang said even light LLM editing gets a comment hidden. This rests on a single user's account [U].
  - Accusing other users of LLM use is itself discouraged. Users are asked to email the mods instead.
  - A dev.to write-up framed the change as "3,800 developers voted to ban AI comments on HN" [S]. ([dev.to](https://dev.to/adioof/3800-developers-voted-to-ban-ai-comments-on-hacker-news-23jg))
- **Lobsters** [S, mostly aggregator mirrors; no moderator announcement found]:
  - A meta proposal on 22 Feb 2026 asked to add "AI generated" as a flag reason.
  - Users had been handling LLM-written content by applying the `vibecoding` tag or flagging it as spam. Some prefer a broader "slop/low effort" flag.
  - Users dispute whether `vibecoding` has become a catch-all tag.
  - An opinion piece argued for banning LLM-generated submissions outright.
  - Sources: [lavx summary 1](https://news.lavx.hu/article/lobsters-community-debates-ai-generated-content-flagging-system), [lavx summary 2](https://news.lavx.hu/article/the-vibecoding-tag-controversy-when-community-moderation-meets-ai-assisted-content), [lavx opinion](https://news.lavx.hu/article/why-lobsters-should-ban-llm-generated-submissions)
  - The Lobsters admin (pushcx) wrote "What's the over-under on this being vibecoded?" on 16 Feb 2026. It was not read for this research. ([push.cx](https://push.cx/stream/2026-02-16-whats-the-over-under-on-this-being-vibecoded))
- **Books and general publishing:** authors increasingly use affirmative labels such as "Human Written" or "No AI-Generated Content" instead of disclosing AI use (May 2026) [S]. ([Sidebar Saturdays, 2026-05-30](https://www.sidebarsaturdays.com/2026/05/30/this-book-was-written-by-a-human-probably-ai-disclaimers-in-2026/))

**Platform policies**
- **Medium.** The primary help page returned HTTP 403 when fetched ([help.medium.com](https://help.medium.com/hc/en-us/articles/22576852947223-Artificial-Intelligence-AI-content-policy)). Secondary reports say [S/U]:
  - AI-generated writing, disclosed or not, cannot be paywalled in the Partner Program. This is quoted in an academic case study ([arXiv 2603.07814](https://arxiv.org/html/2603.07814v2)).
  - Undisclosed AI writing gets "network-only" distribution.
  - The 2024 hard ban on fully AI-generated stories was reportedly replaced by an authorship test: "majority of the content has been created by an AI-writing program with little or no edits, improvements, fact-checking, or changes" ([Medium post, May 2026](https://medium.com/becoming-for-better/medium-ai-content-policy-ai-written-articles-eb9790490cca)).
  - The policy page was reportedly last edited on 11 Nov 2026 ([dev.to](https://dev.to/bananafestdestiny/five-minutes-of-reading-closed-medium-as-a-channel-and-the-ai-rule-was-not-the-gate-that-closed-it-36bm)).
  - Sources disagree on timing.
- **dev.to:** it has guidelines for AI-assisted articles, and posts are tagged #ABotWroteThis under them. The guideline text itself was not retrieved [U]. ([dev.to example](https://dev.to/bulbilands/48-hours-five-topics-two-impressions-what-medium-did-with-an-ai-written-post-33ap))
- **Hashnode Terms of Use:** "You are solely responsible for reviewing, editing, and approving any AI-generated content before publishing." [S, ToS snippet] ([hashnode.com/terms](https://hashnode.com/terms))

**Google's stance**
- Google Search Central, "Google Search's guidance on using generative AI content on your website" [P] ([developers.google.com](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)):
  - **Allowed:** generative AI can help with research and with adding structure to original content.
  - **Violation risk:** "generating many pages without adding value for users" may violate the **scaled content abuse** spam policy. Google points to Search Quality Rater Guidelines §4.6.5 (scaled abuse) and §4.6.6 (low effort, originality or added value).
  - **Fact-checking:** it is "critical to manually factcheck" AI output, including titles, meta descriptions, structured data and alt text.
  - **Context for users:** Google recommends telling users how the content was created when that is useful to them, and adding image metadata. Merchant Center requires the IPTC `TrainedAlgorithmicMedia` value for AI images.
  - **No label mandate:** the page does not require visible AI labels or bylines.
  - The fetched copy showed no last-updated date.
- **Reported 2026 Google updates** [U, third-party SEO blogs only]:
  - A guidance revision on about 1 Oct 2026 reportedly emphasized manual fact-checking and pointed to the rater criteria ([Search Atlas](https://searchatlas.com/blog/google-october-2026-ai-content-guidance-update/)).
  - A May 2026 extension of the spam policies reportedly covers content made "primarily to manipulate rankings or generative AI responses," including pages written for every "query fan-out" variation ([Promptwatch glossary](https://promptwatch.com/glossary/scaled-content-abuse)).
  - Neither was confirmed on a Google-owned page.

### Inferences
- **Recommended writing policy for a new cloud/infra blog** (Willison-style):
  - The human writes all narrative, opinions, incident timelines and "why we chose X."
  - AI may proofread, critique the draft as a skeptical HN or SRE reader, summarize vendor docs during research, and draft README or doc boilerplate. The human then edits out invented rationale.
  - A short public "How I use AI on this blog" page costs little. It pre-empts the authenticity suspicion that even Willison deals with.
- **AI-sounding prose is now a distribution risk.** HN and Lobsters are the highest-value aggregators for engineering posts. HN's guidelines prohibit generated text in posts and comments, and Lobsters users already flag AI-written submissions. Specific, verifiable detail and a recognizable voice are the defense.
- **Verify code as well as prose.** Google's "manually factcheck" requirement and community norms both point the same way. Every CLI command, Terraform/Helm snippet and IAM policy in a post should be one that was actually run. AI-hallucinated flags or API fields are the main credibility failure mode for infra content (inference).
- **Disclosure is a trust tactic, not a requirement** for a self-hosted personal blog. Only Medium's rules, and dev.to's tag convention, create concrete platform consequences. This matters if the author cross-posts.

### Gaps
- Medium's primary policy text (403 on fetch) and dev.to's AI guideline text were not retrieved, so the exact current wording is unverified.
- No official Lobsters moderation policy on AI-written submissions was confirmed.
- No survey was found that quantifies how many engineer-bloggers use AI in their writing, or reader trust effects specific to technical blogs.
- Whether EU AI Act Art. 50 transparency obligations (effective 2026) apply to personal blogs was not researched.
- Google's reported October 2026 guidance revision is unverified.

---

## 2. Discovery shift: referral traffic data, and what changed in 2026

### Takeaway
Independent datasets agree in direction. When an AI summary appears, clicks to websites fall by roughly a third to a half. A 2026 randomized trial confirmed a causal effect, and AI Mode cuts clicks far more than AI Overviews do. Google search referrals to publishers fell about 33–40% year over year into 2026, and small sites were hit hardest. AI assistants have not filled the gap: they send roughly 0.3% of site traffic overall and about 0.01% of news-publisher traffic. Google still accounts for about 88% of referrals on Cloudflare's network.

### Cited Findings

**Click-through effects of AI Overviews (AIO) and AI Mode**
- **Pew Research Center** (published 22 Jul 2025; 900 US adults' browsing data from March 2025; 68,879 searches) [P] ([pewresearch.org](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/)):

  | Measure | With AI summary | Without |
  |---|---|---|
  | Clicked a traditional result link | 8% of visits | 15% of visits |
  | Clicked a link inside the summary | 1% of visits | n/a |
  | Session ended on the results page | 26% | 16% |

  - 18% of searches produced an AI summary.
  - Wikipedia, YouTube and Reddit were the most-linked sources, making up 15% of AI-summary links.
- **Ahrefs, original study** (17 Apr 2025): AIO keywords had **34.5% lower position-1 CTR** than comparable informational keywords [P] ([ahrefs.com](https://ahrefs.com/blog/ai-overviews-reduce-clicks/)).
  - Sample: 300k keywords, Google Search Console data from March 2024 and March 2025.
  - The figure is a forecast-based comparison and shows correlation only.
  - 99.2% of AIO-triggering keywords are informational.
- **Ahrefs, 2026 re-run:** the page carries an editor's note about it. Secondary sources report the re-run (published Feb 2026, December 2025 data) found a **58% lower position-1 CTR** [S/U]. ([Driven Metrics](https://driven-metrics.com/blog/ai-overview-click-through-rate/), [Presenc](https://presenc.ai/research/ai-overviews-ctr-impact-2026))
- **Seer Interactive** 2026 update (53 brands, 2.43B impressions) [S] ([Presenc summary](https://presenc.ai/research/ai-overviews-ctr-impact-2026)):
  - CTR on AIO queries bottomed at **1.3% in December 2025** and partially rebounded to **2.4% in February 2026**.
  - The comparison figure is about 3.3% on non-AIO queries.
- **Randomized controlled trial**, the only causal evidence found. Wang, Gleason, Bart, Wilson and Metaxa (Penn/Northeastern), arXiv, 18 Aug 2026. It was preregistered, ran in March 2026, used a browser extension, and included 1,444 US users (1,100 analyzed) [P] ([arXiv 2608.18352](https://arxiv.org/html/2608.18352)):
  - Hiding AIO increased external CTR by **+8.8 percentage points**. This is the LATE estimate (95% CI 2.3–15.3, p=0.008). The intent-to-treat estimate was 2.7 pp and not significant.
  - Removing AIO produced no detectable change in user trust or satisfaction.
  - Assignment to **AI Mode cut CTR by 18.8 pp** (p<0.001). It also lowered trust and satisfaction and pushed some users to Bing or DuckDuckGo.
  - Caveats: only 51% of AIOs were actually hidden, the window was 7 days, and the sample was younger and more educated than the US population.
- **Meta-analysis** of 8 studies: AIO reduces organic CTR by about 40% (median 43.3%) [S, vendor]. ([Driven Metrics](https://driven-metrics.com/blog/ai-overview-click-through-rate/))

**Publisher and site traffic**
- **Chartbeat 2026 Publisher Playbook**, covered in September–October 2026 [S] ([Marketing Herald](https://marketingherald.com/articles/google-search-referrals-to-publishers-fell-40-year-over-year-2c8684a6), [Relevant Audience](https://www.relevantaudience.com/seo/chartbeat-google-search-publisher-traffic-down-40-percent/), [Software Marketing Resource](https://www.softwaremarketingresource.com/google-search-referrals-dropped-40-percent-ai-not-filling-gap), [Technology.org, 2026-10-20](https://www.technology.org/2026/10/20/ai-search-publisher-traffic-google-chartbeat-data/)):
  - Google Search referrals fell **40.2% YoY** from July 2025 to July 2026, after a 21.9% drop the year before.
  - Google Discover referrals fell 34.3%.
  - Search's share of network pageviews fell from about 9% (July 2024) to about 5% (July 2026).
  - Total pageviews held roughly flat: about 31.1B per month in Jan–Jul 2026, versus about 32B in 2025.
  - AI platforms sent about **0.01%** of publisher traffic.
- **Chartbeat by site size**, over two years [S]: small sites lost **60%** of search referrals, medium sites 47%, large sites 22%. This comes from a separate Chartbeat cut and may not share the same time basis. ([Newor Media](https://newormedia.com/blog/google-search-traffic-decline-2026/))
- **Reuters Institute** Trends and Predictions 2026 (Chartbeat data, 2,576 sites): Google organic search traffic fell **33% globally** and **38% in the US** from November 2024 to November 2025 [S]. ([Technology.org](https://www.technology.org/2026/10/20/ai-search-publisher-traffic-google-chartbeat-data/))
- **Similarweb** (background, 2025): zero-click share of news searches rose from 56% to 69% (May 2025) [S]. ([Gist summary](https://gist.ai/blog/zero-click-crisis-publisher-traffic)) No primary Similarweb 2026 zero-click report was found.
- **Cloudflare**, "Content Independence Day" one-year report (1 Jul 2026) [P] ([blog.cloudflare.com](https://blog.cloudflare.com/agentic-internet-bot-report/)):
  - Google accounts for about **88% of referral traffic**.
  - Some heavily crawled content categories saw human traffic drop **as much as 40% in under a year**.
  - Non-human traffic is now more than 50% of Internet traffic.
  - **52% of crawler requests are for AI training** (June 2026), up from 22% in spring 2025. Mixed-use crawlers make up more than 36%.

**AI assistant referrals**
- **SE Ranking** (101,574 sites) [S] ([Presenc](https://presenc.ai/research/ai-referral-traffic-share-by-platform-2026), [Driven Metrics](https://driven-metrics.com/blog/ai-referral-traffic-statistics/)):
  - AI platforms are about **0.32% of all site traffic**.
  - ChatGPT has 74.78% of AI referrals, down from 79.74%.
- **ChatGPT's share of AI referrals** ranges from about 63% to 95% depending on method [S]. The spread reflects session weighting versus brand averaging, panel composition, and whether referrals or total visits are counted.

  | Source | ChatGPT share of AI referrals |
  |---|---|
  | Previsible | 92.4% |
  | BrightEdge (Aug 2026) | 95.1% |
  | Statcounter (Sep 2026) | 80.48% |
  | Goodie (B2B) | 62.6%, with Claude at 18.5% |

  - For comparison, Similarweb (total generative-AI web visits, not referrals) shows ChatGPT falling from about 76% to about 53% in a year.
- **Google's own claims** [P, Google's own assertion, not independently verified] ([AI features doc](https://developers.google.com/search/docs/appearance/ai-features)):
  - Clicks from results pages with AIO are "higher quality," with users more likely to spend more time on the site.
  - AIO and AI Mode traffic is folded into Search Console's "Web" search type, so site owners cannot isolate it.

**What changed in 2026, in summary**
- The AIO click penalty deepened. The Ahrefs re-run moved from 34.5% to a reported 58%, with a partial rebound in Seer's February 2026 data.
- The first causal (RCT) evidence arrived (August 2026). It shows AI Mode is the bigger threat.
- Publisher Google referrals fell about 40% YoY (Chartbeat, July 2026).
- AI-assistant crawl-to-referral ratios improved sharply, but referral volumes stay tiny (see Section 4).
- The UK CMA forced Google to offer an opt-out from AI Overviews and AI Mode (see Section 4).

**Korea, brief; covered in depth elsewhere**
- Naver AI Briefing reportedly passed **30M users and about 20% of search queries** (Naver announcement, April 2026) [U, from Korean secondary coverage]. ([i-boss](https://www.i-boss.co.kr/ab-74668-5949); Naver press room [navercorp.com](https://navercorp.com/media/pressReleasesDetail?seq=10034578), not read)
- Naver says total creator payouts nearly **doubled** versus February 2025, before AI Briefing launched. The total combines AdPost, Brand Connect and Naver Mate. This is a revenue figure, not traffic data [S]. ([Byline Network, 2026-08-07](https://byline.network/2026/08/07_naver_2/), [iNews24](https://www.inews24.com/view/1992914))
- Claims that Naver blog inflow fell to about one-tenth of 2025 levels are anecdotal only. No official inflow statistics were found [U].

### Inferences
- **For a new personal infra blog, Google organic should not be the primary growth plan.** Chartbeat shows small sites lost the most search referrals. Infra "how do I configure X" posts are exactly the informational queries that AIO answers directly (99.2% of AIO triggers are informational). Direct channels deserve more weight:
  - RSS and newsletter
  - HN, Lobsters, Reddit and LinkedIn
  - GeekNews in Korea
  - Conference talks
- **Track AI referrals separately in analytics.** Referrers to watch are chatgpt.com, perplexity.ai, claude.ai, gemini.google.com and copilot. Expect them to be well under 1% of traffic but rising. Search Console will not separate AIO clicks.
- **Content shapes with the least AIO cannibalization** (inference): post-mortems, cost and benchmark data, migration diaries and opinionated trade-off analyses. Their value is the specific experience, not a single fact.

### Gaps
- No 2026 data was found specific to developer or technical blogs (as opposed to news publishers or brands).
- The Ahrefs 58% re-run was not read in primary form.
- No primary Similarweb 2026 zero-click data was found.
- No official Naver inflow data exists in public sources found.

---

## 3. GEO/AEO: which tactics have evidence, which are hype, and the status of llms.txt

### Takeaway
Rigorous evidence for GEO tactics is thin. The best 2026 research suggests AI citations depend mostly on the engine's retrieval (largely classic search ranking) and on how familiar the model already is with the source. On-page tricks explain little. Google says officially that AI features need **no special optimization, no llms.txt and no special schema.** The tactics with some support are original statistics and data, cited sources and quotations, crawlable clean HTML, and answer-first content ordering. llms.txt has about 10% adoption, AI crawlers almost never request it, and no major AI vendor has committed to using it for search or citation.

### Cited Findings

**Google's official position**
- Google's "AI features and your website" page [P] ([developers.google.com](https://developers.google.com/search/docs/appearance/ai-features)):
  - There are "no additional requirements" for AI Overviews and AI Mode.
  - Site owners don't need llms.txt, AI text files, new machine-readable files or special schema.org markup.
  - To be included, a page must be indexed and eligible for a snippet.
  - Recommended practices: allow crawling at robots.txt and at the CDN or host, use internal links, keep important content in text, and keep structured data consistent with the visible text.
- Gary Illyes (July 2025) reportedly said Google doesn't support llms.txt and isn't planning to [S]. ([Passionfruit](https://www.getpassionfruit.com/blog/should-i-create-an-llms.txt-file-google-s-2026-guidance-explained))

**Research evidence**
- **Princeton GEO paper**, background (Aggarwal et al., arXiv November 2023, KDD 2024) ([arXiv 2311.09735](https://arxiv.org/abs/2311.09735)):
  - Adding citations, quotations and statistics raised visibility in generative-engine responses by up to about 40% on their benchmark.
  - Keyword stuffing did not help.
  - Lower-ranked sources gained most; "Cite Sources" was reported at about +115% for rank-5 sources.
  - Caveat: the tests ran on a simulated engine, not production ChatGPT or Google.
- **Chen & Koudas**, "What Drives AI Citations?" (arXiv, October 2026; 158,099 commercial-question answers) [U, snippet] ([arXiv 2610.15033](https://arxiv.org/html/2610.15033)):
  - Page properties explain little of the repeatable variation in which pages get cited. The engine's retrieval dominates.
  - About 47% of ChatGPT citations come from sites the model names without searching, which points to model and brand familiarity.
  - There is position bias: a source listed first was cited 60% of the time, versus 43% when listed last.
- **Citation-failure diagnosis** (arXiv, March 2026) [U, snippet] ([arXiv 2603.09296](https://arxiv.org/pdf/2603.09296)): failures fall into three groups.
  - Parsing failures: malformed HTML, noise.
  - Fetching failures: truncation, poor content ordering.
  - Generation failures: entity gaps, intent mismatch.
- More 2026 research exists but was not read: a critical survey of GEO 2023–2026 ([arXiv 2607.14035](https://arxiv.org/pdf/2607.14035)) and a study of ChatGPT citations across model generations ([arXiv 2610.15382](https://arxiv.org/pdf/2610.15382)).

**Industry data** [S, vendor] ([Keywords Everywhere roundup](https://keywordseverywhere.com/news/ai-search-optimization/), [Peec AI](https://peec.ai/ai-search-geo-statistics))
- Ahrefs reports ChatGPT cites 88% of the URLs it retrieves through search.
- AirOps reports that pages ranking #1 in Google are cited more than pages outside the top 20.
- Peec AI's analysis of 30M sources:
  - ChatGPT leans on Wikipedia, Reddit and Forbes.
  - Google's AI Mode and AIO favor YouTube, Reddit and Facebook.
- SISTRIX: in 53% of AIO prompts, no cited source changed over 17 weeks. Citations are sticky once earned.
- A single company's case study (Glasp) claimed a 37x rise in ChatGPT referrals, but its own log analysis showed only about 1.8x. Treat AEO success stories as weak evidence.

**llms.txt**
- Proposed in September 2024 by Jeremy Howard (Answer.AI) as a markdown index of a site for LLMs (background). ([llmstxt.org](https://llmstxt.org/))
- Adoption and usage [S/U] ([Ahrefs explainer](https://ahrefs.com/blog/what-is-llms-txt/), [Geovory](https://geovory.com/blog/llms-txt-in-2026), [AutomateLab](https://automatelab.tech/blog/ai-agents/llms-txt-across-top-1-000-saas-sites-may-2026-who-ships-what/)):
  - SE Ranking found **10.13% adoption** across 300k domains.
  - A vendor study of about 38,000 domains with a valid llms.txt found **97% received zero requests for it in May 2026**. The exact attribution of this study is unverified.
  - Adoption is inflated among dev-tool docs because Mintlify auto-generates the file.
  - OpenAI and Anthropic publish llms.txt files for their own docs (e.g., docs.anthropic.com/llms.txt).
  - Reports conflict on whether their crawlers consume it. No major provider has publicly committed to using it for search or citation.

### Inferences
- **Evidence-backed priorities for a new blog, in rough order of confidence:**
  1. Be crawlable and indexable. Don't block search and answer bots, and serve server-rendered or static HTML (an SSG is ideal). Parsing and fetching failures are documented citation failure modes.
  2. Rank in classic search. AI engines retrieve heavily from search indexes, and Google's AI features are built on regular Search eligibility.
  3. Publish original numbers: benchmarks, cost breakdowns, latency measurements, failure-rate data. Cite primary sources and docs. This is supported by the Princeton GEO results and consistent with Google's originality criteria.
  4. Put the answer or conclusion early, with clear descriptive headings. There is modest evidence from truncation and ordering failures.
  5. Build name recognition through the same author identity across GitHub, talks, HN and LinkedIn. Model familiarity reportedly drives a large share of ChatGPT citations, though this is an inference from a snippet-level finding.
- **Hype, or unproven:**
  - llms.txt as a visibility lever
  - Special "AI schema"
  - Mass "query fan-out" page variants, which Google may now treat as spam [U]
  - Paid AI-visibility trackers presented as causal proof
- **llms.txt costs nothing to emit from a static site generator.** It is harmless and useful mainly for coding agents that fetch docs, for example if the blog hosts docs for an open-source tool. Expect no traffic effect.

### Gaps
- No rigorous evidence was found on the effect of content freshness or schema markup on AI citations; only vendor claims exist.
- The Chen & Koudas findings were read from a snippet only, not the full text.
- There is no evidence specific to technical or developer content in AI citations.

---

## 4. Crawler control: robots.txt for AI bots, Cloudflare defaults, Google's dual-use crawler, and the block-versus-cite trade-off

### Takeaway
Through 2025–2026 the market moved from blanket blocking to a **split strategy: block training bots and allow search and answer bots.** On Cloudflare's sample, 6–8% of robots.txt files fully disallow GPTBot, ClaudeBot or Google-Extended. Answer bots such as OAI-SearchBot are now allowed more often than blocked. Cloudflare has blocked AI training crawlers by default on new domains since July 2025, and in 2026 it added separate Search, Agent and Training controls on all plans. Google is the exception: Googlebot is dual-use, and Google-Extended does not remove a site from AI Overviews. The UK CMA ordered an opt-out from AI Overviews and AI Mode in June 2026; rollout details are unverified. Crawl-to-referral ratios for Anthropic and OpenAI improved by about 4–40x year over year but remain far worse than Google's roughly 5:1.

### Cited Findings

**Cloudflare defaults and products**
- **1 Jul 2025, "Content Independence Day"** (background) [S, summary of primary post] ([blog.cloudflare.com](https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/), [AlternativeTo](https://alternativeto.net/news/2025/7/cloudflare-blocks-ai-crawlers-by-default-and-launches-pay-per-crawl-for-publishers)):
  - Cloudflare changed its default to block AI crawlers on new domains unless they pay.
  - Pay per crawl launched in private beta. Unpaid requests get HTTP 402, and Cloudflare acts as merchant of record.
- **1 Jul 2026, one-year report** [P] ([blog.cloudflare.com](https://blog.cloudflare.com/agentic-internet-bot-report/)):
  - AI training crawlers remain blocked by default on new domains.
  - Cloudflare's goal is to cut mixed-use bots from more than a third of activity to zero "by this time next year."
  - It is investing in attribution, real-time freshness signals and content signaling.
- **2026 product changes**, from a third-party summary of Cloudflare posts [S/U] ([eCorpIT](https://ecorpit.com/cloudflare-ai-crawler-search-agent-training-config-2026/)). The cited primary posts, not read, include [content-independence-day-ai-options](https://blog.cloudflare.com/content-independence-day-ai-options/), [accountable-mixed-use-ai-crawlers](https://blog.cloudflare.com/accountable-mixed-use-ai-crawlers/) and [monetization-gateway-beta](https://blog.cloudflare.com/monetization-gateway-beta).
  - **1 Jul 2026:** Search, Agent and Training controls became available on all plans, including Free.
  - **15 Sep 2026: presets for new domains.**
    - Ad-funded sites: Search on Allow, Training on "Disallow AI Training," Agent blocked on pages with ads.
    - Other sites: Allow on all three.
  - **15 Sep 2026: other changes.**
    - "Disallow AI Training" keeps Googlebot, Applebot and Bingbot crawling for search.
    - "Bot Preference Sync" replaced Managed robots.txt.
    - Legacy "Block AI Bots" settings migrated to "Disallow AI Training."
  - **30 Sep 2026:** the Monetization Gateway entered closed beta. It lets sites charge bots, settling in stablecoins over the x402 protocol, for eligible US parties.
  - **Content Signals** in robots.txt, e.g. `search=yes, ai-train=no, use=reference` ([contentsignals.org](https://contentsignals.org/)):
    - The `use` field has three levels: immediate, reference and full.
    - Signals are stated preferences. Only the dashboard setting is enforced at Cloudflare's edge.
- Cloudflare's Attribution dashboard reportedly launched on 1 Jul 2026, showing crawl-to-referral ratios from 118:1 to nearly 50,000:1 [U]. ([AskedAbout](https://askedabout.com/news/cloudflare-ai-crawlers-extract-50000-to-1-attribution-dashboard))

**What sites actually do in robots.txt**
- TechnologyChecker analysis of Cloudflare Radar data (snapshot of 4,242 parsed robots.txt files on 28 Sep 2026, pulled 1 Oct 2026) [S, vendor analysis] ([technologychecker.io](https://technologychecker.io/blog/robots-txt-ai-crawlers-blocking-report)):
  - Share of files with a full Disallow:

    | Bot | Sep 2025 | Sep 2026 |
    |---|---|---|
    | GPTBot | 7.15% | **8.11%** (peak 12.20% in Aug 2026; the Sep drop is attributed to a sample change) |
    | ClaudeBot | 5.46% | **6.91%** |
    | Google-Extended | 5.30% | **5.94%** |

  - Files naming GPTBot under Allow rose from 2.51% to 7.69% over the year.
  - Block-to-allow ratios by bot:

    | Bot | Block:allow |
    |---|---|
    | Bytespider | 3.83:1 |
    | CCBot | 2.61:1 |
    | Perplexity-User | 1.29:1 |
    | Claude-SearchBot | 1.16:1 |
    | Googlebot | 1.11:1 |
    | PerplexityBot | 1.07:1 |
    | OAI-SearchBot | **0.91:1** (allowed more often than blocked) |

  - Training bots stay more blocked than answering bots, but the gap is narrowing, and explicit Allow lines grew faster than Disallow lines.
  - The 403 rate served to AI bots was 9.64% in July 2026, up from 5.67% a year earlier.

**Crawl-to-referral ratios** (HTML pages crawled per referral click; Cloudflare Radar via secondary compilers) [S] ([TechnologyChecker](https://technologychecker.io/blog/robots-txt-ai-crawlers-blocking-report), [eCorpIT](https://ecorpit.com/ai-crawler-crawl-to-referral-ratio-2026-geo-decision/), [Nobori](https://nobori.ai/blog/crawl-to-refer-ratio-ai-crawler-traffic-b2b-2026))

| Operator | Jul 2025 | Q1 2026 | Jul 2026 | Q3 2026 |
|---|---|---|---|---|
| Anthropic | 38,744:1 | about 20,000–24,000:1 | 1,917:1 | **988:1** |
| OpenAI | 1,104:1 | about 1,255:1 | 251:1 | **309:1** |
| Perplexity | n/a | about 111:1 | 289:1 | **1,083:1** (worse; most extractive major operator in Q3) |
| Google | n/a | about 5:1 | 4.7:1 | **4.9:1** |

- Claude-SearchBot appeared in May 2026 at 2.22% of AI-bot traffic and reached 3.54% by July [S].
- Ratios depend on the time window, so compare only within the same window. Cloudflare's own Radar crawl-refer post ([blog.cloudflare.com](https://blog.cloudflare.com/ai-search-crawl-refer-ratio-on-radar/)) and [Radar AI Insights](https://radar.cloudflare.com/ai-insights) are the primary sources but were not read.
- By purpose, Q3 2026 crawling (TechnologyChecker's revised series) was 47.62% training and 11.92% search plus user action. Cloudflare's own figure is 52% training in June 2026 [P/S].

**Google: no clean way to separate search from AI until the CMA intervened**
- Google's controls are split [P] ([AI features doc](https://developers.google.com/search/docs/appearance/ai-features)):
  - robots.txt rules for Googlebot govern Search crawling.
  - nosnippet, data-nosnippet, max-snippet and noindex limit what is shown in Search, including the AI features.
  - Google-Extended limits AI training and grounding only "in other Google systems." It does **not** remove a site from AI Overviews or AI Mode.
- **Cloudflare post, 30 Jan 2026** [P] ([blog.cloudflare.com](https://blog.cloudflare.com/uk-google-ai-crawler-policy/)):
  - Googlebot serves search indexing, AI training and grounding.
  - Publishers can't block it without losing search visibility.
  - The UK CMA designated Google with Strategic Market Status in October 2025.
  - On 28 Jan 2026 the CMA proposed conduct requirements: "meaningful and effective" control, no downranking for opting out, attribution, and engagement data. It rejected mandatory crawler separation.
- **Digiday, 29 Jan 2026** [P] ([digiday.com](https://digiday.com/media/googles-forced-ai-opt-out-what-changes-and-what-doesnt-for-publishers/)):
  - Google said it is "exploring updates to our controls to let sites specifically opt out of search generative AI features."
  - The opt-out must work at both site and page level.
  - Publishers called it a "small win" and want structural separation and payment.
- **CMA requirement imposed on 3 Jun 2026; Google opt-out rolling out** [S/U] ([LetsDataScience](https://letsdatascience.com/news/cma-requires-google-to-let-publishers-opt-out-7af3305e), [ChatGPT Is Eating the World, 2026-06-04](https://chatgptiseatingtheworld.com/2026/06/04/uk-competition-and-markets-authorities-cma-orders-google-to-allow-publishers-to-opt-out-of-ai-summaries-gives-bargaining-power-to-publishers/), [eCorpIT](https://ecorpit.com/google-search-console-ai-overviews-opt-out-control-2026/), [TechHQ](https://techhq.com/news/google-ai-search-regulation-cma-conduct-requirement/)):
  - Opted-out sites don't appear in AIO, AI Mode or AIO in Discover, and their ordinary search rankings don't change.
  - A site cannot opt out of AIO while staying in AI Mode.
  - One blog lists a worldwide rollout on 31 Aug 2026 and a UK deadline of 3 Mar 2027 for page-level grounding controls. Both dates are unverified.
  - The CMA deferred any fair-payment rule by at least 12 months.

**Practitioner guidance for blogs** [S] ([dev.to 2026 guide](https://dev.to/jangwook_kim_e31e7291ad98/controlling-ai-crawlers-with-robotstxt-block-training-allow-citation-2026-g7n), [RightBlogger](https://rightblogger.com/blog/ai-crawler-access), [Flavio Copes](https://flaviocopes.com/robots-txt-ai-crawlers/))
- The common recommendation is to allow OAI-SearchBot, ChatGPT-User, Claude-SearchBot and PerplexityBot for citations, and to decide on training bots (GPTBot, ClaudeBot, CCBot, Google-Extended) as a separate question.
- "Maximum AI visibility" guides recommend allowing everything.
- User-agent names change, so check vendor documentation rather than static cheat sheets.

### Inferences
- **For a career- and reputation-driven engineer blog (not ad-funded), blocking answer and search bots is self-defeating.** Referral volume is small either way, but citations in ChatGPT, Claude, Perplexity and AI Overviews are a reputation channel. Recommended defaults:
  - Allow Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User and PerplexityBot.
  - Stay in Google's AI features; don't use the new opt-out.
- **Training bots are a values call.** The pragmatic case for allowing them is speculative: if models "know" the author's name, they may cite the blog without searching (the 47% familiarity finding is snippet-level). The case for blocking is principled: uncredited use. Either choice should be explicit in robots.txt and, optionally, Content Signals.
- **If the blog sits behind Cloudflare,** check the zone's AI settings after setup. New domains may block AI training by default, and the 15 Sep 2026 presets and Bot Preference Sync may rewrite robots.txt. Verify the served `/robots.txt`.
- Pay-per-crawl and Monetization Gateway are irrelevant for a small personal blog. They require scale and leverage.

### Gaps
- No survey or dataset was found on what **individual bloggers** choose, as opposed to all sites. The HTTP Archive-based analysis by Paul Calvano (August 2025, [paulcalvano.com](https://paulcalvano.com/2025-08-21-ai-bots-and-robots-txt/)) was not read.
- The status of Google's AIO opt-out outside the UK, and its exact mechanism (a Search Console setting or a robots directive), is unverified.
- Cloudflare's 2026 primary posts on the Search/Agent/Training split and the September presets were not read directly; details come from a third-party summary.
- No uptake numbers were found for pay per crawl or Monetization Gateway.

---

## 5. Are personal blogs with first-hand experience favored, or hurt, in AI-era search?

### Takeaway
There is **no rigorous evidence that personal blogs are systematically favored** by AI search. The hard data points the other way. Small sites lost the most search traffic (−60% over two years per Chartbeat), and AI answers cite large platforms most (Wikipedia, YouTube, Reddit). The upside for individuals is conditional. Original first-hand data and cited specifics are the content type that research links to higher citation rates, and that Google's quality criteria favor in principle. It is also what human-only communities reward and what LLMs cannot synthesize.

### Cited Findings
- Small sites lost 60% of search referrals over two years, versus 22% for large sites (Chartbeat) [S]. ([Newor Media](https://newormedia.com/blog/google-search-traffic-decline-2026/))
- Wikipedia, YouTube and Reddit are the most-linked sources in Google AI summaries, making up 15% of links (Pew, data from spring 2025) [P]. ([Pew](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/))
- ChatGPT leans on Wikipedia, Reddit and Forbes, while AI Mode and AIO favor YouTube, Reddit and Facebook (Peec AI, 30M sources) [S]. ([Peec AI](https://peec.ai/ai-search-geo-statistics))
- About 47% of ChatGPT citations reportedly go to sites the model names from memory without searching. This favors already-known brands over new personal blogs [U]. ([arXiv 2610.15033](https://arxiv.org/html/2610.15033))
- In GEO experiments, lower-ranked sources gained the most from adding citations and statistics (about +115% for rank-5 sources). This is a possible lever for small, specialist sites (background) ([arXiv 2311.09735](https://arxiv.org/abs/2311.09735)).
- Google's generative-AI content guidance points raters to "low effort, originality, or added value" criteria (QRG §4.6.6). Experience and originality are the stated quality bar [P]. ([Google](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content))
- A personal blog claims the March and May 2026 Google core updates increased rewards for case-study and experience-based content [U, unverified single source]. ([kkm-mako.com](https://kkm-mako.com/en/blog/articles/individual-blog-revival-google-core-update-2026/))
- Human-authorship norms on HN and Lobsters (see Section 1) create community demand for verifiably human, first-hand writing [P/S].
- AIO citations are sticky (no source change in 53% of prompts over 17 weeks, SISTRIX), so early-earned citations persist [S]. ([Keywords Everywhere](https://keywordseverywhere.com/news/ai-search-optimization/))

### Inferences
- Search algorithms do not favor personal blogs as such. **First-hand experience content** is the defensible niche for three reasons:
  1. AI cannot synthesize it from existing sources.
  2. GEO research associates original statistics and citations with higher citation rates.
  3. Human-curated aggregators such as HN and Lobsters reward it.
- For a cloud/infra engineer, that means:
  - Incident post-mortems with timelines
  - Real AWS, GCP or Kubernetes cost breakdowns
  - Before-and-after benchmarks
  - Migration logs with failure modes
  - "What the docs don't tell you" findings
  - Reproducible configs from production

**Consolidated practical recommendations for a new personal tech blog** (synthesized from all sections)
1. **Writing policy.** The human writes all narrative and opinion. AI may proofread, critique as a skeptical reviewer, and support research. Every command and config is executed before publishing. Publish a one-paragraph AI-use statement (Sections 1 and 5).
2. **Content focus.** Favor original data and first-hand operational experience over generic how-tos, which AI Overviews absorb. Cite primary docs, and put the conclusion first under descriptive headings (Sections 2, 3 and 5).
3. **Distribution.** Treat Google organic as a bonus. Invest in RSS, a newsletter, HN, Lobsters, Reddit and LinkedIn (and GeekNews in Korea), with a consistent author identity across GitHub and talks. Never post AI-generated text to HN or Lobsters (Sections 1 and 2).
4. **Technical setup.** Use static or server-rendered semantic HTML, a sitemap and internal links, and make the site indexable and snippet-eligible. llms.txt is optional and costs nothing, but expect no impact. Skip special "AI schema" (Section 3).
5. **Crawler policy.** Allow search and answer bots (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot). Decide on training bots (GPTBot, ClaudeBot, CCBot, Google-Extended) explicitly. Don't opt out of Google's AI features. If the site is on Cloudflare, check the new-domain defaults and verify the served robots.txt (Section 4).
6. **Measurement.** Segment AI referrers in analytics. Expect them to stay under 1% of traffic, and remember that Search Console mixes AIO clicks into "Web" (Section 2).

### Gaps
- No controlled study compares citation or referral rates of personal blogs against corporate blogs or platforms in AI search.
- Effects of the 2026 Google core updates on small independent sites are unverified. Evidence from 2024 on small publishers hurt by the Helpful Content Update (e.g., HouseFresh) was not researched for this note.
- No data was found on whether AI-assisted versus human-only technical posts differ in engagement or citation.
