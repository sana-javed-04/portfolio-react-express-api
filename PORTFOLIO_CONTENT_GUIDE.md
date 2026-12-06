# Portfolio Content Management Guide

This guide explains **exactly where and how** to add, edit, or delete content in your portfolio without needing to understand React. Every instruction below is verified directly against the actual codebase.

---

## 1. The Main Data Source

Your portfolio does **not** use an external database for portfolio content. All projects, certificates, internships, skills, services, profile info, and contact details live in **one JavaScript file**:

```text
src/data/portfolioData.js
```

*(Note: `db.json` in the root folder is an older legacy file and is **not** used by the live React website. `server/` is only used for sending contact form emails.)*

### What Each Section Inside `src/data/portfolioData.js` Controls

| Key in `portfolioData` | Type | What It Controls | Safe to Edit? |
| :--- | :--- | :--- | :--- |
| `profile` | Object | Name, headline, bio, avatar path, CV PDF path, phone, email, `whatsappUrl` | Yes (keep key names) |
| `about` | Object | About heading, bio paragraphs, tags, details card (`degree`, `location`, `focus`), `education` array | Yes |
| `heroStats` | Object | Reference stats object | Yes (optional) |
| `githubDiscovery` | Object | GitHub username (`sana-javed-04`), `hiddenRepos`, `excludedKeywords`, `repoOverrides` | Yes |
| `skills` | Array | All skill cards shown on `/about#skills` | Yes |
| `services` | Array | All service cards shown on `/services` (each auto-generates a WhatsApp button) | Yes |
| `projects` | Array | All curated projects shown on `/projects`, `/projects/:slug`, and Homepage | Yes |
| `internships` | Array | All experience/internship cards shown on `/about#experience` | Yes |
| `certificates` | Array | All certificate images and modal details shown on `/about#certificates` | Yes |
| `contact` | Object | Email, phone, `whatsappUrl`, location, and social links (`github`, `linkedin`, `fiverr`) | Yes |
| `footer` | Object | Copyright, tagline, and social links in the footer | Yes |

### Fields You Must NOT Rename or Break
- Do **not** rename top-level keys (`profile`, `about`, `skills`, `services`, `projects`, `internships`, `certificates`, `contact`, `footer`, `githubDiscovery`).
- Every item inside `projects`, `skills`, `services`, `internships`, and `certificates` must keep a **unique `id`**.
- Every project must keep a **unique `slug`** (lowercase words separated by hyphens, e.g. `"my-new-app"`).
- Always keep valid JavaScript syntax (matching quotes `""`, commas `,`, brackets `[]`, and braces `{}`).

---

## 2. Exact Instructions for Every Content Type

### 2.1 Projects
- **File:** `src/data/portfolioData.js` → `projects: [ ... ]`
- **All Supported Fields:**
  - **Required / Core:** `id` (unique number), `slug` (unique URL string), `title`, `category`, `shortDescription`, `links`, `media`
  - **Optional:** `aliases` (array of old slugs), `projectType`, `technology`, `fullDescription`, `problemStatement`, `solution`, `features` (array of strings), `techStack` (array of strings), `frontendArchitecture`, `backendArchitecture`, `databaseIntegration`, `apiFunctionality`, `developmentChallenges`, `status`, `featured` (`true` or `false`)
  - **Null / Empty Behavior:** Any optional text field set to `null` or omitted is **automatically hidden** on the project detail page (`/projects/:slug`). No empty headings or empty cards are shown.
- **How to Add / Edit / Delete:**
  - **Add:** Paste a new project object inside `projects: [ ... ]` (use the templates in Section 6).
  - **Edit:** Find the project by its `title` or `slug` and update the text/array/links.
  - **Delete:** Delete the entire `{ ... },` block for that project.
- **Additional File to Update:** Add or remove the `<url>` entry in `public/sitemap.xml` so search engines index the updated `/projects/:slug` URLs.

