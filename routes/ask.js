/**
 * Routes للتعامل مع الأسئلة والطلبات
 */

import express from "express";
import { validateRequest } from "../middleware/validateRequest.js";
import {
  generateAIResponse,
  generateQuizQuestions,
  generateSummary,
  explainWrongAnswer,
  validateAPIKey
} from "../services/aiService.js";

const router = express.Router();

/**
 * POST /ask
 * الإجابة على سؤال من الطالب
 */
router.post("/", validateRequest, async (req, res) => {
  try {
    const { question, userName, grade, useDialect, type } = req.body;

    const reply = await generateAIResponse({
      question,
      userName,
      grade,
      useDialect: useDialect || false,
      type: type || "question"
    });

    res.json(reply);
  } catch (error) {
    console.error("Error in /ask:", error);
    res.status(500).json({
      success: false,
      error: "Server error",
      message: error.message
    });
  }
});

/**
 * POST /ask/quiz
 * توليد أسئلة اختبارية
 */
router.post("/quiz", async (req, res) => {
  try {
    const { topic, difficulty = "medium", grade } = req.body;

    if (!topic) {
      return res.status(400).json({
        success: false,
        error: "Topic is required"
      });
    }

    const questions = await generateQuizQuestions({
      topic,
      difficulty,
      grade
    });

    res.json(questions);
  } catch (error) {
    console.error("Error in /ask/quiz:", error);
    res.status(500).json({
      success: false,
      error: "Server error",
      message: error.message
    });
  }
});

/**
 * POST /ask/summary
 * توليد ملخص للموضوع
 */
router.post("/summary", async (req, res) => {
  try {
    const { topic, grade } = req.body;

    if (!topic) {
      return res.status(400).json({
        success: false,
        error: "Topic is required"
      });
    }

    const summary = await generateSummary({
      topic,
      grade
    });

    res.json(summary);
  } catch (error) {
    console.error("Error in /ask/summary:", error);
    res.status(500).json({
      success: false,
      error: "Server error",
      message: error.message
    });
  }
});

/**
 * POST /ask/explain
 * شرح إجابة خاطئة
 */
router.post("/explain", async (req, res) => {
  try {
    const { question, studentAnswer, correctAnswer, grade } = req.body;

    if (!question || !studentAnswer || !correctAnswer) {
      return res.status(400).json({
        success: false,
        error: "Question, studentAnswer, and correctAnswer are required"
      });
    }

    const explanation = await explainWrongAnswer({
      question,
      studentAnswer,
      correctAnswer,
      grade
    });

    res.json(explanation);
  } catch (error) {
    console.error("Error in /ask/explain:", error);
    res.status(500).json({
      success: false,
      error: "Server error",
      message: error.message
    });
  }
});

/**
 * GET /ask/health
 * التحقق من صحة API Key
 */
router.get("/health", async (req, res) => {
  try {
    const validation = await validateAPIKey();
    res.json(validation);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Health check failed",
      message: error.message
    });
  }
});

export default router;
