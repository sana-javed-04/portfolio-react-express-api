import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaCheckCircle
} from "react-icons/fa";

import { useEffect, useState } from "react";
import { getContact } from "../api/portfolioApi";

export default function Contact() {

    const [contact, setContact] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [sending, setSending] = useState(false);

    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [errors, setErrors] = useState({});
    const [submitError, setSubmitError] = useState("");

    useEffect(() => {

        async function loadContact() {

            try {

                const data = await getContact();

                setContact(data);

            }

            catch (err) {

                setError(err.message);

            }

            finally {

                setLoading(false);

            }

        }

        loadContact();

    }, []);

    function handleChange(e) {
        if (submitError) setSubmitError("");
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    function validate() {

        const newErrors = {};

        if (!formData.name.trim()) {

            newErrors.name = "Name is required";

        }

        if (!formData.email.trim()) {

            newErrors.email = "Email is required";

        }

        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {

            newErrors.email = "Enter a valid email address";

        }

        if (!formData.subject.trim()) {

            newErrors.subject = "Subject is required";

        }

        if (!formData.message.trim()) {

            newErrors.message = "Message is required";

        }

        else if (formData.message.trim().length < 15) {

            newErrors.message = "Message should be at least 15 characters";

        }

        return newErrors;

    }

    async function handleSubmit(e) {

        e.preventDefault();

        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {

            setErrors(validationErrors);

            return;

        }

        setErrors({});
        setSubmitError("");
        setSending(true);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json().catch(() => ({}));

            if (response.ok && data.success) {
                setSuccess(true);
                setFormData({
                    name: "",
                    email: "",
                    subject: "",
                    message: ""
                });
            } else {
                setSubmitError(data.message || "Failed to deliver message. Please try again or email directly.");
            }
        } catch (err) {
            console.error("Contact submit error:", err);
            setSubmitError("Unable to reach the server. Please check your internet connection or email directly.");
        } finally {
            setSending(false);
        }

    }

    if (loading) {

        return (

            <section className="section contact-section">

                <div className="container">

                    <h2 className="section-title">

                        Loading Contact...

                    </h2>

                </div>

            </section>

        );

    }

    if (error) {

        return (

            <section className="section">

                <div className="container">

                    <h2>{error}</h2>

                </div>

            </section>

        );

    }

    return (

        <section
            id="contact"
            className="section contact-section"
            data-aos="fade-up"
        >

            <div className="container">

                <h2 className="section-title">

                    {contact.heading}

                </h2>

                <div className="contact-grid">

                    <div className="contact-info"
                        data-aos="fade-right">

                        <h3>

                            {contact.title}

                        </h3>

                        <p>

                            {contact.description}

                        </p>

                        <div className="contact-item">

                            <FaEnvelope />
                            <span>

                                {contact.email}

                            </span>

                        </div>

                        <div className="contact-item">

                            <FaPhoneAlt />
                            <span>

                                {contact.phone}

                            </span>

                        </div>

                        <div className="contact-item">

                            <FaMapMarkerAlt />
                            <span>

                                {contact.location}

                            </span>

                        </div>

                        <div className="social-links">

                            <a
                                href={contact.social.github}
                                target="_blank"
                                rel="noreferrer"
                            >

                                <FaGithub />
                            </a>

                            <a
                                href={contact.social.linkedin}
                                target="_blank"
                                rel="noreferrer"
                            >

                                <FaLinkedin />
                            </a>

                            <a
                                href={contact.social.fiverr}
                                target="_blank"
                                rel="noreferrer"
                                className="social-circle fiverr"
                            >

                                FI

                            </a>

                        </div>

                    </div>

                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                        data-aos="fade-left"
                        noValidate
                    >
                        <div>
                            <input
                                id="contact-name"
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                aria-label="Your Name"
                                autoComplete="name"
                                aria-required="true"
                                aria-invalid={Boolean(errors.name)}
                                value={formData.name}
                                onChange={handleChange}
                            />
                            {errors.name && (
                                <small className="error" role="alert">
                                    {errors.name}
                                </small>
                            )}
                        </div>

                        <div>
                            <input
                                id="contact-email"
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                aria-label="Email Address"
                                autoComplete="email"
                                aria-required="true"
                                aria-invalid={Boolean(errors.email)}
                                value={formData.email}
                                onChange={handleChange}
                            />
                            {errors.email && (
                                <small className="error" role="alert">
                                    {errors.email}
                                </small>
                            )}
                        </div>

                        <div>
                            <input
                                id="contact-subject"
                                type="text"
                                name="subject"
                                placeholder="Subject"
                                aria-label="Subject"
                                aria-required="true"
                                aria-invalid={Boolean(errors.subject)}
                                value={formData.subject}
                                onChange={handleChange}
                            />
                            {errors.subject && (
                                <small className="error" role="alert">
                                    {errors.subject}
                                </small>
                            )}
                        </div>

                        <div>
                            <textarea
                                id="contact-message"
                                rows="6"
                                name="message"
                                placeholder="Write Message"
                                aria-label="Write Message"
                                aria-required="true"
                                aria-invalid={Boolean(errors.message)}
                                value={formData.message}
                                onChange={handleChange}
                            />
                            {errors.message && (
                                <small className="error" role="alert">
                                    {errors.message}
                                </small>
                            )}
                        </div>

                        {submitError && (
                            <div
                                role="alert"
                                style={{
                                    color: "#f87171",
                                    background: "rgba(239, 68, 68, 0.12)",
                                    border: "1px solid rgba(239, 68, 68, 0.3)",
                                    padding: "12px 16px",
                                    borderRadius: "10px",
                                    fontSize: "0.92rem",
                                    lineHeight: 1.5,
                                    marginBottom: "16px"
                                }}
                            >
                                {submitError}
                            </div>
                        )}

                        <button
                            className="btn primary-btn"
                            type="submit"
                            disabled={sending}
                        >

                            {

                                sending

                                    ? "Sending..."

                                    : "Send Message"

                            }

                        </button>

                    </form>

                </div>

            </div>

            <div

                className={

                    success

                        ? "success-modal show"

                        : "success-modal"

                }

            >

                <div className="success-box">

                    <div className="success-icon">
                        <FaCheckCircle />
                    </div>

                    <h2>

                        Thank You!

                    </h2>

                    <p>

                        Your message has been sent successfully.

                    </p>

                    <button

                        onClick={() => setSuccess(false)}

                    >

                        Close

                    </button>

                </div>

            </div>

        </section>

    );

}