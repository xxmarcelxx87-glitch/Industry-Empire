const express = require("express");

const app = express();
const PORT = 3000;

// Startseite der API
app.get("/", (req, res) => {
    res.json({
        name: "Industry Empire API",
        version: "0.0.1",
        status: "online"
    });
});

// Server starten
app.listen(PORT, () => {
    console.log(`🚀 Server läuft auf http://localhost:${PORT}`);
});