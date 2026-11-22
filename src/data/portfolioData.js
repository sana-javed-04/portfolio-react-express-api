/**
 * Centralized Portfolio Data Store
 * Single Source of Truth for all portfolio content:
 * - Profile & Bio
 * - About Information & Education Details
 * - Hero Statistics
 * - Skills & Services
 * - Projects (Web, Mobile Apps, Backend, Python, UI/UX, WordPress)
 * - Mini Projects
 * - Internships & Professional Experience
 * - Certificates
 * - Blogs, Testimonials, Contact & Social Links
 */

export const portfolioData = {
    profile: {
        name: "Sana Javed",
        title: "Frontend Developer",
        badge: "Frontend Developer • WordPress Expert",
        tagline: "Building Modern Web Experiences",
        headline: "I'm Sana Javed, a frontend developer focused on building responsive, high-performance websites with clean code, beautiful UI and smooth user experiences.",
        location: "Punjab, Pakistan",
        email: "sanajaved0411@gmail.com",
        phone: "03257790143",
        avatar: "/images/hero.webp",
        cvUrl: "/images/Sana-Javed-CV.pdf",
        about: "Frontend Developer passionate about building modern responsive websites with clean UI, smooth animations and professional user experience."
    },

    about: {
        title: "About Me",
        heading: "Passionate Developer with Creative Vision",
        bioParagraphs: [
            "I am a BS Computer Science student from Pakistan, passionate about frontend development and digital design.",
            "My goal is to transform ideas into scalable, elegant and user-centered digital products."
        ],
        tags: [
            "Problem Solving",
            "Responsive Design",
            "UI/UX Focus",
            "Clean Code"
        ],
        details: {
            name: "Sana Javed",
            location: "Punjab, Pakistan",
            languages: "Urdu / English",
            degree: "BS Computer Science"
        },
        education: [
            {
                id: 1,
                degree: "Bachelor of Science in Computer Science (BSCS)",
                institution: "University Degree Program • Pakistan",
                level: "Undergraduate",
                status: "In Progress",
                description: "Focused on core computer science foundations including data structures, algorithms, object-oriented programming, database management, and modern web application engineering. Passionate about applying theoretical concepts to practical, real-world web applications."
            }
        ]
    },

    heroStats: {
        defaultRepos: 14,
        uiBuilds: "20+",
        passion: "100%"
    },

    skills: [
        {
            id: 1,
            icon: "html5",
            title: "Frontend Development",
            desc: "HTML5, CSS3, JavaScript, React.js, Responsive UI",
            percent: 95,
            level: "Advanced"
        },
        {
            id: 2,
            icon: "wordpress",
            title: "WordPress Development",
            desc: "Custom websites, Elementor Pro, Business portals",
            percent: 90,
            level: "Advanced"
        },
        {
            id: 3,
            icon: "mobile",
            title: "Responsive Design",
            desc: "Mobile-first UI, Fluid Layouts, Modern CSS",
            percent: 92,
            level: "Advanced"
        },
        {
            id: 4,
            icon: "git",
            title: "Version Control",
            desc: "Git, GitHub Workflows & Collaboration",
            percent: 80,
            level: "Intermediate"
        },
        {
            id: 5,
            icon: "cloud",
            title: "API Integration",
            desc: "REST APIs, Async JavaScript, Express.js",
            percent: 82,
            level: "Intermediate"
        },
        {
            id: 6,
            icon: "seo",
            title: "SEO & Performance",
            desc: "On-page Optimization, Accessibility & Web Vitals",
            percent: 80,
            level: "Intermediate"
        }
    ],

    services: [
        {
            id: 1,
            icon: "code",
            title: "Frontend Development",
            description: "Building modern, responsive, and high-performance websites using HTML5, CSS3, JavaScript (ES6+), and React.js."
        },
        {
            id: 2,
            icon: "wordpress",
            title: "WordPress Development",
            description: "Creating professional WordPress business websites, candidate job portals, and Elementor Pro-based solutions."
        },
        {
            id: 3,
            icon: "palette",
            title: "Responsive UI/UX Design",
            description: "Designing clean, attractive, and user-friendly interfaces with mobile-first layouts tailored for every device."
        },
        {
            id: 4,
            icon: "server",
            title: "API & Backend Integration",
            description: "Integrating REST APIs into React applications and managing Node.js/Express contact backends for interactive web applications."
        },
        {
            id: 5,
            icon: "bolt",
            title: "Website Optimization",
            description: "Improving website loading speed, SEO structure, accessibility, and overall core web vitals for optimal search ranking."
        },
        {
            id: 6,
            icon: "mobile",
            title: "Cross-Platform Mobile Apps",
            description: "Developing beginner-friendly cross-platform Flutter applications with responsive layouts and clean user interfaces."
        }
    ],

    /**
     * Complete Portfolio Projects Catalog
     * Supports:
     * - id, slug, title, category, projectType, technology
     * - shortDescription, fullDescription, description, details
     * - features, techStack, frontend, backend, database, dataset
     * - githubUrl, github, liveUrl, demo
     * - thumbnail, cardImage, modalImage, gallery, images
     * - demoVideo, video, featured, status
     *
     * Valid Project Types:
     * - "Personal Project"
     * - "Internship Project"
     * - "Academic Project"
     * - "Client Project"
     *
     * All media fields are optional.
     */
    projects: [
        {
            id: 1,
            slug: "autolux-car-dealership",
            title: "AutoLux Car Dealership",
            category: "Web Development",
            projectType: "Personal Project",
            technology: "JavaScript",
            shortDescription: "Premium responsive car dealership website featuring vehicle catalog, booking UI, services, blog pages, and interactive filters.",
            fullDescription: "AutoLux is a modern responsive car dealership web platform built with HTML5, CSS3, and Vanilla JavaScript. It delivers an intuitive vehicle browsing experience with category filtering, detailed vehicle inspection cards, test-drive booking interface, pricing breakdowns, client testimonials, and full responsiveness across mobile and desktop devices.",
            description: "AutoLux is a modern responsive car dealership website built using HTML, CSS and JavaScript. It includes car listings, booking UI, services, blog pages and contact section with smooth animations and mobile friendly layout.",
            details: "AutoLux is a modern responsive car dealership website built using HTML, CSS and JavaScript. It includes car listings, booking UI, services, blog pages and contact section with smooth animations and mobile friendly layout.",
            features: [
                "Vehicle showcase with interactive category filtering",
                "Test-drive and consultation booking UI",
                "Services and automotive blog presentation",
                "Mobile-first responsive layout with smooth transitions"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript"],
            frontend: "HTML5, CSS3, JavaScript (ES6+)",
            backend: null,
            database: null,
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/car-dealership-website",
            github: "https://github.com/sana-javed-04/car-dealership-website",
            liveUrl: null,
            demo: null,
            demoVideo: "/images/Car Dealing V.mp4",
            video: "/images/Car Dealing V.mp4",
            thumbnail: "/images/autolux.png",
            cardImage: "/images/autolux.png",
            modalImage: "/images/Car Dealing.png",
            gallery: [
                "/images/autolux.png",
                "/images/Car Dealing.png"
            ],
            images: [
                "/images/autolux.png",
                "/images/Car Dealing.png"
            ],
            status: "Completed",
            featured: true
        },
        {
            id: 2,
            slug: "luxury-interior-studio",
            title: "Luxury Interior Studio",
            category: "UI/UX Design",
            projectType: "Personal Project",
            technology: "JavaScript",
            shortDescription: "Elegant interior design agency website featuring portfolio showcase, pricing tables, and modern UI micro-interactions.",
            fullDescription: "Luxury Interior Studio is a premium web application designed for architectural and interior design firms. Built using modern CSS layouts, semantic HTML5, and JavaScript, it presents an aesthetic gallery, project case studies, transparent service pricing matrices, client inquiries, and fluid mobile navigation.",
            description: "Luxury Interior Studio is a premium UI project designed with elegant sections, smooth animations, pricing, portfolio showcase and modern responsive layouts for interior design agencies.",
            details: "Luxury Interior Studio is a premium UI project designed with elegant sections, smooth animations, pricing, portfolio showcase and modern responsive layouts for interior design agencies.",
            features: [
                "Elegant agency portfolio showcase grid",
                "Service tiers and transparent pricing tables",
                "Case study visual presentation",
                "Modern CSS micro-interactions and mobile responsive layout"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
            frontend: "HTML5, CSS3, JavaScript",
            backend: null,
            database: null,
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/luxury-interior-design-studio",
            github: "https://github.com/sana-javed-04/luxury-interior-design-studio",
            liveUrl: null,
            demo: null,
            demoVideo: "/images/Interior UI V.mp4",
            video: "/images/Interior UI V.mp4",
            thumbnail: "/images/interior.png",
            cardImage: "/images/interior.png",
            modalImage: "/images/Interior UI.png",
            gallery: [
                "/images/interior.png",
                "/images/Interior UI.png"
            ],
            images: [
                "/images/interior.png",
                "/images/Interior UI.png"
            ],
            status: "Completed",
            featured: true
        },
        {
            id: 3,
            slug: "food-point-restaurant",
            title: "Food Point Restaurant",
            category: "Web Development",
            projectType: "Personal Project",
            technology: "JavaScript",
            shortDescription: "Responsive culinary restaurant website with interactive categorized menu, online table reservation, and AOS animations.",
            fullDescription: "Food Point Restaurant is a modern digital restaurant portal created with HTML5, CSS3, JavaScript, and AOS (Animate on Scroll). It features dynamic food menu categorization, a reservation booking form, customer review carousels, chef introductions, and location information.",
            description: "Food Point Restaurant is a responsive restaurant website featuring menu showcase, reservation form, customer testimonials, animations and interactive sections built with HTML, CSS and JavaScript.",
            details: "Food Point Restaurant is a responsive restaurant website featuring menu showcase, reservation form, customer testimonials, animations and interactive sections built with HTML, CSS and JavaScript.",
            features: [
                "Interactive categorized food and drink menu",
                "Online table booking and reservation modal",
                "Customer testimonial slider with rating indicators",
                "AOS scroll animations with zero layout shift"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript", "AOS"],
            frontend: "HTML5, CSS3, JavaScript, AOS Library",
            backend: null,
            database: null,
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/food-point-restaurant-website",
            github: "https://github.com/sana-javed-04/food-point-restaurant-website",
            liveUrl: null,
            demo: null,
            demoVideo: "/images/Food Point V.mp4",
            video: "/images/Food Point V.mp4",
            thumbnail: "/images/food.png",
            cardImage: "/images/food.png",
            modalImage: "/images/Food Point.png",
            gallery: [
                "/images/food.png",
                "/images/Food Point.png"
            ],
            images: [
                "/images/food.png",
                "/images/Food Point.png"
            ],
            status: "Completed",
            featured: true
        },
        {
            id: 4,
            slug: "kind-heart-charity",
            title: "Kind Heart Charity",
            category: "Web Development",
            projectType: "Personal Project",
            technology: "JavaScript",
            shortDescription: "Responsive non-profit charity website featuring donation campaigns, volunteer registration, and event schedules.",
            fullDescription: "Kind Heart Charity is a responsive non-profit web platform crafted with HTML5, CSS3, and JavaScript. Designed to amplify social impact, it includes cause donation highlights, volunteer registration workflows, event schedules, community impact statistics, and an accessible UI.",
            description: "Kind Heart Charity is a responsive non-profit website containing donation campaigns, volunteer registration, events, testimonials and modern responsive interface.",
            details: "Kind Heart Charity is a responsive non-profit website containing donation campaigns, volunteer registration, events, testimonials and modern responsive interface.",
            features: [
                "Donation causes and campaign goal progress bars",
                "Volunteer sign-up flow and community forms",
                "Upcoming charity events and workshop calendar",
                "Mobile-first responsive architecture"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript"],
            frontend: "HTML5, CSS3, JavaScript",
            backend: null,
            database: null,
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/kind-heart-charity-clone",
            github: "https://github.com/sana-javed-04/kind-heart-charity-clone",
            liveUrl: null,
            demo: null,
            demoVideo: "/images/Heart Charity V.mp4",
            video: "/images/Heart Charity V.mp4",
            thumbnail: "/images/heart.png",
            cardImage: "/images/heart.png",
            modalImage: "/images/Heart Charity.png",
            gallery: [
                "/images/heart.png",
                "/images/Heart Charity.png"
            ],
            images: [
                "/images/heart.png",
                "/images/Heart Charity.png"
            ],
            status: "Completed",
            featured: false
        },
        {
            id: 5,
            slug: "react-developer-portfolio",
            title: "Personal Developer Portfolio (React.js)",
            category: "Web Development",
            projectType: "Internship Project",
            technology: "React.js",
            shortDescription: "Modern, responsive multi-page developer portfolio built with React 19, Vite, React Router, and Express.js contact backend.",
            fullDescription: "A high-performance personal developer portfolio engineered using React.js, Vite, React Router, CSS custom properties, and an Express.js nodemailer backend. Developed independently during the Codiora House (Private) Limited internship, it features centralized in-memory data management, dynamic project filtering, multi-page client-side routing, dark/light theme switching with local persistence, and automated contact notifications.",
            description: "Modern, responsive multi-page developer portfolio engineered with React 19, Vite, React Router, and an Express.js contact backend.",
            details: "Modern, responsive multi-page developer portfolio engineered with React 19, Vite, React Router, and an Express.js contact backend.",
            features: [
                "Multi-page architecture with React Router and URL-driven project details",
                "Centralized single-source-of-truth content repository",
                "Dynamic search and multi-criteria category & technology filters",
                "Express.js backend contact endpoint with input sanitization and email dispatch",
                "Adaptive dark and light modes with persistent localStorage",
                "Production-optimized Vite build and Vercel SPA deployment configuration"
            ],
            techStack: ["React.js", "Vite", "React Router", "CSS3", "Express.js", "Node.js"],
            frontend: "React 19, Vite, React Router, Vanilla CSS3",
            backend: "Node.js, Express.js",
            database: null,
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/portfolio-react-express-api",
            github: "https://github.com/sana-javed-04/portfolio-react-express-api",
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: "/images/hero.webp",
            cardImage: "/images/hero.webp",
            modalImage: "/images/hero.webp",
            gallery: [
                "/images/hero.webp"
            ],
            images: [
                "/images/hero.webp"
            ],
            status: "Completed",
            featured: true
        },
        {
            id: 6,
            slug: "pulsefit-elite-club",
            title: "PulseFit Elite Longevity Club",
            category: "Web Development",
            projectType: "Internship Project",
            technology: "JavaScript",
            shortDescription: "Luxury high-performance athletic and longevity club website with biometric training showcase and Swiper slider.",
            fullDescription: "PulseFit Elite is a luxury performance gym and longevity club web platform engineered as Project 02 for The Sky Gen Web Development internship. It offers biometric training overviews, Olympic powerlifting schedules, contrast therapy services, tailored nutrition guides, interactive Swiper carousels, and AOS scroll reveals.",
            description: "Luxury high-performance athletic and longevity club website featuring biometric training showcase, Swiper carousel, and responsive layouts across desktop, tablet, and mobile.",
            details: "Luxury high-performance athletic and longevity club website featuring biometric training showcase, Swiper carousel, and responsive layouts across desktop, tablet, and mobile.",
            features: [
                "Luxury athletic club branding with Space Grotesk & Outfit typography",
                "Interactive membership tiers and biometric recovery showcases",
                "Swiper.js image and testimonial carousel integration",
                "AOS scroll animations and responsive multi-device layouts (desktop, tablet, mobile)"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript", "Swiper.js", "AOS"],
            frontend: "HTML5, CSS3, JavaScript, Swiper.js, AOS Library",
            backend: null,
            database: null,
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/tsg-webdev-p02-sanajaved",
            github: "https://github.com/sana-javed-04/tsg-webdev-p02-sanajaved",
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: "/images/projects/p2-laptop.png",
            cardImage: "/images/projects/p2-laptop.png",
            modalImage: "/images/projects/p2-laptop.png",
            gallery: [
                "/images/projects/p2-laptop.png",
                "/images/projects/p2-tablet.png",
                "/images/projects/p2-mobile.png"
            ],
            images: [
                "/images/projects/p2-laptop.png",
                "/images/projects/p2-tablet.png",
                "/images/projects/p2-mobile.png"
            ],
            status: "Completed",
            featured: true
        },
        {
            id: 7,
            slug: "aura-studio-platform",
            title: "AURA Studio Digital Platform",
            category: "Web Development",
            projectType: "Internship Project",
            technology: "JavaScript",
            shortDescription: "Multi-page editorial and design system platform with blog articles, single-post views, and contact flows.",
            fullDescription: "AURA Studio is an editorial frontend engineering and design systems platform developed as Project 03 for The Sky Gen Web Development internship. It features a complete multi-page architecture including an agency homepage, about studio background, curated engineering articles, individual post readers with rich typography, and interactive contact forms.",
            description: "Multi-page editorial design platform and technical article system featuring responsive typography, shared component layouts, and contact forms.",
            details: "Multi-page editorial design platform and technical article system featuring responsive typography, shared component layouts, and contact forms.",
            features: [
                "Complete multi-page web platform (Home, About, Blog, Post Single, Contact)",
                "Editorial design aesthetic with Playfair Display and Plus Jakarta Sans",
                "Modular shared header, responsive navigation, and footer components",
                "Accessible form inputs and clean semantic HTML5 markup"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript", "Design Systems"],
            frontend: "HTML5, CSS3, JavaScript (ES6+)",
            backend: null,
            database: null,
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/tsg-webdev-p03-sanajaved",
            github: "https://github.com/sana-javed-04/tsg-webdev-p03-sanajaved",
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: null,
            cardImage: null,
            modalImage: null,
            gallery: [],
            images: [],
            status: "Completed",
            featured: false
        },
        {
            id: 8,
            slug: "smart-career-guidance-platform",
            title: "Smart Student & Career Guidance Platform",
            category: "Backend & Database",
            projectType: "Academic Project",
            technology: "Full Stack",
            shortDescription: "Comprehensive education and career guidance portal with interactive dashboard, progress analytics, and resource management.",
            fullDescription: "A full-featured education and career advisory platform designed to empower students across Pakistan with personalized recommendations for university courses, internships, and entry-level jobs. Developed as a final academic university project, it includes an interactive student dashboard, admin management panels, student profile managers, career progress analytics, and curriculum resources.",
            description: "Personalized education and career advisory platform featuring interactive student dashboard, admin controls, progress analytics, and job recommendations.",
            details: "Personalized education and career advisory platform featuring interactive student dashboard, admin controls, progress analytics, and job recommendations.",
            features: [
                "Personalized career and university course recommendations",
                "Interactive student dashboard with academic progress tracking",
                "Administrative portal for resource and curriculum management",
                "Student profile customization and career milestones tracker"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript", "REST APIs", "Node.js"],
            frontend: "HTML5, CSS3, JavaScript",
            backend: "Node.js, Express REST API",
            database: "Relational / Document DB",
            dataset: "Academic curricula, university programs, internship datasets",
            githubUrl: null,
            github: null,
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: "/images/projects/career-hero.png",
            cardImage: "/images/projects/career-hero.png",
            modalImage: "/images/projects/career-hero.png",
            gallery: [
                "/images/projects/career-hero.png"
            ],
            images: [
                "/images/projects/career-hero.png"
            ],
            status: "Completed",
            featured: true
        },
        {
            id: 9,
            slug: "flutter-bmi-calculator",
            title: "Flutter BMI Calculator App",
            category: "Mobile Apps",
            projectType: "Personal Project",
            technology: "Flutter",
            shortDescription: "Interactive Body Mass Index health application with dynamic gender selection, height/weight sliders, and category diagnosis.",
            fullDescription: "An interactive health and fitness Flutter application for computing Body Mass Index (BMI). Features custom gender toggle cards, smooth animated height sliders, increment/decrement stepper controls for weight and age, instant diagnostic interpretation (underweight, normal, overweight), and personalized health tips.",
            description: "Interactive health Flutter application featuring animated height sliders, stepper inputs, real-time BMI calculations, and health classification.",
            details: "Interactive health Flutter application featuring animated height sliders, stepper inputs, real-time BMI calculations, and health classification.",
            features: [
                "Interactive gender selection with active state styling",
                "Smooth Cupertino/Material height slider controls",
                "Automated BMI formula calculation and diagnostic classification",
                "Clean health advice display and result recalculation flow"
            ],
            techStack: ["Flutter", "Dart", "Health UI"],
            frontend: "Flutter, Dart",
            backend: null,
            database: null,
            dataset: "WHO BMI Classification Guidelines",
            githubUrl: "https://github.com/sana-javed-04/bmi-calculator-flutter",
            github: "https://github.com/sana-javed-04/bmi-calculator-flutter",
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: "/images/projects/bmi-1.png",
            cardImage: "/images/projects/bmi-1.png",
            modalImage: "/images/projects/bmi-1.png",
            gallery: [
                "/images/projects/bmi-1.png",
                "/images/projects/bmi-2.png"
            ],
            images: [
                "/images/projects/bmi-1.png",
                "/images/projects/bmi-2.png"
            ],
            status: "Completed",
            featured: true
        },
        {
            id: 10,
            slug: "flutter-currency-converter",
            title: "Flutter Currency Converter App",
            category: "Mobile Apps",
            projectType: "Personal Project",
            technology: "Flutter",
            shortDescription: "Fast, clean mobile currency converter supporting instant multi-currency conversions and offline calculation logic.",
            fullDescription: "A Flutter mobile utility application designed for fast, accurate foreign currency conversions. Features interactive currency selector chips, instantaneous calculation updates as the user types, clear numerical keypad handling, and responsive mobile UI built with Dart.",
            description: "Offline-capable mobile currency converter in Flutter supporting rapid exchange rate calculations and intuitive currency selection.",
            details: "Offline-capable mobile currency converter in Flutter supporting rapid exchange rate calculations and intuitive currency selection.",
            features: [
                "Instant multi-currency exchange calculation logic",
                "Interactive currency pickers and visual currency chips",
                "Custom numerical input validation and formatters",
                "Responsive Flutter Material UI for Android and iOS"
            ],
            techStack: ["Flutter", "Dart", "Mobile UI"],
            frontend: "Flutter, Dart",
            backend: null,
            database: "Local Cache / Key-Value Store",
            dataset: "Exchange Rate Tables",
            githubUrl: "https://github.com/sana-javed-04/offline-currency-converter-flutter",
            github: "https://github.com/sana-javed-04/offline-currency-converter-flutter",
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: null,
            cardImage: null,
            modalImage: null,
            gallery: [],
            images: [],
            status: "Completed",
            featured: false
        },
        {
            id: 11,
            slug: "flutter-news-app",
            title: "Flutter News Application",
            category: "Mobile Apps",
            projectType: "Personal Project",
            technology: "Flutter",
            shortDescription: "Cross-platform mobile application providing real-time global news headlines, category filtering, and article reader.",
            fullDescription: "A cross-platform mobile news application built with Flutter and Dart. It consumes real-time news REST APIs to fetch breaking global headlines, categorize articles by technology, business, entertainment, and sports, and render smooth reader views with responsive layouts across Android and iOS devices.",
            description: "Cross-platform mobile news reader developed with Flutter and Dart, integrating news REST APIs for categorized headline delivery.",
            details: "Cross-platform mobile news reader developed with Flutter and Dart, integrating news REST APIs for categorized headline delivery.",
            features: [
                "Real-time news headlines fetched via REST API integration",
                "Category-based filtering (Technology, Business, Sports, Health)",
                "Detailed news article reader with high-resolution imagery",
                "Clean Flutter widget tree with responsive mobile layout"
            ],
            techStack: ["Flutter", "Dart", "REST API", "Mobile App Development"],
            frontend: "Flutter, Dart",
            backend: "News REST API",
            database: null,
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/flutter-news-app",
            github: "https://github.com/sana-javed-04/flutter-news-app",
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: null,
            cardImage: null,
            modalImage: null,
            gallery: [],
            images: [],
            status: "Completed",
            featured: false
        },
        {
            id: 12,
            slug: "smart-academy-management-system",
            title: "Smart Academy Management System (Python)",
            category: "Python & C++",
            projectType: "Academic Project",
            technology: "Python",
            shortDescription: "Terminal-based education portal in Python offering academic level routing, subject curricula, and student course enrolment.",
            fullDescription: "A structured academic management console application engineered in Python 3. Developed for university coursework (CS-308: Programming Fundamentals), it models an academy's academic workflow including secondary classes (9th & 10th), intermediate classes (11th & 12th), programming curriculum tracks, fee computation, and student course enrollment.",
            description: "Console-based academic management system written in Python 3, featuring curriculum routing, class subject management, and student enrollments.",
            details: "Console-based academic management system written in Python 3, featuring curriculum routing, class subject management, and student enrollments.",
            features: [
                "Multi-tier class and subject curriculum navigation",
                "Programming and computer science elective tracking",
                "Student fee calculation and academic catalog display",
                "Formatted terminal UI using ANSI color sequencing and pattern matching"
            ],
            techStack: ["Python 3", "Programming Fundamentals", "CLI"],
            frontend: "Python ANSI CLI",
            backend: "Python 3 Core Logic",
            database: null,
            dataset: "Secondary & Intermediate Syllabus Registry",
            githubUrl: null,
            github: null,
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: null,
            cardImage: null,
            modalImage: null,
            gallery: [],
            images: [],
            status: "Completed",
            featured: false
        },
        {
            id: 13,
            slug: "custom-wordpress-business-sites",
            title: "Custom WordPress Business Websites",
            category: "WordPress",
            projectType: "Client Project",
            technology: "WordPress",
            shortDescription: "Custom business websites, job portals, chauffeur service booking sites, and high-performance blogs via Elementor Pro.",
            fullDescription: "A collection of client and demonstration business websites delivered using WordPress CMS and Elementor Pro. Includes custom job boards with candidate submission workflows, luxury chauffeur and transport reservation portals with quote calculators, SEO-optimized business blogs, and mobile-first responsive landing pages.",
            description: "Custom WordPress and Elementor Pro web solutions including candidate job portals, luxury chauffeur booking platforms, and SEO blogs.",
            details: "Custom WordPress and Elementor Pro web solutions including candidate job portals, luxury chauffeur booking platforms, and SEO blogs.",
            features: [
                "Custom responsive layouts built with Elementor Pro and lightweight themes",
                "Service booking and consultation request forms with email integration",
                "On-page SEO optimization, clean URL permalinks, and meta tags",
                "Performance optimization with image compression and caching"
            ],
            techStack: ["WordPress", "Elementor Pro", "PHP", "SEO", "CSS3"],
            frontend: "WordPress, Elementor Pro, Responsive CSS",
            backend: "WordPress CMS Core, PHP",
            database: "MySQL",
            dataset: null,
            githubUrl: null,
            github: null,
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: null,
            cardImage: null,
            modalImage: null,
            gallery: [],
            images: [],
            status: "Completed",
            featured: false
        },
        {
            id: 14,
            slug: "interactive-bear-login-form",
            title: "Interactive Animated Bear Login Form",
            category: "UI/UX Design",
            projectType: "Personal Project",
            technology: "JavaScript",
            shortDescription: "Delightful interactive login UI featuring a synchronized animated video mascot that tracks input focus and covers eyes on password entry.",
            fullDescription: "An entertaining and engaging user authentication interface created with HTML5, CSS3, and JavaScript. When the user focuses on the password field, the animated panda mascot dynamically covers its eyes, and peeks back when returning to the email input. Demonstrates creative DOM event listening and video playback synchronization.",
            description: "Interactive login experience featuring synchronized video animation that reacts dynamically to user focus and password inputs.",
            details: "Interactive login experience featuring synchronized video animation that reacts dynamically to user focus and password inputs.",
            features: [
                "Synchronized video mascot triggered by form input focus events",
                "Secure password toggle state tracking with visual feedback",
                "Clean modern card container layout",
                "Accessible form labels and mobile responsiveness"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript", "Micro-Interactions"],
            frontend: "HTML5, CSS3, JavaScript (DOM Events)",
            backend: null,
            database: null,
            dataset: null,
            githubUrl: null,
            github: null,
            liveUrl: null,
            demo: null,
            demoVideo: "/images/projects/panda.mp4",
            video: "/images/projects/panda.mp4",
            thumbnail: null,
            cardImage: null,
            modalImage: null,
            gallery: [],
            images: [],
            status: "Completed",
            featured: false
        },
        {
            id: 15,
            slug: "neomorphic-math-calculator",
            title: "Neomorphic Math Calculator",
            category: "Web Development",
            projectType: "Personal Project",
            technology: "JavaScript",
            shortDescription: "Modern neomorphic calculator with smooth calculations, keyboard support, and clean soft UI aesthetics.",
            fullDescription: "A responsive web calculator developed with HTML5, CSS3, and JavaScript featuring a soft-shadow neomorphic user interface, instant arithmetic evaluations, error handling for invalid operations, and keyboard input support.",
            description: "Modern neomorphic calculator featuring soft-shadow UI, instant arithmetic calculations, and responsive layout.",
            details: "Modern neomorphic calculator featuring soft-shadow UI, instant arithmetic calculations, and responsive layout.",
            features: [
                "Soft neomorphic dual-shadow UI design",
                "Instant evaluation of basic and decimal arithmetic expressions",
                "Keyboard event listener support for desktop speed",
                "Responsive touch-friendly layout for mobile devices"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript"],
            frontend: "HTML5, CSS3, JavaScript",
            backend: null,
            database: null,
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/neomorphic-math-calculator",
            github: "https://github.com/sana-javed-04/neomorphic-math-calculator",
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: "/images/Calculator.png",
            cardImage: "/images/Calculator.png",
            modalImage: "/images/Calculator.png",
            gallery: [
                "/images/Calculator.png"
            ],
            images: [
                "/images/Calculator.png"
            ],
            status: "Completed",
            featured: false
        },
        {
            id: 16,
            slug: "interactive-quiz-portal",
            title: "Interactive Quiz Portal",
            category: "Web Development",
            projectType: "Personal Project",
            technology: "JavaScript",
            shortDescription: "Dynamic web quiz application with real-time scoring, question progression, and instant result feedback.",
            fullDescription: "An interactive quiz system developed with JavaScript. It features dynamic question progression, answer tracking, instant score computation, and visual summary analytics upon completion.",
            description: "Dynamic quiz portal that calculates scores instantly, tracks question progression, and outputs performance breakdowns.",
            details: "Dynamic quiz portal that calculates scores instantly, tracks question progression, and outputs performance breakdowns.",
            features: [
                "Dynamic question queue and option selection",
                "Instant score tracking and review display",
                "Clean timer and progress indicator",
                "Fully responsive design for all screen sizes"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript"],
            frontend: "HTML5, CSS3, JavaScript",
            backend: null,
            database: null,
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/interactive-quiz-portal",
            github: "https://github.com/sana-javed-04/interactive-quiz-portal",
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: "/images/Quiz 1.png",
            cardImage: "/images/Quiz 1.png",
            modalImage: "/images/Quiz 1.png",
            gallery: [
                "/images/Quiz 1.png",
                "/images/Quiz 2.png",
                "/images/Quiz 3.png"
            ],
            images: [
                "/images/Quiz 1.png",
                "/images/Quiz 2.png",
                "/images/Quiz 3.png"
            ],
            status: "Completed",
            featured: false
        },
        {
            id: 17,
            slug: "todo-list-app",
            title: "TaskFlow To-Do Application",
            category: "Web Development",
            projectType: "Personal Project",
            technology: "JavaScript",
            shortDescription: "Productivity task manager application with LocalStorage data persistence, completion toggling, and task editing.",
            fullDescription: "A lightweight and responsive task management web app built with Vanilla JavaScript and HTML5 LocalStorage. Allows users to create, complete, edit, and filter daily tasks with persistence across browser sessions.",
            description: "Task manager with Local Storage support for persisting daily priorities, completion states, and easy item deletion.",
            details: "Task manager with Local Storage support for persisting daily priorities, completion states, and easy item deletion.",
            features: [
                "Full CRUD operations for daily tasks and checklists",
                "LocalStorage persistence across page refreshes",
                "Active vs completed task status filtering",
                "Minimalist, distraction-free user interface"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
            frontend: "HTML5, CSS3, JavaScript",
            backend: null,
            database: "Browser LocalStorage",
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/todo-list-app",
            github: "https://github.com/sana-javed-04/todo-list-app",
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: "/images/Todo 1.png",
            cardImage: "/images/Todo 1.png",
            modalImage: "/images/Todo 1.png",
            gallery: [
                "/images/Todo 1.png",
                "/images/Todo 2.png"
            ],
            images: [
                "/images/Todo 1.png",
                "/images/Todo 2.png"
            ],
            status: "Completed",
            featured: false
        },
        {
            id: 18,
            slug: "weather-insights-app",
            title: "Weather Insights Dashboard",
            category: "Web Development",
            projectType: "Personal Project",
            technology: "JavaScript",
            shortDescription: "Real-time weather application consuming OpenWeather REST API to display temperature, humidity, and atmospheric conditions.",
            fullDescription: "A live atmospheric weather application built with JavaScript Fetch API. Users can search any city globally to retrieve temperature, humidity, wind velocity, weather condition icons, and multi-day trends.",
            description: "Weather dashboard built using JavaScript Fetch API retrieving real-time weather information and meteorological metrics for global cities.",
            details: "Weather dashboard built using JavaScript Fetch API retrieving real-time weather information and meteorological metrics for global cities.",
            features: [
                "Real-time meteorological data fetching via REST API",
                "Dynamic city search with auto-complete and error handling",
                "Metric & imperial units display with weather icon mapping",
                "Responsive card layout with smooth status transitions"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript", "REST API"],
            frontend: "HTML5, CSS3, JavaScript",
            backend: "OpenWeatherMap REST API",
            database: null,
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/weather-insights-app",
            github: "https://github.com/sana-javed-04/weather-insights-app",
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: "/images/Weather 1.png",
            cardImage: "/images/Weather 1.png",
            modalImage: "/images/Weather 1.png",
            gallery: [
                "/images/Weather 1.png",
                "/images/Weather 2.png",
                "/images/Weather 3.png"
            ],
            images: [
                "/images/Weather 1.png",
                "/images/Weather 2.png",
                "/images/Weather 3.png"
            ],
            status: "Completed",
            featured: false
        },
        {
            id: 19,
            slug: "simon-memory-game",
            title: "Simon Memory Pattern Game",
            category: "Web Development",
            projectType: "Personal Project",
            technology: "JavaScript",
            shortDescription: "Classic sensory memory game with dynamic audio-visual color sequences and progressive difficulty levels.",
            fullDescription: "An interactive Simon Says memory pattern game engineered using HTML5, CSS3, and JavaScript. The engine creates random algorithmic color and sound sequences that the user must reproduce, scaling in difficulty at every round.",
            description: "Classic interactive Simon memory game built with Vanilla JavaScript, featuring sequence generators, level counters, and keypress handling.",
            details: "Classic interactive Simon memory game built with Vanilla JavaScript, featuring sequence generators, level counters, and keypress handling.",
            features: [
                "Algorithmic random sequence generation and progression",
                "Audio-visual feedback with CSS keyframe press effects",
                "High score tracking and instant game-over reset logic",
                "Zero-dependency pure Vanilla JS DOM implementation"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript"],
            frontend: "HTML5, CSS3, JavaScript",
            backend: null,
            database: null,
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/Simon-Game",
            github: "https://github.com/sana-javed-04/Simon-Game",
            liveUrl: null,
            demo: null,
            demoVideo: null,
            video: null,
            thumbnail: "/images/simon1.png",
            cardImage: "/images/simon1.png",
            modalImage: "/images/simon1.png",
            gallery: [
                "/images/simon1.png",
                "/images/simon2.png",
                "/images/simon3.png"
            ],
            images: [
                "/images/simon1.png",
                "/images/simon2.png",
                "/images/simon3.png"
            ],
            status: "Completed",
            featured: false
        },
        {
            id: 20,
            slug: "interactive-choice-webapp",
            title: "Interactive Choice Web App (Yes/No)",
            category: "UI/UX Design",
            projectType: "Personal Project",
            technology: "JavaScript",
            shortDescription: "Entertaining interactive web game featuring dynamic DOM physics where the 'No' button evasively moves on cursor hover.",
            fullDescription: "A playful JavaScript micro-app that challenges user input by dynamically repelling the 'No' target button away from the cursor upon hover, celebrating with confetti animations when 'Yes' is clicked.",
            description: "Interactive JavaScript entertainment game featuring dynamic button evasion, DOM physics, and victory confetti animations.",
            details: "Interactive JavaScript entertainment game featuring dynamic button evasion, DOM physics, and victory confetti animations.",
            features: [
                "Mathematical cursor evasion physics on mouse movement",
                "Confetti explosion celebrations upon affirmative selection",
                "Touch and mobile screen adaptation",
                "Lightweight pure JS micro-interaction experiment"
            ],
            techStack: ["HTML5", "CSS3", "JavaScript"],
            frontend: "HTML5, CSS3, JavaScript",
            backend: null,
            database: null,
            dataset: null,
            githubUrl: "https://github.com/sana-javed-04/interactive-choice-webapp",
            github: "https://github.com/sana-javed-04/interactive-choice-webapp",
            liveUrl: null,
            demo: null,
            demoVideo: "/images/Yes No.mp4",
            video: "/images/Yes No.mp4",
            thumbnail: "/images/Yes No1.png",
            cardImage: "/images/Yes No1.png",
            modalImage: "/images/Yes No1.png",
            gallery: [
                "/images/Yes No1.png"
            ],
            images: [
                "/images/Yes No1.png"
            ],
            status: "Completed",
            featured: false
        }
    ],

    /**
     * Backward compatibility array for mini projects
     */
    miniProjects: [
        {
            id: 1,
            icon: "🎮",
            title: "Simon Game",
            shortDescription: "Memory based game using JavaScript logic and pattern recognition.",
            details: "A classic interactive Simon Says Game built using HTML, CSS and Vanilla JavaScript. The game generates a random sequence of colors that the player must remember and repeat correctly.",
            images: [
                "/images/simon1.png",
                "/images/simon2.png",
                "/images/simon3.png"
            ],
            thumbnail: "/images/simon1.png",
            video: null,
            demoVideo: null,
            github: "https://github.com/sana-javed-04/Simon-Game",
            githubUrl: "https://github.com/sana-javed-04/Simon-Game",
            liveUrl: null
        },
        {
            id: 2,
            icon: "🧮",
            title: "Calculator App",
            shortDescription: "Modern neomorphic calculator with smooth calculations.",
            details: "A modern calculator developed using HTML, CSS and JavaScript featuring a neomorphic user interface, instant calculations and responsive layout.",
            images: [
                "/images/Calculator.png"
            ],
            thumbnail: "/images/Calculator.png",
            video: null,
            demoVideo: null,
            github: "https://github.com/sana-javed-04/neomorphic-math-calculator",
            githubUrl: "https://github.com/sana-javed-04/neomorphic-math-calculator",
            liveUrl: null
        },
        {
            id: 3,
            icon: "🧠",
            title: "Quiz App",
            shortDescription: "Dynamic quiz system with scoring and result generation.",
            details: "Interactive quiz application built with JavaScript. It calculates scores instantly, tracks answers dynamically and displays the final result after quiz completion.",
            images: [
                "/images/Quiz 1.png",
                "/images/Quiz 2.png",
                "/images/Quiz 3.png"
            ],
            thumbnail: "/images/Quiz 1.png",
            video: null,
            demoVideo: null,
            github: "https://github.com/sana-javed-04/interactive-quiz-portal",
            githubUrl: "https://github.com/sana-javed-04/interactive-quiz-portal",
            liveUrl: null
        },
        {
            id: 4,
            icon: "📝",
            title: "To-Do App",
            shortDescription: "Task manager with Local Storage support.",
            details: "A productivity application that allows users to create, edit and delete daily tasks. All data is stored using Local Storage for persistence.",
            images: [
                "/images/Todo 1.png",
                "/images/Todo 2.png"
            ],
            thumbnail: "/images/Todo 1.png",
            video: null,
            demoVideo: null,
            github: "https://github.com/sana-javed-04/todo-list-app",
            githubUrl: "https://github.com/sana-javed-04/todo-list-app",
            liveUrl: null
        },
        {
            id: 5,
            icon: "🎯",
            title: "Choice Game",
            shortDescription: "Funny interactive Yes / No game.",
            details: "Interactive JavaScript game featuring a moving 'No' button, confetti animation and dynamic DOM events for an entertaining user experience.",
            images: [
                "/images/Yes No1.png"
            ],
            thumbnail: "/images/Yes No1.png",
            video: "/images/Yes No.mp4",
            demoVideo: "/images/Yes No.mp4",
            github: "https://github.com/sana-javed-04/interactive-choice-webapp",
            githubUrl: "https://github.com/sana-javed-04/interactive-choice-webapp",
            liveUrl: null
        },
        {
            id: 6,
            icon: "🌦",
            title: "Weather App",
            shortDescription: "Real-time weather application using REST API.",
            details: "Weather dashboard built using JavaScript Fetch API. It retrieves real-time weather information, temperature, humidity and wind speed for cities worldwide.",
            images: [
                "/images/Weather 1.png",
                "/images/Weather 2.png",
                "/images/Weather 3.png"
            ],
            thumbnail: "/images/Weather 1.png",
            video: null,
            demoVideo: null,
            github: "https://github.com/sana-javed-04/weather-insights-app",
            githubUrl: "https://github.com/sana-javed-04/weather-insights-app",
            liveUrl: null
        }
    ],

    /**
     * Professional Internships & Work Experience
     * Sorted in reverse chronological order (most recent first).
     * Supports:
     * - id, company, role, employmentType, workType
     * - startDate, endDate, duration, certificateIssueDate
     * - description, responsibilities, skills
     * - certificateImage (optional), offerLetter (optional)
     */
    internships: [
        {
            id: 1,
            company: "The Sky Gen",
            role: "Web Developer Intern",
            employmentType: "Internship",
            workType: "Remote",
            startDate: "September 2026",
            endDate: "November 2026",
            duration: "September 2026 – November 2026",
            certificateIssueDate: "November 10, 2026",
            description: "Completed a structured remote web development internship building responsive web pages, integrating UI animation libraries, and implementing interactive user interfaces.",
            responsibilities: [
                "Built responsive web pages using HTML5, CSS3, and JavaScript.",
                "Integrated animation and UI libraries.",
                "Implemented smooth transitions, scroll effects, and interactive interfaces.",
                "Improved responsive layouts and debugged frontend code."
            ],
            skills: [
                "HTML5",
                "CSS3",
                "JavaScript",
                "Responsive Web Design",
                "Web Development"
            ],
            certificateImage: null, // Optional: will be linked once image file is added
            offerLetter: null
        },
        {
            id: 2,
            company: "Codiora House (Private) Limited",
            role: "Frontend Developer Intern",
            employmentType: "Internship",
            workType: "Remote",
            startDate: "June 2026",
            endDate: "August 2026",
            duration: "June 2026 – August 2026",
            certificateIssueDate: null,
            description: "Served as a Frontend Developer Intern, independently architecting and engineering a complete developer portfolio application using React.js and modern web standards.",
            responsibilities: [
                "Independently designed and developed a complete developer portfolio using React.js, HTML5, CSS3, and JavaScript.",
                "Implemented SEO best practices, semantic HTML, and meta tags.",
                "Integrated backend functionality for contact form submissions.",
                "Managed development, testing, and deployment on Vercel."
            ],
            skills: [
                "HTML5",
                "CSS3",
                "JavaScript",
                "React.js",
                "Responsive Web Design",
                "SEO"
            ],
            certificateImage: null, // Note: Completion certificate not available for this role
            offerLetter: null // Optional: offer letter document or image can be added here
        }
    ],

    /**
     * Professional Certificates Gallery
     * Supports:
     * - id, title, issuer, issueDate, image, credentialUrl
     */
    certificates: [
        {
            id: 1,
            title: "Professional Certification 1",
            issuer: null,
            issueDate: null,
            image: "/images/certificates/certificates-1.png",
            credentialUrl: null
        },
        {
            id: 2,
            title: "Professional Certification 2",
            issuer: null,
            issueDate: null,
            image: "/images/certificates/certificates-2.png",
            credentialUrl: null
        },
        {
            id: 3,
            title: "Professional Certification 3",
            issuer: null,
            issueDate: null,
            image: "/images/certificates/certificates-3.png",
            credentialUrl: null
        },
        {
            id: 4,
            title: "Professional Certification 4",
            issuer: null,
            issueDate: null,
            image: "/images/certificates/certificates-4.png",
            credentialUrl: null
        },
        {
            id: 5,
            title: "Professional Certification 5",
            issuer: null,
            issueDate: null,
            image: "/images/certificates/certificates-5.png",
            credentialUrl: null
        },
        {
            id: 6,
            title: "Professional Certification 6",
            issuer: null,
            issueDate: null,
            image: "/images/certificates/certificates-6.png",
            credentialUrl: null
        },
        {
            id: 7,
            title: "Professional Certification 7",
            issuer: null,
            issueDate: null,
            image: "/images/certificates/certificates-7.png",
            credentialUrl: null
        },
        {
            id: 8,
            title: "Professional Certification 8",
            issuer: null,
            issueDate: null,
            image: "/images/certificates/certificates-8.png",
            credentialUrl: null
        },
        {
            id: 9,
            title: "Professional Certification 9",
            issuer: null,
            issueDate: null,
            image: "/images/certificates/certificates-9.png",
            credentialUrl: null
        },
        {
            id: 10,
            title: "Professional Certification 10",
            issuer: null,
            issueDate: null,
            image: "/images/certificates/certificates-10.png",
            credentialUrl: null
        },
        {
            id: 11,
            title: "Professional Certification 11",
            issuer: null,
            issueDate: null,
            image: "/images/certificates/certificates-11.png",
            credentialUrl: null
        },
        {
            id: 12,
            title: "Professional Certification 12",
            issuer: null,
            issueDate: null,
            image: "/images/certificates/certificates-12.png",
            credentialUrl: null
        }
    ],

    blogs: [
        {
            id: 1,
            title: "Modern CSS Techniques",
            category: "CSS",
            date: "June 2026",
            cardImage: "/images/modern-css.jpg",
            modalImage: "/images/modern-css.jpg",
            shortDescription: "Using Flexbox, Grid and animations effectively.",
            details: "Modern CSS provides powerful tools like Flexbox, CSS Grid, Variables and Animations. These techniques help developers build responsive, maintainable and visually appealing interfaces with less code and better performance."
        },
        {
            id: 2,
            title: "Responsive Web Design",
            category: "Frontend",
            date: "June 2026",
            cardImage: "/images/responsive-design.jpg",
            modalImage: "/images/responsive-design.jpg",
            shortDescription: "Learn how responsive layouts improve user experience.",
            details: "Responsive Web Design ensures websites work perfectly on desktop, tablet and mobile devices by using flexible layouts, media queries and responsive images."
        },
        {
            id: 3,
            title: "JavaScript DOM Mastery",
            category: "JavaScript",
            date: "June 2026",
            cardImage: "/images/javascript-dom.jpg",
            modalImage: "/images/javascript-dom.jpg",
            shortDescription: "Understanding DOM manipulation and events.",
            details: "The Document Object Model allows JavaScript to update page content dynamically, respond to events and create rich user interactions. Mastering the DOM is an essential frontend development skill."
        }
    ],

    testimonials: [
        {
            id: 1,
            name: "John Smith",
            position: "Business Owner",
            image: "/images/client1.jpg",
            rating: 5,
            review: "Sana delivered an outstanding website with clean code, responsive design and excellent communication throughout the project."
        },
        {
            id: 2,
            name: "Emily Johnson",
            position: "Startup Founder",
            image: "/images/client2.jpg",
            rating: 5,
            review: "Highly professional frontend developer. The final product exceeded expectations and was delivered on time."
        },
        {
            id: 3,
            name: "Michael Brown",
            position: "UI Designer",
            image: "/images/client3.jpg",
            rating: 5,
            review: "Amazing attention to detail, modern UI implementation and smooth animations. Great experience working together."
        }
    ],

    contact: {
        heading: "Let's Work Together",
        title: "Get In Touch",
        description: "Have a project idea, freelance opportunity, or collaboration? Feel free to reach out.",
        email: "sanajaved0411@gmail.com",
        phone: "03257790143",
        location: "Punjab, Pakistan",
        social: {
            github: "https://github.com/sana-javed-04",
            linkedin: "https://www.linkedin.com/in/sana-javed-dev/",
            fiverr: "https://www.fiverr.com/users/sanajaved_dev/"
        }
    },

    footer: {
        copyright: "© 2026 Sana Javed. All Rights Reserved.",
        tagline: "Frontend Developer | React Developer | WordPress Developer",
        github: "https://github.com/sana-javed-04",
        linkedin: "https://www.linkedin.com/in/sana-javed-dev/",
        fiverr: "https://www.fiverr.com/users/sanajaved_dev/"
    }
};

export default portfolioData;
