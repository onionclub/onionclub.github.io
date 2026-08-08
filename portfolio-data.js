window.PORTFOLIO_CATEGORIES = [
  {"name":"Platforms & Infrastructure","slug":"platforms","note":"Large systems, operating environments, and foundations that coordinate many moving parts."},
  {"name":"Software & Instruments","slug":"software","note":"Purpose-built desktop, mobile, and web instruments shaped around a specific human need."},
  {"name":"Sites & Ventures","slug":"ventures","note":"Public identities and publishing systems connecting distinct bodies of work."},
  {"name":"Research & Knowledge Tools","slug":"research","note":"Tools for discovering, reading, relating, and interpreting difficult source material."},
  {"name":"Utilities & Automation","slug":"utilities","note":"Focused workflows that remove friction, add useful interruption, or automate repetitive work."},
  {"name":"Game Development","slug":"games","note":"Game-adjacent tools, automation, world design, and development-pipeline experiments."}
];

window.PORTFOLIO_PROJECTS = [
  {
    "id":"stilled-archive","name":"Stilled Archive","affiliation":"STILLED ARCHIVE","category":"Platforms & Infrastructure","status":"Beta / Active","stage":"released","featured":true,"diagram":"constellation",
    "summary":"Built to make 1,370 real consciousness and manifestation stories searchable, comparable, and useful.",
    "stack":["Next.js","Postgres","pgvector","Embeddings","AI Retrieval"],
    "problem":"Large collections of success stories are inspiring but difficult to search, compare, classify, or use as evidence for a specific personal pattern.",
    "built":"A working beta with semantic story search, authentication, beta-user and usage controls, nine canonical psychological archetypes, 37 technique labels, domain classification, AI Diagnosis, an immersive Flow feed, and curated resources.",
    "mechanism":"Stories are classified across domain, archetype, and technique, embedded for semantic retrieval, and supplied as evidence to diagnosis and coaching flows. An earlier desktop architecture engine became the precursor to the present web system.",
    "decisions":["Build around real stories rather than generic advice","Treat archetype and technique as separate analytical dimensions","Keep retrieval evidence visible inside AI-assisted interpretation"],
    "limitations":"The system is substantially complete and working in beta; classification and coaching still benefit from ongoing editorial review."
  },
  {
    "id":"rb-prospecting","name":"RB Prospecting","affiliation":"NESS","category":"Game Development","status":"Mature / In Use","stage":"released","featured":true,"diagram":"extractor",
    "summary":"Built to stop switching between guides, wikis, mineral locations, equipment references, and calculators while playing Prospecting!.",
    "stack":["Electron","React","TypeScript","Wiki Ingestion","Windows"],
    "problem":"Playing well required constant switching among community documents, wiki pages, mineral and location references, builds, quests, and equipment information.",
    "built":"A nearly finished desktop tool covering builds, minerals, locations, equipment, quests, museum bonuses, consumables, dredging, and progression.",
    "mechanism":"Live and fallback reference data are normalized into a shared model, then calculators and task-specific views connect game mechanics to current player goals.",
    "decisions":["Consolidate the full decision context instead of building one calculator","Preserve useful offline data","Design around repeated personal use"],
    "limitations":"Community-maintained game information can change after releases and requires periodic refresh."
  },
  {
    "id":"zenith","name":"Zenith","affiliation":"NESS","category":"Software & Instruments","status":"Mature / Working","stage":"released","featured":true,"diagram":"gate",
    "summary":"Built because writing tools felt either cloud-dependent or overloaded—the goal was almost nothing between writer and page.",
    "stack":["Tauri","Rust","React","Tiptap","Local Storage"],
    "problem":"Cloud editors carried more infrastructure than needed, while dedicated writing software often buried the act of writing under features and menus.",
    "built":"A distraction-minimized editor with adjustable window and writing-column width, curated typography, local folders and projects, keyboard-first commands, multiple export formats, text-to-speech proofreading, and ambient estimates of other people writing.",
    "mechanism":"A lightweight desktop shell keeps documents and organization local while a structured editor exposes common actions through shortcuts rather than nested interface chrome.",
    "decisions":["Make UX the primary engineering constraint","Use listening as an alternate proofreading mode","Add subtle shared presence without turning writing into a social network"],
    "limitations":"The global-writing presence is an ambient estimate, not a precise real-time population measurement."
  },
  {
    "id":"pentest-tracker","name":"PenTest+ Tracker","affiliation":"N3SS","category":"Software & Instruments","status":"Mature / In Use","stage":"released","featured":true,"diagram":"timeline",
    "summary":"Built to replace vague study progress with objective-level tracking that stays synchronized across Windows and Android.",
    "stack":["PWA","Android","Windows","Cloud Sync"],
    "problem":"Certification study becomes vague when progress is tracked by chapters or time instead of the actual exam objectives that must be mastered.",
    "built":"Objective-level progress tracking, desktop-to-Android synchronization, cloud recovery, and tools for copying selected objectives, domains, or chapters into LLM-assisted study sessions.",
    "mechanism":"A shared objective model records device-local progress and synchronizes deliberate updates across desktop and mobile while preserving recoverable state.",
    "decisions":["Model the official objective tree directly","Support study handoff through the clipboard","Design the data model so other objective-driven certifications could follow later"],
    "limitations":"The current content and interface are centered on PenTest+ even though the architecture can generalize."
  },
  {
    "id":"ai-company-paperclip","name":"AI Company / Paperclip","affiliation":"NESS","category":"Platforms & Infrastructure","status":"Retired","stage":"internal","featured":true,"diagram":"organization",
    "summary":"Built to give complex work distinct research, design, implementation, security, and validation owners instead of one generic agent.",
    "stack":["Paperclip","Agent Orchestration","Structured Handoffs","Knowledge Systems"],
    "problem":"One generic model cannot reliably hold the roles, context, verification discipline, and sustained effort needed for complex autonomous delivery.",
    "built":"A custom company layered on Paperclip with management, coding, research, design, validation, security, and other role-specific agents connected by structured work chains.",
    "mechanism":"Requests were decomposed into owned work, routed between specialists, and returned through explicit handoffs. The organization could allocate substantial effort across research, application development, asset generation, and validation.",
    "decisions":["Use Paperclip as orchestration infrastructure rather than claiming it as original work","Give specialists narrow responsibilities","Evaluate the organization with controlled cross-industry trials"],
    "limitations":"The organization previously worked but is now inactive and increasingly outdated, primarily because sustained operation was too expensive.",
    "pipelineTrials":[
      {"name":"Foundry Church","description":"Nonprofit and church modernization test."},
      {"name":"Chickini","description":"Restaurant and local-business test."},
      {"name":"Practical Innovations","description":"Contractor and service-business test."}
    ]
  },
  {
    "id":"shorts-pipeline","name":"Shorts Pipeline","affiliation":"STILLED.","category":"Utilities & Automation","status":"Complete / Retired","stage":"motion","featured":true,"diagram":"extractor",
    "summary":"Built to remove repetitive handoffs between story selection, scripting, scenes, imagery, video, and voiceover.",
    "stack":["FastAPI","Next.js","Generative Media","Event Streaming"],
    "problem":"Producing a short required many dependent creative decisions and repetitive handoffs from story selection through final media.",
    "built":"An interactive or near-automatic flow from story or subject to options, script, scenes, prompts, images, generated video, and voiceover, with three-choice review points.",
    "mechanism":"Modular generation stages coordinate through a resilient event bridge and can pause for selection or continue automatically. Typical generation cost was approximately $0.50-$1 per short.",
    "decisions":["Offer bounded choices at important creative forks","Lock story structure before asset generation","Keep final human editing outside the automated core"],
    "limitations":"Visual consistency reached roughly 80-90%; occasional obviously generated scenes, final editing labor, and low channel performance led to discontinuing active publishing."
  },
  {
    "id":"stilled","name":"Stilled.","affiliation":"STILLED.","category":"Sites & Ventures","status":"Live","stage":"motion","featured":true,"diagram":"observatory",
    "summary":"Built to give serious writing on spirituality, philosophy, consciousness, and manifestation a coherent public home.",
    "stack":["Astro","Publishing","Commerce","Video Transcripts"],
    "problem":"Serious consciousness material needed a coherent home that did not flatten it into generic beginner spirituality or wellness content.",
    "built":"A finalized public brand and site containing writing, services, suggested readings, YouTube discussions, full discussion transcripts, live commerce, and a path into Stilled Archive.",
    "mechanism":"The public publishing surface, commerce, and internal dashboard infrastructure work as one ecosystem while Stilled Archive carries deeper research and discovery.",
    "decisions":["Write for experienced and serious learners","Publish complete transcripts alongside video","Keep the Observatory name as internal infrastructure rather than the public project identity"],
    "limitations":"The material intentionally serves a narrower audience than a broad introductory spirituality platform."
  },
  {
    "id":"ghost","name":"Ghost","affiliation":"GHOST","domain":"ASHERSEC.COM","category":"Sites & Ventures","status":"Live","stage":"motion","featured":true,"diagram":"shield",
    "summary":"Built to express a cybersecurity practice through the interface itself, using removable media as the navigation model.",
    "stack":["Web","Interactive Navigation","Cybersecurity Content"],
    "problem":"A cybersecurity identity needed to communicate technical focus without becoming another conventional corporate security site.",
    "built":"A public cybersecurity site with focused about, contact, and service material whose navigation behaves like inserting USB drives into a computer interface.",
    "mechanism":"Distinct site areas are framed as media loaded into a host interface, turning the security concept into the navigation model rather than surface decoration.",
    "decisions":["Use interaction to express the security identity","Keep Ness Hub as the personal center","Keep Work as the main outward gateway to Ghost and Stilled."],
    "limitations":"Portfolio coverage remains concise to avoid duplicating the role of the Work page."
  },
  {
    "id":"kore","name":"Koré","affiliation":"STILLED ARCHIVE","category":"Research & Knowledge Tools","status":"Working","stage":"motion","featured":true,"diagram":"constellation",
    "summary":"Built to turn a felt conversational imbalance into inspectable patterns of initiation, response, effort, humor, and topic.",
    "stack":["Browser Analysis","Derived Metrics","Optional AI Interpretation"],
    "problem":"People can feel conversational imbalance without being able to inspect initiation, response, effort, topic, humor, or relationship-phase patterns clearly.",
    "built":"Analysis for Discord, WhatsApp, iMessage, and plain-text exports covering initiation balance, replies, message and word volume, emotional effort, humor, style, phases, topics, activity, asymmetry, and inferred communication patterns.",
    "mechanism":"Raw conversations are processed locally in the browser. Only anonymous derived metrics are used when the user requests an optional AI interpretation.",
    "decisions":["Keep raw conversations local","Separate measurable dynamics from optional interpretation","Treat privacy as part of the analytical architecture"],
    "limitations":"Koré does not extract messages itself; users must export or obtain the conversation with platform tools or public utilities before analysis."
  },
  {
    "id":"n3ss-soc-station","name":"N3SS SOC Station","affiliation":"N3SS","category":"Platforms & Infrastructure","status":"Prototype","stage":"motion","featured":true,"diagram":"shield",
    "summary":"Built to coordinate fragmented public security tools and methods into one disciplined personal investigation workflow.",
    "stack":["AI Coordination","Security Frameworks","Investigation Workflows"],
    "problem":"Useful public security agents, tools, frameworks, and skills are fragmented and difficult to coordinate into one disciplined investigation workflow.",
    "built":"A working prototype for SOC-style and MITRE-informed analysis, OPSEC-aware review, suspicious-message and scam analysis, malware-oriented investigation, security research, and professional-style reporting.",
    "mechanism":"AI subscription and API resources coordinate selected public capabilities through structured analytical stages while keeping authorization and evidence discipline explicit.",
    "decisions":["Assemble proven public capabilities rather than pretending to replace them","Keep security claims proportional to prototype maturity","Present only architecture and methodology publicly"],
    "limitations":"This remains a personal working prototype and should not be read as a production SOC service or platform."
  },
  {
    "id":"the-technique","name":"The Technique","affiliation":"STILLED.","category":"Software & Instruments","status":"Prototype","stage":"motion","featured":true,"diagram":"timeline",
    "summary":"Built to strip years of consciousness study down to the few reality-creation mechanisms I found most useful.",
    "stack":["React PWA","Web Audio","Web Speech","Local Persistence"],
    "problem":"Different traditions often obscure shared reality-creation principles beneath inherited language, ritual, and unnecessary complexity.",
    "built":"A simplified guided method explainable through several spiritual and religious vocabularies, intended to remain useful to beginners and experienced practitioners.",
    "mechanism":"One core sequence is presented through multiple interpretive traditions while preserving the same underlying attention, belief, and consciousness mechanics.",
    "decisions":["Filter to personally verified principles","Separate mechanism from religious vocabulary","Make the practice functionally useful before visual polish"],
    "limitations":"The core experience works; stronger interface design, illustration, and visual assets remain unfinished."
  },
  {
    "id":"r-pent","name":"R.Pent","affiliation":"STILLED.","category":"Utilities & Automation","status":"Working","stage":"archive",
    "summary":"A small anti-dopamine utility that inserts Biblical reading and substantive reflection into reflexive digital habits.",
    "stack":["Python","Desktop","Browser Integration","LLM Evaluation"],
    "problem":"Notification checking, message reopening, gaming, and quick-stimulation loops often begin before a conscious choice is made.",
    "built":"A personal interruption tool that gates selected access behind Biblical material, written self-reflection, and a depth check.",
    "mechanism":"Instead of only blocking access, the utility asks for a reflection and uses an LLM to distinguish substantive engagement from superficial compliance.",
    "decisions":["Use reflection rather than pure prohibition","Keep the utility deliberately simple","Treat authenticity as the gate condition"],
    "limitations":"Its strength is the behavioral idea and personal usefulness, not large engineering scope."
  },
  {
    "id":"noema","name":"Nöema","affiliation":"STILLED.","category":"Software & Instruments","status":"Working","stage":"archive",
    "summary":"An Android voice-note transcription utility with a longer-term goal of restructuring speech into connected, useful notes.",
    "stack":["Kotlin","Jetpack Compose","USB Audio","Transcription"],
    "problem":"Raw beginning-to-end transcription preserves words without recovering the conceptual relationships that make a long recording useful.",
    "built":"A working Android utility for importing voice notes, preprocessing audio, and producing transcripts. The former Recorder App record is merged here.",
    "mechanism":"Audio is acquired and transcribed now; the intended next layer reconnects related ideas that recur far apart in a recording and reorganizes them as notes.",
    "decisions":["Treat transcription as an intermediate representation","Merge duplicated project identities","Keep the Android workflow direct"],
    "limitations":"The conceptual restructuring layer remains future work, and the tool is not used regularly at present."
  },
  {
    "id":"room","name":"Room","affiliation":"STILLED.","category":"Utilities & Automation","status":"Working","stage":"archive",
    "summary":"A small efficiency utility that lets multiple language models participate in one working conversation.",
    "stack":["Electron","Browser Automation","Model Routing"],
    "problem":"Cross-checking models required repeatedly copying and pasting responses between disconnected AI systems.",
    "built":"A working shared conversation surface where models with different reasoning tendencies can contribute and check one another.",
    "mechanism":"Responses from several model interfaces are normalized into one thread so factual or reasoning disagreements remain visible in context.",
    "decisions":["Preserve model identity","Optimize for personal efficiency","Use disagreement as a checking mechanism"],
    "limitations":"It is a small personal utility whose reliability follows the external model interfaces it coordinates."
  },
  {
    "id":"seth-reader","name":"Seth Reader","affiliation":"NESS","category":"Research & Knowledge Tools","status":"Working","stage":"archive",
    "summary":"A private personal reader and search tool for Jane Roberts and Seth material.",
    "stack":["Python","Flask","SQLite FTS5","CLI"],
    "problem":"Older session-search sites made topic discovery and navigation across both session-based and conventional books unnecessarily difficult.",
    "built":"Topic search across books, direct jumps to numbered sessions, complete-session reading, and navigation across Jane Roberts books beyond session-only volumes.",
    "mechanism":"A normalized private corpus supports structured session lookup and ranked full-text search through web and command-line interfaces.",
    "decisions":["Support both session and book navigation","Keep the tool private","Modernize search without implying distribution rights"],
    "limitations":"Some source formatting still needs cleanup, and the copyrighted source corpus is not publicly distributed."
  },
  {
    "id":"seth-money-sessions","name":"Seth Money Sessions","affiliation":"STILLED ARCHIVE","category":"Research & Knowledge Tools","status":"Mature / Working","stage":"archive",
    "summary":"A focused reading collection around money, work, abundance, and wealth within the larger Seth corpus.",
    "stack":["Python","Static Publishing","Curated Sources"],
    "problem":"Money-related material was dispersed across many sessions and difficult to study as one coherent thread.",
    "built":"A basically finished thematic collection of normalized, navigable material now best understood as a smaller Stilled Archive resource.",
    "mechanism":"Source sessions are identified, normalized, and published into a focused reading sequence while retaining their original references.",
    "decisions":["Treat the collection as a resource rather than a platform","Preserve source identity","Keep the scope deliberately narrow"],
    "limitations":"It represents one theme inside a much larger copyrighted body of material."
  },
  {
    "id":"image-notes","name":"Image Notes","affiliation":"NESS","category":"Utilities & Automation","status":"Working","stage":"archive",
    "summary":"A small study utility that adds occasional inexpensive AI-generated illustrations to long educational material.",
    "stack":["Python","Image Generation","PDF Composition"],
    "problem":"Long study documents can become visually monotonous even when the content is valuable.",
    "built":"A working pipeline that identifies useful illustration points, generates inexpensive images, and composes them through the material like a lightly illustrated book.",
    "mechanism":"Text segments are assessed for visual opportunities, converted to restrained image prompts, and placed into a deterministic document layout.",
    "decisions":["Illustrate occasionally rather than constantly","Keep generation cost visible","Use images to support reading rather than replace it"],
    "limitations":"Image relevance and taste still require human review."
  },
  {
    "id":"roblox-autofish","name":"Roblox AutoFish Automation","affiliation":"NESS","category":"Utilities & Automation","status":"Mature / Working","stage":"archive",
    "summary":"A compact AutoHotkey case study in making repetitive game automation robust under uncertainty.",
    "stack":["AutoHotkey","State Detection","Recovery Logic"],
    "problem":"A repetitive fishing loop failed whenever timings drifted, inventory changed, selling interrupted the cycle, or the game entered an unexpected state.",
    "built":"A deeply iterated personal automation covering casting and reeling, state detection, uncertainty, inventory transitions, scraping and selling, returning to fishing, recovery, and emergency interruption.",
    "mechanism":"The script observes coarse state cues, advances through guarded transitions, and uses recovery paths instead of assuming a perfect fixed timing loop.",
    "decisions":["Optimize for recovery rather than ideal execution","Build explicit emergency interruption","Present it as an automation case study, not a flagship"],
    "limitations":"The automation is tightly coupled to one personal game workflow and interface state."
  },
  {
    "id":"synaptic-cc-extensions","name":"Synaptic-cc Extensions","affiliation":"CONTRIBUTION","category":"Software & Instruments","status":"Complete","stage":"archive",
    "summary":"A substantial set of learning enhancements contributed to a platform primarily created by a friend.",
    "stack":["Next.js","Learning UX","Mind Maps","Assessment"],
    "problem":"The existing learning platform needed stronger notes, more demanding assessment, clearer subtopic relationships, and practical quality-of-life improvements.",
    "built":"Improved study notes, harder testing, mind-map generation for subtopics, and other learning and usability enhancements.",
    "mechanism":"The extensions deepen the existing curriculum and exercise flow without claiming ownership of the underlying platform architecture.",
    "decisions":["State authorship explicitly","Extend the existing product rather than reframe it as original work","Focus contribution on learning quality"],
    "limitations":"This is contribution and extension work; the underlying Synaptic-cc platform was primarily authored by someone else."
  },
  {
    "id":"ness-hub","name":"Ness Hub","affiliation":"NESS","category":"Sites & Ventures","status":"Live","stage":"archive",
    "summary":"The containing personal system connecting Stilled., Ghost, the reading library, and the portfolio without reducing the person to one discipline.",
    "stack":["HTML","CSS","JavaScript","Canvas"],
    "problem":"Philosophy and consciousness work, cybersecurity, systems building, and personal reading needed a coherent center without collapsing into one brand.",
    "built":"A finalized personal site joining Stilled., Ghost, a reading library, and this museum-style catalog, with space reserved for future original articles.",
    "mechanism":"The site frames all work through fundamental principles: understand the underlying mechanism, then build the useful system rather than fetishizing complexity.",
    "decisions":["Keep Work as the venture gateway","Let Portfolio document built systems","Acknowledge the Hub without over-featuring it inside itself"],
    "limitations":"Original article publishing remains a future expansion."
  },
  {
    "id":"state","name":"State","affiliation":"STILLED.","category":"Utilities & Automation","status":"Prototype","stage":"labs",
    "summary":"A behavioral and digital-trace experiment for reconstructing what someone was actually doing, thinking about, and drifting toward during a day.",
    "stack":["Electron","Browser Activity","Local Analysis"],
    "problem":"Computer time can become scattered and unstructured without leaving a clear memory of where attention actually went.",
    "built":"A prototype that studies the trails left by computer and internet activity to recover sessions, themes, and behavioral drift.",
    "mechanism":"Local activity signals are grouped across time and topic to produce a tentative reconstruction rather than a definitive surveillance record.",
    "decisions":["Use several weak signals","Keep interpretation probabilistic","Design for scattered and highly focused users alike"],
    "limitations":"Completion is limited and the reconstructed state is necessarily inferential."
  },
  {
    "id":"paulse","name":"Paülse","affiliation":"STILLED.","category":"Software & Instruments","status":"Prototype","stage":"labs",
    "summary":"A partly working divination experiment using Australian quantum measurements rather than ordinary software pseudorandomness.",
    "stack":["Quantum Randomness","Blockchain Provenance","Web"],
    "problem":"Most digital divination tools generate events with opaque pseudorandomness and no persistent provenance.",
    "built":"A small prototype that sources quantum measurement data, constructs readings, and anchors events through blockchain technology as a persistent imprint.",
    "mechanism":"External quantum measurements provide entropy; the resulting reading receives a unique provenance record before additional interpretation.",
    "decisions":["Use physical measurements as the randomness source","Separate provenance from meaning","Keep incomplete features labeled"],
    "limitations":"The exact completion of additional divination features requires a future re-audit."
  },
  {
    "id":"exam-os","name":"EXAM OS","affiliation":"NESS","category":"Software & Instruments","status":"Prototype","stage":"labs",
    "summary":"An unfinished experiment for making certification video courses less passive through transcript-driven activities.",
    "stack":["React","Transcripts","Active Recall","Study Workflows"],
    "problem":"Watching certification courses encourages recognition without enough preparation, activity, questioning, or retention practice.",
    "built":"A prototype that uses transcripts to prime learners before videos, create activities during learning, ask questions afterward, and reinforce retention.",
    "mechanism":"Course transcripts become the source for staged preparation, active engagement, and post-video recall prompts.",
    "decisions":["Center the learning loop rather than video playback","Start with PenTest+","Keep the concept expandable to other certifications"],
    "limitations":"The prototype worked in part but remained buggy and was never polished to completion."
  },
  {
    "id":"signal","name":"SIGNAL","affiliation":"NESS","category":"Research & Knowledge Tools","status":"Prototype","stage":"labs",
    "summary":"A personalized anti-doomscroll feed experiment intended to read noisy online sources on the user's behalf.",
    "stack":["Source Aggregation","Personal Ranking","Feed Design"],
    "problem":"Social platforms require absorbing large amounts of low-value material to find the small portion that is genuinely worthwhile.",
    "built":"A prototype concept for reading social media, communities, and relevant online sources, then presenting the worthwhile material in an organized personal feed.",
    "mechanism":"Source adapters collect candidate material before personal relevance and quality signals determine what enters the compact feed.",
    "decisions":["Optimize against doomscrolling","Organize information around the user rather than platform incentives","Keep source boundaries replaceable"],
    "limitations":"This remains a prototype rather than a completed intelligence product."
  },
  {
    "id":"emberwood","name":"Emberwood","affiliation":"NESS","category":"Sites & Ventures","status":"Retired","stage":"labs",
    "summary":"A discontinued male-to-female comfort and nurturing audio-roleplay experiment for people experiencing loneliness.",
    "stack":["Audio Content","Persona Design","Publishing Experiment"],
    "problem":"An established online community sought emotionally supportive audio experiences, but the work required a stable invented persona and brand.",
    "built":"An experimental content concept, scripts, publishing setup, and visual identity for comfort-oriented audio roleplay.",
    "mechanism":"A defined persona and repeatable content format would have supported consistent audio publishing across channels.",
    "decisions":["Treat this as a content endeavor rather than software","Merge the former Audios and Channel Setup records","Stop when the fixed persona felt creatively constraining"],
    "limitations":"The project was discontinued because the persona became more fixed, branded, and structured than I wanted."
  },
  {
    "id":"roblox-fantasy-rpg","name":"Roblox Fantasy RPG","affiliation":"NESS","category":"Game Development","status":"Early Experiment","stage":"labs",
    "summary":"An extensive game and world concept with infant-stage implementation used mainly to test an AI-assisted Roblox development pipeline.",
    "stack":["Luau","Rojo","Roblox Studio","MCP","Tests"],
    "problem":"The immediate question was whether Claude Code, Roblox Studio, Rojo, MCP, Luau, and automated tests could form a workable development loop.",
    "built":"Early pipeline proof and small implementation tests around a much larger game and world design.",
    "mechanism":"Code and tests move between local tooling and Studio through Rojo and MCP while small vertical slices validate the development path.",
    "decisions":["Distinguish extensive design from tiny implementation","Test the pipeline before building the game","Keep the record in Labs"],
    "limitations":"A large RPG does not currently exist; implementation remains at the earliest experimental stage."
  }
];
