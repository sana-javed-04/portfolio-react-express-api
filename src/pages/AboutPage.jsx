import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiDownload } from "react-icons/fi";
import SEO from "../components/SEO";
import { getAbout, getProfile } from "../api/portfolioApi";

export default function AboutPage() {
    const [about, setAbout] = useState(null);
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        async function loadAboutData() {
            const [aboutData, profileData] = await Promise.all([
                getAbout(),
                getProfile()
            ]);
            setAbout(aboutData);
            setProfile(profileData);
        }
        loadAboutData();
    }, []);

    const heading = about?.heading || "Passionate Developer with Creative Vision";
    const bioParagraphs = about?.bioParagraphs || [
        "I am a BS Computer Science student from Pakistan, passionate about frontend development and digital design.",
        "My goal is to transform ideas into scalable, elegant and user-centered digital products."
    ];
    const tags = about?.tags || ["Problem Solving", "Responsive Design", "UI/UX Focus", "Clean Code"];
    const details = about?.details || {
        name: "Sana Javed",
        location: "Punjab, Pakistan",
        languages: "Urdu / English",
        degree: "BS Computer Science"
    };

    const cvUrl = profile?.cvUrl || "/images/Sana-Javed-CV.pdf";

    return (
        <section className="section" style={{ paddingTop: "130px" }} data-aos="fade-up">
            <SEO
                title="About Sana Javed — Full-Stack Web Developer"
                description="Learn more about Sana Javed, a Full-Stack Web Developer specializing in React.js, Node.js, Express, and MongoDB. Engineering complete web applications from database to interface."
                canonical="/about"
            />
            <div className="container">
                <h2 className="section-title">About Me</h2>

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

                            <Link to="/contact" className="btn-secondary-action">
                                <span>Contact Me</span>
                            </Link>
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
                            <strong>MERN &amp; Cloud Web Apps</strong>
                        </div>
                    </div>
                </div>

                {/* Structured Education & Journey Section */}
                <div style={{ marginTop: "70px" }} data-aos="fade-up">
                    <h3 style={{ fontSize: "1.8rem", color: "var(--white)", marginBottom: "25px", textAlign: "center" }}>
                        Education & Academic Background
                    </h3>

                    <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "800px", margin: "0 auto" }}>
                        {(about?.education && about.education.length > 0 ? about.education : [
                            {
                                id: 1,
                                degree: "Bachelor of Science in Computer Science (BSCS)",
                                institution: "University Degree Program • Pakistan",
                                level: "Undergraduate",
                                description: "Focused on core computer science foundations including data structures, algorithms, object-oriented programming, and modern web application development. Passionate about applying theoretical concepts to practical, real-world web applications."
                            }
                        ]).map((edu) => (
                            <div key={edu.id} className="service-card" style={{ margin: 0 }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px", marginBottom: "12px" }}>
                                    <div>
                                        <h3 style={{ margin: "0 0 6px 0", fontSize: "1.3rem", color: "var(--white)" }}>
                                            {edu.degree}
                                        </h3>
                                        <h4 style={{ margin: 0, fontSize: "1.05rem", color: "var(--gold)", fontWeight: 600 }}>
                                            {edu.institution}
                                        </h4>
                                    </div>

                                    {edu.level && (
                                        <span className="skill-level advanced" style={{ margin: 0 }}>
                                            {edu.level}
                                        </span>
                                    )}
                                </div>

                                {edu.description && (
                                    <p style={{ color: "var(--muted)", lineHeight: 1.7, margin: 0 }}>
                                        {edu.description}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
