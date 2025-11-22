const express = require("express");
const router = express.Router();
const { generateGeminiResponse } = require("../controllers/aiControllers/geminiController");

router.post("/geminiChat", generateGeminiResponse);

module.exports = router;