### 2.2 Project Screenshots and Gallery Images
- **File:** `src/data/portfolioData.js` → inside a project's `media` object:
  - `media.cover`: Main card and detail hero image path (string or `null`).
  - `media.gallery`: Array of screenshots. Each item can be a simple string (`"/images/projects/screen-1.png"`) or an object:
    ```javascript
    {
        "type": "image",
        "src": "/images/projects/screen-1.png",
        "caption": "Dashboard Overview",
        "description": "Optional short caption shown in the lightbox"
    }
    ```
- **Asset Folder:** `public/images/projects/` (or `public/images/`)
- **Important Behavior:**
  - If `media.cover` is set AND also listed in `media.gallery`, the detail page automatically skips repeating the cover image in the Screenshots Gallery grid so the same image is **never shown twice**, while keeping it in the full Lightbox viewer.
  - If `media.cover` is `null` and `media.gallery` is `[]`, the project card displays a clean typography-based grid cover (no broken image icon).

### 2.3 Project Demonstration Videos
- **File:** `src/data/portfolioData.js` → inside a project's `media.videos` array (for local MP4 files) OR `links.video` (for YouTube/external video URLs).
- **Local MP4 Format (`media.videos`):**
  ```javascript
  "videos": [
      {
          "src": "/images/projects/my-demo.mp4",
          "poster": "/images/projects/my-cover.png", // Optional thumbnail (or null)
          "caption": "Interactive Walkthrough",
          "description": "Optional short description"   // Optional (or null)
      }
  ]
  ```
- **Asset Folder:** `public/images/projects/` (`.mp4` or `.webm`)
- **Null / Empty Behavior:** If `media.videos` is `[]`, no video player renders.

### 2.4 GitHub Repository Links
- **File:** `src/data/portfolioData.js` → inside a project's `links.github`
- **Behavior:**
  - When set to `"https://github.com/sana-javed-04/repo-name"`, a **Source Code** button appears on the project card and detail page.
  - When set to `null`, no GitHub button is shown.
  - Note: Any public non-fork GitHub repo under `sana-javed-04` that is **not** listed in `projects` and **not** in `githubDiscovery.hiddenRepos` is automatically shown in the **"Additional GitHub Repositories"** section at the bottom of `/projects`.

### 2.5 Live Website Links
- **File:** `src/data/portfolioData.js` → inside a project's `links.live` (also supports `links.docs` for a Documentation link)
- **Behavior:**
  - When set to `"https://your-site.vercel.app"`, a **Live Demo** button appears on the project card and detail page.
  - When set to `null`, no Live Demo button is rendered.

### 2.6 Project Technology Icons & Stack Tags
- **Important Fact (Verified in Code):**
  - `ProjectCard.jsx` and `ProjectDetailPage.jsx` display each project's `techStack` array as **text pills** (e.g., `["React 19", "TypeScript", "Supabase"]`). They do **not** render per-project icon components.
  - The **Hero "VERIFIED STACK"** icon strip on the homepage is defined inside `src/components/Hero.jsx` using `react-icons` (`FaReact`, `SiTypescript`, `SiPostgresql`, `SiSupabase`, etc.). Changing icons in that Hero strip requires editing `src/components/Hero.jsx`.
- **Where Icons ARE Data-Driven (`Skills` and `Services`):**
  - **Skills (`src/components/Skills.jsx` `iconMap`):** Supported `icon` string values are:
    `"html5"`, `"server"`, `"cloud"`, `"seo"`, `"git"`, `"mobile"`, `"wordpress"`, `"layer"` (any unknown key falls back to `"layer"`).
  - **Services (`src/components/ServiceCard.jsx` `icons`):** Supported `icon` string values are:
    `"code"`, `"wordpress"`, `"palette"`, `"server"`, `"bolt"`, `"mobile"`, `"cloud"`.
  - To add a brand-new icon name beyond those lists, you must import the icon in `Skills.jsx` or `ServiceCard.jsx`.

### 2.7 Project Categories and Filters
- **File:** `src/data/portfolioData.js` → `category` field on each project.
- **Standard Categories (`src/utils/projectHelpers.js`):**
  `"Full-Stack"`, `"Frontend"`, `"Backend"`, `"Mobile Apps"`, `"WordPress"`, `"Academic"`
