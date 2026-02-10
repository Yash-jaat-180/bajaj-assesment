const express = require("express");
const cors = require("cors");
require("dotenv").config();

const bfhlRoutes = require("./routes/bfhl.routes");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: process.env.OFFICIAL_EMAIL
    });
});

app.use("/", bfhlRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
