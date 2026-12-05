import { FaWhatsapp, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import Services from "../components/Services";
import SEO from "../components/SEO";
import { portfolioData } from "../data/portfolioData";

export default function ServicesPage() {
    const whatsappUrl = portfolioData.contact?.whatsappUrl || "https://wa.me/923257790143";

    return (
        <div className="services-page-wrapper" style={{ paddingTop: "80px", minHeight: "85vh" }}>
            <SEO
                title="Services — Full-Stack Web Engineering"
                description="Full-stack web application architecture, RESTful API development, PostgreSQL & Supabase database modeling, modern React UI engineering, and cloud deployment services."
                canonical="/services"
            />

            <Services />

            <section className="section" style={{ paddingTop: "10px" }}>
                <div className="container">
                    <div className="contact-cta-card">
                        <span className="cta-eyebrow">PROJECT INQUIRIES</span>
                        <h2 className="cta-headline">Ready to start your web application?</h2>
                        <p className="cta-description">
                            Discuss project scope, architecture, or availability directly via WhatsApp, or send a detailed brief through the email form.
                        </p>
                        <div className="cta-button-group">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-primary-action large-btn btn-whatsapp"
                            >
                                <FaWhatsapp />
                                <span>Chat on WhatsApp</span>
                            </a>
                            <Link to="/contact" className="btn-secondary-action large-btn">
                                <span>Send Email Inquiry</span>
                                <FaArrowRight />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
