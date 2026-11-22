# 📘 Sana Javed Developer Portfolio — Content Management Guide

Welcome to your portfolio content guide! This document explains step-by-step how to manage, add, and update your projects, internships, certificates, and skills **without writing complex code or modifying React components**.

---

## 🌟 The Single Source of Truth

All the content of your portfolio lives in **one central file**:

```text
src/data/portfolioData.js
```

Whenever you want to add or edit something:
1. Open `src/data/portfolioData.js`.
2. Add or update the data object.
3. Save the file.
4. Run `npm run build` to verify, then commit to GitHub.

You **never need to modify** any React components (`ProjectCard.jsx`, `ProjectsPage.jsx`, `ExperienceCard.jsx`, `Certificates.jsx`, etc.) for ordinary content updates!

---

## 📁 Where to Put Images, Videos, and PDFs

All static media files are served from the `public/` directory:

```text
portfolio-v4-react/
└── public/
    └── images/
        ├── projects/             <-- Put all project screenshots & demo videos here
        ├── certificates/         <-- Put certificate images (.png, .jpg, .webp) here
        ├── hero.webp             <-- Your avatar / hero photo
        └── Sana-Javed-CV.pdf     <-- Your downloadable resume
```

> **Important Rule for Paths:** In `portfolioData.js`, always refer to files starting with `/images/...`.
>
> * Example: A file saved at `public/images/projects/my-app.png` is referenced as:
>   `"/images/projects/my-app.png"`

---

## 1. How to Add a New Project

Open `src/data/portfolioData.js`, scroll to `projects: [ ... ]`, and add a new object to the array:

```javascript
{
    id: 21,                                       // Next unique number
    slug: "modern-ecommerce-app",                 // Unique URL slug: /projects/modern-ecommerce-app
    title: "Modern E-Commerce Store",
    category: "Web Development",                  // Options: "Web Development", "UI/UX Design", "Mobile Apps", "Backend & Database", "Python & C++", "WordPress"
    projectType: "Personal Project",              // Options: "Personal Project", "Internship Project", "Academic Project", "Client Project"
    technology: "React.js",                       // Primary technology tag
    shortDescription: "Full-stack e-commerce store with cart, checkout, and Stripe integration.",
    fullDescription: "A modern, responsive e-commerce web platform engineered using React 19, Supabase database, and Stripe API. Features user authentication, dynamic product catalog, inventory tracking, persistent shopping cart, and secure card payment processing.",
    description: "Full-stack e-commerce store with cart, checkout, and Stripe integration.", // Alias for backward compatibility
    details: "A modern, responsive e-commerce web platform engineered using React 19, Supabase database, and Stripe API.", // Alias for backward compatibility
    features: [
        "Product catalog with price and category filtering",
        "Persistent cart stored in local storage and Supabase",
        "Stripe checkout flow with instant receipt delivery",
        "Admin portal for product management and order tracking"
    ],
    techStack: ["React.js", "Node.js", "Supabase", "Stripe API", "Tailwind CSS"],
    frontend: "React.js, Tailwind CSS",
    backend: "Node.js, Express REST API",
    database: "Supabase (PostgreSQL)",
    dataset: "Product inventory tables and user orders schema",
    githubUrl: "https://github.com/sana-javed-04/ecommerce-store",  // Or null if private/local
    github: "https://github.com/sana-javed-04/ecommerce-store",     // Alias for backward compatibility
    liveUrl: "https://my-store.vercel.app",                        // Or null if not deployed
    demo: "https://my-store.vercel.app",                           // Alias for backward compatibility
    demoVideo: null,                                               // Or "/images/projects/demo.mp4"
    video: null,                                                   // Alias for backward compatibility
    thumbnail: "/images/projects/my-store.png",                    // Main card cover image (or null)
    cardImage: "/images/projects/my-store.png",                    // Alias for backward compatibility
    modalImage: "/images/projects/my-store.png",                   // Cover on details page
    gallery: [                                                     // Additional screenshots (or empty array [])
        "/images/projects/my-store.png",
        "/images/projects/my-store-cart.png"
    ],
    images: [                                                      // Alias for backward compatibility
        "/images/projects/my-store.png"
    ],
    status: "Completed",                                           // "Completed" or "In Progress"
    featured: true                                                 // Set true to showcase on homepage (top 3)
}
```

---

## 2. How to Add Project Screenshots

1. Save your screenshot image file (PNG, JPG, or WEBP) into:
   ```text
   public/images/projects/my-screenshot.png
   ```
2. In your project object in `src/data/portfolioData.js`:
   * Set `thumbnail: "/images/projects/my-screenshot.png"`
   * Set `cardImage: "/images/projects/my-screenshot.png"`
   * Add any extra gallery screenshots to `gallery`:
     ```javascript
     gallery: [
         "/images/projects/my-screenshot.png",
         "/images/projects/my-screenshot-2.png"
     ]
     ```

---

## 3. How to Add a Project Video

1. Save your video file (`.mp4` recommended) into:
   ```text
   public/images/projects/my-demo.mp4
   ```
