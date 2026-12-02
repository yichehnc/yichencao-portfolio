window.MLAI_COMMUNITY_METRICS = [
  { value: "8,000+", label: "Active Slack users" },
  { value: "50+", label: "Events a year" },
  { value: "12K", label: "Newsletter subscribers" },
];

window.PORTFOLIO_PROJECTS = [
  {
    slug: "mlai-founder-tools",
    aiLens: "Shipped with AI-assisted development in Claude Code and Codex. Founder testing reshaped the automation plan: drafting stays AI-assisted, while founders control data access and who sees each update.",
    communityMetrics: window.MLAI_COMMUNITY_METRICS,
    title: "MLAI Founder Tools - Vibe Raising",
    cardTitle: "MLAI Founder Tools",
    cardImage: "assets/mlai/founder-tools-thumbnail.webp",
    heroImage: "assets/mlai/founder-tools-thumbnail.webp",
    heroImageAlt: "MLAI Founder Tools website introducing monthly founder updates and investor networking",
    date: "2026",
    roles: "Product Designer, AI Engineer",
    client: "MLAI",
    category: "Product · Startup · Ongoing",
    filters: ["Product", "Startup", "UX", "UI"],
    aspect: "1895 / 867",
    internalPage: true,
    actionUrl: "https://mlai.au/vibe-raising",
    actionLabel: "View live project",
    summary:
      "A founder-facing update tool that helps early-stage teams build investor trust before they raise.",
    subtitle:
      "Helping founders build investor trust before they raise. A product story through three lenses: context, competitor and customer.",
    meta: [
      { label: "Role", value: "Product Designer, AI Engineer" },
      { label: "Timeline", value: "2026 · Ongoing" },
      { label: "Tools", value: "Claude Code, Codex, React, Github, Figma, Granola, Linear, Slack" },
      { label: "Impact", value: "Clearer investor updates, 80+ founders, 200+ updates, and a reusable workflow" },
    ],
    proof: [
      { value: "200+", label: "Monthly updates created" },
      { value: "10,000+", label: "Global investors reached" },
    ],
    accent: "mlai",
    sections: [
      {
        eyebrow: "01 / Context · The opportunity",
        title: "Build the relationship before the raise.",
        body:
          "<p>MLAI Founder Tools helps early-stage founders share progress with investors before a formal raise. The starting idea was a monthly update: a repeatable way to communicate momentum and build a relationship over time.</p><p>My role brought product strategy, UX research, interface design and front-end implementation together. The challenge was to make that recurring task useful enough for founders to return to, and simple enough to fit around building their business.</p><p><strong>The design question:</strong> How might we help founders turn everyday progress into a clear update they feel confident sharing?</p>",
      },
      {
        eyebrow: "02 / Competitor · Market research & references",
        title: "From company story to startup health.",
        body:
          "<p>I researched how other platforms introduce startups, make progress visible and collect founder updates. Six references helped me look at the experience from three angles.</p><h3>1. Help people understand the business</h3><p><a class=\"text-link\" href=\"https://www.birchal.com/investors\" target=\"_blank\" rel=\"noreferrer\">Birchal</a> informed how I thought about introducing a startup. My saved directory reference also shows a useful pattern: a short description, clear categories and an obvious next step. <a class=\"text-link\" href=\"https://triplebubble.com/\" target=\"_blank\" rel=\"noreferrer\">Triple Bubble</a> was a reference for message content and small interactions.</p><p><strong>For MLAI:</strong> make the company understandable before asking someone to interpret its numbers. Keep the introduction and the next action clear.</p><h3>2. Show signals behind the story</h3><p><a class=\"text-link\" href=\"https://trustmrr.com/faq\" target=\"_blank\" rel=\"noreferrer\">TrustMRR</a> inspired connecting Stripe and bringing real revenue data into update content. My Crunchbase reference shows company context alongside growth and heat trends. <a class=\"text-link\" href=\"https://launchvic.org/faqs/\" target=\"_blank\" rel=\"noreferrer\">LaunchVic’s Dealroom-powered database</a> added an ecosystem perspective: making startups visible and tracking their development.</p><p><strong>For MLAI:</strong> explore how connected data and founder-written context can work together to communicate startup health. Revenue, growth and market interest are different signals; their source and meaning need to be clear.</p><h3>3. Make progress easy to report</h3><p>In my research, Startmate’s founder reporting form was another reference: founders fill in how their startup is doing. It brought the focus back to the reporting task itself—what to ask, how much effort it takes and what makes an update useful.</p><p><strong>For MLAI:</strong> give founders a clear structure for sharing progress without turning every update into a long form. Customer testing then challenged the automation idea: some founders preferred manual input and wanted more clarity about data access.</p><p><strong>The design direction:</strong> a clear company story, meaningful progress signals and a manageable reporting habit—with the founder in control of what gets shared.</p>",
        gallery: [
          {
            "src": "assets/mlai/research-birchal-directory.webp",
            "alt": "Birchal partner directory with category filters, short descriptions, service tags and Learn more links.",
            "caption": "Birchal · Directory structure, concise introductions and clear next steps. Research capture, April 2026."
          },
          {
            "src": "assets/mlai/research-crunchbase-profile.webp",
            "alt": "Crunchbase profile for Granola showing company context, growth and heat scores, and trends over time.",
            "caption": "Crunchbase · Company context alongside growth and market-interest signals. Research capture, April 2026."
          }
        ],
      },
      {
        variant: "dark",
        eyebrow: "03 / Customer · Listening to founders",
        title: "Less reporting effort. More confidence to share.",
        journey: [
          {
            title: "Understand the friction behind the update",
            body:
              "I interviewed founders and tested the onboarding and update workflow. One session exposed two connected barriers: too many empty fields for a pre-seed company, and reluctance to connect business accounts without understanding data access. That participant preferred manual input and suggested speaking through prompts instead of completing a long form.",
            evidence: [
              {
                src: "assets/mlai/workflow-user-interview.webp",
                alt: "User interview script with highlighted research prompt",
                caption: "User interview",
              },
              {
                src: "assets/mlai/workflow-granola-transcript.webp",
                alt: "Granola transcript summarising user friction points and product insights",
                caption: "Granola transcript",
              },
            ],
          },
          {
            title: "Turn individual feedback into design priorities",
            body:
              "I grouped the research around time, uncertainty about content, finding relevant investors and building trust. The testing board translated these themes into priorities: clearer wording, guidance around metrics, visibility over distribution and less demanding onboarding. Voice input and stage-specific fields emerged as directions to explore, rather than assumptions to build around.",
            evidence: [
              {
                src: "assets/mlai/workflow-affinity-mapping.webp",
                alt: "Affinity mapping board with grouped user testing notes and V2 user flow feedback",
                caption: "Affinity mapping",
              },
              {
                src: "assets/mlai/workflow-founder-affinity-map.webp",
                alt: "Founder interview affinity map grouped by challenges, motivations, desired features, and concerns",
                caption: "Affinity map",
              },
            ],
          },
        ],
      },
      {
        eyebrow: "04 / From the 3Cs to design",
        title: "Make the next step clear.",
        journey: [
          {
            title: "Shape the update journey",
            body:
              "The context set the goal: build a repeatable communication habit before fundraising. Market references brought together startup introductions, connected data and messaging. Customer research challenged the assumption that more automation was always better: founders also needed clarity and control. I used sketches, a journey map and high-fidelity iterations to align the workflow with stakeholders before moving into build.",
            evidence: [
              {
                src: "assets/mlai/workflow-user-journey-map.webp",
                alt: "MLAI Vibe Raising user journey map from landing page to publish",
                caption: "User journey map",
              },
            ],
          },
          {
            title: "Carry the decisions into the build",
            body:
              "I used AI-assisted development to refine the founder and investor experience and shipped the MLAI page introducing Vibe Raising. Implementation work also documented update audience visibility, connecting the research concern about control to a concrete product requirement.",
            evidence: [
              {
                src: "assets/mlai/workflow-linear-ticket.webp",
                alt: "Linear ticket documenting backend handling for update audience visibility",
                caption: "Linear ticket",
              },
            ],
          },
        ],
      },
      {
        variant: "proof-note",
        eyebrow: "05 / Result",
        title: "Result",
        body:
          "<p>The result helped MLAI build a startup registry that secured $40K in LaunchVic funding, supporting the goal of helping 1,000 startups in Australia by 2030.</p>",
      },
    ],
  },
  {
    slug: "mlai-chat",
    aiLens: "Founders can draft with their own AI tool or with MLAI AI, then review and choose the audience before anything is shared.",
    communityMetrics: window.MLAI_COMMUNITY_METRICS,
    title: "MLAI Chat",
    cardTitle: "MLAI Chat",
    cardImage: "assets/mlai/chat-mobile-thumbnail-hires.webp",
    heroImage: "assets/mlai/chat-mobile-home.webp",
    heroImageAlt: "MLAI Chat mobile home with community activities and bottom navigation",
    accent: "mlai-chat",
    date: "2026",
    roles: "Product Designer, AI Engineer",
    client: "MLAI / Stone & Chalk",
    category: "Product · UX/UI",
    filters: ["Product", "Startup", "UX", "UI"],
    aspect: "551 / 680",
    internalPage: true,
    summary: "A reusable design system as Startup Pulse evolves into MLAI Chat.",
    subtitle: "Carrying the Startup Pulse experience into MLAI Chat, with a reusable design system across web, tablet and mobile.",
    meta: [
      { label: "Role", value: "Product Designer, AI Engineer" },
      { label: "Organisation", value: "MLAI / Stone & Chalk" },
      { label: "Focus", value: "Design systems · Responsive product design" },
    ],
    sections: [
      {
        eyebrow: "01 / Overview",
        title: "A consistent experience across screens.",
        body: "<p>As Startup Pulse moved into MLAI Chat, I built a reusable design system and adapted the experience for web, tablet and mobile.</p><p>The work connects product design and front-end implementation within my role at MLAI / Stone &amp; Chalk.</p>",
      },
      {
        variant: "mobile-preview",
        eyebrow: "02 / Mobile",
        title: "Community, within reach.",
        body: "<p>The mobile home brings community activities together, with direct access to chats, Startup Pulse, volunteering and startup tools through the bottom navigation.</p>",
        gallery: [
          { src: "assets/mlai/chat-mobile-home.webp", alt: "MLAI Chat mobile home with welcome panel, volunteering, meeting rooms and bottom navigation", caption: "Mobile · Community home" },
        ],
      },
      {
        variant: "mobile-walkthrough",
        eyebrow: "03 / Mobile walkthrough",
        title: "See the whole experience in motion.",
        body: "<p>Watch the full mobile prototype recording. Play, pause or expand the walkthrough to explore the interface at your own pace.</p>",
        video: "assets/mlai/chat-mobile-walkthrough-clean.mp4",
        poster: "assets/mlai/chat-mobile-home.webp",
      },
      {
        variant: "web-preview",
        eyebrow: "04 / Web",
        title: "From a first draft to a shared update.",
        body: "<p>The web experience gives founders room to browse community updates, choose a drafting approach, tell their story and decide who can see it.</p>",
        gallery: [
          { src: "assets/mlai/chat-web-pulse.webp", alt: "Startup Pulse web view with community navigation and founder update cards", caption: "01 · Explore community updates" },
          { src: "assets/mlai/chat-web-create-update.webp", alt: "Create update web view with options to use a personal AI tool or MLAI AI", caption: "02 · Choose how to draft" },
          { src: "assets/mlai/chat-web-write-update.webp", alt: "Founder update form with prompts for company description, summary, highlights and challenges", caption: "03 · Tell the story in your own words" },
          { src: "assets/mlai/chat-web-sharing.webp", alt: "Update visibility options for public, community or private sharing", caption: "04 · Choose the audience" },
          { src: "assets/mlai/chat-web-guidance.webp", alt: "Writing guidance followed by Save draft and Save and review actions", caption: "05 · Review before sharing" },
        ],
      },
    ],
  },
  {
    slug: "carevo",
    aiLens: "Built with Claude Code and Codex, with automated checks for JavaScript syntax and contrast regressions in the handoff repository.",
    title: "CareVo",
    cardTitle: "CareVo",
    cardImage: "assets/carevo/about-thumbnail.webp",
    roles: "Product Builder, UX/UI Designer",
    client: "CareVo · Sydney HealthTech startup",
    category: "UX/UI · Accessibility · Contract",
    filters: ["Product", "Startup", "UX", "UI"],
    aspect: "1606 / 1053",
    afterSlug: "mlai-founder-tools",
    internalPage: true,
    actionUrl: "https://carevo.com.au",
    actionLabel: "Visit CareVo",
    accent: "carevo",
    brandImage: "assets/carevo/landing-page.webp",
    brandImageAlt: "CareVo’s landing page, with its blue wordmark, NDIS and aged-care provider search, and a support worker with a client.",
    heroImage: "assets/carevo/connection-flow.svg",
    heroImageAlt: "CareVo product overview: share your care needs, explore suitable providers, and choose who to connect with.",
    summary: "UX research and accessibility design for an NDIS marketplace.",
    subtitle: "Making the search for care easier to navigate. UX research and accessibility design for an NDIS marketplace connecting people with support.",
    meta: [
      { label: "Role", value: "Product Builder, UX/UI Designer" },
      { label: "Timeline", value: "2026 · Contract" },
      { label: "Tools", value: "Claude Code, Codex, React, GitHub, Figma, Granola, Linear, Slack" },
      { label: "Impact", value: "Stakeholder feedback translated into clear research and accessibility deliverables" },
    ],
    sections: [
      {
        eyebrow: "01 / At-a-glance",
        title: "A clearer path to care.",
        body: "<p>CareVo is a Sydney HealthTech startup and a marketplace connecting Australians with NDIS and aged-care providers. People share the support they need and their location, explore suitable providers, and choose who to connect with. The matching service is free for people seeking care.</p><p>The platform supports people seeking care for themselves, family members helping someone else, and professionals coordinating support. CareVo facilitates connections; the providers deliver the care.</p><p>Company context: $2M ARR. My contract focused on UX research and accessibility design for the NDIS marketplace.</p><p><a class=\"text-link\" href=\"https://carevo.com.au\" target=\"_blank\" rel=\"noreferrer\">Explore CareVo’s website ↗</a> &nbsp; <a class=\"text-link\" href=\"https://www.linkedin.com/company/carevoau/\" target=\"_blank\" rel=\"noreferrer\">CareVo on LinkedIn ↗</a></p>",
      },
      {
        variant: "dark",
        eyebrow: "02 / My contribution",
        title: "From research to accessible interactions.",
        journey: [
          { title: "UX research", body: "I delivered UX research for the NDIS marketplace, working with stakeholder feedback to clarify what the experience needed to address." },
          { title: "More than colour", body: "The accessibility implementation starts with the vision-impairment support page. Its optional Contrast + mode strengthens text and borders, underlines links, and gives selected cards four signals: a border, a fill, a checkmark and a bold label." },
          { title: "Choice in the visitor’s hands", body: "Ten optional controls cover contrast, larger text, read-aloud, link highlighting, text spacing, paused animation, hidden images, dyslexia-friendly type, tooltips and line height. Preferences persist, with a reset option. The original page appearance remains the default." },
          { title: "A handoff that can be checked", body: "The repository documents three integration assets: CSS, JavaScript and an accessible SVG wordmark. Automated checks cover JavaScript syntax and contrast regressions; the README records integration steps, before-and-after evidence and remaining verification work." },
        ],
      },
      {
        variant: "evidence",
        eyebrow: "03 / Repository highlights",
        title: "The details behind the design.",
        body: "<p>The carevo-a11y README connects design choices to implementation and evidence. Its contrast audit reports a 5.93:1 ratio for white text on the revised primary colour, and 4.76:1 for the revised component borders. Selection states also remain distinguishable in greyscale.</p><p>The widget includes keyboard focus management, Escape to close, accessible control names and read-aloud through the browser. Mobile uses a compact panel; larger screens use a drawer.</p><p><a class=\"text-link\" href=\"https://gitlab.com/yichehnc/carevo-a11y/-/blob/main/README.md\" target=\"_blank\" rel=\"noreferrer\">Read the implementation & accessibility notes ↗</a></p>",
        gallery: [
          { src: "assets/carevo/readme-overview.webp", alt: "CareVo accessibility README showing the CSS, JavaScript and SVG deliverables and opt-in scope.", caption: "01 / README — scope, integration assets and visitor choice." },
          { src: "assets/carevo/readme-contrast.webp", alt: "README before-and-after comparison of the CareVo vision-impairment page, with contrast and selection-state improvements explained below.", caption: "02 / README — before-and-after evidence for Contrast +." },
        ],
      },
      {
        variant: "proof-note",
        eyebrow: "04 / Impact & next steps",
        title: "Clear deliverables. A practical path forward.",
        body: "<p>I turned stakeholder feedback into documented UX research and accessibility deliverables. The implementation adds optional ways to read and navigate, while the repository gives the team reusable assets, contrast checks and a record of design decisions.</p><p>The work also makes remaining gaps visible: the README calls for real NVDA and VoiceOver testing and further checks of modal background isolation. It records separate live-site menu and landmark issues for follow-up. These are scoped improvements and documented checks, not a claim of full WCAG conformance.</p>",
      },
    ],
  },
  {
    slug: "plottiq-site-compare",
    aiLens: "Claude API assessment layered on rule-based scoring. AI output is labelled apart from source and calculated data, and every recommendation can be overridden with a reason.",
    title: "Plott iQ: Site Comparison",
    cardTitle: "Plott iQ",
    roles: "Product prototyping",
    category: "Case Study · Site comparison",
    filters: ["Product", "Startup", "Case Study", "UX", "UI"],
    aspect: "16 / 9",
    internalPage: true,
    actionUrl: "https://plottiq-site-compare.vercel.app/",
    actionLabel: "Try the prototype",
    repoUrl: "https://github.com/yichehnc/plottiq-site-compare",
    accent: "compact",
    image: "assets/projects/plottiq.webp",
    heroImage: "assets/projects/plottiq.webp",
    heroImageAlt: "Plott iQ prototype showing three development sites, rule scores and an AI pre-assessment action.",
    cardBio: "Compare development sites with rule-based calculations and AI-assisted assessment.",
    summary: "A site-comparison prototype with illustrative feasibility checks, risk flags and an interactive site-plan test fit.",
    meta: [
      { label: "Role", value: "Product prototyping & front-end development" },
      { label: "Scope", value: "Site-comparison prototype" },
      { label: "Tools", value: "JavaScript, Node.js, SVG, Claude API, Vercel" },
      { label: "Outcome", value: "Compare sites, inspect constraints and record decisions" },
    ],
    sections: [
      { eyebrow: "01 / The idea", title: "Make the trade-offs visible.", body: "<p>Plott iQ is a prototype for comparing three development sites against one strategy. A shared table brings together land area, frontage, planning constraints, indicative yield and margin, so the differences are easier to inspect.</p>" },
      { eyebrow: "02 / The build", title: "Code calculates. AI interprets.", body: "<p>Rule-based calculations produce scores and risk flags. The assessment layer adds a verdict, a potential deal-breaker and next steps, with source, calculated and AI-assisted information clearly labelled.</p><p>An interactive SVG site plan explores how setbacks affect an illustrative townhouse test fit. Promote, monitor and release decisions are saved locally, with reasons and any override of the AI recommendation.</p>" },
      { eyebrow: "03 / Try it", title: "A working decision flow.", body: "<p>The demo uses sample sites and a preset assessment by default; a live AI mode is available when configured. It demonstrates a traceable comparison workflow, with illustrative calculations rather than a production feasibility assessment.</p>" },
    ],
  },
  {
    slug: "suso",
    aiLens: "Clinician workflow research for an AI platform connecting Australians with disabilities to care.",
    title: "Support Sorted",
    cardTitle: "Support Sorted",
    date: "2025",
    roles: "UX",
    client: "University of Melbourne",
    category: "UX 2025",
    filters: ["Product", "Startup", "UX"],
    aspect: "4 / 3",
    externalUrl: "https://www.linkedin.com/company/support-sorted/",
    image: "https://framerusercontent.com/images/UZkU1TkNygKwgalShvxggm7SMc.jpg?width=1431&height=938",
    cardBio:
      "An AI platform transforming how Australians with disabilities connect with care, scaled from $0 to $4M in revenue.",
    summary: "UX project featured by the University of Melbourne.",
    sections: [],
  },
  {
    slug: "kinetic",
    aiLens: "Vibe-coded end to end with AI coding tools, from data-sharing concept to a deployed prototype.",
    title: "Heidi Health Case Study",
    cardTitle: "Heidi Health Case Study",
    date: "2026",
    roles: "Vibe Coding",
    client: "Independent project",
    category: "Case Study · 2026",
    filters: ["Product", "Case Study", "UI"],
    aspect: "2 / 3",
    externalUrl: "https://kinetic-inky.vercel.app/",
    image: "https://framerusercontent.com/images/dyNZQ0u1MOAbdLOF7JSxGP4fzo.png?width=1151&height=1080",
    summary:
      "Kinetic Network helps physiotherapy clinics securely share anonymised treatment records, earn credits, and access prior care history for better continuity of care.",
    sections: [],
  },
  {
    slug: "think-less",
    aiLens: "Vibe-coded with AI coding tools and deployed on Vercel.",
    title: "Think Less",
    cardTitle: "Think Less",
    date: "2026",
    roles: "Vibe Coding",
    client: "Independent project",
    category: "Vibe Coding. 2026",
    filters: ["Product", "Vibe Coding", "Graphic Design"],
    aspect: "3 / 4",
    externalUrl: "https://think-less.vercel.app/",
    image: "https://framerusercontent.com/images/AqKBWEaTEL8afQhaFyRadQiGfw.png?width=1125&height=2162",
    summary: "Vibe-coded project exploring lightweight interaction and playful decision flow.",
    sections: [],
  },
  {
    slug: "walley-bank",
    title: "Walley Bank: Fintech Savings Solution",
    cardTitle: "Walley Bank",
    date: "2024",
    roles: "UI Designer",
    client: "Individual Project, RMIT University",
    category: "UI · 2024",
    filters: ["Product", "UX", "UI"],
    aspect: "1 / 1",
    image: "https://framerusercontent.com/images/mXBFJP0HR2nH4mV4QBRFi7M1dE.png?width=2400&height=1800",
    summary:
      "A fintech app that empowers users with a seamless and intuitive way to manage their savings, built for tech-savvy young professionals who value convenience and simplicity.",
    sections: [
      {
        title: "Problem & Approach",
        body:
          "<p>Walley Bank is a fintech platform designed for managing savings. The MVP focused on UI design that's secure, user-friendly, and aesthetically pleasing, building on comprehensive UX research.</p>",
      },
      {
        title: "Key Features",
        body:
          "<p>Personalized savings goals with dynamic dashboards, automated budgeting that splits income into savings and spending buckets, subtle balance display for privacy, transaction tracking, and customizable notifications. Designed mobile-first for trust and clarity.</p>",
      },
      {
        title: "Result",
        body:
          "<p>A high-fidelity prototype with responsive layouts for Dashboard, Payments, Profile, and Help, plus a modular component library for future scaling. User testing led to refinements like discreet balance visuals, clearer recurring-payment editing, and better savings transparency.</p>",
      },
    ],
  },
  {
    slug: "relish",
    title: "Relish: Your Local Food Guide",
    cardTitle: "Relish: Your Local Food Guide",
    date: "2024",
    roles: "Product Designer, Manager, Front-end Dev",
    client: "Holberton AU (Demo Day at Canva)",
    category: "UX UI Coding · 2024",
    filters: ["Product", "UX", "UI"],
    aspect: "3 / 4",
    accent: "relish",
    image: "https://framerusercontent.com/images/sC2zdVg4SpO1LWqGi8NhZETFyc.jpg?width=1043&height=1474",
    summary:
      "Relish is designed to cater to the needs of foodies and explorers who are always on the lookout for new dining experiences.",
    sections: [
      {
        title: "Problem & Approach",
        body:
          '<p>Existing apps like Google Maps and Yelp can\'t filter out restaurants you\'ve already visited. Relish solves this with a Quiz feature for first-time users, a "Feeling Hungry?" button for instant suggestions, and a "Have I Been There" tracker that auto-removes visited spots from recommendations.</p>',
      },
      {
        title: "Building Relish",
        body:
          "<p>Built with React + Vite on the front end, Django and Yelp Fusion API on the back, PostgreSQL for storage, deployed on Netlify and AWS. We used MoSCoW prioritization to land an MVP and ran Scrum sprints throughout, including sprint planning, stand-ups, and retros.</p>",
      },
      {
        title: "Result",
        body:
          "<p>A gamified, user-centric dining discovery experience with badges, awards, and curated lists that closes gaps in current restaurant apps and connects users with local businesses.</p>",
      },
    ],
  },
  {
    slug: "inflection-repair",
    secondary: true,
    title: "Inflection: Repair",
    cardTitle: "Inflection: Repair",
    date: "2022",
    roles: "Publication editor",
    client: "Inflection Journal",
    category: "Publication. Editor. 2022",
    filters: ["Product", "Graphic Design"],
    aspect: "3 / 4",
    externalUrl: "https://www.inflectionjournal.com/copy-of-past-issues-volume-8",
    image: "https://framerusercontent.com/images/uHs3hV3ufW4LG01LJTT6XvpR08.png?width=461&height=536",
    summary: "Editorial and publication work for Inflection: Repair.",
    sections: [],
  },
  {
    slug: "plantasia",
    aiLens: "A React and TypeScript app vibe-coded with AI coding tools.",
    title: "Plantasia",
    cardTitle: "Plantasia",
    roles: "Vibe Coding",
    category: "Vibe Coding · Plant care",
    filters: ["Product", "Vibe Coding", "UX", "UI"],
    aspect: "4 / 3",
    internalPage: true,
    repoUrl: "https://github.com/yichehnc/Plantasia",
    accent: "compact",
    image: "assets/projects/plantasia.webp",
    heroImage: "assets/projects/plantasia.webp",
    heroImageAlt: "Plantasia’s cover-inspired landing page with the reminder Water the Plants.",
    cardBio: "A plant-care archive for watering, growth notes and a little everyday attention.",
    summary: "A mobile-first plant-care journal with status filters, watering cues, photos and locally saved updates.",
    meta: [
      { label: "Role", value: "Product design & front-end development" },
      { label: "Scope", value: "Personal plant-care archive" },
      { label: "Tools", value: "React, TypeScript, Vite, Tailwind CSS, Motion, Tone.js" },
      { label: "Outcome", value: "Plant care, photos and growth notes in one place" },
    ],
    sections: [
      { eyebrow: "01 / The idea", title: "A little everyday attention.", body: "<p>Plantasia is a plant-care archive inspired by the mood of Mother Earth’s Plantasia. A cover-led introduction opens into a practical collection of plants, with watering cues, status filters and space to record their growth.</p>" },
      { eyebrow: "02 / The experience", title: "Care that fits in your pocket.", body: "<p>The archive starts with eleven houseplants and pixel artwork. Visitors can filter by care status, add a plant or photo, record watering and keep journal notes. Plant detail views bring care information and history together.</p><p>The interface prioritises phone-sized screens, with a persistent add action, compact cards and restrained motion. Updates are saved locally in the browser.</p>" },
      { eyebrow: "03 / The outcome", title: "A personal archive that grows.", body: "<p>A working front-end experience for following plant care over time. The repository includes the implementation and setup instructions; the current scope is a local browser archive, without a backend data service.</p>" },
    ],
  },
  {
    slug: "rea-redesign",
    title: "Redesigning REA's Inspection Experience",
    cardTitle: "REA Inspection Redesign",
    date: "2024",
    roles: "UX Designer",
    client: "Individual Project, RMIT University",
    category: "Case Study · UX · 2024",
    filters: ["Product", "Case Study", "UX", "UI"],
    aspect: "4 / 3",
    image: "https://framerusercontent.com/images/TG6U7awZ5dwLShUjFWyBnw7QNg.jpg?width=1864&height=1338",
    summary:
      "Enhancing the inspection planning and management experience on REA, making it easier for property buyers to schedule multiple visits in a single day.",
    sections: [
      {
        title: "Problem Statement",
        body:
          "<p>Through user research and interviews, three pain points emerged: difficulty adding properties to an inspection plan, conflicting inspection times that made planning inefficient, and limited visibility of critical details like price and interest level during planning.</p>",
      },
      {
        title: "Research Process",
        body:
          '<p>Desk research mapped the full user journey from search to inspection. User interviews surfaced scheduling challenges. Storyboards and a paper prototype tested early ideas, then moderated usability tests shaped the next iteration. I used an Impact-Effort matrix to prioritize route planning, better visibility for "Add Notes" and "Add to Plan", and centralized inspection management.</p>',
      },
      {
        title: "Result",
        body:
          "<p>A clickable medium-fidelity prototype with prominent conflict resolution within the planner, visual interest-level markers, integrated map and route planning, and a fixed planner bar so users keep context. Every decision was backed by research and usability testing.</p>",
      },
    ],
  },
  {
    slug: "cloud-mind",
    aiLens: "An interactive art piece vibe-coded with AI coding tools.",
    secondary: true,
    title: "Cloud Mind",
    cardTitle: "Cloud Mind",
    date: "2026",
    roles: "Vibe Coding, Interactive Art",
    client: "Independent project",
    category: "Vibe Coding. Interactive Art. 2026",
    filters: ["Vibe Coding"],
    aspect: "4 / 3",
    externalUrl: "https://cloud-mind-kappa.vercel.app/",
    image: "https://framerusercontent.com/images/dnlDXphVJ2haGrm7Nj3o938qkQ.png?width=1522&height=1060",
    summary: "Interactive art and vibe-coded web experiment.",
    sections: [],
  },
  {
    slug: "speed-of-modernity",
    archive: true,
    title: "Speed of Modernity",
    cardTitle: "Speed of Modernity",
    date: "2019",
    category: "Animation · Poster design · 2019",
    filters: ["Visual", "Motion"],
    aspect: "860 / 1212",
    externalUrl: "https://yichenc3.wixsite.com/ysitebeta/speed-of-modernitiy-animation",
    image: "assets/archive/speed-of-modernity.avif",
    cardBio: "A short film and poster exploring architecture, modernism and time.",
    summary: "Digital visualisation and animation, University of Melbourne. Individual project, 2019.",
    sections: [],
  },
  {
    slug: "the-lived-in-room",
    archive: true,
    title: "The Lived-in Room",
    cardTitle: "The Lived-in Room",
    date: "2019",
    category: "3D visualisation · Art direction · 2019",
    filters: ["Visual"],
    aspect: "945 / 666",
    externalUrl: "https://yichenc3.wixsite.com/ysitebeta/a-non-typical-render-vanity-fair",
    image: "assets/archive/lived-in-room.jpg",
    cardBio: "An art collector’s interior, told through lighting, materials and carefully placed objects.",
    summary: "An interior narrative rendered with 3ds Max and V-Ray. Individual project, 2019.",
    sections: [],
  },
  {
    slug: "ghost-hardware",
    archive: true,
    title: "Ghost Hardware: DeepBlue",
    cardTitle: "Ghost Hardware: DeepBlue",
    date: "2019",
    category: "360° VR · Spatial storytelling · 2019",
    filters: ["Visual", "Motion"],
    aspect: "950 / 478",
    externalUrl: "https://yichenc3.wixsite.com/ysitebeta/ghost-hardware-aavs19",
    image: "assets/archive/ghost-hardware.jpg",
    cardBio: "An immersive narrative combining panoramic renders, memories and sound.",
    summary: "AA Visiting School group project with Jingyi Liu and Shengzhi Huang, 2019.",
    sections: [],
  },
  {
    slug: "housing-home-content",
    archive: true,
    title: "Housing, Home and Content(s)",
    cardTitle: "Housing, Home and Content(s)",
    date: "2020",
    category: "Architecture · Spatial narrative · 2020",
    filters: ["Visual"],
    aspect: "867 / 491",
    externalUrl: "https://yichenc3.wixsite.com/ysitebeta/housing-home-and-domesticity",
    image: "assets/archive/housing-home-content.jpg",
    cardBio: "A study of domestic life, objects and the spaces we inhabit.",
    summary: "Master Studio 26, University of Melbourne. Individual project, 2020.",
    sections: [],
  },
  {
    slug: "tangling-pavilion",
    archive: true,
    title: "Tangling Pavilion",
    cardTitle: "Tangling Pavilion",
    date: "2018",
    category: "Parametric design · Visualisation · 2018",
    filters: ["Visual"],
    aspect: "957 / 686",
    externalUrl: "https://yichenc3.wixsite.com/ysitebeta/tangling-pavilion",
    image: "assets/archive/tangling-pavilion.jpg",
    cardBio: "A porous pavilion exploring minimal surfaces, Voronoi patterns and light.",
    summary: "Digital Design, University of Melbourne. Parametric modelling and real-time visualisation, 2018.",
    sections: [],
  },
  {
    slug: "blurred-zones",
    archive: true,
    title: "Blurred Zones",
    cardTitle: "Blurred Zones",
    date: "2018",
    category: "Architecture · Residential design · 2018",
    filters: ["Visual"],
    aspect: "946 / 681",
    externalUrl: "https://yichenc3.wixsite.com/ysitebeta/house-for-artists",
    image: "assets/archive/blurred-zones.jpg",
    cardBio: "A house for an artistic, multigenerational family.",
    summary: "Studio Gamma, University of Melbourne. Individual project, 2018.",
    sections: [],
  },
  {
    slug: "digital-fabrication",
    archive: true,
    title: "Digital Fabrication",
    cardTitle: "Digital Fabrication",
    date: "2018",
    category: "Parametric design · Fabrication · 2018",
    filters: ["Visual"],
    aspect: "1069 / 450",
    externalUrl: "https://yichenc3.wixsite.com/ysitebeta/digital-fabrication",
    image: "assets/archive/digital-fabrication.jpg",
    cardBio: "Panels and waffles, solids and voids: digital systems made physical.",
    summary: "Grasshopper, laser cutting and 3D printing. Individual project, 2018.",
    sections: [],
  },
  {
    slug: "invisible-cities",
    aiLens: "Vibe-coded with AI coding tools and deployed on Vercel.",
    secondary: true,
    title: "Invisible Cities",
    cardTitle: "Invisible Cities",
    date: "2025",
    roles: "Vibe Coding",
    client: "Independent project",
    category: "Vibe Coding · 2025",
    filters: ["Product", "Vibe Coding"],
    aspect: "1 / 1",
    externalUrl: "https://invisible-cities-tau.vercel.app/",
    image: "https://framerusercontent.com/images/9CMdPHud3xgo2IjBkuZTnhpRdc.jpg?width=1024&height=1024",
    summary: "Vibe-coded interactive project inspired by imagined cities and spatial storytelling.",
    sections: [],
  },
];

