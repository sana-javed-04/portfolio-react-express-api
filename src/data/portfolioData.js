/**
 * Centralized Portfolio Data Store
 * Single Source of Truth for all portfolio content:
 * - Profile & Bio (Full-Stack Developer Repositioning)
 * - About Information & Education Details
 * - Hero Statistics
 * - Skills & Services
 * - Projects (Full-Stack, Web, Mobile Apps, Python, UI/UX, WordPress)
 * - Mini Projects
 * - Internships & Professional Experience
 * - Certificates
 * - Blogs, Testimonials, Contact & Social Links
 */

export const portfolioData = {
    "profile": {
        "name": "Sana Javed",
        "title": "Full-Stack Web Developer",
        "badge": "Full-Stack Web Developer • React & Node.js",
        "tagline": "Engineering Scalable Web Apps & Modern Digital Systems",
        "headline": "I'm Sana Javed, a Full-Stack Web Developer engineering modern web applications from responsive frontend interfaces to secure backend APIs and databases.",
        "location": "Punjab, Pakistan",
        "email": "sanajaved0411@gmail.com",
        "phone": "03257790143",
        "whatsappUrl": "https://wa.me/923257790143",
        "avatar": "/images/hero.webp",
        "cvUrl": "/images/Sana-Javed-CV.pdf",
        "about": "Full-Stack Web Developer building end-to-end applications with React.js, TypeScript, Node.js, Express.js, and PostgreSQL/Supabase. Passionate about clean architecture, reliable APIs, and responsive user interfaces."
    },
    "about": {
        "title": "About Me",
        "heading": "Engineering Complete Web Solutions from Database to Interface",
        "bioParagraphs": [
            "I am a Computer Science professional and Full-Stack Web Developer building end-to-end web applications. My work bridges clean, component-driven frontend interfaces with Node.js/Express APIs, Supabase/PostgreSQL databases, and modern deployment workflows.",
            "From structuring relational PostgreSQL schemas and RESTful APIs to crafting responsive React and Vanilla JavaScript user interfaces, I focus on shipping reliable, maintainable software."
        ],
        "tags": [
            "Full-Stack Architecture",
            "React & TypeScript",
            "Node.js & Express",
            "Supabase & PostgreSQL",
            "RESTful APIs",
            "UI/UX Systems"
        ],
        "details": {
            "name": "Sana Javed",
            "location": "Punjab, Pakistan",
            "languages": "Urdu / English",
            "degree": "BS Computer Science",
            "role": "Full-Stack Web Developer",
            "focus": "React, Node.js & PostgreSQL Web Apps"
        },
        "education": [
            {
                "id": 1,
                "degree": "Bachelor of Science in Computer Science (BSCS)",
                "institution": "University Degree Program • Pakistan",
                "level": "Undergraduate",
                "status": "In Progress",
                "description": "Focused on core computer science foundations including data structures, algorithms, object-oriented programming, database management, and modern web application engineering. Passionate about applying theoretical concepts to practical, real-world web applications."
            }
        ]
    },
    "heroStats": {
        "completedProjects": "20+",
        "verifiedInternships": 2,
        "certifications": 12,
        "githubRepos": 22,
        "codeQuality": "100%"
    },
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
    },
    "skills": [
        {
            "id": 1,
            "icon": "html5",
            "title": "Frontend Engineering",
            "desc": "React.js, JavaScript (ES6+), HTML5/CSS3, Vite, React Router, UI State Management",
            "percent": 94,
            "level": "Advanced"
        },
        {
            "id": 2,
            "icon": "server",
            "title": "Backend Development",
            "desc": "Node.js, Express.js, RESTful API Design, Route Controllers, Custom Middleware",
            "percent": 88,
            "level": "Advanced"
        },
        {
            "id": 3,
            "icon": "cloud",
            "title": "Database Systems",
            "desc": "Supabase, PostgreSQL, SQLAlchemy Modeling, Row-Level Security & Queries",
            "percent": 85,
            "level": "Advanced"
        },
        {
            "id": 4,
            "icon": "seo",
            "title": "API Security & Auth",
            "desc": "JWT Authentication, CORS Configuration, Rate Limiting, Input Sanitization (XSS)",
            "percent": 86,
            "level": "Advanced"
        },
        {
            "id": 5,
            "icon": "git",
            "title": "DevOps & Tooling",
            "desc": "Git, GitHub Workflows, Vercel Serverless Deployment, Postman API Testing",
            "percent": 88,
            "level": "Advanced"
        },
        {
            "id": 6,
            "icon": "mobile",
            "title": "UI/UX & Design Systems",
            "desc": "Responsive Mobile-First Architecture, Design Tokens, WCAG AA Accessibility",
            "percent": 92,
            "level": "Advanced"
        }
    ],
    "services": [
        {
            "id": 1,
            "icon": "code",
            "title": "Full-Stack Web Applications",
            "description": "Architecting end-to-end web applications with component-driven React & TypeScript frontends, Express/Node or FastAPI backends, and PostgreSQL/Supabase databases."
        },
        {
            "id": 2,
            "icon": "server",
            "title": "RESTful API Development",
            "description": "Designing secure, production-grade REST APIs featuring JWT authentication, route controllers, validation middleware, and structured error handling."
        },
        {
            "id": 3,
            "icon": "cloud",
            "title": "Database Modeling & Architecture",
            "description": "Structuring scalable PostgreSQL and Supabase database schemas, relationship indexing, query optimization, and data consistency safeguards."
        },
        {
            "id": 4,
            "icon": "palette",
            "title": "Modern Frontend Engineering",
            "description": "Crafting lightning-fast, responsive, and accessible user interfaces utilizing modern React, CSS design tokens, and modular state management."
        },
        {
            "id": 5,
            "icon": "bolt",
            "title": "E-Commerce Platforms & Cart Systems",
            "description": "Developing complete digital storefronts with product catalog filtering, interactive cart state drawers, and multi-step checkout workflows."
        },
        {
            "id": 6,
            "icon": "mobile",
            "title": "Performance, Security & Cloud Deployment",
            "description": "Hardening applications with rate limiting, XSS escaping, Core Web Vitals optimization, and continuous deployment on Vercel Serverless."
        }
    ],
    "projects": [
        {
            "id": 101,
            "slug": "shareshelf",
            "title": "ShareShelf — Hyper-Local Community Sharing Platform",
            "category": "Full-Stack",
            "projectType": "Academic Project (Final Year MVP)",
            "technology": "React & TypeScript",
            "shortDescription": "Privacy-preserving hyper-local platform for renting, donating, and selling second-hand items within local communities, featuring map proximity search and 4-digit PIN handovers.",
            "fullDescription": "ShareShelf is a privacy-preserving hyper-local community sharing platform engineered as a BSCS Final Year Project. Designed for residential areas and university campuses, it enables users to list, rent, donate, or sell second-hand items nearby, discover listings by geographic radius via OpenStreetMap, communicate through item-based private messaging without exposing phone numbers, and verify physical item handovers using a temporary 4-digit PIN.",
            "problemStatement": "Local communities and students frequently need short-term access to books, tools, or household items, yet existing marketplaces expose personal phone numbers and lack structured workflows for free donations, temporary lending, and verified physical handovers.",
            "solution": "ShareShelf introduces an item-centric local exchange system with 1 km coordinate grid masking, Haversine distance sorting, private in-app messaging threads, and bcrypt-hashed temporary 4-digit handover PIN verification, backed by an optional standalone Python FastAPI + PostgreSQL service.",
            "features": [
                "Supports renting, donating, and selling second-hand items with lifecycle state tracking",
                "Geospatial proximity discovery powered by Leaflet.js and OpenStreetMap (Haversine formula)",
                "Privacy-preserving location fuzzing to an approximate 1 km grid sector",
                "Private item-based messaging without exposing personal phone numbers or emails",
                "Secure physical handovers verified via temporary 4-digit bcrypt-hashed pickup PINs",
                "Dedicated admin moderation dashboard and Light/Dark/System theme sync"
            ],
            "techStack": [
                "React 19",
                "TypeScript",
                "TanStack Start",
                "TanStack Router",
                "TanStack Query",
                "Tailwind CSS v4",
                "Radix UI",
                "Leaflet.js",
                "Python FastAPI",
                "PostgreSQL"
            ],
            "frontendArchitecture": "React 19 & TypeScript application built with Vite and TanStack Start/Router/Query, Radix UI primitives, Tailwind CSS v4, Motion animations, Leaflet.js maps, and React Hook Form + Zod validation.",
            "backendArchitecture": "Dual architecture: includes a built-in client demo API layer for instant preview plus an optional standalone Python FastAPI REST backend with SQLAlchemy, Alembic migrations, and JWT authentication.",
            "databaseIntegration": "PostgreSQL relational schema via SQLAlchemy ORM & Alembic migrations storing users, listings, handover PIN hashes, messages, and moderation reports.",
            "apiFunctionality": "FastAPI REST endpoints for authentication, radius-filtered item listings, transaction state transitions, private messaging, and admin moderation.",
            "developmentChallenges": "Protecting user home privacy while enabling local proximity discovery was solved by coarsening exact GPS coordinates into 1 km grid sectors server-side and hashing temporary 4-digit pickup PINs with bcrypt.",
            "links": {
                "github": "https://github.com/sana-javed-04/shareshelf",
                "live": "https://shareshelf-ten.vercel.app",
                "video": null,
                "docs": null
            },
            "media": {
                "cover": null,
                "gallery": [],
                "videos": []
            },
            "status": "Completed MVP",
            "featured": true
        },
        {
            "id": 102,
            "slug": "hissaclub",
            "title": "HissaClub — Privacy-First Group Expense & Pool Platform",
            "category": "Full-Stack",
            "projectType": "Full-Stack Web App",
            "technology": "React & Supabase",
            "shortDescription": "Privacy-first group expense and milestone pooling web application allowing organizers to collect payments, verify slips behind a 4-digit PIN, and manage splits with zero contributor sign-up.",
            "fullDescription": "HissaClub streamlines collective group expense pooling for trips, hostel dues, events, and shared milestones. Organizers can launch a pool in under two minutes and share a single web link; contributors join directly without creating accounts, view JazzCash, EasyPaisa, SadaPay, or Bank IBAN details, submit payment proofs privately, and receive 1-click WhatsApp reminders.",
            "problemStatement": "Coordinating shared group pools via chat groups leads to lost payment screenshots, awkward public follow-ups, and reluctance from contributors forced to register accounts or install specialized finance apps.",
            "solution": "HissaClub provides frictionless no-signup contributor links paired with a 4-digit PIN-protected organizer console, private slip storage in Supabase, equal or open-amount split configurations, and bilingual English/Urdu onboarding.",
            "features": [
                "Zero sign-up required for contributors accessing a shared pool link",
                "Flexible equal per-person split or open-amount contribution modes",
                "Privacy-first receipt verification visible only to the pool organizer",
                "4-digit PIN-protected organizer dashboard for approvals and ledger audits",
                "Local payment support tailored for JazzCash, EasyPaisa, SadaPay, and Bank IBAN",
                "1-click WhatsApp payment reminders and English/Urdu bilingual guide"
            ],
            "techStack": [
                "React 19",
                "TypeScript",
                "TanStack Start",
                "TanStack Router",
                "TanStack Query",
                "Tailwind CSS",
                "Supabase",
                "PostgreSQL"
            ],
            "frontendArchitecture": "React & TypeScript interface powered by TanStack Start/Router, TanStack Query state synchronization, Radix UI, Tailwind CSS, and Zod form validation.",
            "backendArchitecture": "Managed serverless backend via Supabase PostgreSQL row-level rules and Supabase Storage buckets for private payment proof receipts.",
            "databaseIntegration": "Supabase PostgreSQL tables for Pools, Contributions, SplitRules, and PaymentProofs with instant query synchronization.",
            "apiFunctionality": "Supabase client queries and storage uploads supporting pool creation, contributor slip submission, PIN verification, and ledger audit exports.",
            "developmentChallenges": "Balancing zero-friction contributor access with organizer privacy was resolved by isolating payment proof receipts inside protected storage and gating organizer approvals behind a 4-digit PIN flow.",
            "links": {
                "github": "https://github.com/sana-javed-04/hissaclub",
                "live": "https://hissaclub.vercel.app",
                "video": null,
                "docs": null
            },
            "media": {
                "cover": null,
                "gallery": [],
                "videos": []
            },
            "status": "Completed",
            "featured": true
        },
        {
            "id": 103,
            "slug": "aura-atelier-fragrance-ecommerce",
            "aliases": [
                "scentsation-perfume-ecommerce"
            ],
            "title": "AURA ATELIER — Luxury Niche Fragrance E-Commerce",
            "category": "Frontend",
            "projectType": "Personal Project",
            "technology": "JavaScript & Vite",
            "shortDescription": "Luxury niche fragrance e-commerce web platform featuring olfactory scent pyramids, sliding cart & wishlist drawers, PIN-gated admin console, and direct WhatsApp checkout.",
            "fullDescription": "AURA ATELIER is a bespoke luxury fragrance e-commerce storefront engineered with semantic HTML5, Vanilla JavaScript (ES6+), modular CSS3, and Vite. Built for speed without heavy frameworks, it features persistent cart and wishlist drawers, dynamic product detail pages with Top/Heart/Base olfactory note breakdowns and 50ml/100ml price multipliers, a PIN-gated admin catalog console, and structured WhatsApp concierge order dispatch.",
            "problemStatement": "Standard e-commerce templates lack fragrance-specific sensory presentation such as scent note pyramids and volume pricing multipliers, while adding unnecessary bundle overhead for boutique storefronts.",
            "solution": "Engineered a modular zero-framework storefront bundled with Vite featuring LocalStorage/SessionStorage persistence, dynamic URL-driven fragrance pages, inline review moderation, and automated WhatsApp order formatting.",
            "features": [
                "Dynamic fragrance detail pages (product.html?id=...) with Top, Heart, and Base olfactory note timelines",
                "Volume multiplier switching (50ml / 100ml) with live price updates and multi-angle image switching",
                "Persistent sliding cart and wishlist drawers with live quantity controls and subtotals",
                "PIN-gated Admin Console (admin.html) for catalog CRUD, stock automation, and review moderation",
                "Direct WhatsApp concierge checkout generating structured multi-item order summaries",
                "Dual Dark/Light luxury theme switching with CSS custom properties"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript (ES6+)",
                "Vite",
                "LocalStorage"
            ],
            "frontendArchitecture": "Multi-page modular Vanilla JavaScript architecture (shop.js, product.js, admin.js) bundled with Vite and responsive CSS tokens across 320px mobile to desktop viewports.",
            "backendArchitecture": null,
            "databaseIntegration": "Client-side LocalStorage & SessionStorage persistence engine managing cart items, wishlist state, catalog inventory, and per-product customer reviews.",
            "apiFunctionality": "Automated WhatsApp click-to-chat deep link payload generation for instant concierge order routing.",
            "developmentChallenges": "Synchronizing live catalog inventory changes and review moderation from the Admin Console cleanly across shop and product detail views using LocalStorage event coordination.",
            "links": {
                "github": "https://github.com/sana-javed-04/perfume-website",
                "live": "https://perfume-website-ivory.vercel.app",
                "video": null,
                "docs": null
            },
            "media": {
                "cover": null,
                "gallery": [],
                "videos": []
            },
            "status": "Completed",
            "featured": true
        },
        {
            "id": 1,
            "slug": "autolux-car-dealership",
            "title": "AutoLux Car Dealership",
            "category": "Frontend",
            "projectType": "Personal Project",
            "technology": "JavaScript",
            "shortDescription": "Responsive car dealership website featuring vehicle catalog, booking UI, services, blog pages, and interactive filters.",
            "fullDescription": "AutoLux is a responsive car dealership web platform built with HTML5, CSS3, and Vanilla JavaScript. It delivers a vehicle browsing experience with category filtering, detailed vehicle showcase cards, test-drive booking UI, services pages, and full responsiveness across mobile and desktop devices.",
            "features": [
                "Vehicle showcase with interactive category filtering",
                "Test-drive and consultation booking UI",
                "Services and automotive blog presentation",
                "Mobile-first responsive layout with smooth transitions"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript"
            ],
            "frontendArchitecture": "Built with semantic HTML5, modular CSS3 stylesheets, and Vanilla JavaScript (ES6+).",
            "links": {
                "github": "https://github.com/sana-javed-04/car-dealership-website",
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/images/autolux.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/images/autolux.png",
                        "caption": "AutoLux Hero & Vehicle Filter Bar"
                    },
                    {
                        "type": "image",
                        "src": "/images/Car Dealing.png",
                        "caption": "Full-Page Dealership Showcase"
                    }
                ],
                "videos": [
                    {
                        "src": "/images/Car Dealing V.mp4",
                        "poster": "/images/autolux.png",
                        "caption": "AutoLux Interactive Walkthrough"
                    }
                ]
            },
            "status": "Completed",
            "featured": true
        },
        {
            "id": 2,
            "slug": "luxury-interior-studio",
            "title": "Luxury Interior Studio",
            "category": "Frontend",
            "projectType": "Personal Project",
            "technology": "JavaScript",
            "shortDescription": "Interior design agency website featuring portfolio showcase, pricing tables, and responsive UI interactions.",
            "fullDescription": "Luxury Interior Studio is a responsive agency web application designed for residential and commercial interior design firms. Built with HTML5, CSS3, and JavaScript, it features an aesthetic showcase gallery, service pricing tiers, project sections, and mobile navigation.",
            "features": [
                "Agency portfolio showcase grid",
                "Service tiers and transparent pricing tables",
                "Case study visual presentation",
                "Modern CSS micro-interactions and mobile responsive layout"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript",
                "Responsive Design"
            ],
            "frontendArchitecture": "Built with HTML5, CSS3 responsive layouts, and JavaScript UI interactions.",
            "links": {
                "github": "https://github.com/sana-javed-04/luxury-interior-design-studio",
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/images/interior.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/images/interior.png",
                        "caption": "Luxury Interior Studio Hero View"
                    },
                    {
                        "type": "image",
                        "src": "/images/Interior UI.png",
                        "caption": "Full-Page Agency Layout"
                    }
                ],
                "videos": [
                    {
                        "src": "/images/Interior UI V.mp4",
                        "poster": "/images/interior.png",
                        "caption": "Interior Studio UI Walkthrough"
                    }
                ]
            },
            "status": "Completed",
            "featured": false
        },
        {
            "id": 3,
            "slug": "food-point-restaurant",
            "title": "Food Point Restaurant",
            "category": "Frontend",
            "projectType": "Personal Project",
            "technology": "JavaScript",
            "shortDescription": "Responsive culinary restaurant website with interactive categorized menu, online table reservation, and AOS animations.",
            "fullDescription": "Food Point Restaurant is a responsive restaurant portal created with HTML5, CSS3, JavaScript, Swiper.js, and AOS (Animate on Scroll). It features dynamic menu categorization, a table reservation form, customer review slider, and contact sections.",
            "features": [
                "Interactive categorized food and drink menu",
                "Online table booking and reservation UI",
                "Swiper testimonial slider with smooth transitions",
                "AOS scroll animations with responsive layout"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript",
                "Swiper.js",
                "AOS"
            ],
            "frontendArchitecture": "Built with HTML5, CSS3, JavaScript, Swiper.js, and AOS scroll reveal library.",
            "links": {
                "github": "https://github.com/sana-javed-04/food-point-restaurant-website",
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/images/food.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/images/food.png",
                        "caption": "Food Point Hero Interface"
                    },
                    {
                        "type": "image",
                        "src": "/images/Food Point.png",
                        "caption": "Full-Page Restaurant Website"
                    }
                ],
                "videos": [
                    {
                        "src": "/images/Food Point V.mp4",
                        "poster": "/images/food.png",
                        "caption": "Food Point Menu & Reservation Demo"
                    }
                ]
            },
            "status": "Completed",
            "featured": false
        },
        {
            "id": 4,
            "slug": "kind-heart-charity",
            "title": "Kind Heart Charity",
            "category": "Frontend",
            "projectType": "Personal Project",
            "technology": "JavaScript",
            "shortDescription": "Responsive non-profit charity website featuring donation campaigns, volunteer registration, and event schedules.",
            "fullDescription": "Kind Heart Charity is a responsive non-profit web platform crafted with HTML5, CSS3, JavaScript, Swiper.js, and Font Awesome. It includes hero sliders, cause donation highlights, volunteer registration forms, and accessible mobile navigation.",
            "features": [
                "Donation causes and campaign goal highlights",
                "Volunteer sign-up flow and community forms",
                "Swiper hero carousel and testimonial sliders",
                "Mobile-first responsive architecture"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript",
                "Swiper.js"
            ],
            "frontendArchitecture": "Built with semantic HTML5, CSS3 layouts, JavaScript, and Swiper.js carousels.",
            "links": {
                "github": "https://github.com/sana-javed-04/kind-heart-charity-clone",
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/images/heart.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/images/heart.png",
                        "caption": "Kind Heart Charity Hero Showcase"
                    },
                    {
                        "type": "image",
                        "src": "/images/Heart Charity.png",
                        "caption": "Full-Page Non-Profit Layout"
                    }
                ],
                "videos": [
                    {
                        "src": "/images/Heart Charity V.mp4",
                        "poster": "/images/heart.png",
                        "caption": "Kind Heart Charity Walkthrough"
                    }
                ]
            },
            "status": "Completed",
            "featured": false
        },
        {
            "id": 5,
            "slug": "react-developer-portfolio",
            "title": "Personal Developer Portfolio (React.js & Express API)",
            "category": "Full-Stack",
            "projectType": "Internship Project",
            "technology": "React.js & Express",
            "shortDescription": "Multi-page developer portfolio built with React 19, Vite, React Router, automated GitHub project discovery, and an Express.js contact API.",
            "fullDescription": "A multi-page personal developer portfolio engineered with React 19, Vite, React Router, CSS custom design tokens, and an Express.js Nodemailer backend hosted on Vercel. Initiated during the Codiora House (Private) Limited internship and continuously enhanced with a flexible media gallery system, keyboard-accessible lightbox, Obsidian Dark/Editorial Light themes, and live GitHub repository discovery.",
            "problemStatement": "Static single-page portfolios quickly become hard to maintain when adding new repositories, screenshots, demo videos, and case studies.",
            "solution": "Architected a Single Source of Truth data store paired with normalized media adapters, optional link handling, dynamic slug routing, rate-limited Express email delivery, and cached GitHub public API integration.",
            "features": [
                "Multi-page client routing via React Router with URL-driven project case studies",
                "Single-source-of-truth content architecture with flexible image/video gallery & lightbox",
                "Cached GitHub API discovery separating curated projects from auto-discovered repositories",
                "Express.js serverless contact endpoint with rate limiting, validation, and XSS escaping",
                "Obsidian Dark and Editorial Light themes with persistent localStorage"
            ],
            "techStack": [
                "React 19",
                "Vite",
                "React Router",
                "CSS3",
                "Express.js",
                "Node.js",
                "GitHub REST API"
            ],
            "frontendArchitecture": "React 19 SPA bundled with Vite, featuring centralized data adapters, accessible lightbox modals, and responsive CSS variables.",
            "backendArchitecture": "Express.js REST API deployed as Vercel serverless functions providing validated, rate-limited Nodemailer contact notifications.",
            "links": {
                "github": "https://github.com/sana-javed-04/portfolio-react-express-api",
                "live": "https://portfolio-react-express-api.vercel.app",
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/screenshots/homepage_dark_desktop.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/screenshots/homepage_dark_desktop.png",
                        "caption": "Obsidian Dark Desktop Hero"
                    },
                    {
                        "type": "image",
                        "src": "/screenshots/homepage_light_desktop.png",
                        "caption": "Editorial Light Theme Desktop"
                    },
                    {
                        "type": "image",
                        "src": "/screenshots/projects_catalog_dark.png",
                        "caption": "Projects Catalog & Filter System"
                    }
                ],
                "videos": []
            },
            "status": "Completed",
            "featured": true
        },
        {
            "id": 6,
            "slug": "pulsefit-elite-club",
            "title": "PulseFit Elite Longevity Club",
            "category": "Frontend",
            "projectType": "Internship Project",
            "technology": "JavaScript",
            "shortDescription": "Commercial-grade responsive athletic conditioning and longevity facility landing page built with semantic HTML5, CSS3, and interactive components.",
            "fullDescription": "PulseFit Elite is a luxury fitness, athletic conditioning, and longevity recovery facility landing page engineered as Project 02 for The Sky Gen Web Development internship. Features biometric training overviews, membership tiers, FAQ accordions, interactive Swiper carousels, AOS scroll reveals, and verified desktop/tablet/mobile responsiveness.",
            "features": [
                "Commercial-grade landing layout with Space Grotesk & Outfit typography",
                "Interactive membership tiers and biometric recovery showcases",
                "Swiper.js carousels and FAQ accordion controls",
                "Verified responsive layouts across laptop, tablet, and mobile viewports"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript",
                "Swiper.js",
                "AOS"
            ],
            "frontendArchitecture": "Semantic HTML5, modular CSS3 responsive breakpoints, Swiper.js carousels, and AOS scroll reveal choreography.",
            "links": {
                "github": "https://github.com/sana-javed-04/tsg-webdev-p02-sanajaved",
                "live": "https://tsg-webdev-p02-sanajaved.vercel.app",
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/images/projects/p2-laptop.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/images/projects/p2-laptop.png",
                        "caption": "Desktop Full-Page Capture (1920px)"
                    },
                    {
                        "type": "image",
                        "src": "/images/projects/p2-tablet.png",
                        "caption": "Tablet Viewport Full-Page Capture (864px)"
                    },
                    {
                        "type": "image",
                        "src": "/images/projects/p2-mobile.png",
                        "caption": "Mobile Viewport Full-Page Capture (563px)"
                    }
                ],
                "videos": []
            },
            "status": "Completed",
            "featured": false
        },
        {
            "id": 7,
            "slug": "aura-studio-platform",
            "title": "AURA Studio Editorial Blog Platform",
            "category": "Frontend",
            "projectType": "Internship Project",
            "technology": "HTML5 & CSS3",
            "shortDescription": "Multi-page editorial blog featuring a split hero, sticky category/tag filtering sidebar, 6-post pagination, and pure CSS quick-reader modals.",
            "fullDescription": "AURA Studio is a multi-page editorial blog and design system platform built as Project 03 for The Sky Gen Web Development internship. Powered by a single shared stylesheet, it features a two-sided split hero, sticky sidebar category/tag filtering, 6-post pagination, single-article readers, and pure CSS quick-reader modals.",
            "features": [
                "Multi-page editorial architecture (Home, About, Blog, Post Single, Contact)",
                "Two-sided split hero and sticky sidebar category/tag filters",
                "Pure CSS quick-reader modals and 6-post pagination",
                "Single shared CSS stylesheet with semantic HTML5 markup"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript",
                "Design Systems"
            ],
            "frontendArchitecture": "Multi-page semantic HTML5 unified by one shared CSS design system and lightweight JavaScript interactions.",
            "links": {
                "github": "https://github.com/sana-javed-04/tsg-webdev-p03-sanajaved",
                "live": "https://tsg-webdev-p03-sanajaved.vercel.app",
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
        },
        {
            "id": 8,
            "slug": "smart-career-guidance-platform",
            "title": "Smart Student & Career Guidance Platform",
            "category": "Academic",
            "projectType": "Academic Project",
            "technology": "Web Architecture",
            "shortDescription": "Academic student career guidance platform prototype featuring course discovery, career tracks, and structured resource modules.",
            "fullDescription": "An academic education and career advisory portal designed for university coursework to assist students across Pakistan in exploring university degrees, internships, and career pathways. Built as a conceptual platform prototype with structured dashboard layouts and resource navigation.",
            "features": [
                "Structured career and university program discovery screens",
                "Student dashboard UI with milestone and goal views",
                "Administrative resource and curriculum organization layout"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript"
            ],
            "frontendArchitecture": "Responsive academic web interface built with HTML5, CSS3, and JavaScript.",
            "links": {
                "github": null,
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/images/projects/career-hero.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/images/projects/career-hero.png",
                        "caption": "Platform Concept Artwork"
                    }
                ],
                "videos": []
            },
            "status": "Academic Prototype",
            "featured": false
        },
        {
            "id": 9,
            "slug": "flutter-bmi-calculator",
            "title": "Flutter BMI Calculator App",
            "category": "Mobile Apps",
            "projectType": "Personal Project",
            "technology": "Flutter",
            "shortDescription": "Cross-platform Flutter Body Mass Index health calculator with interactive gender cards, height/weight sliders, and color-coded status results.",
            "fullDescription": "An interactive health and fitness Flutter application for calculating Body Mass Index (BMI). Features custom gender selection cards, smooth height sliders, weight/age steppers, instant diagnostic classification (underweight, normal, overweight), and color-coded feedback cards.",
            "features": [
                "Interactive gender selection with active state styling",
                "Smooth height slider and stepper controls",
                "Real-time BMI calculation and color-coded health status interpretation",
                "Dedicated results view with personalized health tips"
            ],
            "techStack": [
                "Flutter",
                "Dart",
                "Material UI"
            ],
            "frontendArchitecture": "Cross-platform Flutter widget tree engineered in Dart.",
            "links": {
                "github": "https://github.com/sana-javed-04/bmi-calculator-flutter",
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/images/projects/bmi-1.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/images/projects/bmi-1.png",
                        "caption": "BMI Calculator Welcome Screen"
                    },
                    {
                        "type": "image",
                        "src": "/images/projects/bmi-2.png",
                        "caption": "Interactive BMI Input Screen"
                    }
                ],
                "videos": []
            },
            "status": "Completed",
            "featured": false
        },
        {
            "id": 10,
            "slug": "flutter-currency-converter",
            "title": "Flutter Offline Currency Converter App",
            "category": "Mobile Apps",
            "projectType": "Personal Project",
            "technology": "Flutter",
            "shortDescription": "Offline-capable Flutter mobile currency converter supporting instant multi-currency conversions without requiring an internet connection.",
            "fullDescription": "A Flutter mobile utility application engineered for fast foreign currency conversions without network dependency. Features interactive currency selectors, instant calculation updates, clean numeric input validation, and responsive Material UI built with Dart.",
            "features": [
                "Instant offline currency conversion calculations",
                "Interactive currency selectors and visual currency chips",
                "Custom numeric validation and formatters",
                "Responsive Flutter Material UI for Android and iOS"
            ],
            "techStack": [
                "Flutter",
                "Dart",
                "Mobile UI"
            ],
            "frontendArchitecture": "Cross-platform Flutter UI written in Dart with local state management.",
            "links": {
                "github": "https://github.com/sana-javed-04/offline-currency-converter-flutter",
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
        },
        {
            "id": 11,
            "slug": "flutter-news-app",
            "title": "Flutter News Application",
            "category": "Mobile Apps",
            "projectType": "Personal Project",
            "technology": "Flutter",
            "shortDescription": "Cross-platform Flutter news reader featuring categorized headlines, detailed article views, and responsive mobile UI.",
            "fullDescription": "A cross-platform mobile news application built with Flutter and Dart. Fetches categorized news headlines across technology, business, entertainment, and sports via REST API integration and presents full article reader views.",
            "features": [
                "Categorized headlines via News REST API integration",
                "Category tabs (Technology, Business, Sports, Health)",
                "Detailed article reader view with responsive imagery",
                "Clean Flutter widget architecture for Android and iOS"
            ],
            "techStack": [
                "Flutter",
                "Dart",
                "REST API"
            ],
            "frontendArchitecture": "Flutter & Dart widget architecture with asynchronous HTTP data fetching.",
            "links": {
                "github": "https://github.com/sana-javed-04/flutter-news-app",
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
        },
        {
            "id": 12,
            "slug": "smart-academy-management-system",
            "title": "Smart Academy Management System (Python)",
            "category": "Academic",
            "projectType": "Academic Project",
            "technology": "Python 3",
            "shortDescription": "Terminal-based education portal in Python 3 modeling academic level routing, subject curricula, fee computation, and enrollment.",
            "fullDescription": "A structured academic management console application written in Python 3 for BSCS university coursework (CS-308 Programming Fundamentals). Models an academy workflow including secondary classes (9th & 10th), intermediate classes (11th & 12th), programming tracks, fee computation, and course enrollment.",
            "features": [
                "Multi-tier class and subject curriculum navigation",
                "Computer science elective tracking",
                "Fee calculation and academic syllabus display",
                "Formatted terminal UI with ANSI styling"
            ],
            "techStack": [
                "Python 3",
                "CLI"
            ],
            "frontendArchitecture": "Python 3 ANSI terminal menu interface.",
            "links": {
                "github": null,
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": null,
                "gallery": [],
                "videos": []
            },
            "status": "Academic Coursework",
            "featured": false
        },
        {
            "id": 13,
            "slug": "custom-wordpress-business-sites",
            "title": "Custom WordPress Business Websites",
            "category": "WordPress",
            "projectType": "Client Project",
            "technology": "WordPress",
            "shortDescription": "Custom business websites, service booking portals, and SEO-friendly landing pages crafted with WordPress and Elementor Pro.",
            "fullDescription": "Client and demonstration business websites delivered using WordPress CMS and Elementor Pro, covering service booking portals, chauffeur reservation sites, candidate submission forms, and responsive business landing pages.",
            "features": [
                "Responsive page layouts built with Elementor Pro",
                "Booking and consultation request forms",
                "On-page SEO configuration and clean permalinks",
                "Image optimization and page caching setup"
            ],
            "techStack": [
                "WordPress",
                "Elementor Pro",
                "CSS3",
                "SEO"
            ],
            "frontendArchitecture": "WordPress theme customization, Elementor Pro visual builder, and custom CSS3.",
            "links": {
                "github": null,
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": null,
                "gallery": [],
                "videos": []
            },
            "status": "Client Delivery",
            "featured": false
        },
        {
            "id": 14,
            "slug": "interactive-bear-login-form",
            "title": "Interactive Animated Panda Login Form",
            "category": "Frontend",
            "projectType": "Personal Project",
            "technology": "JavaScript",
            "shortDescription": "Interactive login form featuring an animated video panda mascot that dynamically tracks input focus and covers eyes on password entry.",
            "fullDescription": "An interactive authentication UI created with HTML5, CSS3, and JavaScript. Features an animated panda video mascot synchronized to form DOM focus events—tracking input interaction states, covering eyes when entering a password, and supporting password visibility toggles.",
            "features": [
                "Synchronized video mascot driven by form focus events",
                "Password visibility toggle state tracking",
                "Clean card form container layout",
                "Responsive input styling"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript"
            ],
            "frontendArchitecture": "DOM focus event orchestration synchronized with HTML5 video playback.",
            "links": {
                "github": "https://github.com/sana-javed-04/animated-panda-login",
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": null,
                "gallery": [],
                "videos": [
                    {
                        "src": "/images/projects/panda.mp4",
                        "poster": null,
                        "caption": "Animated Panda Login Interaction Demo",
                        "description": "Screen recording demonstrating eye-covering animation on password field focus."
                    }
                ]
            },
            "status": "Completed",
            "featured": false
        },
        {
            "id": 15,
            "slug": "neomorphic-math-calculator",
            "title": "Neomorphic Math Calculator",
            "category": "Frontend",
            "projectType": "Personal Project",
            "technology": "JavaScript",
            "shortDescription": "Neomorphic glass-style web calculator built with HTML5, CSS3 transitions, and JavaScript expression evaluation.",
            "fullDescription": "A responsive mathematical web calculator built with Vanilla HTML5, CSS3 transitions, and JavaScript. Features a soft-shadow neomorphic UI, instant arithmetic evaluations, invalid input handling, and clean button states.",
            "features": [
                "Soft neomorphic dual-shadow UI styling",
                "Instant arithmetic expression evaluation",
                "Clear & backspace operation controls",
                "Touch-friendly responsive mobile grid"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript"
            ],
            "frontendArchitecture": "Vanilla HTML5, CSS3 transitions, and JavaScript calculation logic.",
            "links": {
                "github": "https://github.com/sana-javed-04/neomorphic-math-calculator",
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/images/Calculator.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/images/Calculator.png",
                        "caption": "Neomorphic Calculator Interface"
                    }
                ],
                "videos": []
            },
            "status": "Completed",
            "featured": false
        },
        {
            "id": 16,
            "slug": "interactive-quiz-portal",
            "title": "Interactive Quiz Portal",
            "category": "Frontend",
            "projectType": "Personal Project",
            "technology": "JavaScript",
            "shortDescription": "Lightweight interactive quiz web application built with HTML5, CSS3, and ES6+ JavaScript featuring automated scoring and DOM state management.",
            "fullDescription": "An interactive quiz portal engineered with vanilla HTML5, CSS3, and JavaScript (ES6+). Features dynamic DOM node injection, instant answer state checking, real-time score tracking, and a completion summary.",
            "features": [
                "Dynamic question progression and DOM state updates",
                "Instant answer feedback with color-coded correctness states",
                "Real-time score computation and summary results",
                "Responsive layout across desktop and mobile viewports"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript (ES6+)"
            ],
            "frontendArchitecture": "Vanilla ES6+ DOM rendering and state transitions.",
            "links": {
                "github": "https://github.com/sana-javed-04/interactive-quiz-portal",
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/images/Quiz 1.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/images/Quiz 1.png",
                        "caption": "Quiz Question & Answer Selection"
                    },
                    {
                        "type": "image",
                        "src": "/images/Quiz 2.png",
                        "caption": "Correct/Incorrect Visual Feedback"
                    },
                    {
                        "type": "image",
                        "src": "/images/Quiz 3.png",
                        "caption": "Quiz Completion Score Screen"
                    }
                ],
                "videos": []
            },
            "status": "Completed",
            "featured": false
        },
        {
            "id": 17,
            "slug": "todo-list-app",
            "title": "TaskFlow To-Do Application",
            "category": "Frontend",
            "projectType": "Personal Project",
            "technology": "JavaScript",
            "shortDescription": "Task management web app built with HTML, CSS, and JavaScript featuring LocalStorage data persistence across sessions.",
            "fullDescription": "A responsive To-Do List web application built with Vanilla JavaScript and browser LocalStorage. Enables users to add, complete, edit, and delete daily tasks with automatic state persistence across browser reloads.",
            "features": [
                "Task creation, completion toggling, and deletion",
                "Browser LocalStorage persistence across sessions",
                "Clean minimalist checklist layout"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript",
                "LocalStorage"
            ],
            "frontendArchitecture": "Vanilla JavaScript DOM management persisted in LocalStorage.",
            "links": {
                "github": "https://github.com/sana-javed-04/todo-list-app",
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/images/Todo 1.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/images/Todo 1.png",
                        "caption": "To-Do Task List View"
                    },
                    {
                        "type": "image",
                        "src": "/images/Todo 2.png",
                        "caption": "Active Task Entry & Completion State"
                    }
                ],
                "videos": []
            },
            "status": "Completed",
            "featured": false
        },
        {
            "id": 18,
            "slug": "weather-insights-app",
            "title": "Weather Insights Dashboard",
            "category": "Frontend",
            "projectType": "Personal Project",
            "technology": "JavaScript",
            "shortDescription": "Lightweight weather monitoring dashboard fetching real-time global climate data via asynchronous REST API calls.",
            "fullDescription": "A live weather monitoring dashboard built with HTML5, CSS3, and JavaScript Fetch API. Users can query global cities to view real-time temperature, humidity, wind velocity, and weather condition states.",
            "features": [
                "Asynchronous REST API weather data fetching",
                "City search with validation and error feedback",
                "Temperature, humidity, and wind speed indicators",
                "Responsive card interface"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript",
                "REST API"
            ],
            "frontendArchitecture": "Vanilla JavaScript async/await Fetch API orchestration with DOM updates.",
            "links": {
                "github": "https://github.com/sana-javed-04/weather-insights-app",
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/images/Weather 1.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/images/Weather 1.png",
                        "caption": "Weather Dashboard Overview"
                    },
                    {
                        "type": "image",
                        "src": "/images/Weather 2.png",
                        "caption": "City Weather Lookup Results"
                    },
                    {
                        "type": "image",
                        "src": "/images/Weather 3.png",
                        "caption": "Condition Details & Metrics"
                    }
                ],
                "videos": []
            },
            "status": "Completed",
            "featured": false
        },
        {
            "id": 19,
            "slug": "simon-memory-game",
            "title": "Simon Memory Pattern Game",
            "category": "Frontend",
            "projectType": "Personal Project",
            "technology": "JavaScript",
            "shortDescription": "Classic sensory memory game built with Vanilla JavaScript featuring algorithmic color sequences and progressive levels.",
            "fullDescription": "An interactive Simon Says memory pattern game created with HTML5, CSS3, and Vanilla JavaScript. Generates random color sequences at each round, validating user click sequences and tracking level progression.",
            "features": [
                "Algorithmic random sequence generation and progression",
                "CSS keyframe press animations and visual feedback",
                "Level counter and game-over reset logic",
                "Pure Vanilla JavaScript implementation"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript"
            ],
            "frontendArchitecture": "Zero-dependency Vanilla JavaScript game loop and DOM event listeners.",
            "links": {
                "github": "https://github.com/sana-javed-04/Simon-Game",
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/images/simon1.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/images/simon1.png",
                        "caption": "Simon Game Board Start State"
                    },
                    {
                        "type": "image",
                        "src": "/images/simon2.png",
                        "caption": "Active Sequence Level State"
                    },
                    {
                        "type": "image",
                        "src": "/images/simon3.png",
                        "caption": "Game Over & Reset State"
                    }
                ],
                "videos": []
            },
            "status": "Completed",
            "featured": false
        },
        {
            "id": 20,
            "slug": "interactive-choice-webapp",
            "title": "Interactive Choice Web App (Yes/No)",
            "category": "Frontend",
            "projectType": "Personal Project",
            "technology": "JavaScript",
            "shortDescription": "Interactive single-page web application featuring dynamic DOM changes, a running 'No' button mechanic, and custom canvas confetti celebrations.",
            "fullDescription": "A playful JavaScript single-page micro-app featuring conditional event listeners, dynamic button evasion physics where the 'No' button repositions on hover, and custom canvas confetti celebrations upon clicking 'Yes'.",
            "features": [
                "Cursor-evasive 'No' button coordinate calculation",
                "Custom canvas confetti explosion on selection",
                "Responsive pointer and touch support"
            ],
            "techStack": [
                "HTML5",
                "CSS3",
                "JavaScript"
            ],
            "frontendArchitecture": "Single-page HTML5 Canvas and DOM pointer event scripting.",
            "links": {
                "github": "https://github.com/sana-javed-04/interactive-choice-webapp",
                "live": null,
                "video": null,
                "docs": null
            },
            "media": {
                "cover": "/images/Yes No1.png",
                "gallery": [
                    {
                        "type": "image",
                        "src": "/images/Yes No1.png",
                        "caption": "Interactive Choice Prompt UI"
                    }
                ],
                "videos": [
                    {
                        "src": "/images/Yes No.mp4",
                        "poster": "/images/Yes No1.png",
                        "caption": "Evasive Button & Confetti Demo"
                    }
                ]
            },
            "status": "Completed",
            "featured": false
        }
    ],
    "miniProjects": [
        {
            "id": 1,
            "icon": "🎮",
            "title": "Simon Game",
            "shortDescription": "Memory based game using JavaScript logic and pattern recognition.",
            "details": "A classic interactive Simon Says Game built using HTML, CSS and Vanilla JavaScript. The game generates a random sequence of colors that the player must remember and repeat correctly.",
            "images": [
                "/images/simon1.png",
                "/images/simon2.png",
                "/images/simon3.png"
            ],
            "thumbnail": "/images/simon1.png",
            "video": null,
            "demoVideo": null,
            "github": "https://github.com/sana-javed-04/Simon-Game",
            "githubUrl": "https://github.com/sana-javed-04/Simon-Game",
            "liveUrl": null
        },
        {
            "id": 2,
            "icon": "🧮",
            "title": "Calculator App",
            "shortDescription": "Modern neomorphic calculator with smooth calculations.",
            "details": "A modern calculator developed using HTML, CSS and JavaScript featuring a neomorphic user interface, instant calculations and responsive layout.",
            "images": [
                "/images/Calculator.png"
            ],
            "thumbnail": "/images/Calculator.png",
            "video": null,
            "demoVideo": null,
            "github": "https://github.com/sana-javed-04/neomorphic-math-calculator",
            "githubUrl": "https://github.com/sana-javed-04/neomorphic-math-calculator",
            "liveUrl": null
        },
        {
            "id": 3,
            "icon": "🧠",
            "title": "Quiz App",
            "shortDescription": "Dynamic quiz system with scoring and result generation.",
            "details": "Interactive quiz application built with JavaScript. It calculates scores instantly, tracks answers dynamically and displays the final result after quiz completion.",
            "images": [
                "/images/Quiz 1.png",
                "/images/Quiz 2.png",
                "/images/Quiz 3.png"
            ],
            "thumbnail": "/images/Quiz 1.png",
            "video": null,
            "demoVideo": null,
            "github": "https://github.com/sana-javed-04/interactive-quiz-portal",
            "githubUrl": "https://github.com/sana-javed-04/interactive-quiz-portal",
            "liveUrl": null
        },
        {
            "id": 4,
            "icon": "📝",
            "title": "To-Do App",
            "shortDescription": "Task manager with Local Storage support.",
            "details": "A productivity application that allows users to create, edit and delete daily tasks. All data is stored using Local Storage for persistence.",
            "images": [
                "/images/Todo 1.png",
                "/images/Todo 2.png"
            ],
            "thumbnail": "/images/Todo 1.png",
            "video": null,
            "demoVideo": null,
            "github": "https://github.com/sana-javed-04/todo-list-app",
            "githubUrl": "https://github.com/sana-javed-04/todo-list-app",
            "liveUrl": null
        },
        {
            "id": 5,
            "icon": "🎯",
            "title": "Choice Game",
            "shortDescription": "Funny interactive Yes / No game.",
            "details": "Interactive JavaScript game featuring a moving 'No' button, confetti animation and dynamic DOM events for an entertaining user experience.",
            "images": [
                "/images/Yes No1.png"
            ],
            "thumbnail": "/images/Yes No1.png",
            "video": "/images/Yes No.mp4",
            "demoVideo": "/images/Yes No.mp4",
            "github": "https://github.com/sana-javed-04/interactive-choice-webapp",
            "githubUrl": "https://github.com/sana-javed-04/interactive-choice-webapp",
            "liveUrl": null
        },
        {
            "id": 6,
            "icon": "🌦",
            "title": "Weather App",
            "shortDescription": "Real-time weather application using REST API.",
            "details": "Weather dashboard built using JavaScript Fetch API. It retrieves real-time weather information, temperature, humidity and wind speed for cities worldwide.",
            "images": [
                "/images/Weather 1.png",
                "/images/Weather 2.png",
                "/images/Weather 3.png"
            ],
            "thumbnail": "/images/Weather 1.png",
            "video": null,
            "demoVideo": null,
            "github": "https://github.com/sana-javed-04/weather-insights-app",
            "githubUrl": "https://github.com/sana-javed-04/weather-insights-app",
            "liveUrl": null
        }
    ],
    "internships": [
        {
            "id": 1,
            "company": "The Sky Gen",
            "role": "Web Developer Intern",
            "employmentType": "Internship",
            "workType": "Remote",
            "startDate": "September 2026",
            "endDate": "November 2026",
            "duration": "September 2026 – November 2026",
            "certificateIssueDate": "November 10, 2026",
            "description": "Completed a structured remote web development internship building responsive web pages, integrating UI animation libraries, and implementing interactive user interfaces.",
            "responsibilities": [
                "Built responsive web pages using HTML5, CSS3, and JavaScript.",
                "Integrated animation and UI libraries.",
                "Implemented smooth transitions, scroll effects, and interactive interfaces.",
                "Improved responsive layouts and debugged frontend code."
            ],
            "skills": [
                "HTML5",
                "CSS3",
                "JavaScript",
                "Responsive Web Design",
                "Web Development"
            ],
            "certificateImage": null,
            "offerLetter": null
        },
        {
            "id": 2,
            "company": "Codiora House (Private) Limited",
            "role": "Frontend Developer Intern",
            "employmentType": "Internship",
            "workType": "Remote",
            "startDate": "June 2026",
            "endDate": "August 2026",
            "duration": "June 2026 – August 2026",
            "certificateIssueDate": null,
            "description": "Served as a Frontend Developer Intern, independently architecting and engineering a complete developer portfolio application using React.js and modern web standards.",
            "responsibilities": [
                "Independently designed and developed a complete developer portfolio using React.js, HTML5, CSS3, and JavaScript.",
                "Implemented SEO best practices, semantic HTML, and meta tags.",
                "Integrated backend functionality for contact form submissions.",
                "Managed development, testing, and deployment on Vercel."
            ],
            "skills": [
                "HTML5",
                "CSS3",
                "JavaScript",
                "React.js",
                "Responsive Web Design",
                "SEO"
            ],
            "certificateImage": null,
            "offerLetter": null
        }
    ],
    "certificates": [
        {
            "id": 1,
            "title": "Professional Certification 1",
            "issuer": null,
            "issueDate": null,
            "image": "/images/certificates/certificates-1.png",
            "credentialUrl": null
        },
        {
            "id": 2,
            "title": "Professional Certification 2",
            "issuer": null,
            "issueDate": null,
            "image": "/images/certificates/certificates-2.png",
            "credentialUrl": null
        },
        {
            "id": 3,
            "title": "Professional Certification 3",
            "issuer": null,
            "issueDate": null,
            "image": "/images/certificates/certificates-3.png",
            "credentialUrl": null
        },
        {
            "id": 4,
            "title": "Professional Certification 4",
            "issuer": null,
            "issueDate": null,
            "image": "/images/certificates/certificates-4.png",
            "credentialUrl": null
        },
        {
            "id": 5,
            "title": "Professional Certification 5",
            "issuer": null,
            "issueDate": null,
            "image": "/images/certificates/certificates-5.png",
            "credentialUrl": null
        },
        {
            "id": 6,
            "title": "Professional Certification 6",
            "issuer": null,
            "issueDate": null,
            "image": "/images/certificates/certificates-6.png",
            "credentialUrl": null
        },
        {
            "id": 7,
            "title": "Professional Certification 7",
            "issuer": null,
            "issueDate": null,
            "image": "/images/certificates/certificates-7.png",
            "credentialUrl": null
        },
        {
            "id": 8,
            "title": "Professional Certification 8",
            "issuer": null,
            "issueDate": null,
            "image": "/images/certificates/certificates-8.png",
            "credentialUrl": null
        },
        {
            "id": 9,
            "title": "Professional Certification 9",
            "issuer": null,
            "issueDate": null,
            "image": "/images/certificates/certificates-9.png",
            "credentialUrl": null
        },
        {
            "id": 10,
            "title": "Professional Certification 10",
            "issuer": null,
            "issueDate": null,
            "image": "/images/certificates/certificates-10.png",
            "credentialUrl": null
        },
        {
            "id": 11,
            "title": "Professional Certification 11",
            "issuer": null,
            "issueDate": null,
            "image": "/images/certificates/certificates-11.png",
            "credentialUrl": null
        },
        {
            "id": 12,
            "title": "Professional Certification 12",
            "issuer": null,
            "issueDate": null,
            "image": "/images/certificates/certificates-12.png",
            "credentialUrl": null
        }
    ],
    "blogs": [
        {
            "id": 1,
            "title": "Modern CSS Techniques",
            "category": "CSS",
            "date": "June 2026",
            "cardImage": "/images/modern-css.jpg",
            "modalImage": "/images/modern-css.jpg",
            "shortDescription": "Using Flexbox, Grid and animations effectively.",
            "details": "Modern CSS provides powerful tools like Flexbox, CSS Grid, Variables and Animations. These techniques help developers build responsive, maintainable and visually appealing interfaces with less code and better performance."
        },
        {
            "id": 2,
            "title": "Responsive Web Design",
            "category": "Frontend",
            "date": "June 2026",
            "cardImage": "/images/responsive-design.jpg",
            "modalImage": "/images/responsive-design.jpg",
            "shortDescription": "Learn how responsive layouts improve user experience.",
            "details": "Responsive Web Design ensures websites work perfectly on desktop, tablet and mobile devices by using flexible layouts, media queries and responsive images."
        },
        {
            "id": 3,
            "title": "JavaScript DOM Mastery",
            "category": "JavaScript",
            "date": "June 2026",
            "cardImage": "/images/javascript-dom.jpg",
            "modalImage": "/images/javascript-dom.jpg",
            "shortDescription": "Understanding DOM manipulation and events.",
            "details": "The Document Object Model allows JavaScript to update page content dynamically, respond to events and create rich user interactions. Mastering the DOM is an essential frontend development skill."
        }
    ],
    "testimonials": [
        {
            "id": 1,
            "name": "John Smith",
            "position": "Business Owner",
            "image": "/images/client1.jpg",
            "rating": 5,
            "review": "Sana delivered an outstanding website with clean code, responsive design and excellent communication throughout the project."
        },
        {
            "id": 2,
            "name": "Emily Johnson",
            "position": "Startup Founder",
            "image": "/images/client2.jpg",
            "rating": 5,
            "review": "Highly professional frontend developer. The final product exceeded expectations and was delivered on time."
        },
        {
            "id": 3,
            "name": "Michael Brown",
            "position": "UI Designer",
            "image": "/images/client3.jpg",
            "rating": 5,
            "review": "Amazing attention to detail, modern UI implementation and smooth animations. Great experience working together."
        }
    ],
    "contact": {
        "heading": "Let's Work Together",
        "title": "Get In Touch",
        "description": "Have a project idea, freelance opportunity, or collaboration? Feel free to reach out.",
        "email": "sanajaved0411@gmail.com",
        "phone": "03257790143",
        "whatsappUrl": "https://wa.me/923257790143",
        "location": "Punjab, Pakistan",
        "social": {
            "github": "https://github.com/sana-javed-04",
            "linkedin": "https://www.linkedin.com/in/sana-javed-dev/",
            "fiverr": "https://www.fiverr.com/users/sanajaved_dev/"
        }
    },
    "footer": {
        "copyright": "© 2026 Sana Javed. All Rights Reserved.",
        "tagline": "Full-Stack Web Developer • React.js • Node.js • REST APIs • Database Engineering",
        "github": "https://github.com/sana-javed-04",
        "linkedin": "https://www.linkedin.com/in/sana-javed-dev/",
        "fiverr": "https://www.fiverr.com/users/sanajaved_dev/"
    }
};

export default portfolioData;
