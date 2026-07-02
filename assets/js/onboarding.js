// تدفّق الربط التوضيحي (Onboarding) — محاكاة كاملة، لا يتصل بأي جهة حقيقية

function showOnboardingStep(name) {
  document.querySelectorAll(".onboarding-step").forEach((el) => {
    el.classList.toggle("active", el.dataset.step === name);
  });
  if (name === "linking") {
    setTimeout(() => showOnboardingStep("success"), 1800);
  }
}

function enterApp() {
  STATE.onboarded = true;
  saveState();

  document.getElementById("onboarding-overlay").hidden = true;
  document.getElementById("app-root").hidden = false;
  renderAll();
}

function resetDemo() {
  if (!confirm(t("resetConfirm"))) return;
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-next]").forEach((btn) => {
    btn.addEventListener("click", () => showOnboardingStep(btn.dataset.next));
  });

  document.getElementById("btn-enter-app").addEventListener("click", enterApp);
  document.getElementById("btn-reset-demo").addEventListener("click", resetDemo);

  // تخطّي الـ onboarding لو المستخدم عدّى بيه قبل كده
  if (STATE.onboarded) {
    document.getElementById("onboarding-overlay").hidden = true;
    document.getElementById("app-root").hidden = false;
  }
});
