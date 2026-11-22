import { Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ScrollToTopOnRoute from "./components/ScrollToTopOnRoute";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import ExperiencePage from "./pages/ExperiencePage";
import CertificatesPage from "./pages/CertificatesPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
    return (
        <>
            <Helmet>
                <title>Sana Javed | Frontend Developer</title>
                <meta
                    name="description"
                    content="Professional Frontend Developer Portfolio built with React.js showcasing projects, skills, blogs, testimonials and contact information."
                />
                <meta
                    name="keywords"
                    content="Frontend Developer, React Developer, JavaScript, HTML, CSS, Portfolio"
                />
                <meta name="author" content="Sana Javed" />
                <meta property="og:title" content="Sana Javed | Frontend Developer" />
                <meta
                    property="og:description"
                    content="Professional React Portfolio showcasing projects, skills and experience."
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
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                    <Route path="/experience" element={<ExperiencePage />} />
                    <Route path="/certificates" element={<CertificatesPage />} />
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
