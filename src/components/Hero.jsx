import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiDownload } from "react-icons/fi";
import { getProfile, getHeroStats } from "../api/portfolioApi";

function Hero() {
    const [profile, setProfile] = useState(null);
    const [heroStats, setHeroStats] = useState(null);
    const [stats, setStats] = useState({
        repos: 8,
        ui: 0
    });

    useEffect(() => {
        async function loadData() {
            const [profileData, statsData] = await Promise.all([
                getProfile(),
                getHeroStats()
            ]);
            setProfile(profileData);
            setHeroStats(statsData);
            if (statsData?.defaultRepos) {
                setStats(prev => ({ ...prev, repos: statsData.defaultRepos }));
            }
        }
        loadData();
    }, []);

    useEffect(() => {
        async function loadGithub() {
            try {
                const res = await fetch(
                    "https://api.github.com/users/sana-javed-04/repos"
                );
                if (!res.ok) return;
                const data = await res.json();
                if (Array.isArray(data)) {
                    setStats(prev => ({
                        ...prev,
                        repos: data.length,
                        ui: data.filter(repo =>
                            repo.name?.toLowerCase().includes("ui")
                        ).length
                    }));
                }
            } catch {
                // Silently fallback to heroStats.defaultRepos
            }
        }

        loadGithub();
    }, []);

    const badge = profile?.badge || "Frontend Developer • WordPress Expert";
    const headline = profile?.headline || "I'm Sana Javed, a frontend developer focused on building responsive, high-performance websites with clean code, beautiful UI and smooth user experiences.";
    const avatar = profile?.avatar || "/images/hero.webp";
    const cvUrl = profile?.cvUrl || "/images/Sana-Javed-CV.pdf";
    const uiBuilds = heroStats?.uiBuilds || "10+";
    const passion = heroStats?.passion || "100%";

    return (
        <section id="home" className="hero">
            <div className="container hero-grid">
                <div className="hero-left" data-aos="fade-right">
                    <p className="hero-badge">
                        {badge}
                    </p>

                    <h1>
                        Building Modern <span>Web Experiences</span>
                    </h1>

                    <p className="hero-text">
                        {headline}
                    </p>

                    <div className="hero-buttons" data-aos="fade-up" data-aos-delay="350">
                        <Link to="/projects" className="btn primary-btn">
                            View Projects
                        </Link>

                        <a
                            href={cvUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn secondary-btn"
                        >
                            <FiDownload />
                            Download CV
                        </a>

                        <Link to="/contact" className="btn secondary-btn">
                            Hire Me
                        </Link>
                    </div>

                    <div className="hero-stats" data-aos="fade-up" data-aos-delay="500">
                        <div className="stat-box">
                            <h3>{stats.repos}+</h3>
                            <p>Projects</p>
                        </div>

                        <div className="stat-box">
                            <h3>{uiBuilds}</h3>
                            <p>UI Builds</p>
                        </div>

                        <div className="stat-box">
                            <h3>{passion}</h3>
                            <p>Passion</p>
                        </div>
                    </div>
                </div>

                <div className="hero-right" data-aos="fade-left" data-aos-delay="200">
                    <div className="profile-card">
                        <img
                            src={avatar}
                            alt="Sana Javed"
                            className="profile-image"
                            width="500"
                            height="350"
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
