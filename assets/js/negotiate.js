// محاكاة عملية التفاوض الآلي (Agentic negotiation) — للعرض التوضيحي فقط

const STEP_DELAY_MS = 1100;

function startNegotiation(subscriptionId) {
  const sub = STATE.subscriptions.find((s) => s.id === subscriptionId);
  if (!sub || sub.status !== STATUS.ACTIVE) return;

  sub.status = STATUS.NEGOTIATING;
  addHistory(sub, "act_negotiation_started", "hist_negotiation_started");
  saveState();
  renderAll();

  openModal(sub.name[currentLang]);
  updateStepLabels();
  runSteps(1, () => finishNegotiation(sub));
}

function updateStepLabels() {
  const labels = ["stepDiscover", "stepContact", "stepNegotiate", "stepOffer"];
  document.querySelectorAll("#stepper .step").forEach((el, i) => {
    el.querySelector(".step-label").textContent = t(labels[i]);
  });
}

function openModal(providerName) {
  const modal = document.getElementById("negotiate-modal");
  document.getElementById("modal-provider-name").textContent = tf("negotiatingHeader", { name: providerName });
  document.querySelectorAll("#stepper .step").forEach((el) => {
    el.classList.remove("done", "current");
  });
  modal.hidden = false;
}

function closeModal() {
  document.getElementById("negotiate-modal").hidden = true;
}

function runSteps(stepNum, onComplete) {
  const steps = document.querySelectorAll("#stepper .step");
  if (stepNum > steps.length) {
    onComplete();
    return;
  }
  const stepEl = document.querySelector(`#stepper .step[data-step="${stepNum}"]`);
  stepEl.classList.add("current");

  setTimeout(() => {
    stepEl.classList.remove("current");
    stepEl.classList.add("done");
    runSteps(stepNum + 1, onComplete);
  }, STEP_DELAY_MS);
}

function finishNegotiation(sub) {
  const discountPct = randomBetween(10, 30);
  const newPrice = Math.round(sub.price * (1 - discountPct / 100) * 100) / 100;
  const savings = Math.round((sub.price - newPrice) * 100) / 100;

  const notification = {
    id: `notif-${Date.now()}`,
    subscriptionId: sub.id,
    providerName: sub.name,
    oldPrice: sub.price,
    newPrice,
    savings,
    createdAt: Date.now(),
  };

  STATE.notifications.unshift(notification);
  addHistory(sub, "act_offer_received", "hist_offer_received", {
    newPrice: formatCurrency(newPrice),
    oldPrice: formatCurrency(sub.price),
  });
  saveState();
  renderAll();

  setTimeout(() => {
    closeModal();
    showToast(tf("toastOfferReady", { name: sub.name[currentLang] }));
  }, 600);
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
