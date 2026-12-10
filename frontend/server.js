
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/status", async (req, res) => {
    try {
        const response = await fetch(
            process.env.BACKEND_URL || "http://127.0.0.1:5000/health"
        );

        const data = await response.json();

        res.json(data);
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: "Cannot connect to Flask backend"
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express frontend running on port ${PORT}`);
});
