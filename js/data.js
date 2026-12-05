/* ==========================================================================
   data.js — content source of truth
   --------------------------------------------------------------------------
   Edit this file to update profile details, projects, and skills. It is
   loaded before main.js and exposed as window.PORTFOLIO_DATA so the page
   renders from a single clean source.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Nomair Islam Ropom",
    firstName: "Nomair",
    role: "Developer · UI Designer · Automation Builder",
    tagline: "Civil technology foundation. Digital execution.",
    dateOfBirth: "April 30, 2008",
    education: "Diploma in Engineering (Civil Technology)",
    institute: "Narsingdi Polytechnic Institute",
    session: "2025–2026",
    location: "Bangladesh",
    availability: "Open to freelance & full-time work",
    interests: ["Websites", "UI Design", "Apps", "Web Scraping", "AI Automation"],
    email: "nomairislam006@gmail.com",
    phone: "01894225986",
    phoneIntl: "+8801894225986",
    github: "https://github.com/nomairislam006-netizen",
    socials: [
      { label: "GitHub", url: "https://github.com/nomairislam006-netizen" },
    ],
  },

  /* Skill groups rendered into the Skills section by main.js.
     Shape: { id, group, icon, description, items[] } — add or reorder freely. */
  skills: [
    {
      id: "frontend",
      group: "Frontend & UI Design",
      icon: "layout",
      description:
        "Accessible interfaces, design systems, and responsive layouts that hold up on real devices.",
      items: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React",
        "Design systems",
        "Accessibility",
        "Figma",
      ],
    },
    {
      id: "backend",
      group: "Backend & Apps",
      icon: "server",
      description:
        "APIs, data models, and application logic built to be documented, tested, and maintained.",
      items: [
        "Node.js",
        "Express",
        "REST APIs",
        "PostgreSQL",
        "Authentication",
        "App architecture",
      ],
    },
    {
      id: "scraping",
      group: "Web Scraping & Data",
      icon: "database",
      description:
        "Turning messy public pages into clean, deduplicated, structured datasets.",
      items: ["Python", "Playwright", "Beautiful Soup", "Data cleaning", "CSV / JSON"],
    },
    {
      id: "ai",
      group: "AI Automation",
      icon: "bot",
      description:
        "Practical workflows that combine LLM prompts, APIs, and human review points.",
      items: ["LLM APIs", "Prompt workflows", "API integration", "Process automation"],
    },
    {
      id: "engineering",
      group: "Engineering Foundation",
      icon: "ruler",
      description:
        "Civil technology discipline applied to planning, estimation, and systems thinking.",
      items: [
        "Diploma in Civil Technology",
        "Quantity estimation",
        "AutoCAD",
        "Site documentation",
        "Systems thinking",
      ],
    },
  ],

  /* Projects rendered into the Projects section by main.js.
     Categories: "Web & UI", "Apps", "Web Scraping", "AI Automation".
     Web Scraping and AI Automation share the "Scraping & AI" filter.
     Add demo/repo URLs when public; empty strings are treated as unavailable. */
  projects: [
    {
      id: "weather-clothing-planner",
      title: "Weather & Clothing Planner",
      category: "Apps",
      context: "Personal build",
      year: "2026",
      featured: true,
      summary:
        "A hyperlocal forecast → an outfit decision in one clean screen.",
      problem:
        "Checking the weather in one app and deciding what to wear in another still leaves the layering question unanswered — especially when local conditions shift through the day.",
      solution:
        "A lightweight planner that combines live local weather with practical clothing rules, turning temperature, wind, and rain chance into a simple outfit recommendation.",
      howItWorks: [
        "Location-aware weather data loads for the current day and the hours ahead.",
        "A rule layer maps temperature, wind, and rain probability to clothing suggestions.",
        "The responsive single-screen UI keeps the forecast and the outfit call visible together.",
      ],
      stack: ["HTML", "CSS", "JavaScript", "Weather API", "Vercel"],
      links: {
        demo: "https://local-micro-weather-clothing-planne.vercel.app/",
        repo: "",
      },
    },
    {
      id: "true-adam-bogo",
      title: "True Adam Bogo",
      category: "Web & UI",
      context: "Commercial · friend's business",
      year: "2026",
      featured: true,
      summary:
        "A social-first brand → a commercial website that turns browsing into enquiries.",
      problem:
        "The business lived on social posts, so customers had no stable place to explore the catalog, understand the offer, or start an order.",
      solution:
        "A fast, mobile-first commercial site with a clear brand story, structured product presentation, and direct contact paths — built for a friend's business and deployed on Vercel.",
      howItWorks: [
        "A mobile-first layout keeps the catalog readable on the phones most customers use.",
        "Reusable sections make product updates and future pages straightforward.",
        "Clear calls to action route interested visitors to a direct conversation.",
      ],
      stack: ["HTML", "CSS", "JavaScript", "Responsive UI", "Vercel"],
      links: {
        demo: "https://true-adam-bogo.vercel.app/",
        repo: "",
      },
    },
    {
      id: "portfolio-system",
      title: "Portfolio Design System",
      category: "Web & UI",
      context: "Personal build",
      year: "2026",
      featured: false,
      summary:
        "A generic template → a data-driven portfolio with a blueprint identity.",
      problem:
        "Template portfolios flatten a hybrid engineering-and-development background into the same layout, and every content change means editing markup.",
      solution:
        "A modular static site built on a small design system: content lives in data files, sections render from it, and the blueprint visual language reinforces the engineering background.",
      howItWorks: [
        "Design tokens define the palette, type scale, spacing, and motion.",
        "Skills and projects render from js/data.js into reusable cards.",
        "Navigation, filtering, and the project dialog run on dependency-free JavaScript.",
      ],
      stack: ["HTML", "CSS", "JavaScript", "Design tokens"],
      links: { demo: "", repo: "" },
    },
    {
      id: "quantity-estimator",
      title: "Civil Quantity Estimator",
      category: "Apps",
      context: "Concept build",
      year: "2025",
      featured: false,
      summary:
        "Manual takeoffs → dimension-based material and cost estimates in the browser.",
      problem:
        "Small site teams were recalculating quantities by hand after every change, slowing quotes and inviting arithmetic mistakes.",
      solution:
        "A browser-based estimator that turns dimensions into material quantities, waste allowances, and a cost summary that can be exported and shared.",
      howItWorks: [
        "Structured inputs validate dimensions before any calculation runs.",
        "A formula layer applies material ratios and configurable waste factors.",
        "Results are grouped by material and saved locally for repeat visits.",
      ],
      stack: ["JavaScript", "HTML", "CSS", "localStorage"],
      links: { demo: "", repo: "" },
    },
    {
      id: "lead-pipeline",
      title: "Lead Scraping & Enrichment Pipeline",
      category: "Web Scraping",
      context: "Concept build",
      year: "2025",
      featured: false,
      summary:
        "Manual prospect research → scheduled, deduplicated lead exports.",
      problem:
        "Researching local businesses meant copying listings into spreadsheets by hand, then repeating the same cleanup every week.",
      solution:
        "A scheduled pipeline that collects listings, enriches them with contact details, removes duplicates, and exports clean CSV files ready for outreach.",
      howItWorks: [
        "Playwright handles pagination and JavaScript-rendered content.",
        "Enrichment steps fill missing contact fields from public sources.",
        "Deduplication keys and retry logic keep weekly exports consistent.",
      ],
      stack: ["Python", "Playwright", "Beautiful Soup", "CSV"],
      links: { demo: "", repo: "" },
    },
    {
      id: "ai-content-assistant",
      title: "AI Content Assistant",
      category: "AI Automation",
      context: "Concept build",
      year: "2026",
      featured: false,
      summary:
        "A content bottleneck → an AI-assisted draft, review, and scheduling loop.",
      problem:
        "Drafting and scheduling regular content consumed hours of manual work, while unreviewed AI output risked an inconsistent tone.",
      solution:
        "A workflow that drafts from a brief, scores output against a style checklist, and routes everything through a human approval queue before scheduling.",
      howItWorks: [
        "Briefs expand into structured prompts with explicit tone constraints.",
        "A review step flags claims, links, and style deviations.",
        "Approved drafts are queued for publishing with an audit trail.",
      ],
      stack: ["Python", "LLM APIs", "Prompt design", "Automation"],
      links: { demo: "", repo: "" },
    },
  ],
};
