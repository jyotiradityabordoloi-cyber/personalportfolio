// ─────────────────────────────────────────────────────────────
// Featured projects. Outcomes are deliberately left as
// placeholders: replace `value: null` with a verified number
// (e.g. value: 32, suffix: "%") once you have the data.
// ─────────────────────────────────────────────────────────────

export type Outcome = {
  label: string;
  value: number | null;
  decimals?: number;
  display?: string; // text shown instead of a number, e.g. "Same day"
  prefix?: string;
  suffix?: string;
  note: string;
};

export type Project = {
  slug: string;
  title: string;
  short: string;
  category: string;
  hue: number; // accent hue for this project's visuals
  year: string;
  problem: string;
  role: string;
  challenges: string[];
  approach: string[];
  flow: string[]; // product / system flow, rendered as a diagram
  decisions: { decision: string; why: string; tradeoff: string }[];
  outcomes: Outcome[];
  tools: string[];
  cover?: string; // thumbnail in /public/images/projects (case page)
  card?: string; // card image on the home Works ring (falls back to cover)
  learning?: string; // the product lesson, shown on the case page
  links?: { live?: string; app?: string; repo?: string };
  note?: string; // small disclaimer under the hero
  audience?: string[]; // who it is for
  principles?: { title: string; body: string }[];
  principlesTitle?: string;
  next?: string[]; // what comes next
  nextTitle?: string;
  features?: { title: string; body: string }[]; // what makes it different
  stack?: { layer: string; items: string }[]; // layered tech stack
  outcomesNote?: string; // replaces the default caption above the results
  metrics?: { type: string; metric: string }[]; // metrics to track
};

