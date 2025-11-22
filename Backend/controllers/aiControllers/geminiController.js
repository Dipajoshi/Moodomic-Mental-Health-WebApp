const axios = require("axios");

const generateGeminiResponse = async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  try {
    const apiKey = process.env.GOOGLE_API_KEY
    const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";
    const response = await axios.post(`${endpoint}?key=${apiKey}`, {
      contents: [{ parts: [{ text: prompt }] }]
    });

    const reply = response.data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm here to support you.";

    res.json({ reply });
  } catch (error) {
    console.error("Gemini API Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to get Gemini response" });
  }
};

module.exports = { generateGeminiResponse };
