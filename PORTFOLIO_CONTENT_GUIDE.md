# Developer Portfolio — Content Management & Architecture Guide

This guide documents how to manage, update, and expand your portfolio inside `src/data/portfolioData.js` without editing React components, stylesheets, or routing configuration.

---

## 1. Architecture Overview (Single Source of Truth)

All portfolio content and discovery rules live in:

```text
src/data/portfolioData.js
```

Supporting layers automatically adapt to your data:
- **Media & Link Normalizers:** `src/utils/projectHelpers.js`
- **GitHub Auto-Discovery:** `src/services/githubDiscovery.js`
- **UI Components:** `ProjectCard.jsx`, `ProjectsPage.jsx`, `ProjectDetailPage.jsx`, `MediaLightbox.jsx`, `AdaptiveImage.jsx`

> **Zero Component Rewrites Required:** Adding projects, certificates, internships, skills, or hiding GitHub repositories only requires editing `src/data/portfolioData.js` and adding files to `public/images/`.

---

## 2. Automatic GitHub Repository Discovery

Your portfolio automatically fetches public repositories from `@sana-javed-04` using GitHub's public REST API (`https://api.github.com/users/sana-javed-04/repos?sort=updated&per_page=100`).

### How Separation & Priority Works
1. **Manually Curated Projects (`portfolioData.projects`):** Always take strict priority. If a project in `portfolioData.projects` has a matching `links.github` URL, it appears in the main curated catalog with your editorial copy, screenshots, and case study—and is excluded from the secondary GitHub feed.
2. **Automatically Discovered Repositories:** Public non-fork repositories on GitHub that are *not* curated yet and *not* hidden appear in the dedicated **"Additional GitHub Repositories"** section at the bottom of `/projects`. They are honestly labeled `"GitHub Repository"` and display only verified GitHub metadata (name, description, language, topics, last updated, repository URL, and homepage URL if present).
3. **Hidden or Excluded Repositories (`githubDiscovery`):** Forks are excluded by default (`excludeForks: true`), and any repository in `hiddenRepos` or matching `excludedKeywords` is hidden completely.

### GitHub Discovery Configuration (`src/data/portfolioData.js`)

```javascript
"githubDiscovery": {
    "username": "sana-javed-04",
    "enabled": true,
    "excludeForks": true,
    "cacheDurationMinutes": 30,
    "hiddenRepos": [
        "my_portfolio"
    ],
    "excludedKeywords": [
        "test",
        "sandbox",
        "scratch",
        "playground"
    ],
    "repoOverrides": {
        "tsg-webdev-p01-sanajaved": {
            "title": "The Sky Gen — Internship Portfolio v1",
            "category": "Frontend",
            "projectType": "Internship Project",
            "status": "Synced from GitHub"
        }
    }
}
```

### Common GitHub Discovery Tasks
- **How to hide a repository:** Add its exact GitHub repo name (e.g. `"my-experiment"`) to `githubDiscovery.hiddenRepos`.
- **How to rename or enrich a discovered repo without building a full case study:** Add an entry under `githubDiscovery.repoOverrides["your-repo-name"]`.
- **How to promote a discovered repo into a full curated project:** Add a complete object inside `portfolioData.projects` with `links.github` pointing to that repo. It automatically moves into the main curated catalog and disappears from the secondary feed.

---

## 3. Flexible Project Media System

Every project supports **any combination of media** inside `media: { cover, gallery, videos }`:

| Scenario | How to Configure `media` | UI Result |
| :--- | :--- | :--- |
| **No image or video** | `cover: null, gallery: [], videos: []` | Displays a clean, typography-based editorial card; hides hero/gallery sections on detail page. |
| **One cover image** | `cover: "/images/projects/app.png", gallery: [], videos: []` | Displays cover on card and hero showcase (clickable lightbox). |
| **No cover, gallery only** | `cover: null, gallery: ["/images/projects/s1.png", ...], videos: []` | Card uses the first gallery image as preview; detail page displays all screenshots in lightbox grid. |
| **One or multiple videos (no images)** | `cover: null, gallery: [], videos: [{ src: "/images/projects/demo.mp4", caption: "..." }]` | Card renders a Video Demo typography badge; detail page embeds responsive HTML5 `<video>` controls. |
| **Images + Videos together** | Populate `cover`, `gallery`, and `videos` | Card shows media count chips (`3 Screens · Video`); detail page renders lightbox gallery and dedicated video player section. |

### Supported Gallery & Video Item Formats
You can pass either a simple file path string OR a rich object with metadata:

```javascript
"media": {
    "cover": "/images/autolux.png",
    "gallery": [
        {
            "type": "image",
            "src": "/images/autolux.png",
            "caption": "Hero & Filter Bar",
            "description": "Responsive desktop hero with inventory filters" // optional
        },
        {
            "type": "image",
            "src": "/images/Car Dealing.png",
            "caption": "Full-Page Scroll Capture"
        }
    ],
    "videos": [
        {
            "src": "/images/Car Dealing V.mp4",
            "poster": "/images/autolux.png", // optional thumbnail
            "caption": "Interactive Walkthrough Demo",
            "description": "Recording showing category filters and booking flow" // optional
        }
    ]
}
```

### Media Folders & Proportions
- Store project screenshots and videos inside `public/images/projects/` (or `public/screenshots/`).
- Supported formats: `.png`, `.webp`, `.jpg`, `.svg`, `.mp4`, `.webm`.
- Image paths in `portfolioData.js` start with `/images/...` (omit `public/`).
- **Zero Forced Cropping:** Standard screenshots and portrait mobile screens preserve their original proportions cleanly via `AdaptiveImage`. Ultra-tall full-page website captures anchor cleanly to the top hero on cards and become scrollable full-page views inside the keyboard-accessible `MediaLightbox`.

