const express = require("express");
const router = express.Router();

const generateFibonacci = require("../utils/fibonacci");
const getPrimeNumbers = require("../utils/prime");
const getHCF = require("../utils/hcf");
const getLCM = require("../utils/lcm");
const getAIResponse = require("../utils/ai");

router.post("/bfhl", async (req, res) => {
    try {
        const body = req.body;
        const keys = Object.keys(body);

        const allowedKeys = ["fibonacci", "prime", "lcm", "hcf", "AI"];

        // ✅ Only one key allowed
        if (keys.length !== 1) {
            return res.status(400).json({
                is_success: false,
                official_email: process.env.OFFICIAL_EMAIL,
                error: "Exactly one key is required"
            });
        }

        const key = keys[0];

        // ✅ Allowed key validation
        if (!allowedKeys.includes(key)) {
            return res.status(400).json({
                is_success: false,
                official_email: process.env.OFFICIAL_EMAIL,
                error: "Invalid key provided"
            });
        }

        const value = body[key];

        // ✅ Type validation
        if (key === "fibonacci" && typeof value !== "number") {
            return res.status(400).json({
                is_success: false,
                official_email: process.env.OFFICIAL_EMAIL,
                error: "fibonacci must be a number"
            });
        }

        if ((key === "prime" || key === "lcm" || key === "hcf") && !Array.isArray(value)) {
            return res.status(400).json({
                is_success: false,
                official_email: process.env.OFFICIAL_EMAIL,
                error: `${key} must be an array`
            });
        }

        if (key === "AI" && typeof value !== "string") {
            return res.status(400).json({
                is_success: false,
                official_email: process.env.OFFICIAL_EMAIL,
                error: "AI must be a string"
            });
        }

        // ✅ Empty array validation
        if (Array.isArray(value) && value.length === 0) {
            return res.status(400).json({
                is_success: false,
                official_email: process.env.OFFICIAL_EMAIL,
                error: "Array cannot be empty"
            });
        }

        // ================= BUSINESS LOGIC =================

        if (key === "fibonacci") {
            const result = generateFibonacci(value);

            return res.status(200).json({
                is_success: true,
                official_email: process.env.OFFICIAL_EMAIL,
                data: result
            });
        }

        if (key === "prime") {
            const result = getPrimeNumbers(value);

            return res.status(200).json({
                is_success: true,
                official_email: process.env.OFFICIAL_EMAIL,
                data: result
            });
        }

        if (key === "hcf") {
            const result = getHCF(value);

            return res.status(200).json({
                is_success: true,
                official_email: process.env.OFFICIAL_EMAIL,
                data: result
            });
        }

        if (key === "lcm") {
            const result = getLCM(value);

            return res.status(200).json({
                is_success: true,
                official_email: process.env.OFFICIAL_EMAIL,
                data: result
            });
        }

        if (key === "AI") {
            try {
                const result = await getAIResponse(value);

                return res.status(200).json({
                    is_success: true,
                    official_email: process.env.OFFICIAL_EMAIL,
                    data: result
                });
            } catch (err) {
                return res.status(502).json({
                    is_success: false,
                    official_email: process.env.OFFICIAL_EMAIL,
                    error: "AI service unavailable"
                });
            }
        }

    } catch (error) {
        return res.status(500).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL,
            error: "Internal Server Error"
        });
    }
});

module.exports = router;
