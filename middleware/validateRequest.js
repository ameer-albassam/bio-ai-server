/**
 * Middleware للتحقق من صحة الطلب
 */

export function validateRequest(req, res, next) {
  const { question, userName, grade } = req.body;

  // التحقق من وجود السؤال
  if (!question || typeof question !== "string" || question.trim() === "") {
    return res.status(400).json({
      error: "Question is required and must be a non-empty string",
      field: "question"
    });
  }

  // التحقق من اسم المستخدم (اختياري)
  if (userName && typeof userName !== "string") {
    return res.status(400).json({
      error: "Username must be a string",
      field: "userName"
    });
  }

  // التحقق من المرحلة الدراسية (اختياري)
  if (grade && typeof grade !== "string") {
    return res.status(400).json({
      error: "Grade must be a string",
      field: "grade"
    });
  }

  // التحقق من نوع الطلب (اختياري)
  const validTypes = ["question", "explanation", "summary", "quiz", "tips"];
  if (req.body.type && !validTypes.includes(req.body.type)) {
    return res.status(400).json({
      error: `Type must be one of: ${validTypes.join(", ")}`,
      field: "type"
    });
  }

  next();
}
