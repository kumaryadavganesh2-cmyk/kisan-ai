import axios from "axios";
import Query from "../models/Query.js";

export const askQuestion = async (req, res) => {
  try {
    const { question, language = "Hindi" } = req.body;

    if (
      typeof question !== "string" ||
      !question.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid question"
      });
    }

    if (!["Hindi", "English"].includes(language)) {
      return res.status(400).json({
        success: false,
        message: "Unsupported language"
      });
    }

    if (question.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Question is too long"
      });
    }

    let aiResult;

    try {
      const response = await axios.post(
        `${process.env.ML_SERVICE_URL}/answer`,
        {
          question: question.trim(),
          language
        },
        {
          timeout: 30000
        }
      );

      aiResult = response.data;

    } catch (error) {
      console.error("AI Service Error:", error.message);

      aiResult = {
        answer:
          "Is question ka verified answer available nahi hai. Kripya nearest KVK ya Kisan Call Centre se sampark karein.",
        abstained: true,
        sources: []
      };
    }

    // Safe response validation
    const answer =
      typeof aiResult.answer === "string"
        ? aiResult.answer
        : "Verified answer available nahi hai. Kripya KVK se sampark karein.";

    const sources = Array.isArray(aiResult.sources)
      ? aiResult.sources.filter(
          item => typeof item === "string"
        )
      : [];

    // Save farmer query
    const savedQuery = await Query.create({
      question: question.trim(),
      language,
      answer,
      sources,
      abstained: aiResult.abstained !== false
    });

    return res.status(200).json({
      success: true,
      message: "Question processed successfully",
      queryId: savedQuery._id,
      answer: savedQuery.answer,
      sources: savedQuery.sources,
      abstained: savedQuery.abstained
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// Get farmer query history
export const getQueryHistory = async (req, res) => {
  try {
    const queries = await Query.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .select("-__v");

    res.status(200).json({
      success: true,
      count: queries.length,
      queries
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch query history"
    });
  }
};