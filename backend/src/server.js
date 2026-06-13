require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const startEscalationJob = require("./jobs/slaEscalationJob");
const app = express();

connectDB();

startEscalationJob();

app.use(
    cors({
        origin: [
            "http://localhost:3000",
            "https://community-issue-reporting-and-track.vercel.app",
        ],
        credentials: true,
    }),
);

app.use(express.json());

app.get("/", (req, res) => {
    res.send("API Running");
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/public", require("./routes/publicRoutes"));
app.listen(process.env.PORT || 5000, () => {
    console.log(`Server running on port ${process.env.PORT || 5000}`);
});
