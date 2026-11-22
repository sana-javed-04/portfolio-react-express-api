import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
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
                !e.target.closest(".navbar") &&
                !e.target.closest(".menu-btn")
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
            setScrolled(window.scrollY > 30);
        }

        window.addEventListener("scroll", handleNavbar);
        return () => window.removeEventListener("scroll", handleNavbar);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className={scrolled ? "header scrolled" : "header"}>
            <div className="container nav-wrapper">
                <Link to="/" className="logo" onClick={closeMenu}>
                    Sana<span>Javed</span>
                </Link>

                <ThemeToggle />

                <button
                    className="menu-btn"
                    aria-label="Open Menu"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>

                <nav className={menuOpen ? "navbar active" : "navbar"}>
                    <ul className="nav-links">
                        <li>
                            <Link
                                to="/"
                                onClick={closeMenu}
                                className={isHomeActive ? "nav-link active" : "nav-link"}
                            >
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/about"
                                onClick={closeMenu}
                                className={isAboutActive ? "nav-link active" : "nav-link"}
                            >
                                About
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/projects"
                                onClick={closeMenu}
                                className={isProjectsActive ? "nav-link active" : "nav-link"}
                            >
                                Projects
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/experience"
                                onClick={closeMenu}
                                className={isExperienceActive ? "nav-link active" : "nav-link"}
                            >
                                Experience
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/certificates"
                                onClick={closeMenu}
                                className={isCertificatesActive ? "nav-link active" : "nav-link"}
                            >
                                Certificates
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/contact"
                                onClick={closeMenu}
                                className={isContactActive ? "nav-link active" : "nav-link"}
                            >
                                Contact
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;
