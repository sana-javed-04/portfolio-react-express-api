import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiDownload, FiArrowRight, FiDatabase, FiServer, FiLayout, FiCheckCircle } from "react-icons/fi";
import { FaReact, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { SiMongodb, SiExpress, SiJavascript, SiVercel } from "react-icons/si";
import { getProfile, getHeroStats } from "../api/portfolioApi";

export default function Hero() {
    const [profile, setProfile] = useState(null);
    const [stats, setStats] = useState(null);

    useEffect(() => {
        async function loadHeroData() {
            const [profileData, statsData] = await Promise.all([
                getProfile(),
                getHeroStats()
            ]);
            setProfile(profileData);
            setStats(statsData);
        }
        loadHeroData();
    }, []);

    const headline = profile?.headline || "I'm Sana Javed, a Full-Stack Web Developer engineering modern web applications from responsive frontend interfaces to secure backend APIs and databases.";
    const avatar = profile?.avatar || "/images/hero.webp";
    const cvUrl = profile?.cvUrl || "/images/Sana-Javed-CV.pdf";
    const completedCount = stats?.completedProjects || "20+";

    return (
        <section id="hero" className="editorial-hero">
            <div className="container hero-container">
                {/* Status Indicator */}
                <div className="hero-status-pill" data-aos="fade-down">
                    <span className="status-dot"></span>
                    <span className="status-text">AVAILABLE FOR FULL-STACK ROLES &amp; HIGH-IMPACT PROJECTS</span>
                </div>

                {/* Hero Grid */}
                <div className="hero-main-grid">
                    <div className="hero-content" data-aos="fade-right">
                        <span className="hero-eyebrow">FULL-STACK WEB DEVELOPER</span>
                        <h1 className="hero-heading">
                            Engineering Scalable Web Apps from <span className="highlight-text">Database to Interface</span>
                        </h1>
                        <p className="hero-description">
                            {headline}
                        </p>

                        <div className="hero-cta-group">
                            <Link to="/projects" className="btn-primary-action">
                                <span>Explore Projects</span>
                                <FiArrowRight className="action-icon" />
                            </Link>

                            <a
                                href={cvUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-secondary-action"
                            >
                                <FiDownload className="action-icon" />
                                <span>Engineering Resume</span>
                            </a>
                        </div>

                        {/* Engineering Core Badges */}
                        <div className="hero-core-pillars">
                            <div className="pillar-item">
                                <FiLayout className="pillar-icon" />
                                <span>React &amp; Modern UI</span>
                            </div>
                            <div className="pillar-item">
                                <FiServer className="pillar-icon" />
                                <span>Node &amp; Express APIs</span>
                            </div>
                            <div className="pillar-item">
                                <FiDatabase className="pillar-icon" />
                                <span>MongoDB &amp; Data Models</span>
                            </div>
                        </div>
                    </div>

                    <div className="hero-media" data-aos="fade-left">
                        <div className="media-frame">
                            <img
                                src={avatar}
                                alt="Sana Javed — Full-Stack Web Developer"
                                width="440"
                                height="440"
                                className="hero-avatar-image"
                                loading="eager"
                            />
                            <div className="media-badge-card">
                                <div className="badge-card-icon">
                                    <FiCheckCircle />
                                </div>
                                <div className="badge-card-text">
                                    <strong>Production-Tested</strong>
                                    <span>{completedCount} Deployed Apps</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Technical Metrics Strip */}
                <div className="hero-metrics-strip" data-aos="fade-up" data-aos-delay="200">
                    <div className="metric-box">
                        <span className="metric-value">{completedCount}</span>
                        <span className="metric-label">Completed Applications</span>
                    </div>
                    <div className="metric-box">
                        <span className="metric-value">MERN</span>
                        <span className="metric-label">Full-Stack Architecture</span>
                    </div>
                    <div className="metric-box">
                        <span className="metric-value">RESTful</span>
                        <span className="metric-label">APIs &amp; Database Modeling</span>
                    </div>
                    <div className="metric-box">
                        <span className="metric-value">100%</span>
                        <span className="metric-label">Responsive &amp; Accessible</span>
                    </div>
                </div>

                {/* Tech Stack Marquee Bar */}
                <div className="tech-strip-wrapper" data-aos="fade-up" data-aos-delay="300">
                    <span className="tech-strip-title">CORE TECHNOLOGIES:</span>
                    <div className="tech-strip-items">
                        <div className="tech-item"><FaReact className="tech-icon react-icon" /> <span>React.js</span></div>
                        <div className="tech-item"><FaNodeJs className="tech-icon node-icon" /> <span>Node.js</span></div>
                        <div className="tech-item"><SiExpress className="tech-icon express-icon" /> <span>Express.js</span></div>
                        <div className="tech-item"><SiMongodb className="tech-icon mongo-icon" /> <span>MongoDB</span></div>
                        <div className="tech-item"><SiJavascript className="tech-icon js-icon" /> <span>JavaScript (ES6+)</span></div>
                        <div className="tech-item"><FaGitAlt className="tech-icon git-icon" /> <span>Git &amp; GitHub</span></div>
                        <div className="tech-item"><SiVercel className="tech-icon vercel-icon" /> <span>Vercel Cloud</span></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