---

## 4. Optional Project Links

Use the `links` object inside any project. Every property is optional—set missing URLs to `null`:

```javascript
"links": {
    "github": "https://github.com/sana-javed-04/my-project", // Renders "Source Code"
    "live": "https://my-project.vercel.app",                 // Renders "Live Demo"
    "video": null,                                           // Renders "Watch Demo" (external URL)
    "docs": null                                             // Renders "Documentation"
}
```

- **GitHub only:** Only the `Source Code` button renders.
- **Live Demo only:** Only the `Live Demo` button renders.
- **No links:** No link buttons render—zero empty or disabled controls.

---

## 5. How to Add a Manually Curated Project

Add a new object to `portfolioData.projects` in `src/data/portfolioData.js`.

### Copy-Paste Curated Project Template

```javascript
{
    "id": 104,
    "slug": "my-new-project",
    "title": "Project Display Title",
    "category": "Full-Stack",                // Main filter categories: "Full-Stack", "Frontend", "Backend", "Mobile Apps", "WordPress", "Academic"
    "projectType": "Personal Project",       // e.g. "Personal Project", "Internship Project", "Academic Project", "Client Project", "Full-Stack Web App"
    "technology": "React & Node.js",
    "shortDescription": "Concise 1-2 sentence summary shown on catalog cards.",
    "fullDescription": "Detailed engineering overview displayed on the case study page.",
    "problemStatement": null,                // Optional: hides section if null
    "solution": null,                        // Optional: hides section if null
    "features": [
        "Verified implemented feature 1",
        "Verified implemented feature 2"
    ],
    "techStack": [
        "React 19",
        "TypeScript",
        "Node.js"
    ],
    "frontendArchitecture": "Component structure and styling overview.",
    "backendArchitecture": null,             // Optional: hides Backend row in sidebar if null
    "databaseIntegration": null,             // Optional: hides Database row in sidebar if null
    "apiFunctionality": null,                // Optional: hides API row in sidebar if null
    "developmentChallenges": null,           // Optional: hides Challenges section if null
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
    "status": "Completed",                   // e.g. "Completed", "Completed MVP", "Academic Prototype"
    "featured": false                        // Set true to feature in the Homepage top spotlight (top 4 featured items)
}
```

### Featuring a Project on the Homepage
`HomePage.jsx` automatically selects the first 4 projects in `portfolioData.projects` that have `"featured": true`. Set `"featured": true` on any project and move it near the top of the `projects` array to spotlight it on the home page—no edits to `HomePage.jsx` needed.

---

## 6. How to Add Certificates, Internships, Skills & Services

### Certificate (`portfolioData.certificates`)
Save image in `public/images/certificates/`:

```javascript
{
    "id": 13,
    "title": "Certificate Title",
    "issuer": "Issuing Organization",
    "issueDate": "December 2026",
    "image": "/images/certificates/certificates-13.png",
    "credentialUrl": null
}
```

### Internship / Experience (`portfolioData.internships`)

```javascript
{
    "id": 3,
    "company": "Company Name",
    "role": "Developer Role Title",
    "employmentType": "Internship",
    "workType": "Remote",
    "startDate": "January 2027",
    "endDate": "March 2027",
    "duration": "January 2027 – March 2027",
    "certificateIssueDate": null,
    "description": "Concise summary of engineering work performed.",
    "responsibilities": [
        "Key deliverable or responsibility 1",
        "Key deliverable or responsibility 2"
    ],
    "skills": ["React.js", "JavaScript", "REST APIs"],
    "certificateImage": null,
    "offerLetter": null
}
```

### Skill (`portfolioData.skills`)

```javascript
{
    "id": 7,
    "icon": "server", // Supported: "html5", "server", "cloud", "seo", "git", "mobile", "wordpress", "layer"
    "title": "Skill Category Title",
    "desc": "Technologies and capabilities summary",
    "percent": 85,
    "level": "Advanced"
}
```

### Service (`portfolioData.services`)

```javascript
{
    "id": 7,
    "icon": "code", // Supported: "code", "wordpress", "palette", "server", "bolt", "mobile", "cloud"
    "title": "Service Title",
    "description": "Clear engineering service description."
}
```

---

## 7. Locations That Update Automatically vs. Manually

### Automatically Updated
- `/projects` catalog grid, search index, and dynamic category filter pills (empty categories are automatically hidden).
- `/projects/:slug` dynamic detail pages, lightbox gallery, conditional technical sections, and action buttons.
- `/projects` **Additional GitHub Repositories** live sync section.
- `/certificates`, `/experience`, `Skills`, `Services`, and Homepage total project count (`View All 23+ Projects`).

### Optional Manual Updates
1. **`heroStats.completedProjects` (`src/data/portfolioData.js`):** Update milestone badge text (e.g., `"25+"`) when crossing milestones.
2. **`public/sitemap.xml`:** Add a new `<url>` entry for search engine crawlers whenever adding a new curated `/projects/:slug`.

---

## 8. Maintenance & Verification Checklist

```text
[ ] 1. Save any real screenshots/videos in public/images/projects/ (or certificates in public/images/certificates/)
[ ] 2. Update src/data/portfolioData.js (projects, certificates, internships, skills, or githubDiscovery)
[ ] 3. Add <url> entry in public/sitemap.xml if you created a new curated project slug
[ ] 4. Verify locally:
       npm run build
       npx eslint src
[ ] 5. Review git diff, commit, and push to deploy to Vercel
```
