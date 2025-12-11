import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// -------------------------
// 1) تحليل مستوى الخطر
// -------------------------
function classifyRisk(score) {
  if (score < 30) return "Low Risk";
  if (score < 70) return "Medium Risk";
  return "High Risk";
}

// -------------------------
// 2) تحليل مستوى الضغط
// -------------------------
function classifyStress(usageTime, failedAttempts) {
  if (failedAttempts >= 3) return "High Stress";
  if (usageTime > 20) return "Medium Stress";
  return "Low Stress";
}

// -------------------------
// 3) توصية الخدمة
// -------------------------
function recommendService(serviceType, stressLevel) {
  if (serviceType === "passport") {
    if (stressLevel === "High Stress") return "تسريع طلب تجديد جواز السفر";
    return "متابعة حالة الجواز";
  }

  if (serviceType === "national-id") {
    if (stressLevel === "High Stress") return "إصدار الهوية بشكل عاجل";
    return "متابعة حالة الهوية الوطنية";
  }

  return "الخدمة غير محددة — يرجى اختيار نوع الخدمة";
}

// -------------------------
// 4) رسالة مساعد ذكي
// -------------------------
function assistantMessage(stressLevel, serviceRecommendation) {
  if (stressLevel === "High Stress") {
    return `لاحظنا أنك تواجه صعوبة… نقترح عليك: ${serviceRecommendation}`;
  }
  return `اقتراح مناسب لك: ${serviceRecommendation}`;
}

// -------------------------
// 5) نقطة API الرئيسية
// -------------------------
app.post("/biosync/analyze", (req, res) => {
  const { score, usageTime, failedAttempts, serviceType } = req.body;

  const risk = classifyRisk(score);
  const stress = classifyStress(usageTime, failedAttempts);
  const service = recommendService(serviceType, stress);
  const message = assistantMessage(stress, service);

  res.json({
    riskLevel: risk,
    stressLevel: stress,
    recommendedService: service,
    assistantMessage: message,
    nextStep: {
      label: "اضغط لإكمال العملية",
      url: "/service/continue",
    },
  });
});

// -------------------------
app.get("/health", (req, res) => {
  res.json({ status: "BioSync backend is running" });
});

// -------------------------
app.listen(3000, () =>
  console.log("🚀 BioSync Backend running on port 3000")
);
