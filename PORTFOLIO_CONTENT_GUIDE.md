# 📘 Developer Portfolio — Content Management & Architecture Guide

Welcome to the **Sana Javed Developer Portfolio Content Management Guide**. This guide provides everything you need to easily add, edit, and maintain projects, certificates, professional experience, skills, and services.

The portfolio is engineered with a **Single Source of Truth** architecture: all content lives in one centralized data store (`src/data/portfolioData.js`), and all UI pages automatically consume this data dynamically.

---

## 🌟 Table of Contents
1. [Core Architecture & The Single Source of Truth](#1-core-architecture--the-single-source-of-truth)
2. [Media & Asset Guidelines (Folders, Formats, Dimensions)](#2-media--asset-guidelines)
3. [URL Behavior (GitHub & Live Demo Transparency)](#3-url-behavior-github--live-demo-transparency)
4. [How to Add a New Project](#4-how-to-add-a-new-project)
5. [How to Add a New Certificate](#5-how-to-add-a-new-certificate)
6. [How to Add an Internship or Work Experience](#6-how-to-add-an-internship-or-work-experience)
7. [How to Add or Update a Technical Skill](#7-how-to-add-or-update-a-technical-skill)
8. [How to Add or Update a Service Offering](#8-how-to-add-or-update-a-service-offering)
9. [Automatic UI Updates vs. Manual Checklist](#9-automatic-ui-updates-vs-manual-checklist)
10. [Step-by-Step Maintenance Checklist & Verification](#10-step-by-step-maintenance-checklist--verification)

---

## 1. Core Architecture & The Single Source of Truth

All application data is centralized inside:
```text
src/data/portfolioData.js
```

### Key Data Schema Overview:
| Key | Type | Description | Rendered Location |
| :--- | :--- | :--- | :--- |
| `profile` | `Object` | Name, title, headline, avatar, CV URL, bio | Hero, Navbar, Footer, About Page |
| `heroStats` | `Object` | Project count, internships, certifications, code quality | Hero Badge & Hero Metrics Strip |
| `about` | `Object` | Heading, bio paragraphs, tags, degree info | About Page, Homepage About Strip |
| `skills` | `Array` | Technical competencies, icons, proficiency % | Skills Section (Homepage & About) |
| `services` | `Array` | Development services offered, icons, descriptions | Services Section (Homepage) |
| `projects` | `Array` | 23+ projects with full case studies, specs, media | Projects Catalog (`/projects`) & Detail (`/projects/:slug`) |
| `internships` | `Array` | Remote internships, companies, roles, responsibilities | Experience Page (`/experience`) & Timeline |
| `certificates`| `Array` | Professional credentials, images, issuers, links | Certificates Page (`/certificates`) & Modal |
| `contact` | `Object` | Email, phone, location, social media links | Contact Page (`/contact`) & Footer |

> **Single Source of Truth Rule:** You **never** need to modify React components (`ProjectCard.jsx`, `ProjectsPage.jsx`, `ProjectDetailPage.jsx`, `ExperienceCard.jsx`, `Certificates.jsx`, etc.) to publish new portfolio content. Simply add an entry to `portfolioData.js` and save the image in `public/`.

---

## 2. Media & Asset Guidelines

All static media files are served directly from the Vite `public/` directory:

```text
portfolio-v4-react/
└── public/
    └── images/
        ├── projects/             <-- Project screenshots, cover images, SVGs, MP4 videos
        │   ├── shareshelf.svg
        │   ├── hissaclub.svg
        │   ├── perfume-store.svg
        │   └── my-new-project.png
        ├── certificates/         <-- Certificate scanned images (.png, .jpg, .webp)
        │   ├── certificates-1.png
        │   └── my-new-cert.png
        ├── hero.webp             <-- Profile avatar photo (440x440 px)
        └── Sana-Javed-CV.pdf     <-- Downloadable Engineering Resume
```

### Media Specifications:

| Asset Type | Directory | Recommended Formats | Recommended Dimensions | Naming Convention |
| :--- | :--- | :--- | :--- | :--- |
| **Project Covers / Cards** | `public/images/projects/` | `.svg`, `.png`, `.webp`, `.jpg` | `1200 x 675` (16:9 ratio) | `project-slug.png` (lowercase, kebab-case) |
| **Project Detail Gallery** | `public/images/projects/` | `.png`, `.webp`, `.jpg` | `1920 x 1080` (16:9 ratio) | `project-slug-screen-1.png` |
| **Project Demo Video** | `public/images/projects/` | `.mp4`, `.webm` | `1080p` (under 15MB) | `project-slug-demo.mp4` |
| **Certificates** | `public/images/certificates/`| `.png`, `.webp`, `.jpg` | `800 x 600` or `1200 x 850` | `cert-name.png` (lowercase, kebab-case) |
| **Avatar / Profile** | `public/images/` | `.webp`, `.png` | `440 x 440` (1:1 square) | `hero.webp` |
| **Resume Document** | `public/images/` | `.pdf` | Standard A4 / Letter | `Sana-Javed-CV.pdf` |

> **Important Path Rule:** When writing paths in `src/data/portfolioData.js`, omit `public` and begin with a leading slash `/images/...`.
> * Correct: `"/images/projects/shareshelf.svg"`
> * Incorrect: `"public/images/projects/shareshelf.svg"`

---

## 3. URL Behavior (GitHub & Live Demo Transparency)

The portfolio guarantees **100% transparency** and zero broken links:

### 1. `githubUrl` (GitHub Repository):
* **When URL is provided:** Renders a direct link button to the public repository with `<FaGithub />`.
* **When set to `null` or `""`:** The GitHub button is **automatically hidden** in both the project catalog card and the detailed case study sidebar. It never displays a dead `#` link.
* *Use case:* Set to `null` for proprietary client work, university coursework without public code, or private repos.

### 2. `liveUrl` (Live Demo / Production Deployment):
* **When URL is provided:** Renders an external "Live Demo" button with `<FaExternalLinkAlt />`.
* **When set to `null` or `""`:** The Live Demo button is **automatically hidden**.
* *Use case:* Set to `null` for backend APIs, local prototypes, Flutter mobile apps, or offline MVPs.

---

## 4. How to Add a New Project

Open `src/data/portfolioData.js`, navigate to the `projects: [ ... ]` array, and paste your new project object.

### Copy-Paste-Ready Project Schema:

```javascript
{
    id: 104,                                      // Next unique integer
    slug: "devflow-task-orchestrator",            // Unique kebab-case slug (defines /projects/:slug URL)
    title: "DevFlow — Cloud Task Orchestration Platform",
    category: "Full-Stack Web App",               // Categories: "Full-Stack Web App", "Web Development", "E-Commerce", "Backend & Database", "Mobile Apps", "UI/UX Design", "Python & C++", "WordPress"
    projectType: "Full-Stack Web App (MVP)",      // Project Types: "Full-Stack Web App (MVP)", "Personal Project", "Internship Project", "Academic Project", "Client Project"
    technology: "MERN Stack",                      // Primary tech badge on the card
    shortDescription: "A distributed task execution and scheduling web application featuring real-time job monitoring, queue visualization, and REST API controllers.",
    fullDescription: "DevFlow is a full-stack engineering workflow platform that enables software teams to define, dispatch, and monitor background tasks across multiple worker queues. Built with a responsive React frontend, an Express/Node.js REST API layer, and a MongoDB persistence store, it provides full lifecycle traceability for asynchronous operations.",
    problemStatement: "Engineering teams running asynchronous jobs often lack clear visibility into queue delays, retry counts, and failed payloads without navigating complex server terminal logs.",
    solution: "DevFlow centralizes background task management into an intuitive web dashboard. Users trigger jobs, inspect queue states in real time, view execution logs, and configure automated alert webhooks.",
    features: [
        "Task queue dashboard with real-time state metrics (Queued, Running, Failed, Completed)",
        "Secure JWT authentication and role-based access for team members",
        "Interactive queue visualization with progress indicators",
        "Execution history audit log with error stack trace inspection",
        "REST API endpoints with rate limiting and payload validation",
        "Responsive, high-contrast dark/light UI design system"
    ],
    techStack: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
        "JWT Auth",
        "Vite"
    ],
    frontendArchitecture: "Component-driven React SPA built with Vite. Features custom hook controllers, modular dashboard widgets, and responsive drawer sidebars with persistent theme support.",
    backendArchitecture: "Node.js and Express RESTful API implementing MVC architecture with route controllers, JWT verification middleware, and centralized error handling.",
    databaseIntegration: "MongoDB with Mongoose schemas for Users, TaskQueues, JobRecords, and AuditLogs with compound indexes on status and timestamp fields.",
    apiFunctionality: "RESTful endpoints supporting authentication (/api/auth), queue management (/api/queues), task dispatch (/api/tasks/dispatch), and status telemetry.",
    developmentChallenges: "Handling rapid websocket state bursts without causing redundant React re-renders was resolved by debouncing incoming queue updates and caching telemetry in a dedicated reducer.",
    frontend: "React.js, React Router, Custom CSS Design Tokens",
    backend: "Node.js, Express.js REST API",
    database: "MongoDB, Mongoose Schemas",
    dataset: "Task queue schema with payload definitions, retry counts, and timestamp metadata",
    githubUrl: "https://github.com/sana-javed-04/devflow-task-orchestrator", // Set to null if private
    liveUrl: null,                                                        // Set to URL if deployed (e.g. "https://devflow.vercel.app") or null
    thumbnail: "/images/projects/devflow.png",                            // Card thumbnail image
    cardImage: "/images/projects/devflow.png",                            // Alias for backward compatibility
    modalImage: "/images/projects/devflow.png",                           // Case study header cover
    gallery: [                                                            // Detail page screenshot gallery
        "/images/projects/devflow.png"
    ],
    images: [                                                             // Alias for backward compatibility
        "/images/projects/devflow.png"
    ],
    status: "Completed MVP",                                              // Status badge: "Completed MVP", "Completed", "In Progress"
    featured: true                                                        // Set to true to highlight in top featured slots
}
```

---

## 5. How to Add a New Certificate

Open `src/data/portfolioData.js`, scroll to `certificates: [ ... ]`, and add a new entry:

### Copy-Paste-Ready Certificate Schema:

```javascript
{
    id: 13,                                                               // Next unique integer
    title: "Meta Certified Full-Stack Developer",                         // Full credential title
    issuer: "Coursera / Meta",                                            // Certifying organization
    issueDate: "December 2026",                                           // Month & Year of issuance
    image: "/images/certificates/meta-fullstack-cert.png",               // Path to certificate file in public/
    credentialUrl: "https://www.coursera.org/verify/EXAMPLE_ID"           // Official verification link (or null)
}
```

* **Behavior:** When added, the certificate automatically appears in the slider/grid on `/certificates`. Clicking the certificate opens a high-resolution lightbox modal showing the certificate title, issuer, issue date, and an interactive "Verify Credential" button.

---

## 6. How to Add an Internship or Work Experience

Open `src/data/portfolioData.js`, locate `internships: [ ... ]`, and add:

### Copy-Paste-Ready Internship Schema:

```javascript
{
    id: 3,                                                                // Next unique integer
    company: "Acme Web Solutions",                                        // Company or organization name
    role: "Full-Stack Developer Intern",                                  // Official job title
    employmentType: "Internship",                                         // Employment type
    workType: "Remote",                                                   // "Remote", "On-site", or "Hybrid"
    startDate: "January 2027",                                            // Start period
    endDate: "April 2027",                                                // End period (or "Present")
    duration: "January 2027 – April 2027",                                // Formatted duration string
    certificateIssueDate: "April 15, 2027",                              // Issue date (or null)
    description: "Contributed to core client web applications, developing RESTful API endpoints and building responsive React dashboards.",
    responsibilities: [
        "Architected and integrated reusable React components following modular design patterns.",
        "Engineered RESTful route handlers in Express.js with input sanitization and rate limiting.",
        "Collaborated in daily agile standups and reviewed pull requests via GitHub workflows."
    ],
    skills: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
        "Git & GitHub"
    ],
    certificateImage: "/images/certificates/acme-internship-cert.png",   // Or null if not yet issued
    offerLetter: null                                                     // Or "/images/acme-offer-letter.pdf"
}
```

* **Behavior:** Automatically renders on `/experience` and updates the homepage experience timeline.

---

## 7. How to Add or Update a Technical Skill

Open `src/data/portfolioData.js`, locate `skills: [ ... ]`, and configure:

### Copy-Paste-Ready Skill Schema:

```javascript
{
    id: 7,
    icon: "server",                                                       // Supported icon keys: "html5", "server", "cloud", "seo", "git", "mobile", "wordpress", "layer"
    title: "TypeScript & Next.js",
    desc: "Typed React components, Server-Side Rendering (SSR), App Router, and static generation",
    percent: 88,                                                          // Numerical proficiency percentage (0-100)
    level: "Advanced"                                                     // "Advanced", "Proficient", "Intermediate"
}
```

---

## 8. How to Add or Update a Service Offering

Open `src/data/portfolioData.js`, locate `services: [ ... ]`, and add:

### Copy-Paste-Ready Service Schema:

```javascript
{
    id: 7,
    icon: "server",                                                       // Supported icon keys: "code", "wordpress", "palette", "server", "bolt", "mobile", "cloud"
    title: "Microservices & Serverless APIs",
    description: "Building scalable, isolated cloud functions and serverless endpoints with minimal cold starts and robust error boundaries."
}
```

---

## 9. Automatic UI Updates vs. Manual Checklist

Thanks to our dynamic data-access architecture, most parts of the website update **100% automatically**:

### ✅ What Updates Completely Automatically (Zero Code Changes Required):
1. **Projects Catalog (`/projects`):** Immediately displays the new project card with search and category filtering.
2. **Project Detail Page (`/projects/:slug`):** Dynamic routing automatically resolves the URL based on the `slug` property, rendering the complete case study, architecture specs, and related projects.
3. **Certificates Page (`/certificates`):** Automatically adds the certificate to the grid with modal zoom.
4. **Experience Page (`/experience`):** Automatically renders the new internship card, skills tags, and credential links.
5. **Homepage Total Projects Counter:** The "View All Projects" button on the homepage dynamically displays the true live count (`View All 24+ Projects`).
6. **Skills & Services Sections:** Automatically populate cards and proficiency bars from the data array.

### ⚠️ Locations That Require Quick Manual Updates (When Needed):

1. **`portfolioData.js -> heroStats.completedProjects`:**
   * If your project count crosses a milestone (e.g., from `20+` to `25+`), update `heroStats.completedProjects` in `portfolioData.js`. The Hero badge ("25+ Deployed Apps") and Hero stats strip will update automatically.
2. **`HomePage.jsx` Featured Selection:**
   * The homepage automatically displays the 3 flagship projects (`ShareShelf`, `HissaClub`, `Scentsation`) plus the next top project marked `featured: true`. If you want a new project to replace one of the top featured slots, set `featured: true` on that project.
3. **Search Engine Sitemap (`public/sitemap.xml`):**
   * While human visitors can visit `/projects/:new-slug` immediately via React Router, search engines (Google, Bing) crawl `public/sitemap.xml`. Add a new `<url>` block for search engine indexing:
   ```xml
   <url>
     <loc>https://portfolio-react-express-api.vercel.app/projects/your-new-slug</loc>
     <lastmod>2026-11-22</lastmod>
     <changefreq>monthly</changefreq>
     <priority>0.8</priority>
   </url>
   ```

---

## 10. Step-by-Step Maintenance Checklist & Verification

Follow this exact 5-step checklist whenever updating your portfolio:

```text
[ ] Step 1: Save your image/media assets into public/images/projects/ or public/images/certificates/
[ ] Step 2: Open src/data/portfolioData.js and add the new object using the copy-paste schemas above
[ ] Step 3: Verify the slug is unique and uses lowercase letters and hyphens (e.g. "my-project-name")
[ ] Step 4: Run local verification in your terminal:
            npm run build
            npx eslint src
[ ] Step 5: If both pass with 0 errors, commit and push to GitHub:
            git add .
            git commit -m "feat(content): add new project case study"
            git push origin main
```

Vercel will automatically detect the push and deploy the updated portfolio live within seconds!