2. In your project object:
   ```javascript
   demoVideo: "/images/projects/my-demo.mp4",
   video: "/images/projects/my-demo.mp4"
   ```
3. If no video exists, simply set both to `null`:
   ```javascript
   demoVideo: null,
   video: null
   ```

---

## 4. How to Add a Vercel Live URL

When you deploy your project to Vercel, Netlify, or GitHub Pages:

1. Copy the deployed URL (e.g., `https://my-project.vercel.app`).
2. Update the project object in `src/data/portfolioData.js`:
   ```javascript
   liveUrl: "https://my-project.vercel.app",
   demo: "https://my-project.vercel.app"
   ```
3. **If the project is NOT deployed**, set both to `null`:
   ```javascript
   liveUrl: null,
   demo: null
   ```
   > The portfolio will automatically hide the "Live Demo" button. It will **never** display broken or placeholder links!

---

## 5. How to Add a GitHub Repository

1. Copy your GitHub repository URL:
   ```javascript
   githubUrl: "https://github.com/sana-javed-04/my-new-repo",
   github: "https://github.com/sana-javed-04/my-new-repo"
   ```
2. **If the project is private, local, or client-owned**, set both to `null`:
   ```javascript
   githubUrl: null,
   github: null
   ```
   > The portfolio will automatically hide the GitHub button, keeping your portfolio honest and professional.

---

## 6. How to Add an Internship Experience

Open `src/data/portfolioData.js`, locate `internships: [ ... ]`, and add a new entry:

```javascript
{
    id: 3,
    company: "Example Tech Corp",
    role: "Frontend Engineer Intern",
    employmentType: "Internship",
    workType: "Remote",                                   // "Remote", "On-site", or "Hybrid"
    startDate: "January 2027",
    endDate: "March 2027",
    duration: "January 2027 – March 2027",
    certificateIssueDate: "March 15, 2027",               // Or null if not yet issued
    description: "Worked with the engineering team to build accessible component libraries and improve core web performance.",
    responsibilities: [
        "Developed reusable React components following atomic design principles.",
        "Collaborated with backend engineers to integrate GraphQL and REST APIs.",
        "Wrote unit and integration tests with Vitest."
    ],
    skills: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    certificateImage: "/images/certificates/example-cert.png",  // Or null if certificate not issued
    offerLetter: "/images/example-offer-letter.pdf"             // Or null if document not added
}
```

### Important Internship Notes:
* **For The Sky Gen:** When you receive your certificate image, save it to `public/images/certificates/the-sky-gen-cert.png` and set `certificateImage: "/images/certificates/the-sky-gen-cert.png"`.
* **For Codiora House:** Keep `certificateImage: null`. When you want to attach your offer letter, save it to `public/images/codiora-offer-letter.pdf` and set `offerLetter: "/images/codiora-offer-letter.pdf"`.

---

## 7. How to Add a Certificate

Open `src/data/portfolioData.js`, locate `certificates: [ ... ]`, and add:

```javascript
{
    id: 13,
    title: "Meta Frontend Developer Professional Certificate",
    issuer: "Coursera / Meta",
    issueDate: "December 2026",
    image: "/images/certificates/meta-frontend-cert.png",  // Save image in public/images/certificates/
    credentialUrl: "https://www.coursera.org/verify/YOUR_ID" // Verification link or null
}
```

---

## 8. Summary of Optional Fields

Every single field below is optional. You never have to worry about broken cards or crashes if a field is omitted:

| Field | What to pass if not available | What happens in UI |
| :--- | :--- | :--- |
| `thumbnail` / `cardImage` | `null` | Displays a stylish branded category gradient tile with icon |
| `demoVideo` / `video` | `null` | Video section is hidden |
| `gallery` | `[]` (empty array) | Gallery grid is hidden |
| `liveUrl` | `null` | "Live Demo" button is hidden |
| `githubUrl` | `null` | "GitHub" button is hidden |
| `backend` | `null` | Backend info row is hidden |
| `database` | `null` | Database info row is hidden |
| `dataset` | `null` | Dataset info row is hidden |
| `certificateImage` | `null` | Certificate link is hidden |
| `offerLetter` | `null` | Offer letter link is hidden |

---

## 9. Which Files NEVER Need Editing for Content Updates

For normal portfolio additions (new projects, internships, certificates, resume, bio), **do NOT edit**:
* ❌ `src/components/*` (`ProjectCard.jsx`, `ExperienceCard.jsx`, `Certificates.jsx`, etc.)
* ❌ `src/pages/*` (`HomePage.jsx`, `ProjectsPage.jsx`, `ProjectDetailPage.jsx`, etc.)
* ❌ `src/styles/global.css`
* ❌ `src/App.jsx` and `src/main.jsx`
* ❌ `server/*` (Express contact backend)

**ONLY edit:**
* ✅ `src/data/portfolioData.js` (Your data)
* ✅ `public/images/...` (Your media assets)

---

## 10. Verification Commands

After making content updates in `src/data/portfolioData.js`, run these two commands in your terminal to ensure everything is error-free:

```bash
# 1. Verify production build
npm run build

# 2. Verify code quality
npx eslint src
```

Both should complete with zero errors!