- **Behavior:**
  - Filter tabs on `/projects` are generated **automatically** from the categories of your existing projects.
  - Empty categories are automatically hidden. (For example, if 0 projects have `"WordPress"`, the `"WordPress"` pill disappears automatically.)

### 2.8 Certificates
- **File:** `src/data/portfolioData.js` → `certificates: [ ... ]`
- **All Supported Fields:**
  - **Required:** `id` (unique number), `image` (path in `/images/certificates/...`)
  - **Optional:** `title`, `issuer`, `issueDate`, `credentialUrl` (set any unused one to `null`)
- **Asset Folder:** `public/images/certificates/`
- **Behavior:** Adding/editing/deleting an entry automatically updates the Certificates section on `/about#certificates` and its click-to-zoom modal. If `credentialUrl` is `null`, the "Verify Credential" button is hidden.

### 2.9 Internships and Experience
- **File:** `src/data/portfolioData.js` → `internships: [ ... ]`
- **All Supported Fields:**
  - **Required:** `id`, `company`, `role`
  - **Optional:** `employmentType`, `workType` (`"Remote"`, `"On-site"`, `"Hybrid"`), `startDate`, `endDate`, `duration`, `certificateIssueDate`, `description`, `responsibilities` (array of strings), `skills` (array of strings), `certificateImage` (path or `null`), `offerLetter` (path or `null`)
- **Behavior:** Automatically updates `/about#experience`. If `certificateImage` or `offerLetter` is `null`, those buttons are hidden.

### 2.10 Skills
- **File:** `src/data/portfolioData.js` → `skills: [ ... ]`
- **All Supported Fields:** `id`, `icon` (see Section 2.6), `title`, `desc`, `percent` (0–100, defaults to 85 if omitted), `level` (optional badge e.g. `"Advanced"`)
- **Behavior:** Automatically updates `/about#skills`.

### 2.11 Services
- **File:** `src/data/portfolioData.js` → `services: [ ... ]`
- **All Supported Fields:** `id`, `icon` (see Section 2.6), `title`, `description`
- **Behavior:** Automatically updates `/services`. Every service card automatically generates its own **"Discuss This Service"** WhatsApp link using `service.title` and `contact.whatsappUrl`.

### 2.12 Profile Information
- **File:** `src/data/portfolioData.js` → `profile` and `about`
- **Fields:**
  - `profile`: `name`, `title`, `headline`, `location`, `email`, `phone`, `whatsappUrl`, `avatar` (`"/images/hero.webp"`), `cvUrl` (`"/images/Sana-Javed-CV.pdf"`), `about`
  - `about`: `heading`, `bioParagraphs` (array), `tags` (array), `details` (`name`, `location`, `languages`, `degree`, `role`, `focus`), `education` (array of `{ id, degree, institution, level, status, description }`)

### 2.13 WhatsApp Number and Contact Information
- **File:** `src/data/portfolioData.js` → `contact` and `profile`
- **Fields to Update Together:**
  - `phone`: Display format, e.g. `"03257790143"` (shown on `/contact`)
  - `whatsappUrl`: Full WhatsApp link without `+`, spaces, or dashes, e.g. `"https://wa.me/923257790143"` (used by Header WhatsApp button, Homepage CTA, About CTA, Services page & all Service Cards, and Footer CTA)
  - `email`: `"sanajaved0411@gmail.com"` (also configure `EMAIL_USER`, `EMAIL_PASS`, `CONTACT_RECEIVER` in Vercel Environment Variables for the `/contact` email form)
  - `location` and `social` (`github`, `linkedin`, `fiverr`)

---

## 3. Project Media — Every Combination Explained

Every project uses `media` and `links` inside `src/data/portfolioData.js`:

