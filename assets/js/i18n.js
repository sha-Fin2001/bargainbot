// نظام ترجمة بسيط (عربي/إنجليزي) بدون أي مكتبات خارجية
const LANG_KEY = "bargainbot_lang";

const I18N = {
  ar: {
    // Topbar
    brandTag: "ظلّك المالي",
    navDashboard: "لوحة التحكم",
    navSubscriptions: "الاشتراكات",
    navNotifications: "الإشعارات",
    linkedAccount: "حساب مرتبط (تجريبي)",
    themeToggleTitle: "تبديل المظهر",
    resetTitle: "إعادة تعيين العرض التوضيحي",
    langToggleTitle: "Switch to English",
    langToggleLabel: "EN",

    // Dashboard
    dashboardTitle: "لوحة التحكم",
    dashboardSub: "نظرة سريعة على وضعك المالي وما وفّره لك BargainBot حتى الآن.",
    statBalance: "الرصيد الحالي",
    statSubCount: "الاشتراكات المرصودة",
    statSavings: "إجمالي التوفير الشهري",
    chartPanelTitle: "توفيرك عبر الزمن",
    scanPanelTitle: "رصد الاشتراكات والعقود",
    scanBtn: "ابدأ رصد الاشتراكات",
    scanBtnScanning: "جارٍ الرصد...",
    scanBtnDone: "تم الرصد ✓",
    scanPanelDesc: 'اضغط الزر عشان يفحص BargainBot حركة حسابك ويكتشف الاشتراكات والعقود المتكررة تلقائيًا.',
    scanStatusScanning: "يفحص BargainBot حركة حسابك بحثًا عن اشتراكات وعقود متكررة...",
    scanStatusDone: "تم اكتشاف {count} اشتراكات وعقود نشطة.",
    scanAlreadyDone: "تم رصد الاشتراكات مسبقًا.",
    toastScanned: "رصدنا {count} اشتراكات جديدة!",
    pendingNotifTitle: "آخر التنبيهات المعلّقة",
    emptyNotifDashboard: "لا توجد تنبيهات معلّقة حاليًا.",

    // Subscriptions
    subsTitle: "الاشتراكات والعقود",
    subsSub: "كل الاشتراكات المرصودة من حركة حسابك. فوّض BargainBot يتفاوض نيابةً عنك.",
    emptyNoScan: 'لسه ما رصدناش أي اشتراكات. روح للوحة التحكم واضغط "ابدأ رصد الاشتراكات".',
    statusActive: "نشط",
    statusNegotiating: "جاري التفاوض",
    statusSaved: "تم التوفير",
    negotiateBtn: "فاوض الآن",
    pendingBtn: "بانتظار الرد...",
    savedNote: "✓ تم تخفيض الفاتورة",
    detailsBtn: "التفاصيل",
    perMonth: "/شهريًا",

    // Notifications
    notifTitle: "الإشعارات والموافقات",
    notifSub: "عروض التوفير الجاهزة بانتظار موافقتك بلمسة واحدة.",
    emptyNotif: "لا توجد إشعارات حاليًا.",
    notifOfferTitle: "عرض توفير جديد: {name}",
    notifOfferIntro: "فاوض BargainBot نيابةً عنك ووصل لعرض جديد بسعر",
    notifOfferInstead: "بدل",
    notifOfferSavings: "توفير",
    perMonthDot: "شهريًا.",
    approveBtn: "✓ موافقة",
    declineBtn: "رفض",
    toastApprove: "تمت الموافقة! هتوفر {savings} شهريًا على {name}.",
    toastDecline: "تم رفض العرض.",

    // Negotiation modal
    negotiatingHeader: "يتفاوض BargainBot بشأن: {name}",
    stepDiscover: "اكتشاف الفرصة",
    stepContact: "التواصل مع المزوّد (API/RPA)",
    stepNegotiate: "التفاوض جارٍ...",
    stepOffer: "تم التوصل لعرض",
    toastOfferReady: "توصّل BargainBot لعرض جديد على {name}! راجع الإشعارات للموافقة.",

    // Detail modal
    contractTerm: "مدة العقد",
    monthsSuffix: "شهر",
    signedDateLabel: "تاريخ الاشتراك",
    renewalDateLabel: "تاريخ التجديد القادم",
    cancellationLabel: "شروط الإلغاء",
    activityLog: "سجل النشاط",
    noHistory: "لا يوجد سجل بعد.",

    act_scanned: "تم الرصد",
    act_negotiation_started: "بدء التفاوض",
    act_offer_received: "تم التوصل لعرض",
    act_approved: "تمت الموافقة",
    act_declined: "تم الرفض",

    hist_scanned: "اكتُشف تلقائيًا من حركة الحساب الوهمية.",
    hist_negotiation_started: "بدأ BargainBot التواصل مع المزوّد عبر API/RPA للتفاوض على السعر.",
    hist_offer_received: "عرض جديد بسعر {newPrice} بدل {oldPrice} — بانتظار موافقتك.",
    hist_approved: "تم تخفيض السعر إلى {newPrice} (توفير {savings} شهريًا).",
    hist_declined: "تم رفض العرض المقترح والإبقاء على السعر الحالي.",

    // Onboarding
    appName: "BargainBot",
    onbTagline: "ظلّك المالي الذي يرصد اشتراكاتك ويتفاوض نيابةً عنك لتوفير مالك تلقائيًا.",
    onbStartBtn: "ابدأ الآن",
    onbDisclaimer: "نسخة عرض توضيحي (Demo) — لا يوجد ربط حقيقي بأي بنك، وكل البيانات وهمية.",
    consentTitle: "ربط حسابك البنكي",
    consentSub: "يطلب BargainBot الصلاحيات التالية (قراءة فقط):",
    consentPermBalance: "✓ عرض الرصيد الحالي",
    consentPermSubs: "✓ عرض حركة الاشتراكات والعقود المتكررة",
    consentPermNoTransfer: "✗ لا يمكنه تحويل الأموال أو تنفيذ عمليات دفع",
    consentApproveBtn: "موافقة ومتابعة",
    backBtn: "رجوع",
    linkingTitle: "جارٍ ربط حسابك...",
    linkingSub: "هذه محاكاة توضيحية فقط، لا يتم الاتصال بأي جهة حقيقية.",
    successTitle: "تم الربط بنجاح!",
    successSub: "BargainBot جاهز الآن لرصد اشتراكاتك والتفاوض نيابةً عنك.",
    enterAppBtn: "المتابعة إلى لوحة التحكم",
    resetConfirm: "هل تريد إعادة تعيين العرض التوضيحي بالكامل؟ سيتم حذف كل البيانات المحفوظة محليًا.",

    currencySuffix: "ر.س",

    month_feb: "فبراير", month_mar: "مارس", month_apr: "أبريل",
    month_may: "مايو", month_jun: "يونيو", month_jul: "يوليو",
  },

  en: {
    brandTag: "Your Financial Shadow",
    navDashboard: "Dashboard",
    navSubscriptions: "Subscriptions",
    navNotifications: "Notifications",
    linkedAccount: "Linked Account (Demo)",
    themeToggleTitle: "Toggle theme",
    resetTitle: "Reset demo",
    langToggleTitle: "التبديل إلى العربية",
    langToggleLabel: "عربي",

    dashboardTitle: "Dashboard",
    dashboardSub: "A quick look at your finances and what BargainBot has saved you so far.",
    statBalance: "Current balance",
    statSubCount: "Detected subscriptions",
    statSavings: "Total monthly savings",
    chartPanelTitle: "Your savings over time",
    scanPanelTitle: "Subscription & contract scan",
    scanBtn: "Start scanning subscriptions",
    scanBtnScanning: "Scanning...",
    scanBtnDone: "Scan complete ✓",
    scanPanelDesc: "Click the button so BargainBot can scan your account activity and automatically detect recurring subscriptions and contracts.",
    scanStatusScanning: "BargainBot is scanning your account activity for recurring subscriptions and contracts...",
    scanStatusDone: "Detected {count} active subscriptions and contracts.",
    scanAlreadyDone: "Subscriptions have already been scanned.",
    toastScanned: "We found {count} new subscriptions!",
    pendingNotifTitle: "Latest pending notifications",
    emptyNotifDashboard: "No pending notifications right now.",

    subsTitle: "Subscriptions & Contracts",
    subsSub: "All subscriptions detected from your account activity. Let BargainBot negotiate on your behalf.",
    emptyNoScan: 'No subscriptions detected yet. Go to the dashboard and click "Start scanning subscriptions".',
    statusActive: "Active",
    statusNegotiating: "Negotiating",
    statusSaved: "Saved",
    negotiateBtn: "Negotiate now",
    pendingBtn: "Awaiting response...",
    savedNote: "✓ Bill reduced",
    detailsBtn: "Details",
    perMonth: "/mo",

    notifTitle: "Notifications & Approvals",
    notifSub: "Ready savings offers awaiting your one-tap approval.",
    emptyNotif: "No notifications right now.",
    notifOfferTitle: "New savings offer: {name}",
    notifOfferIntro: "BargainBot negotiated on your behalf and reached a new offer of",
    notifOfferInstead: "instead of",
    notifOfferSavings: "saving",
    perMonthDot: "per month.",
    approveBtn: "✓ Approve",
    declineBtn: "Decline",
    toastApprove: "Approved! You'll save {savings}/mo on {name}.",
    toastDecline: "Offer declined.",

    negotiatingHeader: "BargainBot is negotiating: {name}",
    stepDiscover: "Detecting the opportunity",
    stepContact: "Contacting the provider (API/RPA)",
    stepNegotiate: "Negotiating...",
    stepOffer: "Offer reached",
    toastOfferReady: "BargainBot reached a new offer for {name}! Check notifications to approve.",

    contractTerm: "Contract term",
    monthsSuffix: "months",
    signedDateLabel: "Subscribed on",
    renewalDateLabel: "Next renewal date",
    cancellationLabel: "Cancellation terms",
    activityLog: "Activity log",
    noHistory: "No history yet.",

    act_scanned: "Detected",
    act_negotiation_started: "Negotiation started",
    act_offer_received: "Offer received",
    act_approved: "Approved",
    act_declined: "Declined",

    hist_scanned: "Automatically detected from mock account activity.",
    hist_negotiation_started: "BargainBot started contacting the provider via API/RPA to negotiate the price.",
    hist_offer_received: "New offer: {newPrice} instead of {oldPrice} — awaiting your approval.",
    hist_approved: "Price reduced to {newPrice} (saving {savings}/mo).",
    hist_declined: "The proposed offer was declined; the current price stays unchanged.",

    appName: "BargainBot",
    onbTagline: "Your financial shadow — it watches your subscriptions and negotiates on your behalf to save you money automatically.",
    onbStartBtn: "Get started",
    onbDisclaimer: "Demo version — there is no real connection to any bank, and all data is fictional.",
    consentTitle: "Link your bank account",
    consentSub: "BargainBot is requesting the following permissions (read-only):",
    consentPermBalance: "✓ View current balance",
    consentPermSubs: "✓ View recurring subscriptions & contracts",
    consentPermNoTransfer: "✗ Cannot transfer funds or make payments",
    consentApproveBtn: "Approve & continue",
    backBtn: "Back",
    linkingTitle: "Linking your account...",
    linkingSub: "This is just a demo simulation — no real party is being contacted.",
    successTitle: "Linked successfully!",
    successSub: "BargainBot is now ready to scan your subscriptions and negotiate on your behalf.",
    enterAppBtn: "Continue to dashboard",
    resetConfirm: "Reset the entire demo? All locally saved data will be deleted.",

    currencySuffix: "SAR",

    month_feb: "Feb", month_mar: "Mar", month_apr: "Apr",
    month_may: "May", month_jun: "Jun", month_jul: "Jul",
  },
};

let currentLang = localStorage.getItem(LANG_KEY) || "ar";

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || key;
}

function tf(key, params) {
  let str = t(key);
  Object.keys(params || {}).forEach((k) => {
    str = str.replace(new RegExp(`\\{${k}\\}`, "g"), params[k]);
  });
  return str;
}

function applyI18n() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.title = `BargainBot — ${currentLang === "ar" ? "ظلّك المالي" : "Your Financial Shadow"}`;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });

  document.querySelectorAll(".lang-toggle-label").forEach((el) => {
    el.textContent = t("langToggleLabel");
  });
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  applyI18n();
  if (typeof renderAll === "function" && typeof STATE === "object" && STATE) {
    renderAll();
  }
}

function toggleLang() {
  setLang(currentLang === "ar" ? "en" : "ar");
}
