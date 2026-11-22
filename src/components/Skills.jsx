import { useEffect, useState } from "react";
import {
    FaHtml5,
    FaWordpress,
    FaMobileAlt,
    FaGitAlt,
    FaCloud,
    FaServer,
    FaShieldAlt,
    FaLayerGroup
} from "react-icons/fa";
import { getSkills } from "../api/portfolioApi";

export default function Skills() {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadSkills() {
            try {
                const data = await getSkills();
                setSkills(data || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        loadSkills();
    }, []);

    if (loading) {
        return (
            <section className="section skills-section">
                <div className="container" style={{ textAlign: "center" }}>
                    <div className="editorial-spinner"></div>
                    <p className="loading-label">Loading Engineering Stack...</p>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="section skills-section">
                <div className="container">
                    <h2 className="editorial-section-title">{error}</h2>
                </div>
            </section>
        );
    }

    const iconMap = {
        html5: <FaHtml5 />,
        server: <FaServer />,
        cloud: <FaCloud />,
        seo: <FaShieldAlt />,
        git: <FaGitAlt />,
        mobile: <FaMobileAlt />,
        wordpress: <FaWordpress />,
        layer: <FaLayerGroup />
    };

    return (
        <section id="skills" className="section editorial-skills-section" data-aos="fade-up">
            <div className="container">
                <div className="section-eyebrow-center">CORE COMPETENCIES</div>
                <h2 className="editorial-section-title text-center">Technical Expertise &amp; Full-Stack Capabilities</h2>
                <p className="section-subtitle text-center max-w-700">
                    A comprehensive toolset spanning client interfaces, server-side business logic, databases, security protocols, and cloud deployments.
                </p>

                <div className="skills-editorial-grid">
                    {skills.map((skill) => (
                        <div key={skill.id} className="skill-editorial-card" data-aos="fade-up">
                            <div className="skill-card-top">
                                <span className="skill-icon-wrap">
                                    {iconMap[skill.icon] || <FaLayerGroup />}
                                </span>
                                {skill.level && (
                                    <span className="skill-proficiency-badge">{skill.level}</span>
                                )}
                            </div>

                            <h3 className="skill-title">{skill.title}</h3>
                            <p className="skill-description">{skill.desc}</p>

                            <div className="skill-progress-wrap">
                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${skill.percent || 85}%` }}
                                        role="progressbar"
                                        aria-valuenow={skill.percent || 85}
                                        aria-valuemin="0"
                                        aria-valuemax="100"
                                    ></div>
                                </div>
                                <span className="skill-percent-label">{skill.percent || 85}% Mastery</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