| Combination | How to Configure |
| :--- | :--- |
| **One cover image only** | `media: { cover: "/images/projects/app.png", gallery: [], videos: [] }` |
| **Multiple screenshots** | `media: { cover: "/images/projects/s1.png", gallery: ["/images/projects/s1.png", "/images/projects/s2.png"], videos: [] }` |
| **Local MP4 video only** | `media: { cover: null, gallery: [], videos: [{ src: "/images/projects/demo.mp4", poster: null, caption: "Demo" }] }` |
| **Images + local MP4 video** | Set `cover` + `gallery` + `videos` together (both Sections render cleanly on `/projects/:slug`). |
| **YouTube / external video link** | Put the URL in `links.video: "https://youtube.com/watch?v=..."` (renders a **Watch Demo** button). Note: `media.videos` is for local `.mp4`/`.webm` files. |
| **GitHub link only** | `links: { github: "https://github.com/...", live: null, video: null, docs: null }` |
| **Live link only** | `links: { github: null, live: "https://...", video: null, docs: null }` |
| **Both GitHub & Live links** | `links: { github: "https://github.com/...", live: "https://...", video: null, docs: null }` |
| **No external links** | `links: { github: null, live: null, video: null, docs: null }` (renders zero link buttons) |
| **No media at all** | `media: { cover: null, gallery: [], videos: [] }` (renders a typography card & text-only case study) |

---

## 4. Asset Management (Exact Folders & Paths)

Store all static files inside `public/images/` (or `public/screenshots/`):

| Asset Type | Save File Inside Folder | Path Format in `portfolioData.js` |
| :--- | :--- | :--- |
| **Project Thumbnails & Screenshots** | `public/images/projects/` | `"/images/projects/my-image.png"` |
| **Project Videos (`.mp4` / `.webm`)** | `public/images/projects/` | `"/images/projects/my-demo.mp4"` |
| **Certificate Images** | `public/images/certificates/` | `"/images/certificates/certificates-13.png"` |
| **Profile Avatar** | `public/images/` | `"/images/hero.webp"` |
| **Resume PDF** | `public/images/` | `"/images/Sana-Javed-CV.pdf"` |

> **Rule:** Never include `public` in the path inside `portfolioData.js`. Always start with `/images/...`.

---

## 5. Automatic vs. Manual Changes

| Item | Automatic from `portfolioData.js`? | Notes / Extra Action Required |
| :--- | :--- | :--- |
| **Projects Grid & Detail Pages** | **Yes (Automatic)** | Adding/editing/deleting in `projects` updates `/projects` and `/projects/:slug` immediately. |
| **Project Count (Homepage & Catalog)** | **Yes (Automatic)** | Computed dynamically from `projects.length`. |
| **Homepage Featured Projects** | **Yes (Automatic)** | Homepage automatically shows the first 4 projects with `"featured": true`. |
| **Project Filter Tabs** | **Yes (Automatic)** | Categories with 0 projects are hidden automatically. |
| **Certificates (`/about#certificates`)** | **Yes (Automatic)** | Grid and zoom modal update automatically from `certificates`. |
| **Experience (`/about#experience`)** | **Yes (Automatic)** | Cards and credential links update automatically from `internships`. |
| **Skills (`/about#skills`)** | **Yes (Automatic)** | Cards and progress bars update automatically from `skills`. |
| **Services (`/services`) & WhatsApp Buttons** | **Yes (Automatic)** | Cards and per-service WhatsApp links update automatically from `services` + `contact.whatsappUrl`. |
| **SEO Sitemap (`public/sitemap.xml`)** | **Manual** | Add/remove `<url>` blocks in `public/sitemap.xml` when adding/removing projects. |
| **Top Navbar Links (`Navbar.jsx`)** | **Manual (Code Edit)** | Top-level menu items (`Home`, `About`, `Services`, `Projects`, `Contact`) are defined in `src/components/Navbar.jsx`. |
| **Hero Tech Icon Strip (`Hero.jsx`)** | **Manual (Code Edit)** | The icon strip in `Hero.jsx` uses React icon imports and must be edited in `src/components/Hero.jsx`. |

---

## 6. Copy-Paste Templates

