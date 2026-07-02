// حالة التطبيق الرئيسية + التخزين المحلي + التنقل بين الشاشات
const STORAGE_KEY = "bargainbot_state_v3";
const THEME_KEY = "bargainbot_theme";

let STATE = null;

function defaultState() {
  return {
    balance: INITIAL_BALANCE,
    scanned: false,
    onboarded: false,
    subscriptions: [],
    notifications: [],
    savingsHistory: JSON.parse(JSON.stringify(SAVINGS_HISTORY_SEED)),
  };
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultState();
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.subscriptions)) return defaultState();
    return { ...defaultState(), ...parsed };
  } catch (e) {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
}

function formatCurrency(num) {
  return `${num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${t("currencySuffix")}`;
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "numeric" });
}

function addHistory(sub, actionKey, detailKey, params) {
  if (!Array.isArray(sub.history)) sub.history = [];
  sub.history.push({ ts: Date.now(), actionKey, detailKey: detailKey || null, params: params || {} });
}

// ---------- Navigation ----------
function switchView(view) {
  document.querySelectorAll(".view").forEach((el) => el.classList.remove("active"));
  document.getElementById(`view-${view}`).classList.add("active");
  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });
}

// ---------- Theme ----------
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("btn-theme-toggle");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

// ---------- Rendering ----------
function currentTotalSavings() {
  return STATE.subscriptions
    .filter((s) => s.status === STATUS.SAVED)
    .reduce((sum, s) => sum + (s.originalPrice - s.price), 0);
}

function renderAll() {
  renderStats();
  renderSubscriptions();
  renderNotifications();
  renderDashboardPreview();
  syncScanButtonLabel();
}

function syncScanButtonLabel() {
  const btn = document.getElementById("btn-scan");
  btn.textContent = STATE.scanned ? t("scanBtnDone") : t("scanBtn");
  btn.disabled = STATE.scanned;
}

function renderStats() {
  document.getElementById("stat-balance").textContent = formatCurrency(STATE.balance);
  document.getElementById("stat-sub-count").textContent = STATE.subscriptions.length;

  const totalSavings = currentTotalSavings();
  document.getElementById("stat-savings").textContent = formatCurrency(totalSavings);

  const badge = document.getElementById("notif-badge");
  const pending = STATE.notifications.length;
  badge.textContent = pending;
  badge.hidden = pending === 0;

  if (STATE.savingsHistory.length > 0) {
    STATE.savingsHistory[STATE.savingsHistory.length - 1].value = totalSavings;
  }
  const chartEl = document.getElementById("savings-chart");
  if (chartEl) renderSavingsChart(chartEl, STATE.savingsHistory);
}

function subscriptionCardHTML(sub) {
  const statusClass = `status-${sub.status}`;
  const showNegotiate = sub.status === STATUS.ACTIVE;
  const showPending = sub.status === STATUS.NEGOTIATING;
  return `
    <div class="sub-card" data-id="${sub.id}">
      <div class="sub-card-top">
        <span class="sub-icon">${sub.icon}</span>
        <span class="sub-status ${statusClass}">${t(STATUS_LABEL_KEY[sub.status])}</span>
      </div>
      <h3 class="sub-name">${sub.name[currentLang]}</h3>
      <span class="sub-category">${sub.category[currentLang]}</span>
      <div class="sub-price-row">
        <span class="sub-price">${formatCurrency(sub.price)}<span class="sub-price-period">${t("perMonth")}</span></span>
        ${sub.status === STATUS.SAVED ? `<span class="sub-old-price">${formatCurrency(sub.originalPrice)}</span>` : ""}
      </div>
      <div class="sub-actions">
        ${
          showNegotiate
            ? `<button class="btn btn-outline btn-negotiate" data-id="${sub.id}">${t("negotiateBtn")}</button>`
            : showPending
            ? `<button class="btn btn-outline" disabled>${t("pendingBtn")}</button>`
            : `<div class="sub-saved-note">${t("savedNote")}</div>`
        }
        <button class="btn btn-ghost btn-details" data-id="${sub.id}">${t("detailsBtn")}</button>
      </div>
    </div>
  `;
}

