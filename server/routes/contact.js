const express = require("express");
const nodemailer = require("nodemailer");

const router = express.Router();

// In-memory rate limiting: max 5 requests per 10 minutes per IP
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;

// Cleanup stale rate limit records every 30 minutes
setInterval(() => {
    const now = Date.now();
    for (const [ip, record] of rateLimitMap.entries()) {
        if (now - record.startTime > RATE_LIMIT_WINDOW) {
            rateLimitMap.delete(ip);
        }
    }
}, 30 * 60 * 1000);

// HTML entity escaping for XSS protection in email clients
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

router.post("/", async (req, res) => {
    // 1. Rate Limiting Check
    const clientIp = req.ip || req.headers["x-forwarded-for"] || "unknown";
    const now = Date.now();
    const rateData = rateLimitMap.get(clientIp) || { count: 0, startTime: now };

    if (now - rateData.startTime > RATE_LIMIT_WINDOW) {
        rateData.count = 0;
        rateData.startTime = now;
    }

    rateData.count++;
    rateLimitMap.set(clientIp, rateData);

    if (rateData.count > RATE_LIMIT_MAX) {
        return res.status(429).json({
            success: false,
            message: "Too many requests. Please wait a few minutes before sending another message."
        });
    }

    // 2. Input Sanitization & Trimming
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const email = typeof req.body.email === "string" ? req.body.email.trim() : "";
    const subject = typeof req.body.subject === "string" ? req.body.subject.trim() : "";
    const message = typeof req.body.message === "string" ? req.body.message.trim() : "";

    // 3. Field Presence Validation
    if (!name || !email || !subject || !message) {
        return res.status(400).json({
            success: false,
            message: "All fields are required."
        });
    }

    // 4. Length Limits Validation
    if (name.length < 2 || name.length > 100) {
        return res.status(400).json({
            success: false,
            message: "Name must be between 2 and 100 characters."
        });
    }

    if (subject.length < 2 || subject.length > 200) {
        return res.status(400).json({
            success: false,
            message: "Subject must be between 2 and 200 characters."
        });
    }

    if (message.length < 5 || message.length > 3000) {
        return res.status(400).json({
            success: false,
            message: "Message must be between 5 and 3000 characters."
        });
    }

    // 5. Email Regex Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email) || email.length > 150) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email address."
        });
    }

    // 6. Environment Credentials Check
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.warn("Contact endpoint called, but EMAIL_USER or EMAIL_PASS environment variables are not configured.");
        return res.status(503).json({
            success: false,
            message: "Contact service is temporarily unavailable on the server. Please email directly."
        });
    }

    // 7. Create Transporter & Send Mail
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.CONTACT_RECEIVER || process.env.EMAIL_USER,
            replyTo: email,
            subject: `Portfolio Contact - ${subject}`,
            text: `New Portfolio Message\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
            html: `
                <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
                    <h2 style="color: #2563eb; margin-top: 0;">New Portfolio Message</h2>
                    <hr style="border: 0; border-top: 1px solid #eee; margin: 15px 0;" />
                    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
                    <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
                    <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
                    <p><strong>Message:</strong></p>
                    <div style="background: #f8fafc; padding: 15px; border-radius: 6px; border: 1px solid #e2e8f0; white-space: pre-wrap;">${escapeHtml(message)}</div>
                </div>
            `
        });

        return res.json({
            success: true,
            message: "Message sent successfully."
        });
    } catch (error) {
        console.error("Nodemailer error:", error.message || error);
        return res.status(500).json({
            success: false,
            message: "Failed to send email. Please try again later."
        });
    }
});

module.exports = router;
