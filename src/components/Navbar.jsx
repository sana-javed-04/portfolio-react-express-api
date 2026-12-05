import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaChevronDown, FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";
import { portfolioData } from "../data/portfolioData";

const ABOUT_SUBMENU = [
    { label: "About Me", hash: "about-me" },
    { label: "Experience", hash: "experience" },
    { label: "Skills", hash: "skills" },
    { label: "Certificates", hash: "certificates" }
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const pathname = location.pathname;

    const whatsappUrl =
        portfolioData.contact?.whatsappUrl ||
        portfolioData.profile?.whatsappUrl ||
        "https://wa.me/923257790143";

    const isHomeActive = pathname === "/";
    const isAboutActive = pathname === "/about";
    const isServicesActive = pathname === "/services";
    const isProjectsActive = pathname === "/projects" || pathname.startsWith("/projects/");
    const isContactActive = pathname === "/contact";

    useEffect(() => {
        function handleClick(e) {
            if (
                !e.target.closest(".editorial-navbar") &&
                !e.target.closest(".mobile-toggle-btn")
            ) {
                setMenuOpen(false);
            }
            if (!e.target.closest(".nav-dropdown-item")) {
                setAboutDropdownOpen(false);
            }
        }

        function handleKeyDown(e) {
            if (e.key === "Escape") {
                setAboutDropdownOpen(false);
                setMenuOpen(false);
            }
        }

        document.addEventListener("click", handleClick);
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("click", handleClick);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    useEffect(() => {
        function handleNavbar() {
            setScrolled(window.scrollY > 20);
        }

        window.addEventListener("scroll", handleNavbar);
        return () => window.removeEventListener("scroll", handleNavbar);
    }, []);

    const closeAllMenus = () => {
        setMenuOpen(false);
        setAboutDropdownOpen(false);
    };

    function handleAboutSectionClick(e, hash) {
        e.preventDefault();
        closeAllMenus();

        if (pathname === "/about") {
            const target = document.getElementById(hash);
            if (target) {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
            window.history.replaceState(null, "", `/about#${hash}`);
        } else {
            navigate(`/about#${hash}`);
        }
    }

    return (
        <header className={scrolled ? "site-header header-scrolled" : "site-header"}>
            <div className="container nav-container">
                <Link to="/" className="brand-logo" onClick={closeAllMenus}>
                    <span className="brand-name">Sana Javed</span>
                    <span className="brand-role-badge">FULL-STACK</span>
                </Link>

                <nav
                    className={menuOpen ? "editorial-navbar nav-open" : "editorial-navbar"}
                    aria-label="Main Navigation"
                >
                    <ul className="nav-menu-list">
                        <li>
                            <Link
                                to="/"
                                onClick={closeAllMenus}
                                className={isHomeActive ? "nav-link active-link" : "nav-link"}
                            >
                                Home
                            </Link>
                        </li>

                        <li
                            className={`nav-dropdown-item ${aboutDropdownOpen ? "dropdown-open" : ""}`}
                            onMouseEnter={() => {
                                if (window.innerWidth > 768) setAboutDropdownOpen(true);
                            }}
                            onMouseLeave={() => {
                                if (window.innerWidth > 768) setAboutDropdownOpen(false);
                            }}
                        >
                            <div className="nav-dropdown-trigger-row">
                                <Link
                                    to="/about"
                                    onClick={closeAllMenus}
                                    className={isAboutActive ? "nav-link active-link" : "nav-link"}
                                >
                                    About
                                </Link>
                                <button
                                    type="button"
                                    className="nav-dropdown-toggle"
                                    aria-label="Toggle About sections submenu"
                                    aria-expanded={aboutDropdownOpen}
                                    onClick={() => setAboutDropdownOpen((prev) => !prev)}
                                >
                                    <FaChevronDown className={aboutDropdownOpen ? "chevron-rotated" : ""} />
                                </button>
                            </div>

                            <ul className="nav-submenu" role="menu" aria-label="About page sections">
                                {ABOUT_SUBMENU.map((item) => {
                                    const isHashActive =
                                        isAboutActive && location.hash === `#${item.hash}`;
                                    return (
                                        <li key={item.hash} role="none">
                                            <a
                                                href={`/about#${item.hash}`}
                                                role="menuitem"
                                                className={
                                                    isHashActive
                                                        ? "nav-submenu-link active-sublink"
                                                        : "nav-submenu-link"
                                                }
                                                onClick={(e) => handleAboutSectionClick(e, item.hash)}
                                            >
                                                {item.label}
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        </li>

                        <li>
                            <Link
                                to="/services"
                                onClick={closeAllMenus}
                                className={isServicesActive ? "nav-link active-link" : "nav-link"}
                            >
                                Services
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/projects"
                                onClick={closeAllMenus}
                                className={isProjectsActive ? "nav-link active-link" : "nav-link"}
                            >
                                Projects
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/contact"
                                onClick={closeAllMenus}
                                className={isContactActive ? "nav-link active-link" : "nav-link"}
                            >
                                Contact
                            </Link>
                        </li>
                    </ul>
                </nav>

                <div className="nav-actions">
                    <ThemeToggle />

                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="nav-cta-btn nav-whatsapp-btn"
                        aria-label="Chat on WhatsApp"
                    >
                        <FaWhatsapp className="wa-icon" />
                        <span>WhatsApp</span>
                    </a>

                    <button
                        type="button"
                        className="mobile-toggle-btn"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>
        </header>
    );
}
