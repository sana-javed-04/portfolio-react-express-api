const express = require("express");
const cors = require("cors");
require("dotenv").config();
const contactRoute = require("./routes/contact");

const app = express();

app.use(cors());
app.use(express.json({ limit: "50kb" }));

app.get("/", (req, res) => {
    res.send("Portfolio Backend Running...");
});

app.use("/api/contact", contactRoute);

// Graceful fallback for legacy portfolio-data if requested
app.get("/api/portfolio-data", (req, res) => {
    res.json({ message: "Portfolio data is served client-side from portfolioData.js" });
});

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "production" || !process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
