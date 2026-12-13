export const RESUME_PROFILE = {
  name: "Sharun",
  headline: "Full-Stack Software Engineer",
  location: "India · Open to Remote & Hybrid",
  email: "sharun@example.dev",
  github: "https://github.com/sharun-dev",
  linkedin: "https://linkedin.com/in/sharun-dev",
  summary:
    "Full-stack developer focused on responsive web architectures, low-latency REST APIs, database performance, and clean interactive user interfaces.",
  availability: "Available for Full-Stack Roles",
  stats: [
    { label: "Core Stack", value: "JS / TS / Node / SQL" },
    { label: "Architecture", value: "REST · SSR · SPA" },
    { label: "Focus", value: "Speed & Usability" }
  ]
};

export const CATEGORIES = [
  "Projects",
  "Experience",
  "Frontend",
  "Backend & APIs",
  "Databases & Cloud",
  "Certifications & Education"
];

export const RESUME_ITEMS = [
  {
    id: "proj-live-query-filter",
    title: "Live Query Filter System",
    category: "Projects",
    subtitle: "Debounced Multi-Parameter Search & Pagination Engine",
    period: "2026",
    impact: "85% fewer redundant requests",
    level: "Featured",
    summary:
      "Full-stack search and filter grid combining 350ms input debouncing, AbortController cancellation, multi-category query parameters, and server-side pagination.",
    description:
      "Designed and built an end-to-end query filtering architecture where the frontend syncs search terms, category checkboxes, and page state to URL parameters while the Node.js backend computes faceted counts, Relevance-scored matches, and paginated payloads.",
    tags: ["Node.js", "REST API", "Debounce", "Pagination", "Vanilla JS", "CSS Grid"],
    highlights: [
      "Implemented GET /api/search accepting search, multi-value category, page, and limit query parameters.",
      "Eliminated race conditions on fast typing using AbortController and debounced network dispatch.",
      "Built responsive 1/2/3-column result cards with skeleton loading states and URL state persistence."
    ],
    linkLabel: "Architecture Spec",
    linkUrl: "#architecture"
  },
  {
    id: "proj-notes-crud",
    title: "Cloud Notes CRUD Workspace",
    category: "Projects",
    subtitle: "Zero-Dependency REST API & Persistent Storage App",
    period: "2026",
    impact: "100% automated API test coverage",
    level: "Production",
    summary:
      "Full-stack note management application supporting instant CRUD operations, markdown-friendly previews, optimistic UI updates, and Vercel serverless deployment.",
    description:
      "Engineered a modular Node.js HTTP server with isolated storage adapters, validation middleware, and a clean responsive client supporting search, tagging, and inline editing.",
    tags: ["Node.js", "HTTP", "CRUD", "Vercel", "JSON Store", "Testing"],
    highlights: [
      "Structured separate API handlers, storage layer, and automated node:test integration suite.",
      "Configured clean static + serverless routing via vercel.json for instant deployment.",
      "Designed accessible keyboard-friendly forms with clear validation and error recovery."
    ],
    linkLabel: "Case Study",
    linkUrl: "#notes-crud"
  },
  {
    id: "proj-barcode-attendance",
    title: "Student ID Barcode Attendance System",
    category: "Projects",
    subtitle: "Real-Time Campus Check-In & Reporting Portal",
    period: "2026",
    impact: "<150ms scan-to-record latency",
    level: "Production",
    summary:
      "Automated student attendance tracking platform using camera/scanner barcode recognition, duplicate-scan protection, and exportable daily attendance reports.",
    description:
      "Built an operational web tool replacing manual roll calls with instant ID barcode scanning, live session rosters, late-arrival rules, and downloadable CSV summaries.",
    tags: ["JavaScript", "Barcode Scanner", "REST API", "CSV Export", "Dashboard"],
    highlights: [
      "Reduced classroom check-in time from 8 minutes to under 45 seconds per session.",
      "Added idempotent scan guards to prevent accidental duplicate check-ins.",
      "Delivered filterable attendance logs by date, cohort, and student identifier."
    ],
    linkLabel: "System Overview",
    linkUrl: "#barcode-attendance"
  },
  {
    id: "proj-biometric-attendance",
    title: "Biometric Verification Attendance Portal",
    category: "Projects",
    subtitle: "Identity-Verified Attendance & Audit Workflow",
    period: "2026",
    impact: "Zero proxy check-ins",
    level: "Production",
    summary:
      "Secure attendance management system integrating biometric verification hooks with role-based administrative review and tamper-evident audit logs.",
    description:
      "Developed the backend workflow and admin interface for biometric enrollment, check-in verification, exception approvals, and cohort compliance dashboards.",
    tags: ["Security", "Node.js", "Audit Logs", "RBAC", "Web App"],
    highlights: [
      "Implemented role-based permissions separating student check-in terminals from admin reporting.",
      "Tracked verification timestamps and device metadata for transparent auditability.",
      "Built responsive summary cards displaying daily present, late, and excused counts."
    ],
    linkLabel: "System Overview",
    linkUrl: "#biometric-attendance"
  },
  {
    id: "exp-fullstack-fellow",
    title: "Full-Stack Development Track",
    category: "Experience",
    subtitle: "Workora Intensive Engineering Labs",
    period: "2026 — Present",
    impact: "7+ end-to-end systems shipped",
    level: "Current",
    summary:
      "Building production-grade full-stack modules covering REST APIs, database modeling, client-side state synchronization, debounced search, and deployment pipelines.",
    description:
      "Completed hands-on engineering sprints designing backend query endpoints, frontend performance optimizations, error handling patterns, and automated test suites.",
    tags: ["Full-Stack", "Node.js", "React", "SQL", "System Design", "Testing"],
    highlights: [
      "Architected multi-parameter search and pagination APIs with deterministic response contracts.",
      "Applied debouncing, skeleton states, and responsive grid systems for polished UX.",
      "Maintained clean Git workflows, modular codebases, and thorough documentation."
    ],
    linkLabel: "Curriculum",
    linkUrl: "https://workora.in/courses/full-stack-development"
  },
  {
    id: "exp-frontend-freelance",
    title: "Web Application Developer",
    category: "Experience",
    subtitle: "Independent Client & Academic Builds",
    period: "2025 — 2026",
    impact: "4 deployed web portals",
    level: "Role",
    summary:
      "Delivered custom web applications for student operations, content management, and interactive dashboards with emphasis on fast load times and mobile usability.",
    description:
      "Partnered with stakeholders to translate operational bottlenecks into intuitive browser interfaces backed by clean APIs and structured data persistence.",
    tags: ["HTML5", "CSS3", "JavaScript", "Express", "Responsive UI"],
    highlights: [
      "Audited and reduced initial page payload size by avoiding unnecessary heavy libraries.",
      "Implemented client-side form validation, toast notifications, and accessible modals.",
      "Created printable views and CSV exports for non-technical administrators."
    ],
    linkLabel: "Deliverables",
    linkUrl: "#experience-web"
  },
  {
    id: "exp-api-integration",
    title: "Backend & Data Workflow Builder",
    category: "Experience",
    subtitle: "API Design & Automation Projects",
    period: "2025",
    impact: "99.9% request reliability",
    level: "Role",
    summary:
      "Designed structured JSON APIs, query parsers, and automated test harnesses ensuring predictable status codes, input sanitization, and clean pagination.",
    description:
      "Focused on resilient backend engineering practices: strict query validation, defensive error boundaries, zero-downtime static serving, and repeatable integration tests.",
    tags: ["REST", "JSON", "Validation", "Node Test", "HTTP"],
    highlights: [
      "Standardized pagination envelopes (page, limit, totalItems, totalPages, hasNextPage).",
      "Wrote automated tests verifying edge cases like out-of-range pages and malformed queries.",
      "Documented endpoints clearly for seamless frontend-backend collaboration."
    ],
    linkLabel: "API Standards",
    linkUrl: "#experience-api"
  },
  {
    id: "exp-ui-prototyping",
    title: "UI Systems & Accessibility Contributor",
    category: "Experience",
    subtitle: "Component Libraries & Responsive Layouts",
    period: "2024 — 2025",
    impact: "WCAG AA contrast compliant",
    level: "Role",
    summary:
      "Crafted reusable UI primitives—filter sidebars, skeleton cards, modals, and pagination bars—with full keyboard navigation and semantic HTML.",
    description:
      "Built accessible frontend components emphasizing clear focus states, ARIA live regions for dynamic search results, and fluid breakpoints from 360px to 1440px.",
    tags: ["Accessibility", "ARIA", "CSS Grid", "Design Systems", "UX"],
    highlights: [
      "Added live-region announcements so screen readers track filtered result counts.",
      "Designed consistent light and dark theme tokens using CSS custom properties.",
      "Built zero-layout-shift skeleton cards matching final card dimensions."
    ],
    linkLabel: "UI Tokens",
    linkUrl: "#experience-ui"
  },
  {
    id: "fe-react-ts",
    title: "React & TypeScript Architecture",
    category: "Frontend",
    subtitle: "Component Composition, Hooks & Type Safety",
    period: "Core Skill",
    impact: "Advanced proficiency",
    level: "Core",
    summary:
      "Building predictable stateful interfaces with custom hooks (useDebounce, useQueryParams), strict TypeScript interfaces, and clean separation of UI and data fetching.",
    description:
      "Experienced in structuring scalable frontend applications using reusable presentational components, memoized derived state, and strongly typed API response contracts.",
    tags: ["React", "TypeScript", "Custom Hooks", "Next.js", "State Management"],
    highlights: [
      "Encapsulates async search, loading, error, and cancellation logic inside clean hooks.",
      "Uses discriminated unions for loading/success/empty/error UI states.",
      "Optimizes re-renders and minimizes bundle size with code splitting."
    ],
    linkLabel: "Skill Notes",
    linkUrl: "#fe-react"
  },
  {
    id: "fe-debounce-abort",
    title: "Debouncing & Request Cancellation",
    category: "Frontend",
    subtitle: "Network Optimization for Live Search",
    period: "Core Skill",
    impact: "~80% bandwidth reduction",
    level: "Core",
    summary:
      "Preventing API flooding and out-of-order UI flashes by pairing configurable input debouncing with AbortController signal cancellation.",
    description:
      "Deep understanding of browser event loops, timer cleanup, stale closure prevention, and aborting superseded fetch requests when users type rapidly or toggle filters.",
    tags: ["Debounce", "AbortController", "Fetch API", "Performance", "JavaScript"],
    highlights: [
      "Cancels previous in-flight HTTP requests immediately when query parameters change.",
      "Ignores AbortError cleanly without surfacing false error banners to users.",
      "Tracks keystrokes vs dispatched API calls to verify real-world optimization."
    ],
    linkLabel: "Pattern Guide",
    linkUrl: "#fe-debounce"
  },
  {
    id: "fe-responsive-css",
    title: "Modern CSS Grid & Fluid Layouts",
    category: "Frontend",
    subtitle: "Design Tokens, Dark Mode & Print Styles",
    period: "Core Skill",
    impact: "Mobile-first 360px–4K",
    level: "Core",
    summary:
      "Authoring maintainable stylesheets using CSS variables, CSS Grid auto-fill/minmax, Flexbox, smooth skeleton shimmer keyframes, and print media rules.",
    description:
      "Creates visually cohesive interfaces without bloated CSS frameworks, prioritizing typography hierarchy, spacing rhythm, accessible contrast, and smooth micro-interactions.",
    tags: ["CSS3", "CSS Grid", "Flexbox", "Responsive Design", "Dark Mode"],
    highlights: [
      "Builds multi-column card grids that adapt gracefully from phones to wide monitors.",
      "Implements hardware-accelerated transitions and subtle skeleton shimmer loaders.",
      "Supports prefers-color-scheme and manual theme toggling with localStorage."
    ],
    linkLabel: "Style System",
    linkUrl: "#fe-css"
  },
  {
    id: "fe-url-state",
    title: "URL Query State & Deep Linking",
    category: "Frontend",
    subtitle: "Shareable Filter & Pagination State",
    period: "Core Skill",
    impact: "Zero lost filter state on refresh",
    level: "Core",
    summary:
      "Synchronizing search strings, multi-selected category arrays, page numbers, and page limits bidirectionally with window.location.search.",
    description:
      "Ensures every filtered view is bookmarkable and refresh-safe by parsing URLSearchParams on initialization and updating history cleanly on state transitions.",
    tags: ["URLSearchParams", "History API", "SPA", "UX", "JavaScript"],
    highlights: [
      "Restores exact search query, checked categories, and current page upon reload.",
      "Resets page to 1 automatically whenever search or category filters change.",
      "Handles browser back/forward navigation gracefully via popstate."
    ],
    linkLabel: "Implementation",
    linkUrl: "#fe-url"
  },
  {
    id: "be-node-express",
    title: "Node.js & Express API Engineering",
    category: "Backend & APIs",
    subtitle: "Modular Routing, Middleware & Error Handling",
    period: "Core Skill",
    impact: "<5ms median API overhead",
    level: "Core",
    summary:
      "Designing clean REST endpoints in Node.js (both zero-dependency node:http and Express) with structured JSON responses, CORS, and centralized error handling.",
    description:
      "Builds maintainable backend services with strict separation between HTTP transport, query validation, business logic, and data access.",
    tags: ["Node.js", "Express", "REST API", "Middleware", "ESM"],
    highlights: [
      "Parses single, comma-separated, and repeated query params (?category=A,B or ?category=A&category=B).",
      "Sanitizes numeric pagination parameters with safe defaults and max-limit clamping.",
      "Attaches security headers and clean HTTP status codes (200, 400, 404, 500)."
    ],
    linkLabel: "API Spec",
    linkUrl: "#be-node"
  },
  {
    id: "be-search-facets",
    title: "Multi-Parameter Search & Faceted Filtering",
    category: "Backend & APIs",
    subtitle: "Relevance Scoring & Dynamic Category Counts",
    period: "Core Skill",
    impact: "Instant multi-field matching",
    level: "Core",
    summary:
      "Implementing server-side search engines that tokenize multi-word queries, rank title/tag matches higher than body matches, and return dynamic facet counts.",
    description:
      "Structures search pipelines in distinct stages: text query matching, facet aggregation on matching records, multi-category filtering, sorting, and slice pagination.",
    tags: ["Search", "Facets", "Pagination", "Algorithms", "Backend"],
    highlights: [
      "Scores exact title and tag matches above secondary description matches.",
      "Computes per-category match counts dynamically as the search query changes.",
      "Returns complete pagination metadata so the client never guesses page bounds."
    ],
    linkLabel: "Query Pipeline",
    linkUrl: "#be-search"
  },
  {
    id: "be-auth-security",
    title: "Authentication, JWT & Input Security",
    category: "Backend & APIs",
    subtitle: "Sessions, RBAC & Defensive Validation",
    period: "Core Skill",
    impact: "OWASP-aligned practices",
    level: "Core",
    summary:
      "Implementing secure session cookies, JWT verification, password hashing, rate limiting concepts, and path-traversal protection for static file servers.",
    description:
      "Applies defense-in-depth across backend APIs: validating every query/body field, normalizing file paths before disk reads, and escaping dynamic HTML output.",
    tags: ["Auth", "JWT", "Security", "XSS Prevention", "Validation"],
    highlights: [
      "Prevents directory traversal in static asset handlers using resolved path prefixes.",
      "Sanitizes rendered text in client templates to eliminate DOM-based XSS.",
      "Designs least-privilege endpoints with clear validation error messages."
    ],
    linkLabel: "Security Checklist",
    linkUrl: "#be-security"
  },
  {
    id: "be-testing",
    title: "Automated API & Integration Testing",
    category: "Backend & APIs",
    subtitle: "Node Test Runner, Assertions & Regression Suites",
    period: "Core Skill",
    impact: "Deterministic CI checks",
    level: "Core",
    summary:
      "Writing fast unit and HTTP integration tests with Node's native node:test runner to verify search queries, multi-category intersections, and pagination boundaries.",
    description:
      "Treats automated verification as part of feature completion—spinning up ephemeral test servers on random ports to assert real HTTP status codes and JSON payloads.",
    tags: ["node:test", "Integration Tests", "Assertions", "QA", "CI"],
    highlights: [
      "Verifies search filtering, multi-category OR matching, and page/limit slicing.",
      "Tests edge cases including empty results, huge page numbers, and invalid limits.",
      "Runs entire test suite in under 500ms with zero external test runner overhead."
    ],
    linkLabel: "Test Suite",
    linkUrl: "#be-testing"
  },
  {
    id: "db-postgres-sql",
    title: "PostgreSQL & Relational Data Modeling",
    category: "Databases & Cloud",
    subtitle: "Indexes, Joins & Parameterized Queries",
    period: "Core Skill",
    impact: "Optimized query plans",
    level: "Core",
    summary:
      "Modeling normalized schemas, writing parameterized SQL queries (LIMIT/OFFSET & keyset pagination), and indexing columns for fast ILIKE / full-text search.",
    description:
      "Translates application filtering requirements into clean relational schemas using GIN/B-Tree indexes, CTEs, and safe prepared statements.",
    tags: ["PostgreSQL", "SQL", "Indexing", "Pagination", "Schema Design"],
    highlights: [
      "Designs parameterized WHERE clauses avoiding SQL injection completely.",
      "Compares OFFSET pagination vs cursor-based pagination for large datasets.",
      "Uses aggregation queries (GROUP BY) to generate real-time facet counts."
    ],
    linkLabel: "SQL Patterns",
    linkUrl: "#db-postgres"
  },
  {
    id: "db-mongodb-redis",
    title: "MongoDB & Redis Caching Strategies",
    category: "Databases & Cloud",
    subtitle: "Document Queries & Query-Result Caching",
    period: "Core Skill",
    impact: "Sub-10ms cached reads",
    level: "Core",
    summary:
      "Working with document schemas, compound indexes, $in category filters, and short-TTL Redis caching keyed by normalized query strings.",
    description:
      "Combines flexible NoSQL modeling with cache-aside patterns to speed up repeated search/filter combinations under high concurrent read traffic.",
    tags: ["MongoDB", "Redis", "Caching", "NoSQL", "Performance"],
    highlights: [
      "Normalizes query keys (sorted categories + lowercase search) for high cache hit rates.",
      "Models multi-tag project documents cleanly for fast $in and text-index queries.",
      "Implements cache invalidation hooks on data mutations."
    ],
    linkLabel: "Cache Architecture",
    linkUrl: "#db-redis"
  },
  {
    id: "db-vercel-deploy",
    title: "Vercel & Serverless Deployment",
    category: "Databases & Cloud",
    subtitle: "Preview Deployments, Routing & Edge Caching",
    period: "Core Skill",
    impact: "Zero-config CI/CD",
    level: "Core",
    summary:
      "Configuring full-stack Node.js and frontend applications for Vercel using serverless API entrypoints, clean rewrites, environment variables, and cache headers.",
    description:
      "Packages web applications so they run identically on localhost and in cloud serverless environments with clean build and route manifests.",
    tags: ["Vercel", "Serverless", "CI/CD", "HTTP Caching", "Deployment"],
    highlights: [
      "Separates HTTP request handler from server.listen() for seamless serverless reuse.",
      "Configures Cache-Control headers for static assets vs dynamic API search responses.",
      "Maintains environment-safe configuration without hardcoding secrets."
    ],
    linkLabel: "Deploy Guide",
    linkUrl: "#db-vercel"
  },
  {
    id: "db-git-docker",
    title: "Git Workflows, Docker & Linux Tooling",
    category: "Databases & Cloud",
    subtitle: "Containerization & Reproducible Environments",
    period: "Core Skill",
    impact: "Consistent dev-to-prod builds",
    level: "Core",
    summary:
      "Managing feature branches, clean commit histories, multi-stage Dockerfiles, and CLI automation for reliable local and cloud execution.",
    description:
      "Uses containerized development environments and structured Git practices to keep dependencies reproducible and deployments predictable.",
    tags: ["Git", "GitHub", "Docker", "Linux", "CLI"],
    highlights: [
      "Authorizes clean .gitignore, lockfiles, and lightweight Node Alpine container images.",
      "Breaks complex features into incremental, reviewable commits.",
      "Automates health checks and smoke tests before shipping."
    ],
    linkLabel: "DevOps Notes",
    linkUrl: "#db-docker"
  },
  {
    id: "cert-workora-fullstack",
    title: "Full-Stack Web Development Program",
    category: "Certifications & Education",
    subtitle: "Workora Practical Engineering Curriculum",
    period: "2026",
    impact: "In Progress · Lesson 7+",
    level: "Credential",
    summary:
      "Comprehensive full-stack training covering RESTful backends, debounced live search systems, state management, database integration, and responsive UI engineering.",
    description:
      "Hands-on project-driven curriculum focused on building real production patterns from scratch—including CRUD workspaces, live query filter grids, and scalable API design.",
    tags: ["Workora", "Full-Stack", "APIs", "Frontend", "Architecture"],
    highlights: [
      "Completed Live Query Filter System (debounced input, multi-category filters, pagination).",
      "Built persistent CRUD APIs with automated test suites and clean documentation.",
      "Practiced debugging network waterfalls and optimizing frontend render states."
    ],
    linkLabel: "Course Link",
    linkUrl: "https://workora.in/courses/full-stack-development?lesson=7"
  },
  {
    id: "cert-cs-degree",
    title: "Computer Science & Engineering Studies",
    category: "Certifications & Education",
    subtitle: "Algorithms, Data Structures & Systems",
    period: "Academic Foundation",
    impact: "Core CS Fundamentals",
    level: "Education",
    summary:
      "Strong grounding in data structures, algorithms, operating systems, computer networks, and database management systems.",
    description:
      "Applies theoretical computer science foundations—time/space complexity, indexing, HTTP/TCP mechanics, and concurrency—to practical web engineering.",
    tags: ["Algorithms", "Data Structures", "DBMS", "Networking", "OS"],
    highlights: [
      "Applies Big-O analysis when designing search, filtering, and pagination algorithms.",
      "Understands HTTP/1.1, HTTP/2, CORS, caching semantics, and REST principles.",
      "Designs normalized relational schemas with primary/foreign key constraints."
    ],
    linkLabel: "Coursework",
    linkUrl: "#edu-cs"
  },
  {
    id: "cert-web-perf",
    title: "Web Performance & Accessibility Foundations",
    category: "Certifications & Education",
    subtitle: "Core Web Vitals & Inclusive UI Engineering",
    period: "2025",
    impact: "95+ Lighthouse Mindset",
    level: "Credential",
    summary:
      "Focused study on Core Web Vitals (LCP, INP, CLS), semantic landmarks, keyboard accessibility, and minimizing JavaScript execution bottlenecks.",
    description:
      "Applies performance budgets, zero-CLS skeleton placeholders, and ARIA attributes so web applications feel instant and remain usable by everyone.",
    tags: ["Web Vitals", "Accessibility", "Lighthouse", "Semantics", "UX"],
    highlights: [
      "Prevents Cumulative Layout Shift by reserving card heights during skeleton loading.",
      "Ensures full keyboard navigability across checkboxes, search inputs, cards, and modals.",
      "Keeps client JavaScript lean with zero unnecessary third-party dependencies."
    ],
    linkLabel: "Audit Checklist",
    linkUrl: "#cert-perf"
  },
  {
    id: "cert-api-design",
    title: "RESTful API Design & Documentation",
    category: "Certifications & Education",
    subtitle: "Contract-First Endpoints & Query Semantics",
    period: "2025",
    impact: "Clean Developer Experience",
    level: "Credential",
    summary:
      "Training in resource-oriented URL design, consistent pagination envelopes, HTTP status semantics, and self-documenting JSON contracts.",
    description:
      "Designs APIs that are intuitive for frontend engineers and external consumers alike, with predictable query parameters and descriptive error payloads.",
    tags: ["REST", "OpenAPI", "JSON", "Pagination", "Developer Experience"],
    highlights: [
      "Uses noun-based resources with clean query params (?search=&category=&page=&limit=).",
      "Includes clear pagination metadata and facet counts in a single round trip.",
      "Provides /api/health and interactive query previews for rapid verification."
    ],
    linkLabel: "Contract Spec",
    linkUrl: "#cert-api"
  }
];
