import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiDownload } from "react-icons/fi";
import SEO from "../components/SEO";
import { getInternships, getProfile } from "../api/portfolioApi";
import ExperienceCard from "../components/ExperienceCard";

export default function ExperiencePage() {
    const [internships, setInternships] = useState([]);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadExperienceData() {
            try {
                const [internshipData, profileData] = await Promise.all([
                    getInternships(),
                    getProfile()
                ]);
                setInternships(internshipData || []);
                setProfile(profileData);
            } finally {
                setLoading(false);
            }
        }
        loadExperienceData();
    }, []);

    const cvUrl = profile?.cvUrl || "/images/Sana-Javed-CV.pdf";

    if (loading) {
        return (
            <section className="section" style={{ paddingTop: "140px", minHeight: "80vh" }}>
                <div className="container">
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <h3>Loading Experience...</h3>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="section" style={{ paddingTop: "130px", minHeight: "85vh" }} data-aos="fade-up">
            <SEO
                title="Experience & Internships"
                description="Professional remote web engineering internships completed by Sana Javed at The Sky Gen and Codiora House (Private) Limited."
                canonical="/experience"
            />
            <div className="container" style={{ maxWidth: "850px" }}>
                <h2 className="section-title">Experience & Internships</h2>

                {internships.length > 0 ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                        {internships.map((internship) => (
                            <ExperienceCard
                                key={internship.id}
                                experience={internship}
                            />
                        ))}
                    </div>
                ) : (
                    /* Professional Placeholder (when array is empty) */
                    <div className="service-card" style={{ padding: "40px 30px", textAlign: "center" }} data-aos="zoom-in">
                        <div style={{ display: "inline-block", padding: "8px 18px", borderRadius: "30px", border: "1px solid var(--gold)", color: "var(--gold)", fontSize: "0.9rem", fontWeight: 600, marginBottom: "20px" }}>
                            Open to Remote Internships & Junior Roles
                        </div>

                        <h3 style={{ fontSize: "1.6rem", color: "var(--white)", marginBottom: "15px" }}>
                            Professional Journey in Progress
                        </h3>

                        <p style={{ color: "var(--muted)", fontSize: "1.05rem", lineHeight: 1.8, maxWidth: "650px", margin: "0 auto 25px auto" }}>
                            Currently pursuing a Bachelor of Science in Computer Science while building responsive frontend applications and practical React projects. Actively preparing for remote frontend engineering internships and collaborative team opportunities.
                        </p>

                        <div className="about-tags" style={{ justifyContent: "center", marginBottom: "35px" }}>
                            <span>React.js</span>
                            <span>JavaScript (ES6+)</span>
                            <span>Responsive UI</span>
                            <span>Git & GitHub Workflow</span>
                            <span>REST APIs</span>
                            <span>WordPress & Elementor</span>
                        </div>

                        <div className="hero-buttons" style={{ justifyContent: "center", margin: 0 }}>
                            <a
                                href={cvUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn primary-btn"
                            >
                                <FiDownload />
                                Download Resume
                            </a>

                            <Link to="/contact" className="btn secondary-btn">
                                Let's Discuss Opportunities
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
