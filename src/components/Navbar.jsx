import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const pathname = location.pathname;

    const isHomeActive = pathname === "/";
    const isAboutActive = pathname === "/about";
    const isProjectsActive = pathname === "/projects" || pathname.startsWith("/projects/");
    const isExperienceActive = pathname === "/experience";
    const isCertificatesActive = pathname === "/certificates";
    const isContactActive = pathname === "/contact";

    // Close menu on click outside
    useEffect(() => {
        function handleClick(e) {
            if (
                !e.target.closest(".editorial-navbar") &&
                !e.target.closest(".mobile-toggle-btn")
            ) {
                setMenuOpen(false);
            }
        }

        document.addEventListener("click", handleClick);
        return () => document.removeEventListener("click", handleClick);
    }, []);

    // Track scroll for sticky navbar shadow/background
    useEffect(() => {
        function handleNavbar() {
            setScrolled(window.scrollY > 20);
        }

        window.addEventListener("scroll", handleNavbar);
        return () => window.removeEventListener("scroll", handleNavbar);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className={scrolled ? "site-header header-scrolled" : "site-header"}>
            <div className="container nav-container">
                <Link to="/" className="brand-logo" onClick={closeMenu}>
                    <span className="brand-name">Sana Javed</span>
                    <span className="brand-role-badge">FULL-STACK</span>
                </Link>

                <nav className={menuOpen ? "editorial-navbar nav-open" : "editorial-navbar"} aria-label="Main Navigation">
                    <ul className="nav-menu-list">
                        <li>
                            <Link
                                to="/"
                                onClick={closeMenu}
                                className={isHomeActive ? "nav-link active-link" : "nav-link"}
                            >
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/about"
                                onClick={closeMenu}
                                className={isAboutActive ? "nav-link active-link" : "nav-link"}
                            >
                                About
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/projects"
                                onClick={closeMenu}
                                className={isProjectsActive ? "nav-link active-link" : "nav-link"}
                            >
                                Projects
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/experience"
                                onClick={closeMenu}
                                className={isExperienceActive ? "nav-link active-link" : "nav-link"}
                            >
                                Experience
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/certificates"
                                onClick={closeMenu}
                                className={isCertificatesActive ? "nav-link active-link" : "nav-link"}
                            >
                                Certificates
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/contact"
                                onClick={closeMenu}
                                className={isContactActive ? "nav-link active-link" : "nav-link"}
                            >
                                Contact
                            </Link>
                        </li>
                    </ul>
                </nav>

                <div className="nav-actions">
                    <ThemeToggle />

                    <Link to="/contact" className="nav-cta-btn">
                        Get In Touch
                    </Link>

                    <button
                        className="mobile-toggle-btn"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>
                </div>
            </div>
        </header>
    );
}
