import { useEffect, useState } from "react";
import { getAbout } from "../api/portfolioApi";

function About() {
    const [about, setAbout] = useState(null);

    useEffect(() => {
        async function loadAbout() {
            const data = await getAbout();
            setAbout(data);
        }
        loadAbout();
    }, []);

    const heading = about?.heading || "Passionate Developer with Creative Vision";
    const bioParagraphs = about?.bioParagraphs || [
        "I am a BS Computer Science student from Pakistan, passionate about frontend development and digital design.",
        "My goal is to transform ideas into scalable, elegant and user-centered digital products."
    ];
    const tags = about?.tags || [
        "Problem Solving",
        "Responsive Design",
        "UI/UX Focus",
        "Clean Code"
    ];
    const details = about?.details || {
        name: "Sana Javed",
        location: "Punjab, Pakistan",
        languages: "Urdu / English",
        degree: "BS Computer Science"
    };

    return (
        <section id="about" className="section" data-aos="fade-up">
            <div className="container">
                <h2 className="section-title">About Me</h2>

                <div className="about-grid">
                    <div className="about-left" data-aos="fade-right">
                        <h3>{heading}</h3>

                        {bioParagraphs.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}

                        <div className="about-tags">
                            {tags.map((tag) => (
                                <span key={tag}>{tag}</span>
                            ))}
                        </div>
                    </div>

                    <div className="about-card" data-aos="fade-left">
                        <div className="info-row">
                            <span>Name</span>
                            <strong>{details.name}</strong>
                        </div>

                        <div className="info-row">
                            <span>Location</span>
                            <strong>{details.location}</strong>
                        </div>

                        <div className="info-row">
                            <span>Languages</span>
                            <strong>{details.languages}</strong>
                        </div>

                        <div className="info-row">
                            <span>Degree</span>
                            <strong>{details.degree}</strong>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
