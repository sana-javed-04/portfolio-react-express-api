export default function ExperienceCard({ experience }) {
    if (!experience) return null;

    const {
        company,
        role,
        workType,
        startDate,
        endDate,
        duration,
        certificateIssueDate,
        description,
        responsibilities,
        skills,
        certificateImage,
        offerLetter
    } = experience;

    const displayDuration = duration || (startDate ? `${startDate} – ${endDate || "Present"}` : null);

    return (
        <div className="service-card experience-card" data-aos="fade-up">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px", marginBottom: "12px" }}>
                <div>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "1.3rem", color: "var(--white)" }}>
                        {role}
                    </h3>
                    <h4 style={{ margin: 0, fontSize: "1.05rem", color: "var(--gold)", fontWeight: 600 }}>
                        {company}
                    </h4>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    {workType && (
                        <span className="skill-level advanced" style={{ margin: 0 }}>
                            {workType}
                        </span>
                    )}
                    {displayDuration && (
                        <small style={{ color: "var(--muted)", fontWeight: 500 }}>
                            {displayDuration}
                        </small>
                    )}
                </div>
            </div>

            {description && (
                <p style={{ color: "var(--muted)", lineHeight: 1.7, marginBottom: "16px" }}>
                    {description}
                </p>
            )}

            {responsibilities && responsibilities.length > 0 && (
                <div style={{ marginBottom: "16px" }}>
                    <h5 style={{ color: "var(--white)", marginBottom: "8px", fontSize: "0.95rem" }}>
                        Key Responsibilities:
                    </h5>
                    <ul style={{ paddingLeft: "20px", color: "var(--muted)", lineHeight: 1.6, fontSize: "0.95rem" }}>
                        {responsibilities.map((resp, i) => (
                            <li key={i} style={{ marginBottom: "6px" }}>{resp}</li>
                        ))}
                    </ul>
                </div>
            )}

            {skills && skills.length > 0 && (
                <div className="tech-stack" style={{ marginTop: "12px" }}>
                    {skills.map((skill, i) => (
                        <span key={i}>{skill}</span>
                    ))}
                </div>
            )}

            <div style={{ marginTop: "18px", display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                {certificateImage && (
                    <a
                        href={certificateImage}
                        target="_blank"
                        rel="noreferrer"
                        className="btn secondary-btn"
                        style={{ display: "inline-block", padding: "8px 16px", fontSize: "0.85rem" }}
                    >
                        View Certificate
                    </a>
                )}

                {offerLetter && (
                    <a
                        href={offerLetter}
                        target="_blank"
                        rel="noreferrer"
                        className="btn secondary-btn"
                        style={{ display: "inline-block", padding: "8px 16px", fontSize: "0.85rem" }}
                    >
                        View Offer Letter
                    </a>
                )}

                {!certificateImage && certificateIssueDate && (
                    <span style={{ color: "var(--muted)", fontSize: "0.85rem", fontStyle: "italic" }}>
                        Certificate issued: {certificateIssueDate}
                    </span>
                )}
            </div>
        </div>
    );
}
