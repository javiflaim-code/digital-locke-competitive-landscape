import json, os
site = {
"updated": "December 11, 2026",
"summary": {
 "headline": "Everyone can now give a business a face and a voice. Almost no one can give it a brain you can trust. That is Locke's lane.",
 "lede": "We profiled 81 companies in four rings around Locke. Realistic avatars, cloned voices and AI receptionists are now cheap, well funded and crowded (ElevenLabs at $22B, Tavus, HeyGen, Retell, Podium, a dozen $29–$99 phone bots). What is still scarce is an AI representative that **reasons from an organization's own approved knowledge, shows its work, says what it is, and is accountable on every channel**. That is Adam's \"built to reason, not regurgitate\" and it is the position to own, before 'governed' and 'accountable' AI language (already used by GetVocal, Maisa and others) becomes generic.",
 "takeaways": [
  {"title": "The face and voice are commodities; the brain is the product.", "body": "Real-time avatars (Tavus, HeyGen, Anam, D-ID, Simli) and voices (ElevenLabs) are racing to zero per minute. Locke should buy or partner for these layers and sell the reasoning brain on top. Lead every message with what the brain does, not how real the face looks."},
  {"title": "'Reasoning' must be shown, not claimed.", "body": "Buyers can't feel 'reasoning' in a demo unless it is visible. Productize it: every answer can show its source, the rule it followed, and when it handed off to a human. A gym owner understands \"it answers like you would, and shows you why\" faster than \"reasoning layer\"."},
  {"title": "Vertical AI front desks are the real in-deal rivals.", "body": "In Locke's target industries, buyers compare Locke to Smith.ai (5,000+ law firms), Podium ($150M+ AI ARR), EliseAI ($4B, property), Numa and Impel (auto), not to Tavus. These win on integrations and price. Locke wins where the business sells on a **specific trusted person**: the principal, the attorney, the founder, the coach."},
  {"title": "Insurance agencies are the most open lane.", "body": "Locke's #1 homepage vertical has only a seed-stage specialist (Sonant) and an enterprise carrier player (Liberate). Independent agencies sell on the principal's advice and live with E&O risk, which fits the Locke Standard exactly. Make it Wave 1."},
  {"title": "Price will be set by $29–$499 bots, not by Tavus.", "body": "SMB owners see AI receptionists at $29–$299/mo and Podium at $399–$599. The planned self-serve tiers (~$199 / $499 / ~$900) are viable only if the $199 tier visibly does more (face, voice, every channel, the owner's own knowledge). The current $3,000/mo + $10K onboarding on the website should move to Enterprise only."},
  {"title": "Consolidation is underway; trust is being bought.", "body": "Soul Machines went into receivership; Guardrails AI went to Harvey, Galileo to Cisco, Lakera to Check Point, Cognigy to NICE. Big platforms are buying trust tooling. A visible, published standard plus SOC 2 (expected early 2027) and an ISO 42001 path make Locke both more sellable and more acquirable."}
 ],
 "wins": [
  "A persona of a **specific real person or brand** that reasons from approved sources, not a generic agent",
  "The Locke Standard: answers from the org's own brain, governed by the org, says what it is, traceable to source",
  "One brain across phone, video, chat, social and ads (endpoint-agnostic)",
  "Done-with-you build for owners who will never configure a developer platform",
  "Lighthouse proof across very different buyers (Say It Now, Lathallan School, an auto shop, a Liberty Global executive brain)"
 ],
 "gaps": [
  "Scale and capital: ElevenLabs, Tavus, HeyGen, Podium and EliseAI outspend Locke by 10–100x",
  "Integrations: vertical rivals plug into Applied Epic, Clio, ServiceTitan, Yardi and dealer CRMs on day one",
  "Self-serve is still a waitlist; rivals sign up in five minutes",
  "Certifications: SOC 2 Type 2 not until early 2027; D-ID has ISO 42001; Hippocratic publishes safety testing",
  "Avatar skepticism: public sentiment on AI faces (especially in interviews) is negative, so the face must be optional and well judged"
 ],
 "moves": [
  {"title": "Own 'the AI that shows its work'", "body": "Name and demo the reasoning trace on every answer. Make it the headline of the site, the demo and the sales deck. It answers both 'why not ChatGPT?' and 'why not a $99 bot?'."},
  {"title": "Launch Wave 1 in four person-led industries", "body": "Insurance agencies, law firms, real estate agents and teams, and founder-led professional services. Each gets a starter brain, a 3-minute demo and an ROI calculator against answering services and hiring."},
  {"title": "Partner for the commodity layers", "body": "Use ElevenLabs/Cartesia voices, Anam or Simli faces and Retell/Vapi telephony where they help, and say so. Pitch the brain as the layer those platforms lack, and explore a 'Locke-verified' license for them."}
 ]
},
"rings": [
 {"name": "Ring 1 · AI representatives with a face, and digital minds", "short": "Inner circle", "description": "Companies that let a business or a person put an AI version of themselves in front of customers: real-time video humans (Tavus, HeyGen, D-ID, Anam, UneeQ), digital minds of experts (Delphi, Uare.ai, Steno, Coachvox) and brand agents (Firsthand).", "why": "These are the names an investor or enterprise buyer will put next to Locke. Most sell realism or a creator tool; few sell governance or done-with-you."},
 {"name": "Ring 2 · Horizontal AI agents for customer conversations", "short": "Ring 2", "description": "Voice-agent platforms (ElevenLabs, Retell, Vapi, Bland, PolyAI, Synthflow, Parloa) and enterprise customer-experience agents (Sierra, Decagon, Intercom Fin, GetVocal).", "why": "They set expectations for quality, price per minute or per resolution, and 'governed AI' language. Many are partners as much as rivals."},
 {"name": "Ring 3 · Vertical AI front desks in Locke's target industries", "short": "Ring 3", "description": "AI receptionists and agents built for one industry: legal (Smith.ai, Eve), insurance (Sonant, Liberate), property (EliseAI, Ylopo), auto (Impel, Numa, Toma), healthcare (Assort, Hippocratic), wellness (Zenoti), SMB generalists (Podium, Goodcall and the $29–$99 bots).", "why": "These are the rivals in an actual deal. They win on integrations and price; Locke wins where the business sells on a trusted person."},
 {"name": "Ring 4 · Platforms, building blocks and the status quo", "short": "Outer ring", "description": "Big tech (OpenAI, Google, Microsoft, Salesforce), contact-center suites, chatbot builders, face and voice components, AI trust and governance tooling, and the real incumbents: answering services, offshore staff and hiring a person.", "why": "They shape what buyers think is possible and cheap, and 'hire someone' or 'do nothing' is still the most common decision."}
],
"rings_intro": "Rings measure how directly a company competes for Locke's buyer and budget, not size. The inner ring sells something a buyer could mistake for Locke; the outer ring shapes expectations or is the default alternative. Dot size reflects our threat rating.",
"matrix": {
 "intro": "Two questions separate the field: who does the work (a developer builds it, or it is built with you), and what the product is optimized for (realism and automation, or accountable answers from approved knowledge). Locke is alone in the top-right; the risk is that rivals move up (governance claims) or right (managed builds).",
 "x_label": "Who builds it", "x_low": "Developer platform / DIY", "x_high": "Built with you, done for you",
 "y_label": "What it optimizes for", "y_low": "Realism and automation", "y_high": "Governed, traceable answers",
 "locke": [85, 92],
 "notes": [
  "Top-right is empty except for Locke: a done-with-you representative whose answers are governed and traceable.",
  "**GetVocal and Maisa** (and Hippocratic AI in healthcare) are moving up the governance axis; watch their language.",
  "**Delphi, Steno and Coachvox** sit to the right (built with the expert) but optimize for engagement, not accountability.",
  "Developer platforms (ElevenLabs, Vapi, Retell, Tavus API) sit left: powerful, but someone else must build and govern.",
  "Status quo options (staff, answering services) sit right and in the middle: trusted, but not traceable or scalable.",
  "Positions are Blue Lion judgments from public materials, not measurements.",
  "To keep it readable, the chart shows the inner two rings plus medium- and high-threat companies from the outer rings."
 ]
},
"locke_pricing": [
 {"source": "digitallocke.ai (today)", "price": "$3,000/mo plus $10,000 onboarding", "note": "An enterprise price on an SMB-facing site. Next to $29–$599 SMB tools it reads as expensive; move it under 'Enterprise' once self-serve launches."},
 {"source": "Brain quote in circulation", "price": "$7,500 build plus $250–$2,700/mo", "note": "A sensible managed-build anchor for mid-market and personal brains (founders, executives, spokespeople)."},
 {"source": "Planned self-serve (Adam, Nov 2026)", "price": "~$199 / $499 / ~$900 per month; Enterprise bespoke. **TBD.**", "note": "Competitive against Podium ($399–$599) and Delphi ($5K/yr) if the entry tier includes the owner's own brain on at least web and phone. Consider annual pricing and a usage cap rather than minutes."}
],
"feature_matrix": {
 "columns": ["Locke", "Tavus", "Delphi", "HeyGen", "ElevenLabs", "Retell / Vapi", "Podium", "Smith.ai", "ChatGPT"],
 "rows": [
  ["Persona of a specific real person or brand", "yes", "yes", "yes", "yes", "partial", "partial", "no", "no", "partial"],
  ["Answers only from approved sources", "yes", "partial", "yes", "partial", "partial", "partial", "partial", "partial", "partial"],
  ["Shows the source / reasoning for each answer", "yes", "no", "partial", "no", "no", "no", "no", "no", "partial"],
  ["Discloses it is AI by default", "yes", "partial", "yes", "partial", "partial", "partial", "partial", "partial", "yes"],
  ["Real-time video face", "yes", "yes", "no", "yes", "no", "no", "no", "no", "no"],
  ["Phone calls", "yes", "partial", "yes", "no", "yes", "yes", "yes", "yes", "partial"],
  ["Web chat and social", "yes", "partial", "yes", "partial", "partial", "partial", "yes", "yes", "no"],
  ["Done-with-you build", "yes", "partial", "yes", "no", "no", "no", "partial", "yes", "no"],
  ["Self-serve signup today", "no", "yes", "yes", "yes", "yes", "yes", "partial", "yes", "yes"],
  ["Vertical integrations (CRM, AMS, booking)", "partial", "partial", "partial", "partial", "yes", "yes", "yes", "yes", "partial"],
  ["SOC 2 Type 2", "Expected early 2027", "yes", "partial", "yes", "yes", "yes", "yes", "partial", "yes"]
 ],
 "note": "Based on public materials as of December 2026; confirm in demos before using in sales collateral."
},
"industries_intro": "We looked at Locke's target industries through the competitors' eyes: who is already selling there, why they chose it, which segment they serve, and how far they have penetrated. Industries where a buyer sells on a specific trusted person, and where no rival yet owns that story, come first.",
"score_criteria": ["Pain and urgency", "Ability to pay", "Fit with a person-led brain", "Competitive opening", "Reach for Blue Lion and Locke", "Proof available now"],
"score_note": "Each criterion scored 1–5 by Blue Lion from the research and the v5 proposal. 'Competitive opening' is high when no funded rival owns the segment.",
"plan": {
 "headline": "Win the trusted-person businesses first, with the AI that shows its work",
 "lede": "Our recommendation for marketing and sales, built from the competitive picture. It sequences industries by competitive opening, gives Locke one category claim that rivals cannot easily copy, and splits the work between Locke, Blue Lion and specialist partners.",
 "category": "**The reasoning representative**: an AI version of your best person that answers from your own approved knowledge, shows its work, says what it is, and hands off when it should. Built to reason, not regurgitate.",
 "pillars": [
  {"title": "It reasons like your best person", "body": "The brain is built from the organization's own knowledge and the judgment of a specific person. It explains, compares and advises; it does not read a script.", "beats": "Scripted receptionists (Smith.ai, Goodcall), lead nurture bots (Ylopo, Podium)"},
  {"title": "It shows its work", "body": "Every answer can be traced to a source and the rule it followed. Owners see what was said and why; compliance teams get an audit trail.", "beats": "Realism-first avatars (Tavus, HeyGen), DIY ChatGPT and chatbot builders"},
  {"title": "It is honest about what it is", "body": "Says it is AI, stays within approved topics, hands off to a human. The Locke Standard, published.", "beats": "Avatar skepticism; 'deepfake' fears; generic 'governed AI' claims (GetVocal, Maisa)"},
  {"title": "One brain, every channel", "body": "The same brain answers on the website, phone, video, social and ads, so a customer gets the same answer everywhere.", "beats": "Single-channel voice agents and phone bots"}
 ],
 "by_ring": [
  {"stance": "Compete on purpose, partner on technology. Never compete on realism.", "say": "\"They make a face talk. Locke makes your expertise answer, with sources.\""},
  {"stance": "Treat as suppliers and as proof that voice AI works; differentiate on done-with-you and governance.", "say": "\"Platforms give you parts. Locke gives you a representative you can put your name on.\""},
  {"stance": "The in-deal fight. Win where the business sells on a person; integrate rather than rip-and-replace.", "say": "\"They answer the phone. Locke answers like you would, on every channel, and shows you why.\""},
  {"stance": "Use as price anchors and the 'why now' story; sell against hiring and answering services with ROI.", "say": "\"Extend your best person to every customer, 24/7, for less than a part-time hire.\""}
 ],
 "waves": [
  {"name": "Wave 1 · Now to Q1 2027", "why": "Person-led businesses with a thin or scripted competitive field and clear compliance stakes.", "industries": ["Insurance agencies", "Law firms", "Real estate agents and teams", "Founders and professional services"]},
  {"name": "Wave 2 · Q2 2027", "why": "Proven by lighthouses or reachable through Blue Lion relationships; rivals are funded but persona-light.", "industries": ["Automotive dealers and shops", "Schools and admissions", "Health, wellness and fitness", "Home services"]},
  {"name": "Wave 3 · Enterprise, H2 2027", "why": "Larger deals that need SOC 2 Type 2 and references from Waves 1–2.", "industries": ["Banks and wealth (HSBC path)", "Brands and spokespeople", "Healthcare (watch only)"]}
 ],
 "phases": [
  {"when": "Days 1–30", "title": "Sharpen the story", "items": ["Rewrite the site around 'the reasoning representative' and the Locke Standard", "Build the 'show its work' demo moment", "Four Wave 1 starter brains and demo scripts", "ROI calculator vs. hiring, answering services and AI receptionists", "Set self-serve pricing and packaging"]},
  {"when": "Days 31–60", "title": "Open the pipeline", "items": ["Launch self-serve with a founder-led waitlist conversion campaign", "Industry landing pages and comparison pages (vs. Smith.ai, Podium, Tavus, ChatGPT)", "Outbound to 500 independent agencies and 500 small law firms", "Two case studies from lighthouses", "Partner talks: an AMS (Applied, HawkSoft) and a legal practice tool (Clio)"]},
  {"when": "Days 61–90", "title": "Prove and scale", "items": ["Trade-show presence at one insurance and one legal event", "Agency/reseller pilot with three marketing agencies", "Publish the Locke Standard test results", "Win/loss review and battlecard refresh", "Board-ready GTM metrics"]}
 ],
 "owners": [
  {"work": "Website, positioning and messaging", "owner": "Blue Lion", "note": "Category story, landing pages, comparison pages"},
  {"work": "Self-serve onboarding and email nurture", "owner": "Blue Lion", "note": "Waitlist conversion, trial-to-paid sequences"},
  {"work": "Sales enablement and battlecards", "owner": "Blue Lion", "note": "Built from this site; refreshed quarterly"},
  {"work": "Custom demo and starter brains", "owner": "Blue Lion", "note": "With Locke's product team"},
  {"work": "Case studies, ROI calculator, investor materials", "owner": "Blue Lion", "note": ""},
  {"work": "Outbound and inbound pipeline, executive intros, events", "owner": "Blue Lion", "note": "Trade-show sponsorship as discussed"},
  {"work": "Competitive and regulatory intelligence", "owner": "Blue Lion", "note": "This site, kept current"},
  {"work": "Product, pricing decisions, SOC 2", "owner": "Locke", "note": ""},
  {"work": "Social execution, PR, paid media, technical SEO/AEO", "owner": "Specialist partners", "note": "Blue Lion briefs and manages"}
 ],
 "ci": [
  "Monthly check of pricing pages for Tavus, Delphi, HeyGen, ElevenLabs, Podium, Smith.ai and the $29–$99 receptionists",
  "Track funding and M&A in voice agents and avatars (alerts on the 20 Ring 1–2 names)",
  "Watch for 'reasoning', 'accountable', 'governed' and 'traceable' in competitor messaging",
  "Collect every competitor named in Locke sales calls; update threat ratings quarterly"
 ],
 "metrics": ["Self-serve signups and trial-to-paid conversion", "Demos booked by industry", "Win rate by competitor named", "Pipeline by wave", "Time to first live brain", "Share of answers with a visible source"]
},
"internal": {
 "title": "Blue Lion internal notes",
 "intro": "Not for Adam. This page only appears with ?bls=internal in the URL. Remove or edit before sharing a screen.",
 "notes": [
  "The plan above maps cleanly to the Blue Lion scope from our debrief (website, self-serve enablement, nurture, investor materials, enablement, demo brains, case studies, ROI calculator, pipeline, events, CI). Social, PR, paid media and technical SEO/AEO are partner work we manage.",
  "Pricing is Locke's call, but our recommendation is to keep the $199 tier and add annual pricing; we should avoid owning the pricing decision.",
  "Adam's concern (Dec 10 prep) that 'reasoning' is hard to explain to a gym owner is valid: lead with outcomes and the visible source, not the word 'reasoning'.",
  "Avatar sentiment is a real risk; propose that the face is optional in self-serve and recommended only where the person is the brand.",
  "Pitch the CI function (this site) as an ongoing retainer line item.",
  "Locke's private figures (raise, customers, pipeline) are kept off the shareable pages."
 ]
},
"method": {
 "how": ["Reviewed the v5 GTM proposal, prior competitive files and Locke meeting notes", "Researched 81 companies from company sites, pricing pages, funding announcements and press (December 2026)", "Placed each company in a ring by how directly it competes for Locke's buyer", "Rated threat and partner potential; placed rivals on a positioning matrix", "Scored industries on six criteria and wrote plays per industry"],
 "ratings": ["**High threat**: competes for the same buyer and budget today, with the money to win", "**Medium**: overlaps in some deals or could move into Locke's lane", "**Low**: adjacent, shapes expectations, or a likely partner", "**Partner potential**: how useful the company is as a supplier or channel for Locke", "Customer counts are company claims unless marked as an estimate"],
 "update": ["All content lives in three JSON files in the /data folder of the GitHub repo: competitors.json, industries.json, site.json", "Edit a file on GitHub and commit; Vercel redeploys in under a minute", "Add a competitor by copying an existing entry and changing the id; set ring 1–4 and pos [x,y] for the matrix", "Update the 'verified' date on any record you check", "Run `npm run check` locally to validate the JSON before pushing"],
 "caveats": ["Private-company funding, revenue and customer numbers are often company claims or press estimates; estimates are marked", "Pricing changes often; check before quoting to a prospect", "Positioning placements and threat ratings are judgments", "Some 2026 figures come from single sources and should be re-verified before external use"]
}
}
out=os.path.join(os.path.dirname(__file__),"..","data","site.json")
json.dump(site,open(out,"w"),indent=1,ensure_ascii=False)
print("ok")
