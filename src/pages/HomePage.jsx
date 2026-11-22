import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import ProjectCard from "../components/ProjectCard";
import SEO from "../components/SEO";
import { getAbout, getProjects } from "../api/portfolioApi";

export default function HomePage() {
    const [about, setAbout] = useState(null);
    const [featuredProjects, setFeaturedProjects] = useState([]);

    useEffect(() => {
        async function loadHomeData() {
            const [aboutData, projectsData] = await Promise.all([
                getAbout(),
                getProjects()
            ]);
            setAbout(aboutData);
            const featured = (projectsData || []).filter((p) => p.featured);
            setFeaturedProjects(featured.length > 0 ? featured.slice(0, 3) : (projectsData || []).slice(0, 3));
        }
        loadHomeData();
    }, []);

    const heading = about?.heading || "Passionate Developer with Creative Vision";
    const bioParagraph = about?.bioParagraphs?.[0] || "I am a BS Computer Science student from Pakistan, passionate about frontend development and digital design.";
    const tags = about?.tags || ["Problem Solving", "Responsive Design", "UI/UX Focus", "Clean Code"];

    const homeSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": "https://portfolio-react-express-api.vercel.app/#person",
                name: "Sana Javed",
                jobTitle: "Frontend Developer",
                url: "https://portfolio-react-express-api.vercel.app/",
                sameAs: [
                    "https://github.com/sana-javed-04",
                    "https://www.linkedin.com/in/sana-javed-dev/",
                    "https://www.fiverr.com/users/sanajaved_dev/"
                ],
                knowsAbout: [
                    "React.js",
                    "JavaScript",
                    "HTML5",
                    "CSS3",
                    "WordPress",
                    "Responsive Web Design",
                    "Flutter",
                    "SEO"
                ]
            },
            {
                "@type": "WebSite",
                "@id": "https://portfolio-react-express-api.vercel.app/#website",
                url: "https://portfolio-react-express-api.vercel.app/",
                name: "Sana Javed Portfolio",
                author: {
                    "@id": "https://portfolio-react-express-api.vercel.app/#person"
                }
            }
        ]
    };

    return (
        <>
            <SEO
                title="Home"
                description="Frontend Developer passionate about building modern, responsive, high-performance web applications with clean code and intuitive user interfaces."
                canonical="/"
                schema={homeSchema}
            />

            <Hero />

            {/* About Preview Section */}
            <section className="section" data-aos="fade-up">
                <div className="container">
                    <h2 className="section-title">About Me</h2>

                    <div className="about-grid">
                        <div className="about-left" data-aos="fade-right">
                            <h3>{heading}</h3>
                            <p>{bioParagraph}</p>

                            <div className="about-tags" style={{ marginBottom: "25px" }}>
                                {tags.map((tag) => (
                                    <span key={tag}>{tag}</span>
                                ))}
                            </div>

                            <Link to="/about" className="btn primary-btn">
                                View Full Bio & Details &rarr;
                            </Link>
                        </div>

                        <div className="about-card" data-aos="fade-left">
                            <div className="info-row">
                                <span>Name</span>
                                <strong>Sana Javed</strong>
                            </div>
                            <div className="info-row">
                                <span>Role</span>
                                <strong>Frontend Developer</strong>
                            </div>
                            <div className="info-row">
                                <span>Degree</span>
                                <strong>BS Computer Science</strong>
                            </div>
                            <div className="info-row">
                                <span>Status</span>
                                <strong>Open to Work & Remote Roles</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills Preview */}
            <Skills />

            {/* Featured Projects Preview */}
            <section className="section" data-aos="fade-up">
                <div className="container">
                    <h2 className="section-title">Featured Projects</h2>

                    <div className="projects-grid">
                        {featuredProjects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                            />
                        ))}
                    </div>

                    <div style={{ textAlign: "center", marginTop: "45px" }}>
                        <Link to="/projects" className="btn primary-btn">
                            View All Projects &rarr;
                        </Link>
                    </div>
                </div>
            </section>

            {/* Experience Preview Section */}
            <section className="section" style={{ background: "var(--section)" }} data-aos="fade-up">
                <div className="container" style={{ textAlign: "center", maxWidth: "800px" }}>
                    <h2 className="section-title">Experience & Internships</h2>
                    <p style={{ color: "var(--muted)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "30px" }}>
                        Completed remote web engineering internships at The Sky Gen and Codiora House (Private) Limited, delivering production-grade user interfaces, responsive design systems, and modern React web applications.
                    </p>
                    <Link to="/experience" className="btn secondary-btn">
                        View Experience & Internships &rarr;
                    </Link>
                </div>
            </section>

            {/* Contact Call-to-Action */}
            <section className="section" data-aos="fade-up">
                <div className="container" style={{ textAlign: "center", maxWidth: "700px" }}>
                    <h2 className="section-title">Let's Work Together</h2>
                    <p style={{ color: "var(--muted)", fontSize: "1.1rem", lineHeight: 1.8, marginBottom: "32px" }}>
                        Have an exciting project idea, freelance inquiry, or remote opportunity? I'd love to connect.
                    </p>
                    <Link to="/contact" className="btn primary-btn">
                        Get In Touch &rarr;
                    </Link>
                </div>
            </section>
        </>
    );
}
