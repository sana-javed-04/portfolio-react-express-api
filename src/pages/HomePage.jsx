import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import SEO from "../components/SEO";
import { getAbout, getProjects, getContact } from "../api/portfolioApi";

export default function HomePage() {
    const [about, setAbout] = useState(null);
    const [featuredProjects, setFeaturedProjects] = useState([]);
    const [totalProjectsCount, setTotalProjectsCount] = useState(0);
    const [whatsappUrl, setWhatsappUrl] = useState("https://wa.me/923257790143");

    useEffect(() => {
        async function loadHomeData() {
            const [aboutData, projectsData, contactData] = await Promise.all([
                getAbout(),
                getProjects(),
                getContact()
            ]);

            setAbout(aboutData);
            if (contactData?.whatsappUrl) {
                setWhatsappUrl(contactData.whatsappUrl);
            }

            const all = projectsData || [];
            setTotalProjectsCount(all.length);
            const featured = all.filter((p) => p.featured);
            setFeaturedProjects((featured.length > 0 ? featured : all).slice(0, 4));
        }
        loadHomeData();
    }, []);

    const heading =
        about?.heading || "Engineering Complete Web Solutions from Database to Interface";
    const summaryIntro =
        about?.bioParagraphs?.[0] ||
        "I am a Computer Science professional and Full-Stack Web Developer building responsive React & TypeScript interfaces, Express/Node APIs, and PostgreSQL/Supabase backends.";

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
                    "TypeScript",
                    "Node.js",
                    "Express.js",
                    "PostgreSQL",
                    "Supabase",
                    "RESTful APIs",
                    "JavaScript (ES6+)",
                    "HTML5 & CSS3"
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
                description="Full-Stack Web Developer specializing in React.js, TypeScript, Node.js, Express, and PostgreSQL/Supabase. Explore verified web applications and case studies."
                canonical="/"
                schema={homeSchema}
            />

            {/* 1. Hero Section */}
            <Hero />

            {/* 2. Short Engineering Introduction / About Preview */}
            <section className="section home-intro-section" data-aos="fade-up">
                <div className="container">
                    <div className="home-intro-card">
                        <div className="home-intro-copy">
                            <span className="section-eyebrow">ABOUT &amp; ENGINEERING FOCUS</span>
                            <h2 className="editorial-section-title">{heading}</h2>
                            <p className="home-intro-text">{summaryIntro}</p>
                        </div>
                        <div className="home-intro-actions">
                            <Link to="/about" className="btn-secondary-action">
                                <span>About, Experience &amp; Skills</span>
                                <FaArrowRight />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Selected Featured Projects (Verified Only) */}
            <section className="section editorial-projects-showcase" data-aos="fade-up">
                <div className="container">
                    <div className="section-header-row">
                        <div>
                            <span className="section-eyebrow">SELECTED WORK</span>
                            <h2 className="editorial-section-title">Featured Projects</h2>
                            <p className="section-subtitle">
                                Highlighted full-stack platforms and frontend applications verified against live repositories.
                            </p>
                        </div>
                        <Link to="/projects" className="desktop-view-all-link">
                            View All {totalProjectsCount ? `${totalProjectsCount}` : ""} Projects <FaArrowRight />
                        </Link>
                    </div>

                    <div className="projects-editorial-grid">
                        {featuredProjects.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>

                    <div className="mobile-view-all-cta">
                        <Link to="/projects" className="btn-primary-action">
                            <span>Browse All {totalProjectsCount} Projects</span>
                            <FaArrowRight />
                        </Link>
                    </div>
                </div>
            </section>

            {/* 4. Short Collaboration CTA */}
            <section className="section editorial-contact-cta-section" data-aos="fade-up">
                <div className="container">
                    <div className="contact-cta-card">
                        <span className="cta-eyebrow">COLLABORATE</span>
                        <h2 className="cta-headline">Have a web project or engineering role in mind?</h2>
                        <p className="cta-description">
                            Message me directly on WhatsApp for quick project discussions, or use the email contact form for detailed inquiries.
                        </p>
                        <div className="cta-button-group">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-primary-action large-btn btn-whatsapp"
                            >
                                <FaWhatsapp />
                                <span>Chat on WhatsApp</span>
                            </a>
                            <Link to="/contact" className="btn-secondary-action large-btn">
                                <span>Send Email Inquiry</span>
                                <FaArrowRight />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