export const projects: Project[] = [
  {
    slug: "meetpoint",
    title: "MeetPoint",
    short: "Find a fair meetup spot for your group: a place that keeps everyone's travel time fair and short.",
    category: "Consumer · Maps",
    hue: 20,
    year: "[Year]",
    cover: "/images/projects/meetpoint.webp",
    card: "/images/projects/cards/meetpoint.webp",
    links: {
      live: "https://meetpoint-navy.vercel.app/",
      repo: "https://github.com/jyotiradityabordoloi-cyber/Meetpoint",
    },
    problem:
      "Friends in big cities waste time picking a meetup spot, and someone always travels much farther than everyone else. MeetPoint finds a spot that's fair for the whole group.",
    role: "Product and build: framed the problem, defined what 'fair' means, designed the flow and built it end to end.",
    learning:
      "Fair isn't the average. Keeping the longest trip short is what feels fair to a group, and dropping sign-up meant friends could join from one link.",
    challenges: [
      "Defining 'fair': an average travel time can hide one friend travelling twice as far",
      "Balancing fairness with picking a spot that's actually worth going to",
      "Getting a whole group to take part without accounts or app installs",
    ],
    approach: [
      "Minimise the longest trip in the group instead of the average travel time",
      "Score candidate areas by how many places are nearby, and allow a small detour for a livelier spot",
      "One shareable link: no sign-up, friends add their location and join",
      "Show the result as an area with the longest and average trip, plus the places nearby",
    ],
    flow: ["Create a meetup", "Share one link", "Friends add locations", "Find the fair area", "Rank nearby places", "Pick a spot"],
    decisions: [
      {
        decision: "Optimise the longest trip, not the average",
        why: "A group judges fairness by whoever travels farthest, not by the mean.",
        tradeoff: "The average trip can end up slightly longer.",
      },
      {
        decision: "No sign-up: everyone joins from one link",
        why: "Every extra step loses a friend; a single link gets the whole group in.",
        tradeoff: "No saved history or profiles.",
      },
      {
        decision: "Allow a small detour for livelier areas",
        why: "A slightly longer trip to a place with lots of options beats the exact midpoint on a quiet street.",
        tradeoff: "Not always the mathematically shortest spot.",
      },
    ],
    outcomes: [
      { label: "Places near the chosen spot", value: 30, suffix: "+", note: "Up from 1, in tests with real Bengaluru groups" },
      { label: "Extra travel for that upgrade", value: 2, prefix: "+", suffix: " min", note: "Compared with the quiet-street spot" },
      { label: "Sign-up steps", value: 0, note: "Friends join from one shared link" },
    ],
    tools: ["React", "FastAPI (Python)", "PostgreSQL", "OpenStreetMap", "Vercel", "Render"],
  },
  {
    slug: "supportflow-ai",
    title: "SupportFlow AI",
    short: "AI support triage for B2B teams: reads every ticket, applies business rules to risky cases, and waits for a human to approve each step.",
    category: "B2B SaaS · AI Workflow",
    hue: 280,
    year: "[Year]",
    cover: "/images/projects/supportflow.webp",
    card: "/images/projects/cards/supportflow.webp",
    links: {
      live: "https://ai-workflow-automation-site.vercel.app",
      app: "https://ai-workflow-automation-rose.vercel.app",
      repo: "https://github.com/jyotiradityabordoloi-cyber/Ai-workflow-automation",
    },
    problem:
      "A B2B SaaS support team of 12 agents handles about 200 tickets a day. Each ticket took 8–12 minutes: read it, pick a category from memory, set a priority, type a reply from memory or docs, and hand-write a Slack summary to escalate. Tagging was inconsistent, replies were retyped, and risky tickets slipped through.",
    role: "Product and build: mapped the original workflow and its friction points, designed the AI + rules + human-approval flow, built it end to end and planned the rollout.",
    audience: [
      "Support agents triaging around 200 tickets a day across helpdesk, Slack and the knowledge base",
      "Support leads who need consistent tagging, reliable escalation and reporting they can trust",
    ],
    learning:
      "AI suggests, code enforces, humans decide. Validate every LLM output against a schema, measure against a baseline, and be clear about which numbers are measured and which are estimated.",
    challenges: [
      "Inconsistent tagging that relied on memory, leading to messy data and bad reporting",
      "Agents retyping the same replies, and slow escalations through hand-written Slack summaries",
      "Risky tickets (refund, lawyer, chargeback) slipping through with no automatic checks",
    ],
    approach: [
      "AI reads each ticket and returns category, priority, sentiment, confidence and a 2-line summary, validated against a schema",
      "Business rules in code flag risk: angry + P1 → senior agent; 'refund / lawyer / chargeback' → manager; unclear or non-English → manual review",
      "Memory recalls the customer's past tickets, similar solved tickets and past agent corrections",
      "A human approves every step; nothing is sent to a customer automatically",
    ],
    flow: ["Ticket in", "AI analysis", "Rule checks", "Memory & context", "Human approves", "Route or reply"],
    principlesTitle: "Risks and trade-offs",
    principles: [
      { title: "No auto-sent replies", body: "A human always approves anything that goes to a customer." },
      { title: "Watch for over-trust", body: "Agents might stop checking AI tags, so the dashboard tracks how often they agree with the AI." },
      { title: "Low confidence means review", body: "Unclear tickets are flagged 'Needs review' instead of being forced into a category." },
      { title: "Feed the knowledge base", body: "Suggestions are only as good as past solved tickets, so every resolved ticket is added." },
    ],
    decisions: [
      {
        decision: "Human approval on every step",
        why: "Replies reach customers; one wrong automated message costs more trust than the time it saves.",
        tradeoff: "Agents still click to approve each step.",
      },
      {
        decision: "Risk rules in code, not in the prompt",
        why: "Routing refunds, legal threats and chargebacks must be deterministic and auditable. Example: 'charged twice, nobody refunded it' → Billing · P1 · Angry (0.97), flagged for senior agent and manager review.",
        tradeoff: "Rules need maintaining as policies change.",
      },
      {
        decision: "Catch non-English tickets before the AI runs",
        why: "A German ticket goes straight to manual review, with no AI guess shown.",
        tradeoff: "More manual work for those tickets.",
      },
      {
        decision: "Learn from agent corrections",
        why: "An agent corrected one ticket once (ex-employee access: P2 → P1); the next similar ticket was classified P1 automatically.",
        tradeoff: "Quality depends on agents correcting carefully.",
      },
    ],
    outcomes: [
      { label: "Category accuracy", value: 100, suffix: "%", note: "Measured on 30 test tickets (vs 26.7% baseline)" },
      { label: "Priority accuracy", value: 93.3, decimals: 1, suffix: "%", note: "Measured (vs 46.7% baseline)" },
      { label: "Classification time", value: 0.7, decimals: 1, prefix: "~", suffix: " s", note: "Measured, vs 2–3 min of reading" },
      { label: "Sentiment accuracy", value: 93.3, decimals: 1, suffix: "%", note: "Measured (vs 53.3% baseline)" },
      { label: "Team time recovered", value: 10, prefix: "~", suffix: " hrs/day", note: "Estimate: 200 tickets × ~3 min saved; ~10 → ~6–7 min per ticket" },
      { label: "Running cost", value: 0, prefix: "$", suffix: "/month", note: "On free tiers, backed by 91 automated tests" },
    ],
    nextTitle: "Rollout plan",
    next: [
      "Pilot with 2 agents in shadow mode (1 week): the AI suggests silently and is compared with what agents choose",
      "Assist mode (2 weeks): the 2 agents work with the AI while time per ticket is measured",
      "Roll out to the whole team, with a monthly accuracy check",
    ],
    tools: ["Next.js", "TypeScript", "Tailwind", "FastAPI", "Python", "LangGraph", "Groq LLM", "PostgreSQL (Neon)", "Qdrant", "Vercel", "Render"],
  },
  {
    slug: "groww-feedback-intelligence",
    title: "Groww AI Feedback Intelligence",
    short: "An AI agent that turns Google Play reviews into a weekly product report, checks its own work, and drafts to Notion and Gmail only after a person approves the exact text.",
    category: "AI Agent · Product Insights",
    hue: 265,
    year: "[Year]",
    cover: "/images/projects/groww-feedback.webp",
    card: "/images/projects/cards/groww-feedback.webp",
    links: {
      live: "https://groww-ai-feedback-intelligence-02.streamlit.app",
      repo: "https://github.com/jyotiradityabordoloi-cyber/groww-ai-feedback-intelligence",
    },
    note: "Independent project built on public Play Store reviews. Not affiliated with Groww.",
    problem:
      "App store reviews are the most direct feedback a fintech app gets, but they arrive as thousands of short, repetitive, unstructured comments. A product manager can't read them all each week, so real issues, such as confusion about charges, stay hidden under generic praise. Handing the job to a language model alone adds new risks: invented numbers, paraphrased \"quotes\", and an agent that could post or email something no one checked.",
    role: "Product and build: framed the problem, designed the evidence-first pipeline, the validation checks and the approval gate, and built it end to end.",
    audience: [
      "Product managers who need a weekly read of app store feedback they can trust",
      "Product teams that want AI help without letting an agent post or email anything unchecked",
    ],
    learning:
      "Evidence before prose. Let code compute every count, theme and quote, let the model only describe evidence that's already been selected, and tie approval to the exact text, so nothing leaves the system unchecked.",
    challenges: [
      "Thousands of short, repetitive reviews a week, too many for a PM to read",
      "Real issues, such as confusion about charges, hidden under generic praise",
      "A model on its own can invent numbers, paraphrase quotes, or post and email without anyone checking",
    ],
    approach: [
      "Collect up to 1,000 reviews from the last 12 weeks from Google Play, newest first, or from a CSV upload",
      "Validate and clean: reject bad rows with a reason each, mask personal data, remove duplicates; the original text is never changed",
      "Score sentiment from the star rating plus a word list, so it's fast and gives the same result every time",
      "Group reviews into themes with MiniLM embeddings and K-Means (3–5 themes, picked by silhouette score); reviews far from every theme stay unassigned",
      "Rank themes by a priority score, then pick exactly 3 verbatim quotes linked to their review IDs",
      "The model writes only the summaries and recommendations; code fills in every name, count, quote and link",
      "Every report is validated automatically, then waits for a person to approve the exact text",
    ],
    flow: ["Collect reviews", "Validate & clean", "Sentiment & themes", "Rank & pick quotes", "Write & validate", "Human approves", "Notion entry · Gmail draft"],
    principlesTitle: "Design principles",
    principles: [
      { title: "Evidence before prose", body: "Code computes every count, theme, quote and piece of evidence. The model only describes evidence that's already been selected." },
      { title: "Human in control", body: "Approval is tied to a content version and its SHA-256 hash. Any edit creates a new version and voids the earlier approval." },
      { title: "Check everything", body: "Every report goes through automatic validation. A failing report is regenerated once, then shown to the reviewer with the failures visible." },
      { title: "Least privilege", body: "The agent reaches the outside world only through an MCP server with two tools. Gmail access is drafts only; there's no send function at all." },
    ],
    features: [
      {
        title: "Ranks what matters, not just what's big",
        body: "priority = 100 × (0.40 × frequency + 0.30 × negative share + 0.15 × recency + 0.15 × severity). A smaller theme full of angry reviews can outrank a large, mildly positive one. If the data spans less than a week, recency is turned off and the report says the trend wasn't assessed.",
      },
      {
        title: "Fee confusion decided by rules, not the model",
        body: "A fee issue is reported only when at least 3 separate reviews describe the same confusion. The explainer then needs two official groww.in sources, at most 6 bullets, and every number must appear in the cited source text. Otherwise the report says the evidence is insufficient.",
      },
      {
        title: "Reads and writes kept apart",
        body: "The analysis graph has no step that can write to Notion or Gmail. A separate execution graph runs only after approval, and each MCP tool checks the approval and content hash again.",
      },
      {
        title: "Automatic validation",
        body: "At most 5 themes with counts that match their review IDs, exactly 3 traceable verbatim quotes, a pulse of at most 250 words with no promotional wording, and fee evidence that meets the minimum.",
      },
      {
        title: "Safe retries, safe failures",
        body: "Each run and action is unique, Notion is searched by Run ID before creating, Gmail drafts carry a run header, and each integration has its own status, so if Gmail fails only Gmail is retried.",
      },
      {
        title: "Works offline",
        body: "With no Groq key, clearly labelled templates produce the same report structure, so the app still runs.",
      },
    ],
    decisions: [
      {
        decision: "Two separate LangGraph graphs: one reads, one writes",
        why: "The analysis graph can't reach the outside world at all; only the execution graph can, and only after approval.",
        tradeoff: "More moving parts than a single agent loop.",
      },
      {
        decision: "Rules, not the model, decide whether a fee issue exists",
        why: "A wrong claim about charges in a fintech app is costly, so it needs at least 3 matching reviews and two official sources.",
        tradeoff: "Some real issues are reported as 'insufficient evidence' until enough reviews arrive.",
      },
      {
        decision: "MCP server with two tools, Gmail drafts only",
        why: "A narrow, auditable boundary between the agent and outside systems. With the gmail.compose scope and no send tool, email can't be sent.",
        tradeoff: "A person still has to send the email.",
      },
      {
        decision: "Groq in JSON mode, checked against a Pydantic schema",
        why: "Fast inference with structured output; the model is swappable through an environment variable.",
        tradeoff: "Prompts and schema must stay in sync.",
      },
      {
        decision: "K-Means with silhouette score, outliers left unassigned",
        why: "Simple, explainable, picks the number of themes itself, and doesn't force odd reviews into a theme.",
        tradeoff: "Less nuanced than heavier topic models.",
      },
    ],
    outcomesNote: "Design guarantees enforced in code and covered by automated tests, not usage metrics.",
    outcomes: [
      { label: "Emails the agent can send", value: 0, note: "gmail.compose scope, drafts.create only, no send tool" },
      { label: "Tools the agent can call", value: 2, note: "Notion weekly entry and Gmail draft, through one MCP server" },
      { label: "Verbatim quotes per report", value: 3, note: "Copied exactly from reviews and linked to their review IDs" },
      { label: "Reviews per run", value: 0, display: "≤ 1,000", note: "From the last 12 weeks; a real bundled run powers the live demo" },
    ],
    stack: [
      { layer: "Agent workflow", items: "LangGraph: two graphs keep reads and writes apart" },
      { layer: "Language model", items: "Groq (gpt-oss-120b by default), JSON mode + Pydantic, swappable by environment variable" },
      { layer: "Embeddings & themes", items: "sentence-transformers MiniLM (TF-IDF fallback), scikit-learn K-Means + silhouette, c-TF-IDF keywords" },
      { layer: "Tool access", items: "MCP Python SDK over stdio: append_weekly_pulse_to_notion, create_gmail_draft" },
      { layer: "Integrations", items: "Notion API, Gmail API (drafts only)" },
      { layer: "Interface", items: "Streamlit: Overview, Review Intelligence, AI Insights, Reports, Approval Center, Run History" },
      { layer: "Storage & audit", items: "SQLite + SQLAlchemy; every edit, approval and result also written to audit_log.jsonl" },
      { layer: "Hosting", items: "Streamlit Community Cloud (demo mode), landing page on Cloudflare Workers" },
      { layer: "Tests", items: "pytest: ingestion, clustering, fee detection, validation, the approval gate, MCP and the UI" },
    ],
    tools: ["Python", "LangGraph", "Groq", "MCP", "Streamlit", "SQLite", "SQLAlchemy", "scikit-learn", "Notion API", "Gmail API", "Cloudflare Workers", "pytest"],
  },
  {
    slug: "genai-writing-assistant",
    title: "GenAI Writing Assistant",
    short: "A local AI writing and document-intelligence app: write better with AI tools, and ask questions of your PDFs with answers grounded in the document.",
    category: "AI · Productivity",
    hue: 255,
    year: "[Year]",
    cover: "/images/projects/genai-writing.webp",
    card: "/images/projects/cards/genai-writing.webp",
    links: {
      repo: "https://github.com/jyotiradityabordoloi-cyber/Genai-ai-writing-assistant",
    },
    problem:
      "Writing and research are slow, manual loops: write content, rewrite and summarise it by hand, search documents manually, read page after page to find the relevant part, then write the answer yourself. Generic chatbots don't know what's inside your document and don't show where an answer came from.",
    role: "Product and build: framed the workflow problem, designed the writing and RAG flows, and built the app with evaluation.",
    audience: [
      "People who create and rework written content: rewriting, summarising, changing tone, expanding",
      "Anyone who needs answers from long PDF documents without reading every page",
    ],
    learning:
      "The goal was not simply to build a chatbot. It was to show how Generative AI can improve an existing writing and knowledge workflow, with answers grounded in the document and the source pages there to check.",
    challenges: [
      "Rewriting, summarising and reformatting content by hand",
      "Finding information means searching documents manually and reading many pages",
      "AI answers about a document are only useful if they're grounded in it and show their sources",
    ],
    approach: [
      "Writing tools: rewrite and improve, summarise, change tone, expand, extract key points, analyse prompt quality, and optimise content for different publishing formats",
      "PDF RAG: upload a document, retrieve the relevant sections and generate an answer grounded in them",
      "Show the source pages used for every answer",
      "Conversational memory, so follow-up questions keep the document context",
      "Evaluate RAG performance inside the app",
    ],
    flow: ["Write or upload PDF", "Retrieve sections", "Grounded answer", "Source pages", "Follow-up chat", "RAG evaluation"],
    features: [
      {
        title: "Local-first with Ollama",
        body: "Runs on a local LLM through Ollama, reducing dependency on paid cloud APIs during development and keeping documents on your machine.",
      },
      {
        title: "Answers you can check",
        body: "Every document answer is grounded in the uploaded PDF and shows the source pages it used.",
      },
      {
        title: "Memory across the conversation",
        body: "Follow-up questions continue with the document context instead of starting over.",
      },
      {
        title: "Built-in RAG evaluation",
        body: "Retrieval and answer quality can be evaluated in the app, instead of judging by feel.",
      },
      {
        title: "One workspace for writing and reading",
        body: "Writing tools (Write) and document Q&A (Ask from PDF) live side by side, so the same assistant helps create and understand content.",
      },
    ],
    decisions: [
      {
        decision: "Improve a workflow, not build a chatbot",
        why: "The value is in the existing writing and research loop: fewer manual rewrites, less page-by-page searching.",
        tradeoff: "A focused toolset rather than open-ended chat.",
      },
      {
        decision: "Run locally with Ollama",
        why: "No paid cloud LLM APIs during development, and documents stay on the user's machine.",
        tradeoff: "Speed and quality depend on the local model and hardware.",
      },
      {
        decision: "Ground answers and show source pages",
        why: "Users can verify an answer in the document instead of trusting the model.",
        tradeoff: "Answers are limited to what's in the uploaded document.",
      },
    ],
    outcomesNote: "What the app delivers today. Quality numbers from the built-in RAG evaluation can be added here.",
    outcomes: [
      { label: "AI writing tools", value: 7, note: "Rewrite, summarise, tone, expand, key points, prompt analysis, format optimisation" },
      { label: "Document answers with sources", value: 0, display: "Every answer", note: "Grounded in the uploaded PDF, with the source pages shown" },
      { label: "Paid cloud API needed", value: 0, display: "None", note: "Runs locally with Ollama" },
    ],
    stack: [
      { layer: "Language", items: "Python 3" },
      { layer: "Interface", items: "Streamlit" },
      { layer: "LLM", items: "Ollama (local LLM)" },
      { layer: "Retrieval", items: "RAG over uploaded PDFs, with source pages and conversational memory" },
      { layer: "Quality", items: "Built-in RAG evaluation" },
      { layer: "License", items: "MIT" },
    ],
    tools: ["Python", "Streamlit", "Ollama", "RAG"],
  },
  {
    slug: "researchos",
    title: "ResearchOS",
    short: "An AI research synthesis workspace that turns raw interview notes into evidence-backed themes, insights and reports, with people approving every finding.",
    category: "Product Research · AI",
    hue: 232,
    year: "[Year]",
    cover: "/images/projects/researchos.webp",
    card: "/images/projects/cards/researchos.webp",
    links: {
      repo: "https://github.com/jyotiradityabordoloi-cyber/-ResearchOS-AI-Research-Synthesis-Platform",
    },
    problem:
      "After 8–10 user interviews, a PM re-reads notes scattered across Google Docs, Notion and email, highlights quotes by hand, groups insights on sticky notes and writes a summary deck that gets skimmed once and forgotten. Synthesis takes 5–8 hours per round, 'most users said…' is a guess, quotes get paraphrased, and anything not on the slide is lost.",
    role: "Product definition, UX design and full-stack build, from problem framing to a working, tested product.",
    audience: [
      "Product teams running user research: 1–3 PMs and a researcher, or a PM acting as the researcher",
      "Anyone who needs past findings later: one searchable memory instead of decks nobody reopens",
    ],
    learning:
      "AI proposes, people decide. A finding is only as good as the quote it can be traced back to, and frequency is not importance: counting it in code and keeping severity and strategic relevance separate keeps the roadmap call with the PM.",
    challenges: [
      "Raw notes scattered across tools, with no single source of truth",
      "Quotes paraphrased on the way into the deck, and frequency estimated by gut feel",
      "Knowledge loss: nowhere to search past findings once the round is over",
    ],
    approach: [
      "Import and validate notes first: missing fields, filler text, repeated participants and too few participants block synthesis",
      "AI extracts pain points and quotes; embeddings, per-participant deduplication and clustering group them into named themes",
      "Every quote is verified word-for-word against the notes; frequency is unique participants ÷ total, calculated in Python",
      "PMs reshape themes on a drag-and-drop canvas and approve or reject each insight, with sensitive topics needing a written sign-off",
      "Approved findings flow into a report builder and a searchable, long-term research repository",
    ],
    flow: ["Import & validate", "Extract & cluster", "Verify quotes", "Canvas & review", "Report", "Research memory"],
    features: [
      {
        title: "Long-term research memory",
        body: "Every theme, quote and insight from every project is stored with a vector embedding (pgvector). Search by keyword or meaning, filter by segment, and every result links back to the original interview.",
      },
      {
        title: "Evidence over eloquence",
        body: "A quote is shown only if it appears word-for-word in the notes; otherwise an exact sentence is used or the quote is dropped.",
      },
      {
        title: "Real undo on the theme canvas",
        body: "Drag, merge, split and rename themes. Every action has an exact server-side reverse, so Ctrl/⌘+Z really changes the data, even after a merge, and is audited.",
      },
      {
        title: "A copilot that cites",
        body: "Context-aware on every page. Every claim must cite a theme, quote, insight or interview; the server strips invented citations, and answers are labelled AI, demo or fallback.",
      },
      {
        title: "Transparent priority",
        body: "35% frequency + 25% severity + 25% strategic relevance + 15% confidence. A manual override never hides the computed value.",
      },
      {
        title: "Reports that disclose",
        body: "11 toggleable sections, sensitive findings withheld until approved, and left-out themes listed under Limitations. Exports to Markdown and PDF.",
      },
    ],
    principlesTitle: "Product principles",
    principles: [
      { title: "AI proposes, people decide", body: "Every AI theme and insight starts as a proposal awaiting review." },
      { title: "Evidence over eloquence", body: "Only quotes found word-for-word in the notes are shown." },
      { title: "Frequency is not importance", body: "Frequency, severity, strategic relevance and confidence are separate numbers." },
      { title: "Originals are the source of truth", body: "Raw notes are never overwritten; corrections are logged." },
      { title: "Honest by default", body: "Sensitive findings are withheld until approved, and left-out themes are disclosed." },
      { title: "Every action is audited", body: "Each human change is stored with before and after values." },
    ],
    decisions: [
      {
        decision: "Themes start as proposals, not answers",
        why: "AI may cluster by wording rather than meaning; low-confidence clusters are flagged and the PM merges or splits them before anything reaches a report.",
        tradeoff: "A review step on every round.",
      },
      {
        decision: "Validate before synthesising",
        why: "Inconsistent notes lower output quality, so synthesis won't start until enough notes are complete.",
        tradeoff: "Teams must fix notes first.",
      },
      {
        decision: "Verify quotes and citations",
        why: "AI may invent quotes or citations; anything that can't be verified against real data is removed.",
        tradeoff: "Some fluent-sounding output gets dropped.",
      },
      {
        decision: "Honesty over polish",
        why: "When the AI is unavailable, users get a labelled rule-based answer instead of a fluent guess, and a failed run never replaces the last good one.",
        tradeoff: "Fallback answers are plainer.",
      },
      {
        decision: "Privacy options",
        why: "In AI mode notes go to the configured provider, so a fully local option (Ollama) and an offline demo mode are available.",
        tradeoff: "Local models are slower or less capable.",
      },
    ],
    outcomes: [
      { label: "AI synthesis pass", value: 6, prefix: "~", suffix: " min", note: "Measured: 12 interview notes from 11 participants" },
      { label: "Displayed quotes verified", value: 100, suffix: "%", note: "Measured: every quote found word-for-word in the notes" },
      { label: "Automated backend tests", value: 147, note: "Incl. the brief's 7 test scenarios and 10 acceptance criteria" },
      { label: "Synthesis time", value: 70, prefix: "−", suffix: "%", note: "Estimate: 5–8 hrs → 1.5–2 hrs per research round" },
      { label: "Insights searchable", value: 100, suffix: "%", note: "Estimate, vs ~30% archived before" },
      { label: "Time to share findings", value: 0, display: "Same day", note: "Estimate, vs 3–4 days after interviews" },
    ],
    nextTitle: "Limitations & next steps",
    next: [
      "Qualitative samples are small: frequencies describe the sample, not the whole user base",
      "Save copilot conversation memory per project (today it lasts one session)",
      "Team accounts, roles and comments on shared reports",
      "Transcript import from call recordings, and Notion, Jira and Slack integrations",
    ],
    stack: [
      { layer: "Frontend", items: "Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui (Radix), TanStack Query, Recharts, dnd-kit" },
      { layer: "Backend", items: "Python, FastAPI, Pydantic, SQLAlchemy 2, Alembic" },
      { layer: "Database & memory", items: "PostgreSQL with pgvector: embeddings of every finding power semantic search" },
      { layer: "AI", items: "Google Gemini (Flash + lighter fallback) and Gemini embeddings; Ollama (local) and Groq as alternatives; offline demo mode" },
      { layer: "Guardrails", items: "Schema-checked AI responses with retries, word-for-word quote verification, checked citations, frequency computed in code" },
      { layer: "Infrastructure", items: "Docker Compose (app, API, database) with health checks; Markdown and PDF reports" },
      { layer: "Quality & cost", items: "147 automated tests; free to run on the Gemini free tier or fully offline" },
    ],
    tools: ["Next.js", "React", "TypeScript", "FastAPI", "PostgreSQL", "pgvector", "Gemini", "Docker"],
  },
  {
    slug: "groupbuy",
    title: "GroupBuy",
    short: "Group buying for Indian housing societies: neighbours pool one grocery order, the price drops as more flats join, and everything arrives together at the society gate.",
    category: "Consumer · Marketplace",
    hue: 118,
    year: "[Year]",
    cover: "/images/projects/groupbuy.webp",
    card: "/images/projects/cards/groupbuy.webp",
    links: {
      live: "https://groupbuyproject.netlify.app/app#/start",
      repo: "https://github.com/jyotiradityabordoloi-cyber/GroupBuy",
    },
    note: "Working prototype deployed from GitHub to Netlify. Neighbour activity is simulated so prices move live in demos; there are no real users yet.",
    problem:
      "Housing societies of 200 to 2,000 flats already behave like small towns, yet each flat buys groceries alone, in small packs, at retail prices. Residents try to buy together on WhatsApp, but it's a mess: a spreadsheet of who wants what, payments chased one by one, no idea whether enough people will join, and one volunteer doing hours of unpaid coordination. Coordinating a group purchase costs more effort than it saves.",
    role: "Product manager, designer and front-end builder.",
    audience: [
      "Resident buyers: better prices without buying 10 kg alone; join a group, pick a quantity, pay only the final price",
      "Organisers: start an order without becoming the accountant; pick a product and closing time, share one link",
      "Suppliers (farms, mills, small producers): bigger, guaranteed orders with one confirmed drop-off",
      "Society gate / RWA: orderly deliveries, one per group, handed over by flat number",
    ],
    learning:
      "The demand to buy together already exists; the tools don't. If residents can see the price fall as neighbours join, and are only charged once the group closes, they join early and invite others, so growth comes from residents rather than paid ads.",
    challenges: [
      "Residents pay retail and small-pack prices, and bulk prices need quantities one flat can't use or store",
      "All the coordination falls on one unpaid organiser, so most group orders happen once and are never repeated",
      "Delivering to 50 separate addresses kills a supplier's margin; one confirmed gate drop doesn't",
    ],
    approach: [
      "Discover: see open groups in your society, filter by aisle and sort by closing soonest or nearest price drop, with a live strip of neighbours joining",
      "Join: see the staircase price chart, the countdown and which flats have joined, then pick a quantity",
      "Check out: confirm your flat, pick a UPI app and hold the amount rather than paying it",
      "Track: My groups shows the price now versus what's held, and how much will come back as the group grows",
      "Start: choose a product nobody is buying yet, set a closing time, pay first, then share the link on WhatsApp",
    ],
    flow: ["Start a group", "Share on WhatsApp", "Neighbours join", "Price drops", "Group closes", "One gate delivery"],
    features: [
      {
        title: "A price that falls as neighbours join",
        body: "Each product has tiers by group size, drawn as a falling staircase. Alphonso mangoes: ₹1,450 in shops, ₹1,280 with 1–19 flats, ₹1,160 from 20 and ₹1,040 from 50, which is 28% below the shop price. The next drop is always one sentence away.",
      },
      {
        title: "Built around WhatsApp",
        body: "Sharing is one tap into the society's existing groups, and every new flat lowers the price for everyone, so inviting helps the person who shares.",
      },
      {
        title: "Anyone can organise in four steps",
        body: "Product, closing time, your quantity and an optional note. The organiser pays first, which filters out casual groups.",
      },
      {
        title: "Forgiving by design",
        body: "Leaving a group or removing an item happens instantly with Undo instead of 'Are you sure?' pop-ups; only truly irreversible actions ask.",
      },
      {
        title: "Phone-first, from a WhatsApp link",
        body: "A swipeable basket sheet, a slim bar that keeps Join within reach, inline checkout validation, and photos that grow into the group page with View Transitions.",
      },
    ],
    principlesTitle: "Risks and mitigations",
    principles: [
      { title: "Cold start", body: "Seed the first groups with staples everyone buys; recruit one organiser per tower." },
      { title: "Groups that don't fill", body: "Minimum fill with a full refund, tiers sized to each society, and 'nearest price drop' sorting." },
      { title: "Trust in payment", body: "Hold now, charge the final price, release everything if it doesn't fill, and show what happens next." },
      { title: "Perishable quality", body: "Short lead times, picking timed to the delivery slot, photo-based damage refunds." },
      { title: "Supplier reliability", body: "Start with a few vetted suppliers and rate every delivery." },
      { title: "Rules on holding payments", body: "Use a licensed gateway's UPI reserve-and-pay, after confirming it supports this use." },
    ],
    decisions: [
      {
        decision: "Hold money, charge the final price",
        why: "Joining reserves the amount on UPI; at close you're charged the group's final price and any difference is released. It answers the biggest trust question: 'What if I pay and it doesn't happen?'",
        tradeoff: "Needs a payment gateway that supports UPI reserve-and-pay.",
      },
      {
        decision: "A group only ships once it fills",
        why: "Each group must reach its first tier; otherwise every hold is released. Suppliers' orders stay viable and buyers' risk stays at zero.",
        tradeoff: "Some groups won't happen.",
      },
      {
        decision: "Deliver to the society gate, not each flat",
        why: "One drop per group, collected by flat number, is what makes the supplier's economics work.",
        tradeoff: "Residents collect from the gate.",
      },
      {
        decision: "Flat number as identity",
        why: "Neighbours see 'C-1402 joined', never a name: social proof without exposure.",
        tradeoff: "Less personal than names and photos.",
      },
    ],
    outcomesNote: "These are hypotheses to test with a pilot, not measured results: the prototype has no real users yet.",
    outcomes: [
      { label: "Discount vs shop price", value: 0, display: "10–28%", note: "In the prototype's catalogue, by product and group size" },
      { label: "Revenue per group (illustrative)", value: 0, display: "~₹3,100", note: "50 mango boxes at ₹1,040 = ₹52,000, at an assumed 6% supplier commission" },
      { label: "Deliveries per group", value: 1, note: "One gate drop instead of dozens; demand known before dispatch" },
    ],
    metrics: [
      { type: "Main metric", metric: "Completed group sales per active society per month" },
      { type: "Health", metric: "Share of groups that fill, average flats per group, time to first drop" },
      { type: "Engagement", metric: "Share of flats that join, repeat buyers, groups started by residents" },
      { type: "Growth", metric: "Invites per group, new flats arriving from shared links" },
      { type: "Supplier", metric: "Repeat orders per supplier, damaged or refunded items" },
    ],
    nextTitle: "What I'd validate next",
    next: [
      "Pilot in 2–3 societies with real organisers: does the share of groups that fill stay above ~60%?",
      "Hold-and-charge with a real payment gateway: does holding money reduce checkout drop-off versus paying upfront?",
      "Supplier economics: what commission still leaves suppliers better off than retail or quick commerce?",
      "Pricing psychology: do 'next drop' tiers lead to more invites than a single flat discount?",
    ],
    stack: [
      { layer: "Front end", items: "Plain HTML, CSS and JavaScript: no framework, no build step; fast to load, host and iterate" },
      { layer: "State", items: "localStorage with simulated neighbour activity so prices move live; open tabs stay in sync" },
      { layer: "Motion", items: "A small spring engine (Apple-style damping/response), Pointer Events for the draggable basket, View Transitions API, IntersectionObserver" },
      { layer: "Accessibility", items: "Reduced motion, reduced transparency and higher contrast; keyboard focus; Indian number formatting (₹1,01,235)" },
      { layer: "Testing & delivery", items: "Chrome at phone, tablet and desktop sizes plus headless Playwright; GitHub pull requests, Netlify auto-deploys from main" },
      { layer: "Production (proposed)", items: "Supabase (Postgres, phone-OTP login, real-time), serverless functions, Razorpay or Cashfree UPI reserve-and-pay, WhatsApp Business API" },
    ],
    tools: ["HTML", "CSS", "JavaScript", "View Transitions", "Playwright", "Netlify", "GitHub"],
  },
  {
    slug: "fundfacts-ai",
    title: "FundFacts AI",
    short: "A facts-only mutual fund assistant: clear answers from official fund documents, with a checked citation every time.",
    category: "FinTech · AI (RAG)",
    hue: 158,
    year: "[Year]",
    cover: "/images/projects/fundfacts-v2.webp",
    card: "/images/projects/cards/fundfacts.webp",
    links: {
      live: "https://fundfacts-ai-ten.vercel.app",
      repo: "https://github.com/jyotiradityabordoloi-cyber/Fundfacts-ai",
    },
    note: "Independent student project inspired by the Groww product experience. Not affiliated with Groww or HDFC Mutual Fund.",
    problem:
      "When someone looks at a fund, the next questions are simple and factual: the expense ratio, the exit load, the ELSS lock-in, the benchmark and the fund manager. The official answers are buried in 60+ page Scheme Information Documents that almost nobody reads, and generic AI chatbots make up numbers, give advice and rarely show a source. In finance, a confident wrong answer is worse than no answer.",
    role: "Product and build: PRD, problem framing and scope (5 schemes, facts only), the data pipeline, the RAG design, guardrails and the evaluation set.",
    audience: [
      "Retail investors comparing funds before investing, who want a quick, trustworthy fact rather than a PDF",
      "Support and content teams who answer the same factual questions about funds every day",
    ],
    learning:
      "RAG lives or dies on retrieval: if search brings back the wrong passage, even a great model answers wrong. Not everything needs an LLM, citations need checking rather than trust, and 'Not in my official sources' is a feature, not a failure.",
    challenges: [
      "The facts exist, but they're buried in 60+ page scheme documents and monthly factsheets",
      "LLMs can invent numbers, quote returns or drift into investment advice",
      "Every answer needs one real, official, checkable citation, opened at the exact page",
    ],
    approach: [
      "Built the knowledge base once: downloaded and cleaned 18 official sources, removed returns tables, and extracted key facts with the exact quote and page number",
      "Run safety checks first: refuse advice, return figures and personal data (PAN, Aadhaar, OTPs, phone numbers, emails)",
      "Serve exact facts straight from a fact table, with no AI writing, so numbers can't change",
      "For other questions, retrieve passages and let the model answer only from them, in at most 3 sentences",
      "Verify every answer (real citation, official source, every number present in the passage, no advice wording) and fall back to a verbatim quote or 'I don't know' if it fails",
    ],
    flow: ["Question", "Safety checks", "Fact-table lookup", "Retrieve passages", "Answer + verify", "Cited answer"],
    principlesTitle: "Trust over cleverness",
    principles: [
      { title: "Facts only", body: "Refuses 'Should I buy…?' and points to a SEBI-registered adviser." },
      { title: "No return figures", body: "Never quotes, calculates or compares returns." },
      { title: "Never guess", body: "If a fact isn't in the official documents, it says so." },
      { title: "One checked citation", body: "Verified by the server before the answer is shown." },
      { title: "Privacy by design", body: "Nothing stored on a server; chat history lives only in the browser tab." },
    ],
    decisions: [
      {
        decision: "Exact facts before AI",
        why: "Numbers like expense ratios come straight from a table built from the documents, so the model can't change them.",
        tradeoff: "The fact table has to be built and kept fresh.",
      },
      {
        decision: "Groww as a reference link, not a source",
        why: "Users get the friendly Groww page, while answers stay tied to the legally binding AMC, SEBI and AMFI documents.",
        tradeoff: "An extra, clearly labelled third-party link in every answer.",
      },
      {
        decision: "No database for chats",
        why: "Server-side history would mean storing users' questions; browser-tab history protects privacy.",
        tradeoff: "History disappears when the tab closes.",
      },
      {
        decision: "Refuse rather than risk",
        why: "A clear refusal with a helpful official link beats a confident but wrong answer.",
        tradeoff: "Some questions get 'not in my official sources' instead of an answer.",
      },
    ],
    outcomes: [
      { label: "Evaluation questions passed", value: 44, suffix: "/44", note: "Facts, refusals, out-of-scope schemes and personal data" },
      { label: "Searchable chunks", value: 2096, note: "From 18 official sources, plus 194 pytest tests" },
      { label: "Key facts found", value: 43, suffix: "/50", note: "The 7 missing get 'not found', never a guess" },
    ],
    next: [
      "Fill the 7 missing facts from the Scheme Summary Documents",
      "Expand to more schemes and fund houses",
      "Refresh data automatically when new monthly factsheets are published",
      "Store 👍/👎 ratings (no question text) to measure answer quality",
      "Support Hindi and regional languages",
    ],
    tools: ["Python", "FastAPI", "ChromaDB", "sentence-transformers", "Gemini Flash-Lite", "Vercel", "pytest"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
