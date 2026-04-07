/**
 * خدمة الذكاء الاصطناعي (Gemini)
 * تتعامل مع جميع استدعاءات Gemini API
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
import { buildPrompt, buildQuizPrompt, buildSummaryPrompt } from "../utils/buildPrompt.js";

// تهيئة Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * توليد إجابة ذكية من Gemini
 */
export async function generateAIResponse(data) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash"
    });

    const prompt = buildPrompt(data);

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return {
      success: true,
      reply: text,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error(`Failed to generate AI response: ${error.message}`);
  }
}

/**
 * توليد أسئلة اختبارية ذكية
 */
export async function generateQuizQuestions(data) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash"
    });

    const prompt = buildQuizPrompt(data);

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // محاولة استخراج JSON من الرد
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      const jsonData = jsonMatch ? JSON.parse(jsonMatch[0]) : { questions: [] };
      return {
        success: true,
        questions: jsonData.questions || [],
        timestamp: new Date().toISOString()
      };
    } catch (parseError) {
      return {
        success: true,
        questions: [],
        rawResponse: text,
        timestamp: new Date().toISOString()
      };
    }
  } catch (error) {
    console.error("Quiz Generation Error:", error);
    throw new Error(`Failed to generate quiz questions: ${error.message}`);
  }
}

/**
 * توليد ملخص للموضوع
 */
export async function generateSummary(data) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash"
    });

    const prompt = buildSummaryPrompt(data);

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // محاولة استخراج JSON من الرد
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      const jsonData = jsonMatch ? JSON.parse(jsonMatch[0]) : {};
      return {
        success: true,
        summary: jsonData,
        timestamp: new Date().toISOString()
      };
    } catch (parseError) {
      return {
        success: true,
        summary: { content: text },
        timestamp: new Date().toISOString()
      };
    }
  } catch (error) {
    console.error("Summary Generation Error:", error);
    throw new Error(`Failed to generate summary: ${error.message}`);
  }
}

/**
 * شرح إجابة خاطئة
 */
export async function explainWrongAnswer(data) {
  try {
    const { question, studentAnswer, correctAnswer, grade } = data;

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash"
    });

    const prompt = `
أنت معلم أحياء متخصص بالمنهج العراقي وداعم للطلاب.

📚 المطلوب:
شرح للطالب لماذا إجابته خاطئة بطريقة تشجيعية وتعليمية.

👤 بيانات الطالب:
\t• المرحلة الدراسية: ${grade || "غير محدد"}

❓ السؤال:
${question}

✗ إجابة الطالب:
${studentAnswer}

✓ الإجابة الصحيحة:
${correctAnswer}

📋 هيكل الشرح:
\t1. رسالة تشجيعية
\t2. شرح لماذا الإجابة الصحيحة هي الأفضل
\t3. أين كان الخطأ في التفكير
\t4. نصيحة لتجنب هذا الخطأ في المستقبل
\t5. مثال عملي إضافي

⚠️ تأكد من:
- اللغة سهلة وواضحة
- الشرح تشجيعي وليس محبط
- التركيز على التعلم من الخطأ
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return {
      success: true,
      explanation: text,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error("Explanation Generation Error:", error);
    throw new Error(`Failed to generate explanation: ${error.message}`);
  }
}

/**
 * التحقق من صحة API Key
 */
export async function validateAPIKey() {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash"
    });

    const result = await model.generateContent("Hello");
    const response = await result.response;

    return {
      success: true,
      message: "API Key is valid ✅"
    };
  } catch (error) {
    return {
      success: false,
      message: "API Key is invalid ❌",
      error: error.message
    };
  }
}
