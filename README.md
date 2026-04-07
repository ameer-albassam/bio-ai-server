# منصة أحيائي 🧬 - Bio AI Server

سيرفر Node.js احترافي لتطبيق تعليمي متخصص بمادة الأحياء في المنهج العراقي، مع دمج الذكاء الاصطناعي (Gemini) بشكل آمن.

## 🚀 المميزات

- ✅ **مدرس ذكي**: إجابات مخصصة حسب بيانات الطالب
- ✅ **توليد أسئلة**: إنشاء أسئلة اختبارية ذكية
- ✅ **ملخصات تلقائية**: توليد ملخصات للمواضيع
- ✅ **شرح الأخطاء**: شرح تفصيلي للإجابات الخاطئة
- ✅ **آمن**: مفاتيح API مخفية في متغيرات البيئة
- ✅ **منظم**: هيكل Modular قابل للتطوير
- ✅ **سريع**: استخدام Gemini 1.5 Flash

## 📁 هيكل المشروع

```
/bio-ai-server
├── index.js                 # ملف السيرفر الرئيسي
├── package.json            # المكتبات والمتطلبات
├── .env                    # متغيرات البيئة
├── README.md              # التوثيق
├── routes/
│   └── ask.js            # جميع endpoints
├── services/
│   └── aiService.js      # خدمات Gemini
├── utils/
│   └── buildPrompt.js    # بناء Prompts ذكية
└── middleware/
    └── validateRequest.js # التحقق من الطلبات
```

## 🔧 التثبيت والتشغيل

### 1. تثبيت المكتبات

```bash
cd bio-ai-server
npm install
```

### 2. إعداد متغيرات البيئة

أنشئ ملف `.env` وأضف مفتاح Gemini API:

```env
GEMINI_API_KEY=your_api_key_here
PORT=3000
NODE_ENV=development
```

احصل على مفتاح API من: [Google AI Studio](https://makersuite.google.com/app/apikey)

### 3. تشغيل السيرفر

```bash
npm start
```

أو للتطوير مع auto-reload:

```bash
npm run dev
```

السيرفر سيعمل على: `http://localhost:3000`

## 📡 API Endpoints

### 1. الإجابة على سؤال

**POST** `/ask`

```json
{
  "question": "ما هي الخلية؟",
  "userName": "أحمد",
  "grade": "9",
  "useDialect": false,
  "type": "question"
}
```

**الرد:**
```json
{
  "success": true,
  "reply": "الخلية هي الوحدة الأساسية للحياة...",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 2. توليد أسئلة اختبارية

**POST** `/ask/quiz`

```json
{
  "topic": "الخلية",
  "difficulty": "medium",
  "grade": "9"
}
```

**الرد:**
```json
{
  "success": true,
  "questions": [
    {
      "question": "ما هي الخلية؟",
      "options": ["وحدة الحياة", "جزء من النبات", "نوع من البكتيريا", "عضو في الجسم"],
      "correctAnswer": 0,
      "explanation": "الخلية هي الوحدة الأساسية للحياة..."
    }
  ],
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 3. توليد ملخص

**POST** `/ask/summary`

```json
{
  "topic": "الخلية",
  "grade": "9"
}
```

**الرد:**
```json
{
  "success": true,
  "summary": {
    "title": "ملخص الخلية",
    "keyPoints": ["الخلية هي وحدة الحياة", "نوعان من الخلايا..."],
    "examples": ["الخلايا البكتيرية", "خلايا الحيوان"],
    "studyTips": ["ركز على الفرق بين النوعين"],
    "relatedTopics": ["الأنسجة", "الأعضاء"]
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 4. شرح إجابة خاطئة

**POST** `/ask/explain`

```json
{
  "question": "كم عدد أنواع الخلايا الرئيسية؟",
  "studentAnswer": "3",
  "correctAnswer": "2",
  "grade": "9"
}
```

**الرد:**
```json
{
  "success": true,
  "explanation": "إجابة جيدة! لكن الإجابة الصحيحة هي 2...",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 5. التحقق من صحة API Key

**GET** `/ask/health`

**الرد:**
```json
{
  "success": true,
  "message": "API Key is valid ✅"
}
```

### 6. Health Check

**GET** `/health`

**الرد:**
```json
{
  "status": "healthy",
  "uptime": 1234.56,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## 🧪 أمثلة الاستخدام

### استخدام cURL

```bash
# سؤال عام
curl -X POST http://localhost:3000/ask \
  -H "Content-Type: application/json" \
  -d '{
    "question": "ما هي عملية البناء الضوئي؟",
    "userName": "أحمد",
    "grade": "9"
  }'

# توليد أسئلة
curl -X POST http://localhost:3000/ask/quiz \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "البناء الضوئي",
    "difficulty": "medium",
    "grade": "9"
  }'
```

### استخدام JavaScript/Node.js

```javascript
const response = await fetch('http://localhost:3000/ask', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    question: 'ما هي الخلية؟',
    userName: 'أحمد',
    grade: '9'
  })
});

const data = await response.json();
console.log(data.reply);
```

### استخدام Python

```python
import requests

response = requests.post('http://localhost:3000/ask', json={
    'question': 'ما هي الخلية؟',
    'userName': 'أحمد',
    'grade': '9'
})

print(response.json()['reply'])
```

## 🔐 الأمان

- ✅ API Key مخفي في `.env`
- ✅ Validation للطلبات
- ✅ Error Handling شامل
- ✅ CORS مفعل
- ✅ لا توجد بيانات حساسة في الأكواد

## 📝 ملاحظات مهمة

1. **استبدل مفتاح API**: تأكد من استخدام مفتاح Gemini الفعلي الخاص بك
2. **الحدود**: Gemini قد يكون لديه حدود على عدد الطلبات
3. **اللغة**: جميع الـ Prompts باللغة العربية
4. **التطوير**: يمكنك إضافة ميزات جديدة بسهولة

## 🚀 التطوير المستقبلي

- [ ] إضافة قاعدة بيانات
- [ ] نظام المستخدمين
- [ ] تخزين السجل
- [ ] تحليل الأداء
- [ ] نظام الإشعارات

## 📞 الدعم

للمساعدة أو الإبلاغ عن مشاكل، يرجى التواصل.

---

**تم إنشاؤه بـ ❤️ لطلاب الأحياء العراقيين**
