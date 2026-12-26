const billingToggle = document.getElementById("billingToggle");
const monthlyLabel = document.getElementById("monthlyLabel");
const yearlyLabel = document.getElementById("yearlyLabel");
const prices = document.querySelectorAll(".price");
const captions = document.querySelectorAll(".billing-caption");

function updateBilling(isYearly) {
  billingToggle.setAttribute("aria-checked", String(isYearly));
  billingToggle.setAttribute("aria-label", isYearly ? "Switch to monthly billing" : "Switch to yearly billing");
  monthlyLabel.classList.toggle("active", !isYearly);
  yearlyLabel.classList.toggle("active", isYearly);

  prices.forEach((price) => {
    price.textContent = isYearly ? price.dataset.yearly : price.dataset.monthly;
  });
  captions.forEach((caption) => {
    caption.textContent = isYearly ? caption.dataset.yearlyCaption : caption.dataset.monthlyCaption;
  });
}

billingToggle.addEventListener("click", () => {
  updateBilling(billingToggle.getAttribute("aria-checked") !== "true");
});
billingToggle.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    billingToggle.click();
  }
});
