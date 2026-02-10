const axios = require("axios");

const getAIResponse = async (question) => {
    try {
        const response = await axios.post(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
            {
                contents: [
                    {
                        parts: [
                            {
                                text: `Answer in one word or short phrase only: ${question}`
                            }
                        ]
                    }
                ]
            },
            {
                params: {
                    key: process.env.GEMINI_API_KEY
                },
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        return response.data.candidates[0].content.parts[0].text.trim();

    } catch (error) {
        console.log("Gemini error =>", error.response?.data || error.message);
        throw new Error("AI service failed");
    }
};

module.exports = getAIResponse;