window.PORTFOLIO_COMING_SOON = [];

window.PORTFOLIO_STATS = {
  beats: [
    { type: "count", value: 80, suffix: "+", caption: "customer adoption, scaled from 0" },
    { type: "count", value: 200, suffix: "+", caption: "updates shipped" },
    { type: "list", label: "Design", items: ["Product growth strategy", "In-app campaign", "Payment plan"] },
    { type: "community", text: "Built an AI-native pipeline", label: "For the MLAI community", metrics: window.MLAI_COMMUNITY_METRICS },
  ],
  // A string is a project slug (uses its card image); an object brings its own image.
  // Small tool tiles that overlap the screenshots.
  logos: ["spiral", "cloud-terminal", "openai", "slack", "github", "linear"],
  collage: [
    "mlai-founder-tools",
    "suso",
    { image: "assets/stats/carevo.webp", aspect: "1400 / 681" },
    { image: "assets/stats/roo-points.webp", aspect: "1400 / 809" },
    { image: "assets/stats/connections.webp", aspect: "1400 / 815" },
    "plottiq-site-compare",
    "walley-bank",
  ],
};

window.PORTFOLIO_TESTIMONIALS = [
  {
    quote: [
      "I had the privilege of working with Yichen while she worked as a Product Engineer at MLAI. Yichen operates with rare ownership and agency. She consistently took initiative, shipped solutions, and iterated quickly.",
      "What impressed me most was her ability to navigate through ambiguity, making thoughtful decisions, and executing with both speed and craftsmanship. A builder paired with strong product instinct and taste. Any team working at the frontier of AI-native product and tech would be lucky to have her.",
    ],
    name: "Dr Sam Donegan",
    photo: "assets/recommendations/sam-donegan.jpg",
    role: "Medical Doctor, Full-Stack/AI Engineer and Entrepreneur",
    relationship: "Managed Yichen directly",
    sourceUrl: "https://www.linkedin.com/in/ycaoc/details/recommendations/",
  },
  {
    quote: [
      "YiChen is a very talented professional with a versatile skillset from design to coding. Articulate, YiChen has a unique ability to connect/listen and structure a well organised delivery, like she did for her group portfolio project at Holberton.",
    ],
    name: "Emmanuel Goutallier",
    photo: "assets/recommendations/emmanuel-goutallier.jpg",
    role: "Executive Partner @ onepoint · Consulting, Transformation, Technology · EdTech, CareTech",
    relationship: "Was Yichen's mentor",
    sourceUrl: "https://www.linkedin.com/in/ycaoc/details/recommendations/",
  },
  {
    quote: [
      "Yichen strikes me as an outstanding individual with great knowledge, drive and excellent interpersonal skills (which all are pivotal for this subject). She has a great attitude towards fulfilling the tasks at hand, and she operates at the highest level both individually, as well as within our team. She remains professional yet at the same time highly personable in her interactions with students and her collaborators.",
      "I can highly recommend Yichen as an addition to any work environment that focuses on design excellence, in particular if supported by digital means.",
    ],
    name: "Dominik Holzer",
    photo: "assets/recommendations/dominik-holzer.jpg",
    role: "Associate Professor in Digital Architectural Design, University of Melbourne",
    relationship: "Managed Yichen directly",
    sourceUrl: "https://www.linkedin.com/in/ycaoc/details/recommendations/",
  },
];

