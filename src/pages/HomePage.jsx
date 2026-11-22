import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCalendarAlt, FaMapMarkerAlt, FaCheck } from "react-icons/fa";
import { FiServer, FiDatabase, FiCode } from "react-icons/fi";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Services from "../components/Services";
import ProjectCard from "../components/ProjectCard";
import SEO from "../components/SEO";
import { getAbout, getProjects, getInternships } from "../api/portfolioApi";

export default function HomePage() {
    const [about, setAbout] = useState(null);
    const [featuredProjects, setFeaturedProjects] = useState([]);
    const [internships, setInternships] = useState([]);
    const [totalProjectsCount, setTotalProjectsCount] = useState(0);

    useEffect(() => {
        async function loadHomeData() {
            const [aboutData, projectsData, internshipsData] = await Promise.all([
                getAbout(),
                getProjects(),
                getInternships()
            ]);
            setAbout(aboutData);
            setInternships(internshipsData || []);

            // Prioritize the 3 flagship projects (ShareShelf, HissaClub, Scentsation)
            const all = projectsData || [];
            setTotalProjectsCount(all.length);
            const flagships = all.filter((p) =>
                p.slug === "shareshelf" ||
                p.slug === "hissaclub" ||
                p.slug === "scentsation-perfume-ecommerce"
            );
            const others = all.filter((p) =>
                p.featured &&
                p.slug !== "shareshelf" &&
                p.slug !== "hissaclub" &&
                p.slug !== "scentsation-perfume-ecommerce"
            );

            // Display top 3 flagship projects plus next top featured
            setFeaturedProjects([...flagships, ...others].slice(0, 4));
        }
        loadHomeData();
    }, []);

    const heading = about?.heading || "Engineering Complete Web Solutions from Database to Interface";
    const bioParagraphs = about?.bioParagraphs || [
        "I am a Computer Science professional and Full-Stack Developer specializing in building end-to-end web applications. My expertise bridges clean, component-driven frontend architecture with secure, performant backend services and databases.",
        "From architecting relational and document databases to designing RESTful APIs and crafting pixel-perfect, responsive user interfaces, I focus on delivering reliable, scalable, and intuitive software."
    ];

    const homeSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": "https://portfolio-react-express-api.vercel.app/#person",
                name: "Sana Javed",
                jobTitle: "Full-Stack Web Developer",
                url: "https://portfolio-react-express-api.vercel.app/",
                sameAs: [
                    "https://github.com/sana-javed-04",
                    "https://www.linkedin.com/in/sana-javed-dev/",
                    "https://www.fiverr.com/users/sanajaved_dev/"
                ],
                knowsAbout: [
                    "Full-Stack Web Development",
                    "React.js",
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "RESTful APIs",
                    "JavaScript (ES6+)",
                    "HTML5 & CSS3",
                    "Database Architecture",
                    "Vercel Serverless"
                ]
            },
            {
                "@type": "WebSite",
                "@id": "https://portfolio-react-express-api.vercel.app/#website",
                url: "https://portfolio-react-express-api.vercel.app/",
                name: "Sana Javed — Full-Stack Web Developer Portfolio",
                author: {
                    "@id": "https://portfolio-react-express-api.vercel.app/#person"
                }
            }
        ]
    };

    return (
        <main className="editorial-home-page" id="main-content">
            <SEO
                title="Sana Javed — Full-Stack Web Developer"
                description="Full-Stack Web Developer specializing in React.js, Node.js, Express, and MongoDB. Engineering robust, scalable, and modern digital applications."
                canonical="/"
                schema={homeSchema}
            />

            {/* 1. Full-Stack Developer Hero */}
            <Hero />

            {/* 2. Engineering Philosophy & Identity */}
            <section className="section editorial-philosophy-section" data-aos="fade-up">
                <div className="container">
                    <div className="section-eyebrow-center">FULL-STACK PHILOSOPHY</div>
                    <h2 className="editorial-section-title">{heading}</h2>

                    <div className="philosophy-grid">
                        <div className="philosophy-content" data-aos="fade-right">
                            {bioParagraphs.map((para, idx) => (
                                <p key={idx} className="philosophy-paragraph">{para}</p>
                            ))}

                            <div className="philosophy-highlights">
                                <div className="highlight-item">
                                    <span className="highlight-icon"><FiCode /></span>
                                    <div>
                                        <strong>Component-Driven Architecture</strong>
                                        <p>Declarative React UIs optimized for modularity, reusability, and state predictability.</p>
                                    </div>
                                </div>

                                <div className="highlight-item">
                                    <span className="highlight-icon"><FiServer /></span>
                                    <div>
                                        <strong>Robust RESTful API Services</strong>
                                        <p>Clean Express.js backends with JWT authentication, validation middleware, and rate limiting.</p>
                                    </div>
                                </div>

                                <div className="highlight-item">
                                    <span className="highlight-icon"><FiDatabase /></span>
                                    <div>
                                        <strong>Reliable Data Modeling</strong>
                                        <p>Disciplined schema design in MongoDB, query optimization, and structured data integrity.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="philosophy-cta-row">
                                <Link to="/about" className="btn-primary-action">
                                    <span>Learn More About My Background</span>
                                    <FaArrowRight />
                                </Link>
                            </div>
                        </div>

                        <div className="philosophy-stats-card" data-aos="fade-left">
                            <h3 className="card-heading">Engineering Profile</h3>

                            <div className="stat-entry">
                                <span className="entry-label">Specialization</span>
                                <strong className="entry-value highlight-val">Full-Stack Web Development</strong>
                            </div>

                            <div className="stat-entry">
                                <span className="entry-label">Core Stack</span>
                                <strong className="entry-value">MERN (React, Node, Express, Mongo)</strong>
                            </div>

                            <div className="stat-entry">
                                <span className="entry-label">Education</span>
                                <strong className="entry-value">BS Computer Science (In Progress)</strong>
                            </div>

                            <div className="stat-entry">
                                <span className="entry-label">Location &amp; Work</span>
                                <strong className="entry-value">Punjab, Pakistan • Remote / Global</strong>
                            </div>

                            <div className="stat-entry">
                                <span className="entry-label">Availability</span>
                                <strong className="entry-value status-available">Open for Full-Stack Roles</strong>
                            </div>

                            <div className="card-footer-action">
                                <Link to="/contact" className="btn-secondary-action full-width-btn">
                                    Discuss an Engineering Project
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Featured Flagship Projects Showcase */}
            <section className="section editorial-projects-showcase" data-aos="fade-up">
                <div className="container">
                    <div className="section-header-row">
                        <div>
                            <span className="section-eyebrow">PORTFOLIO SPOTLIGHT</span>
                            <h2 className="editorial-section-title">Featured Full-Stack Projects</h2>
                            <p className="section-subtitle">
                                Production-grade web applications showcasing end-to-end architecture, API contracts, and database integration.
                            </p>
                        </div>
                        <Link to="/projects" className="desktop-view-all-link">
                            View All {totalProjectsCount ? `${totalProjectsCount}+` : "20+"} Projects <FaArrowRight />
                        </Link>
                    </div>

                    <div className="projects-editorial-grid">
                        {featuredProjects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                            />
                        ))}
                    </div>

                    <div className="mobile-view-all-cta">
                        <Link to="/projects" className="btn-primary-action">
                            <span>Browse Complete Project Catalog</span>
                            <FaArrowRight />
                        </Link>
                    </div>
                </div>
            </section>

            {/* 4. Technical Expertise & Engineering Pillars */}
            <Skills />

            {/* 5. Professional Experience & Internships */}
            <section className="section editorial-experience-section" data-aos="fade-up">
                <div className="container">
                    <div className="section-eyebrow-center">TRACK RECORD</div>
                    <h2 className="editorial-section-title text-center">Professional Experience &amp; Internships</h2>
                    <p className="section-subtitle text-center max-w-700">
                        Verified remote software engineering experience delivering production web interfaces and scalable features.
                    </p>

                    <div className="experience-timeline-container">
                        {internships.map((exp) => (
                            <div key={exp.id} className="timeline-card" data-aos="fade-up">
                                <div className="timeline-header">
                                    <div className="role-company">
                                        <h3 className="role-title">{exp.role}</h3>
                                        <div className="company-badge-wrap">
                                            <span className="company-name">{exp.company}</span>
                                            <span className="type-badge">{exp.type}</span>
                                        </div>
                                    </div>
                                    <div className="duration-location">
                                        <span className="duration"><FaCalendarAlt /> {exp.duration}</span>
                                        <span className="location"><FaMapMarkerAlt /> {exp.location}</span>
                                    </div>
                                </div>

                                <p className="experience-summary">{exp.description}</p>

                                <ul className="responsibilities-list">
                                    {exp.responsibilities.map((resp, i) => (
                                        <li key={i}>
                                            <span className="bullet-check"><FaCheck /></span>
                                            <span>{resp}</span>
                                        </li>
                                    ))}
                                </ul>

                                {exp.technologies && (
                                    <div className="experience-tech-tags">
                                        {exp.technologies.map((t) => (
                                            <span key={t} className="tech-badge">{t}</span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="experience-cta-center">
                        <Link to="/experience" className="btn-secondary-action">
                            View Full Internship Credentials &amp; Details &rarr;
                        </Link>
                    </div>
                </div>
            </section>

            {/* 6. Development Capabilities & Services */}
            <Services />

            {/* 7. Contact Callout Banner */}
            <section className="section editorial-contact-cta-section" data-aos="fade-up">
                <div className="container">
                    <div className="contact-cta-card">
                        <span className="cta-eyebrow">START A CONVERSATION</span>
                        <h2 className="cta-headline">Have an ambitious full-stack project in mind?</h2>
                        <p className="cta-description">
                            Whether you're looking for a dedicated Full-Stack Developer for your team or need a robust custom web platform engineered from scratch, I'm ready to contribute.
                        </p>
                        <div className="cta-button-group">
                            <Link to="/contact" className="btn-primary-action large-btn">
                                <span>Get In Touch Today</span>
                                <FaArrowRight />
                            </Link>
                            <Link to="/projects" className="btn-secondary-action large-btn">
                                <span>Inspect Technical Catalog</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
