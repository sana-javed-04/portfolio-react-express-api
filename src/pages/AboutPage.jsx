import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiDownload } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import SEO from "../components/SEO";
import ExperienceCard from "../components/ExperienceCard";
import Skills from "../components/Skills";
import Certificates from "../components/Certificates";
import { getAbout, getInternships, getProfile, getContact } from "../api/portfolioApi";

const ABOUT_SECTIONS = [
    { id: "about-me", label: "About Me" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "certificates", label: "Certificates" }
];

export default function AboutPage() {
    const [about, setAbout] = useState(null);
    const [profile, setProfile] = useState(null);
    const [internships, setInternships] = useState([]);
    const [contact, setContact] = useState(null);
    const [loading, setLoading] = useState(true);
    const location = useLocation();

    useEffect(() => {
        async function loadAboutPageData() {
            try {
                const [aboutData, profileData, internshipData, contactData] = await Promise.all([
                    getAbout(),
                    getProfile(),
                    getInternships(),
                    getContact()
                ]);
                setAbout(aboutData);
                setProfile(profileData);
                setInternships(internshipData || []);
                setContact(contactData);
            } finally {
                setLoading(false);
            }
        }
        loadAboutPageData();
    }, []);

    // Smooth scroll to hash section on route load or hash change
    useEffect(() => {
        if (loading || !location.hash) return;
        const targetId = location.hash.replace(/^#/, "");
        const timer = setTimeout(() => {
            const el = document.getElementById(targetId);
            if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }, 80);
        return () => clearTimeout(timer);
    }, [loading, location.hash]);

    function scrollToSection(id) {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        window.history.replaceState(null, "", `/about#${id}`);
    }

    const heading = about?.heading || "Engineering Complete Web Solutions from Database to Interface";
    const bioParagraphs = about?.bioParagraphs || [];
    const tags = about?.tags || [];
    const details = about?.details || {
        name: "Sana Javed",
        location: "Punjab, Pakistan",
        languages: "Urdu / English",
        degree: "BS Computer Science",
        focus: "React, Node.js & PostgreSQL Web Apps"
    };

    const cvUrl = profile?.cvUrl || "/images/Sana-Javed-CV.pdf";
    const whatsappUrl = contact?.whatsappUrl || profile?.whatsappUrl || "https://wa.me/923257790143";

    return (
        <div className="about-unified-page">
            <SEO
                title="About — Experience, Skills & Certificates"
                description="Learn about Sana Javed: background, verified remote web development internships, full-stack technical skills, and professional certifications."
                canonical="/about"
            />

            {/* In-Page Quick Anchor Navigation */}
            <div className="about-anchor-bar">
                <div className="container about-anchor-inner">
                    <span className="about-anchor-label">ON THIS PAGE</span>
                    <nav className="about-anchor-links" aria-label="About page sections">
                        {ABOUT_SECTIONS.map((sec) => {
                            const active = location.hash === `#${sec.id}` || (!location.hash && sec.id === "about-me");
                            return (
                                <a
                                    key={sec.id}
                                    href={`#${sec.id}`}
                                    className={active ? "about-anchor-pill active-anchor" : "about-anchor-pill"}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollToSection(sec.id);
                                    }}
                                >
                                    {sec.label}
                                </a>
                            );
                        })}
                    </nav>
                </div>
            </div>

            {/* 1. About Me Section */}
            <section id="about-me" className="section about-section-block" data-aos="fade-up">
                <div className="container">
                    <div className="section-eyebrow-center">BACKGROUND &amp; PROFILE</div>
                    <h1 className="section-title">About Me</h1>

                    <div className="about-grid">
                        <div className="about-left" data-aos="fade-right">
                            <h3>{heading}</h3>

                            {bioParagraphs.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}

                            <div className="about-tags" style={{ marginBottom: "30px" }}>
                                {tags.map((tag) => (
                                    <span key={tag}>{tag}</span>
                                ))}
                            </div>

                            <div className="hero-cta-group" style={{ margin: 0 }}>
                                <a
                                    href={cvUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-primary-action"
                                >
                                    <FiDownload />
                                    <span>Download Full CV</span>
                                </a>

                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-secondary-action"
                                >
                                    <FaWhatsapp />
                                    <span>Message on WhatsApp</span>
                                </a>
                            </div>
                        </div>

                        <div className="about-card" data-aos="fade-left">
                            <div className="info-row">
                                <span>Name</span>
                                <strong>{details.name}</strong>
                            </div>

                            <div className="info-row">
                                <span>Role</span>
                                <strong style={{ color: "var(--accent)" }}>Full-Stack Web Developer</strong>
                            </div>

                            <div className="info-row">
                                <span>Location</span>
                                <strong>{details.location}</strong>
                            </div>

                            <div className="info-row">
                                <span>Languages</span>
                                <strong>{details.languages}</strong>
                            </div>

                            <div className="info-row">
                                <span>Degree</span>
                                <strong>{details.degree}</strong>
                            </div>

                            <div className="info-row">
                                <span>Core Focus</span>
                                <strong>{details.focus || "React, Node.js & PostgreSQL"}</strong>
                            </div>
                        </div>
                    </div>

                    {/* Education & Academic Background */}
                    <div style={{ marginTop: "64px" }} data-aos="fade-up">
                        <h3 className="about-subsection-heading">
                            Education &amp; Academic Background
                        </h3>

                        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "850px", margin: "0 auto" }}>
                            {(about?.education || []).map((edu) => (
                                <div key={edu.id} className="service-card" style={{ margin: 0 }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px", marginBottom: "12px" }}>
                                        <div>
                                            <h4 style={{ margin: "0 0 6px 0", fontSize: "1.25rem", color: "var(--text-primary)" }}>
                                                {edu.degree}
                                            </h4>
                                            <span style={{ fontSize: "1rem", color: "var(--accent)", fontWeight: 600 }}>
                                                {edu.institution}
                                            </span>
                                        </div>

                                        {edu.level && (
                                            <span className="skill-level advanced" style={{ margin: 0 }}>
                                                {edu.level}
                                            </span>
                                        )}
                                    </div>

                                    {edu.description && (
                                        <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, margin: 0 }}>
                                            {edu.description}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Experience Section */}
            <section id="experience" className="section about-experience-section" data-aos="fade-up">
                <div className="container" style={{ maxWidth: "900px" }}>
                    <div className="section-eyebrow-center">TRACK RECORD</div>
                    <h2 className="section-title">Experience &amp; Internships</h2>

                    {internships.length > 0 ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                            {internships.map((exp) => (
                                <ExperienceCard key={exp.id} experience={exp} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <h3>Experience details will be updated soon.</h3>
                        </div>
                    )}
                </div>
            </section>

            {/* 3. Skills Section (component root has id="skills") */}
            <Skills />

            {/* 4. Certificates Section (component root has id="certificates") */}
            <Certificates />
        </div>
    );
}