window.PORTFOLIO_PROFILE = {
  summary:
    "AI Product Engineer with a multidisciplinary background in UX/UI design, software development, teaching, and research. I work across user interviews, usability testing, AI-assisted building, and front-end implementation to turn ambiguous product problems into clear, shippable AI-native experiences.",
  skills: [
    {
      label: "Research & Analysis",
      items: ["User interviews", "Usability tests", "Desk research", "Competitor benchmarking", "Data synthesis"],
    },
    {
      label: "Product",
      items: ["Figma", "Framer", "Miro", "Notion", "Linear", "Granola", "Slack"],
    },
    {
      label: "Tech Stack",
      items: ["Vibe Coding", "AI", "Claude Code", "Codex", "Gemini", "Python", "JavaScript", "HTML", "CSS"],
    },
    {
      label: "Collaboration",
      items: ["Scrum", "Kanban", "Stakeholder facilitation", "Product strategy", "Workshop facilitation"],
    },
    {
      label: "UX/UI Design",
      items: ["Adobe Creative Suite", "A/B testing", "Prototyping", "Design systems", "Stitch"],
    },
  ],
  // Calendly booking link for the footer CTA. Leave empty to fall back to email.
  bookingUrl: "https://calendly.com/yc7102/30min",
  links: [
    { label: "Portfolio", url: "https://yichencao.com/" },
    { label: "GitHub", url: "https://github.com/yichehnc" },
    { label: "LinkedIn", url: "https://linkedin.com/in/ycaoc" },
    { label: "Email", url: "mailto:yichenc2017@gmail.com" },
  ],
};