### A. New Curated Project (Basic / GitHub Only)
```javascript
{
    "id": 21,
    "slug": "my-new-project",
    "title": "My New Project",
    "category": "Frontend",
    "projectType": "Personal Project",
    "technology": "React & TypeScript",
    "shortDescription": "Concise 1-2 sentence summary of what the project does.",
    "fullDescription": "Detailed overview shown on the project case study page.",
    "features": [
        "Key implemented feature 1",
        "Key implemented feature 2"
    ],
    "techStack": ["React 19", "TypeScript", "CSS3"],
    "frontendArchitecture": "Brief summary of the frontend structure.",
    "links": {
        "github": "https://github.com/sana-javed-04/my-new-project",
        "live": null,
        "video": null,
        "docs": null
    },
    "media": {
        "cover": null,
        "gallery": [],
        "videos": []
    },
    "status": "Completed",
    "featured": false
}
```

### B. Project with Multiple Screenshots and a Video
```javascript
{
    "id": 22,
    "slug": "multi-media-app",
    "title": "Multi-Media Web App",
    "category": "Full-Stack",
    "projectType": "Personal Project",
    "technology": "React & Node.js",
    "shortDescription": "Full-stack app with dashboard views and walkthrough video.",
    "fullDescription": "Full overview of architecture and features.",
    "features": ["Feature 1", "Feature 2"],
    "techStack": ["React 19", "Node.js", "Express.js"],
    "links": {
        "github": "https://github.com/sana-javed-04/multi-media-app",
        "live": "https://multi-media-app.vercel.app",
        "video": null,
        "docs": null
    },
    "media": {
        "cover": "/images/projects/app-hero.png",
        "gallery": [
            { "type": "image", "src": "/images/projects/app-hero.png", "caption": "Main Dashboard" },
            { "type": "image", "src": "/images/projects/app-settings.png", "caption": "Settings View" }
        ],
        "videos": [
            { "src": "/images/projects/app-demo.mp4", "poster": "/images/projects/app-hero.png", "caption": "Live Demo" }
        ]
    },
    "status": "Completed",
    "featured": true
}
```

### C. Project with Only a Live Demo Link
```javascript
"links": {
    "github": null,
    "live": "https://my-live-site.vercel.app",
    "video": null,
    "docs": null
}
```

### D. New Certificate (`certificates` array)
```javascript
{
    "id": 13,
    "title": "Certificate Name",
    "issuer": "Issuing Organization",
    "issueDate": "December 2026",
    "image": "/images/certificates/certificates-13.png",
    "credentialUrl": null
}
```

### E. New Internship (`internships` array)
```javascript
{
    "id": 3,
    "company": "Company Name",
    "role": "Web Developer Intern",
    "employmentType": "Internship",
    "workType": "Remote",
    "startDate": "January 2027",
    "endDate": "March 2027",
    "duration": "January 2027 – March 2027",
    "certificateIssueDate": null,
    "description": "Summary of responsibilities and work delivered.",
    "responsibilities": [
        "Built responsive UI components",
        "Integrated REST API endpoints"
    ],
    "skills": ["React.js", "JavaScript", "CSS3"],
    "certificateImage": null,
    "offerLetter": null
}
```

### F. New Service (`services` array)
```javascript
{
    "id": 7,
    "icon": "code",
    "title": "Custom Web Development",
    "description": "Building responsive, accessible web applications tailored to your requirements."
}
```

---

## Quick Where-To-Go Cheat Sheet

- **Add, edit, or delete Projects / Certificates / Internships / Skills / Services / Profile / WhatsApp:**  
  Open `src/data/portfolioData.js`.
- **Add images, screenshots, videos, certificates, or your CV PDF:**  
  Save them in `public/images/projects/`, `public/images/certificates/`, or `public/images/`.
- **Hide an auto-discovered GitHub repo:**  
  Add its repo name to `githubDiscovery.hiddenRepos` in `src/data/portfolioData.js`.
- **Update search engine project URLs:**  
  Edit `public/sitemap.xml`.
- **Verify everything before pushing to GitHub:**  
  Run `npm run build` and `npx eslint src` in the terminal.