function renderSubscriptions() {
  const container = document.getElementById("subscriptions-list");
  if (STATE.subscriptions.length === 0) {
    container.innerHTML = `<p class="empty-state">${t("emptyNoScan")}</p>`;
    return;
  }
  container.innerHTML = STATE.subscriptions.map(subscriptionCardHTML).join("");
  container.querySelectorAll(".btn-negotiate").forEach((btn) => {
    btn.addEventListener("click", () => startNegotiation(btn.dataset.id));
  });
  container.querySelectorAll(".btn-details").forEach((btn) => {
    btn.addEventListener("click", () => openDetailModal(btn.dataset.id));
  });
}

function notificationCardHTML(n) {
  return `
    <div class="notif-card" data-id="${n.id}">
      <div class="notif-icon">🎉</div>
      <div class="notif-body">
        <h3>${tf("notifOfferTitle", { name: n.providerName[currentLang] })}</h3>
        <p>${t("notifOfferIntro")} <strong>${formatCurrency(n.newPrice)}</strong> ${t("notifOfferInstead")}
          <strong>${formatCurrency(n.oldPrice)}</strong> — ${t("notifOfferSavings")} <strong>${formatCurrency(n.savings)}</strong> ${t("perMonthDot")}</p>
        <div class="notif-actions">
          <button class="btn btn-primary btn-approve" data-id="${n.id}">${t("approveBtn")}</button>
          <button class="btn btn-ghost btn-decline" data-id="${n.id}">${t("declineBtn")}</button>
        </div>
      </div>
    </div>
  `;
}

function renderNotifications() {
  const container = document.getElementById("notifications-list");
  if (STATE.notifications.length === 0) {
    container.innerHTML = `<p class="empty-state">${t("emptyNotif")}</p>`;
    return;
  }
  container.innerHTML = STATE.notifications.map(notificationCardHTML).join("");
  wireNotificationButtons(container);
}

function renderDashboardPreview() {
  const container = document.getElementById("dashboard-notif-preview");
  if (STATE.notifications.length === 0) {
    container.innerHTML = `<p class="empty-state">${t("emptyNotifDashboard")}</p>`;
    return;
  }
  container.innerHTML = STATE.notifications.slice(0, 3).map(notificationCardHTML).join("");
  wireNotificationButtons(container);
}

function wireNotificationButtons(container) {
  container.querySelectorAll(".btn-approve").forEach((btn) => {
    btn.addEventListener("click", () => approveNotification(btn.dataset.id));
  });
  container.querySelectorAll(".btn-decline").forEach((btn) => {
    btn.addEventListener("click", () => declineNotification(btn.dataset.id));
  });
}

// ---------- Detail modal ----------
const ACTION_ICON = {
  act_scanned: "🔍",
  act_negotiation_started: "🤝",
  act_offer_received: "📩",
  act_approved: "✅",
  act_declined: "🚫",
};