window.PORTFOLIO_TOOLS = [
  { name: "Framer", icon: "https://cdn.simpleicons.org/framer/0099ff" },
  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "Adobe Photoshop", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg" },
  { name: "Adobe Illustrator", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-original.svg" },
  { name: "GitHub", icon: "https://cdn.simpleicons.org/github/111111" },
  { name: "Slack", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg" },
  { name: "Blender", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg" },
  { name: "Procreate", icon: "assets/tools/procreate.png" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
];

window.PORTFOLIO_BACKGROUND = [
  {
    "period": "Feb 2026 – Present",
    "title": "Product Designer, AI Engineer · MLAI / Stone & Chalk",
    "tools": ["Claude Code", "Codex", "Figma", "Linear", "GitHub", "Granola"],
    "body": "Built Startup Pulse (Vibe Raising), an AI-native startup database and founder update platform, from idea to MVP. I own the product roadmap and front-end experience, working with software developers, back-end and DevOps teams.",
    "highlights": [
      "Ran 70+ founder and investor interviews and usability tests, turning research into a prioritised roadmap.",
      "Connected feedback in Figma affinity maps to specifications, Linear and GitHub issues; led Scrum ceremonies and shared the MVP at a Codex meetup.",
      "Supported 80+ founders posting monthly updates and personally onboarded more than half of users to their first update.",
      "Built a reusable design system and adapted the experience for web, tablet and mobile as Pulse moved into MLAI Chat."
    ]
  },
  {
    "period": "2026 · Contract",
    "title": "Product Builder & UX/UI Designer · CareVo",
    "tools": ["UX research", "WCAG 2.2", "Accessibility design"],
    "body": "Delivered UX research and accessibility design for a Sydney HealthTech startup’s NDIS marketplace.",
    "highlights": [
      "Translated stakeholder feedback into clear, documented deliverables.",
      "Worked on WCAG 2.2 accessibility design to make the marketplace easier to read and navigate."
    ]
  },
  {
    "period": "Jul 2025 – Feb 2026",
    "title": "Product Designer · Support Sorted",
    "tools": ["Clinician interviews", "Usability testing", "Competitor analysis"],
    "body": "Worked on clinician workflows at a HealthTech startup backed by the Melbourne Accelerator Program.",
    "highlights": [
      "Conducted clinician interviews, usability sessions and competitor analysis to uncover pain points and inform feature priorities.",
      "Collaborated on onboarding improvements and turned feedback into actionable design recommendations."
    ]
  },
  {
    "period": "Feb 2024 – Jul 2025",
    "title": "Founding Product Manager · Relish",
    "tools": ["Progressive web app", "Product backlog", "Scrum"],
    "body": "Led product work for a progressive web app exploring dining recommendations, from research to an MVP shown at Canva Demo Day.",
    "highlights": [
      "Used user interviews and competitor research to identify gaps and shape features.",
      "Managed the backlog and Scrum ceremonies with developers and the product owner, balancing user needs, stakeholder priorities and technical constraints."
    ]
  },
  {
    "period": "Jan 2020 – Jan 2025",
    "title": "Design Academic · University of Melbourne",
    "tools": ["Design systems", "Computational design", "Prototyping"],
    "body": "Taught at the Melbourne School of Design, mentoring more than 3,000 students through design research, problem analysis and iterative prototyping.",
    "highlights": [
      "Facilitated technical workshops on design systems and computational design.",
      "Helped students interpret critical feedback and connect design theory with practical work."
    ]
  }
];

window.PORTFOLIO_EDUCATION = [
  {
    "period": "Jul – Nov 2024",
    "title": "UX/UI Design · RMIT Online",
    "body": "Victoria Digital Jobs Program. User and stakeholder research, wireframes, prototypes and design systems using Figma and Adobe Creative Suite."
  },
  {
    "period": "Oct 2023 – Jul 2024",
    "title": "Full Stack Software Engineering · Holberton School Australia",
    "body": "Built web applications with React, Node.js and Flask, developing skills in data structures, agile workflows and collaboration with developers."
  },
  {
    "period": "Feb 2020 – Dec 2022",
    "title": "Master of Architecture · University of Melbourne",
    "body": "First Class Honours, with a focus on computational design."
  },
  {
    "period": "Feb 2017 – Dec 2019",
    "title": "Bachelor of Design · University of Melbourne",
    "body": "A foundation in design, architecture and how people experience spaces."
  }
];
