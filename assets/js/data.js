// بيانات وهمية للـ demo فقط — لا يوجد أي اتصال حقيقي ببنك أو مزوّد خدمة.

const INITIAL_BALANCE = 8342.50;

// كتالوج الاشتراكات والعقود المحتمل رصدها من "حركة الحساب" الوهمية
// name/category/cancellationNotice ثنائية اللغة (ar/en)
const SUBSCRIPTION_CATALOG = [
  {
    id: "sub-1",
    name: { ar: "خدمة بث ترفيهي (Netflix)", en: "Streaming service (Netflix)" },
    category: { ar: "ترفيه", en: "Entertainment" },
    icon: "🎬",
    price: 56, contractTermMonths: 1, signedDate: "2025-02-01", renewalDate: "2026-08-01",
    cancellationNotice: { ar: "إلغاء في أي وقت — بدون رسوم", en: "Cancel anytime — no fees" },
  },
  {
    id: "sub-2",
    name: { ar: "باقة اتصالات وإنترنت (STC)", en: "Telecom & internet plan (STC)" },
    category: { ar: "اتصالات", en: "Telecom" },
    icon: "📶",
    price: 249, contractTermMonths: 12, signedDate: "2025-09-15", renewalDate: "2026-09-15",
    cancellationNotice: { ar: "يتطلب إشعار 30 يومًا قبل التجديد", en: "Requires 30 days notice before renewal" },
  },
  {
    id: "sub-3",
    name: { ar: "اشتراك موسيقى (Spotify)", en: "Music subscription (Spotify)" },
    category: { ar: "ترفيه", en: "Entertainment" },
    icon: "🎵",
    price: 21.99, contractTermMonths: 1, signedDate: "2025-05-10", renewalDate: "2026-07-10",
    cancellationNotice: { ar: "إلغاء في أي وقت — بدون رسوم", en: "Cancel anytime — no fees" },
  },
  {
    id: "sub-4",
    name: { ar: "اشتراك نادي رياضي", en: "Gym membership" },
    category: { ar: "لياقة", en: "Fitness" },
    icon: "🏋️",
    price: 199, contractTermMonths: 6, signedDate: "2026-01-20", renewalDate: "2026-07-20",
    cancellationNotice: { ar: "يتطلب إشعار 15 يومًا + رسوم إنهاء مبكر 50 ر.س", en: "Requires 15 days notice + 50 SAR early termination fee" },
  },
  {
    id: "sub-5",
    name: { ar: "تخزين سحابي (iCloud+)", en: "Cloud storage (iCloud+)" },
    category: { ar: "تقنية", en: "Technology" },
    icon: "☁️",
    price: 11.99, contractTermMonths: 1, signedDate: "2025-03-02", renewalDate: "2026-07-02",
    cancellationNotice: { ar: "إلغاء في أي وقت — بدون رسوم", en: "Cancel anytime — no fees" },
  },
  {
    id: "sub-6",
    name: { ar: "خدمة توصيل طلبات (شهري)", en: "Food delivery plan (monthly)" },
    category: { ar: "طعام", en: "Food" },
    icon: "🛵",
    price: 39, contractTermMonths: 1, signedDate: "2025-11-11", renewalDate: "2026-07-11",
    cancellationNotice: { ar: "إلغاء في أي وقت — بدون رسوم", en: "Cancel anytime — no fees" },
  },
];

// حالات ممكنة للاشتراك
const STATUS = {
  ACTIVE: "active",
  NEGOTIATING: "negotiating",
  SAVED: "saved",
};

const STATUS_LABEL_KEY = {
  [STATUS.ACTIVE]: "statusActive",
  [STATUS.NEGOTIATING]: "statusNegotiating",
  [STATUS.SAVED]: "statusSaved",
};

// سلسلة توفير شهرية أوّلية (مُحاكاة) تُستخدم في الرسم البياني — آخر عنصر يمثل الشهر الحالي وسيتحدث لايف
const SAVINGS_HISTORY_SEED = [
  { monthKey: "feb", value: 0 },
  { monthKey: "mar", value: 0 },
  { monthKey: "apr", value: 32 },
  { monthKey: "may", value: 32 },
  { monthKey: "jun", value: 68 },
  { monthKey: "jul", value: 0 }, // الشهر الحالي — يُحسب لايف من الاشتراكات الموفَّرة فعليًا
];