function openDetailModal(subscriptionId) {
  const sub = STATE.subscriptions.find((s) => s.id === subscriptionId);
  if (!sub) return;

  document.getElementById("detail-title").textContent = sub.name[currentLang];

  const history = [...(sub.history || [])].reverse();
  const timelineHTML =
    history.length > 0
      ? history
          .map(
            (h) => `
      <div class="timeline-item">
        <span class="timeline-icon">${ACTION_ICON[h.actionKey] || "•"}</span>
        <div>
          <strong>${t(h.actionKey)}</strong>
          <span class="timeline-date">${new Date(h.ts).toLocaleString("en-GB")}</span>
          ${h.detailKey ? `<p class="timeline-detail">${tf(h.detailKey, h.params)}</p>` : ""}
        </div>
      </div>`
          )
          .join("")
      : `<p class="empty-state">${t("noHistory")}</p>`;

  document.getElementById("detail-body").innerHTML = `
    <div class="contract-grid">
      <div class="contract-field"><span>${t("contractTerm")}</span><strong>${sub.contractTermMonths} ${t("monthsSuffix")}</strong></div>
      <div class="contract-field"><span>${t("signedDateLabel")}</span><strong>${formatDate(sub.signedDate)}</strong></div>
      <div class="contract-field"><span>${t("renewalDateLabel")}</span><strong>${formatDate(sub.renewalDate)}</strong></div>
      <div class="contract-field"><span>${t("cancellationLabel")}</span><strong>${sub.cancellationNotice[currentLang]}</strong></div>
    </div>
    <h3 class="timeline-title">${t("activityLog")}</h3>
    <div class="timeline">${timelineHTML}</div>
  `;

  document.getElementById("detail-modal").hidden = false;
}

function closeDetailModal() {
  document.getElementById("detail-modal").hidden = true;
}

// ---------- Actions ----------
function handleScan() {
  const btn = document.getElementById("btn-scan");
  const statusEl = document.getElementById("scan-status");

  if (STATE.scanned) {
    showToast(t("scanAlreadyDone"));
    return;
  }

  btn.disabled = true;
  btn.textContent = t("scanBtnScanning");
  statusEl.hidden = false;
  statusEl.textContent = t("scanStatusScanning");

  setTimeout(() => {
    STATE.subscriptions = SUBSCRIPTION_CATALOG.map((item) => {
      const sub = { ...item, originalPrice: item.price, status: STATUS.ACTIVE, history: [] };
      addHistory(sub, "act_scanned", "hist_scanned");
      return sub;
    });
    STATE.scanned = true;
    saveState();
    renderAll();

    statusEl.textContent = tf("scanStatusDone", { count: STATE.subscriptions.length });
    showToast(tf("toastScanned", { count: STATE.subscriptions.length }));
  }, 1500);
}

function approveNotification(id) {
  const n = STATE.notifications.find((x) => x.id === id);
  if (!n) return;
  const sub = STATE.subscriptions.find((s) => s.id === n.subscriptionId);
  if (sub) {
    sub.price = n.newPrice;
    sub.status = STATUS.SAVED;
    addHistory(sub, "act_approved", "hist_approved", {
      newPrice: formatCurrency(n.newPrice),
      savings: formatCurrency(n.savings),
    });
  }
  STATE.notifications = STATE.notifications.filter((x) => x.id !== id);
  saveState();
  renderAll();
  showToast(tf("toastApprove", { savings: formatCurrency(n.savings), name: n.providerName[currentLang] }));
}

function declineNotification(id) {
  const n = STATE.notifications.find((x) => x.id === id);
  if (!n) return;
  const sub = STATE.subscriptions.find((s) => s.id === n.subscriptionId);
  if (sub) {
    sub.status = STATUS.ACTIVE;
    addHistory(sub, "act_declined", "hist_declined");
  }
  STATE.notifications = STATE.notifications.filter((x) => x.id !== id);
  saveState();
  renderAll();
  showToast(t("toastDecline"));
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.hidden = false;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => (toast.hidden = true), 250);
  }, 3000);
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", () => {
  STATE = loadState();
  applyTheme(localStorage.getItem(THEME_KEY) || "light");
  applyI18n();
  renderAll();

  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("btn-scan").addEventListener("click", handleScan);
  document.getElementById("btn-theme-toggle").addEventListener("click", toggleTheme);
  document.querySelectorAll(".btn-lang-toggle").forEach((btn) => {
    btn.addEventListener("click", toggleLang);
  });
  document.getElementById("detail-close").addEventListener("click", closeDetailModal);
  document.getElementById("detail-modal").addEventListener("click", (e) => {
    if (e.target.id === "detail-modal") closeDetailModal();
  });
});
