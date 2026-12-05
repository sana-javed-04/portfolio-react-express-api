import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaArrowUp, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { getFooter, getContact } from "../api/portfolioApi";

export default function Footer() {
    const [footerData, setFooterData] = useState(null);
    const [contactData, setContactData] = useState(null);

    useEffect(() => {
        async function loadFooterInfo() {
            const [footer, contact] = await Promise.all([
                getFooter(),
                getContact()
            ]);
            setFooterData(footer);
            setContactData(contact);
        }
        loadFooterInfo();
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const email = contactData?.email || "sanajaved0411@gmail.com";
    const whatsappUrl = contactData?.whatsappUrl || "https://wa.me/923257790143";
    const github = footerData?.github || "https://github.com/sana-javed-04";
    const linkedin = footerData?.linkedin || "https://www.linkedin.com/in/sana-javed-dev/";
    const fiverr = footerData?.fiverr || "https://www.fiverr.com/users/sanajaved_dev/";

    return (
        <footer className="editorial-footer">
            <div className="container footer-container">
                {/* Callout Top Banner */}
                <div className="footer-headline-banner">
                    <div className="headline-text-group">
                        <span className="footer-eyebrow">READY TO COLLABORATE?</span>
                        <h2 className="footer-main-headline">
                            Let&apos;s build scalable web products that <span className="highlight-text">make an impact.</span>
                        </h2>
                    </div>

                    <div className="footer-headline-cta">
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-footer-email"
                        >
                            <FaWhatsapp className="email-icon" />
                            <span>Chat on WhatsApp</span>
                        </a>
                    </div>
                </div>

                <div className="footer-divider"></div>

                {/* Main 4-Column Directory */}
                <div className="footer-columns-grid">
                    {/* Col 1: Identity */}
                    <div className="footer-col brand-col">
                        <div className="footer-brand-title">
                            <h3>Sana Javed</h3>
                            <span className="brand-tagline">FULL-STACK WEB DEVELOPER</span>
                        </div>
                        <p className="footer-bio-summary">
                            Building responsive, full-stack web applications with React.js, TypeScript, Node.js, Express REST APIs, and PostgreSQL / Supabase.
                        </p>
                        <div className="footer-status-indicator">
                            <span className="indicator-dot"></span>
                            <span>Open for Full-Stack Opportunities</span>
                        </div>
                    </div>

                    {/* Col 2: Navigation Links */}
                    <div className="footer-col">
                        <h4 className="footer-col-heading">NAVIGATION</h4>
                        <ul className="footer-links-list">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/services">Services</Link></li>
                            <li><Link to="/projects">Projects</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Col 3: Key Projects */}
                    <div className="footer-col">
                        <h4 className="footer-col-heading">FLAGSHIP PROJECTS</h4>
                        <ul className="footer-links-list">
                            <li><Link to="/projects/shareshelf">ShareShelf Platform</Link></li>
                            <li><Link to="/projects/hissaclub">HissaClub Ledger</Link></li>
                            <li><Link to="/projects/aura-atelier-fragrance-ecommerce">AURA ATELIER Store</Link></li>
                            <li><Link to="/projects/pulsefit-elite-club">PulseFit Elite Club</Link></li>
                            <li><Link to="/projects/autolux-car-dealership">AutoLux Dealership</Link></li>
                        </ul>
                    </div>

                    {/* Col 4: Connect & Location */}
                    <div className="footer-col">
                        <h4 className="footer-col-heading">CONNECT &amp; SOCIAL</h4>
                        <div className="footer-social-badges">
                            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="social-badge-link" aria-label="WhatsApp Chat">
                                <FaWhatsapp /> <span>WhatsApp</span>
                            </a>
                            <a href={`mailto:${email}`} className="social-badge-link" aria-label="Email Address">
                                <FaEnvelope /> <span>{email}</span>
                            </a>
                            <a href={github} target="_blank" rel="noreferrer" className="social-badge-link" aria-label="GitHub Profile">
                                <FaGithub /> <span>GitHub</span>
                            </a>
                            <a href={linkedin} target="_blank" rel="noreferrer" className="social-badge-link" aria-label="LinkedIn Profile">
                                <FaLinkedin /> <span>LinkedIn</span>
                            </a>
                            <a href={fiverr} target="_blank" rel="noreferrer" className="social-badge-link" aria-label="Fiverr Profile">
                                <span className="fi-text">FI</span> <span>Fiverr</span>
                            </a>
                        </div>
                        <div className="footer-location-info">
                            <p><strong>Location:</strong> Punjab, Pakistan</p>
                            <p><strong>Work Model:</strong> Remote / Hybrid</p>
                        </div>
                    </div>
                </div>

                <div className="footer-divider subtle-divider"></div>

                {/* Bottom Bar */}
                <div className="footer-bottom-bar">
                    <p className="copyright-text">
                        © {new Date().getFullYear()} Sana Javed. Built with React.js, Express &amp; Modern CSS.
                    </p>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="btn-back-to-top"
                        aria-label="Scroll back to top of page"
                    >
                        <span>Back to Top</span>
                        <FaArrowUp />
                    </button>
                </div>
            </div>
        </footer>
    );
}
