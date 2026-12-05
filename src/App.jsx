import { Routes, Route, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ScrollToTopOnRoute from "./components/ScrollToTopOnRoute";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
    return (
        <>
            <Helmet>
                <title>Sana Javed | Full-Stack Web Developer</title>
                <meta
                    name="description"
                    content="Full-Stack Web Developer Portfolio built with React.js, TypeScript, Node.js, Express, and PostgreSQL/Supabase showcasing verified projects and engineering case studies."
                />
                <meta
                    name="keywords"
                    content="Full-Stack Developer, React Developer, TypeScript, Node.js, Express, Supabase, PostgreSQL, REST APIs, JavaScript, Portfolio"
                />
                <meta name="author" content="Sana Javed" />
                <meta property="og:title" content="Sana Javed | Full-Stack Web Developer" />
                <meta
                    property="og:description"
                    content="Full-Stack Web Developer engineering modern web applications from database architecture to responsive user interfaces."
                />
                <meta property="og:type" content="website" />
            </Helmet>

            <ScrollToTopOnRoute />
            <a href="#main-content" className="skip-link">
                Skip to main content
            </a>
            <Navbar />

            <main id="main-content">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                    <Route path="/experience" element={<Navigate to="/about#experience" replace />} />
                    <Route path="/certificates" element={<Navigate to="/about#certificates" replace />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>

            <Footer />
            <ScrollToTop />
        </>
    );
}

export default App;
