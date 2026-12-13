// ==========================================
// 7. CHRISTMAS PROMO POPUP (3s AFTER REFRESH)
// ==========================================
const promoOverlay = document.getElementById("christmasPromoOverlay");
const closePromoBtn = document.getElementById("closeChristmasPromo");

function openChristmasPromo() {
  if (!promoOverlay) return;
  promoOverlay.classList.add("active");
  document.body.style.overflow = "hidden"; // Prevent background scroll while open
}

function closeChristmasPromo() {
  if (!promoOverlay) return;
  promoOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

function claimChristmasOffer() {
  closeChristmasPromo();

  // Auto-fill GET10 into your existing coupon box and trigger Apply
  const couponInput = document.getElementById("couponCodeInput");
  const applyBtn = document.getElementById("applyCouponBtn");

  if (couponInput) {
    couponInput.value = "GET10";
  }
  if (applyBtn) {
    applyBtn.click();
  }

  // Smooth scroll directly to the pack selector & coupon box
  const mrpEl = document.getElementById("mrpSection");
  if (mrpEl) {
    const headerHeight = document.querySelector("header")?.offsetHeight || 70;
    const y = mrpEl.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }
}

// Show 3 seconds after every page load / refresh
window.addEventListener("load", () => {
  setTimeout(openChristmasPromo, 3000);
});

// Close when clicking X, outside the modal, or pressing Escape
if (closePromoBtn) {
  closePromoBtn.addEventListener("click", closeChristmasPromo);
}
if (promoOverlay) {
  promoOverlay.addEventListener("click", (e) => {
    if (e.target === promoOverlay) closeChristmasPromo();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && promoOverlay?.classList.contains("active")) {
    closeChristmasPromo();
  }
});