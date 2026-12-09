(function () {
  window.ACTIVE_COUPON = null;

  function getProductKey() {
    const slot = document.getElementById("razorpayButtonContainer");
    return slot ? slot.getAttribute("data-product") : "spitcup";
  }

  function getTodayLocal() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function parseIsoDate(iso) {
    if (!iso) return null;
    const parts = iso.split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function validateCoupon(rawCode, product) {
    const code = (rawCode || "").trim().toUpperCase();
    if (!code) {
      return { valid: false, message: "Please enter a coupon code." };
    }

    const rule = COUPON_CONFIG && COUPON_CONFIG.coupons ? COUPON_CONFIG.coupons[code] : null;
    if (!rule) {
      return { valid: false, message: "Invalid coupon code." };
    }

    if (!rule.active) {
      return { valid: false, message: "This coupon code is currently paused." };
    }

    if (!Array.isArray(rule.products) || !rule.products.includes(product)) {
      return { valid: false, message: "This coupon code is not valid for this product." };
    }

    const today = getTodayLocal();
    const start = parseIsoDate(rule.startDate);
    const end = parseIsoDate(rule.endDate);

    if (start && today < start) {
      return { valid: false, message: "This coupon code is not active yet." };
    }

    if (end && today > end) {
      return { valid: false, message: "This coupon code has expired." };
    }

    const productButtons = rule.buttons && rule.buttons[product];
    if (!productButtons || !productButtons[0] || !productButtons[1] || !productButtons[2]) {
      return { valid: false, message: "Discount buttons are not configured for this product." };
    }

    return {
      valid: true,
      code: code,
      creatorName: rule.creatorName || code,
      discountLabel: rule.discountLabel || "Discount Applied",
      buttons: productButtons,
      prices: (rule.prices && rule.prices[product]) || null
    };
  }

  function mountRazorpayButtons(buttonMap) {
    [0, 1, 2].forEach(function (packIndex) {
      const slot = document.querySelector('.rzp-hidden-pack[data-pack-index="' + packIndex + '"]');
      const btnId = buttonMap && buttonMap[packIndex];
      if (!slot || !btnId) return;

      slot.innerHTML = "";
      const form = document.createElement("form");
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/payment-button.js";
      script.setAttribute("data-payment_button_id", btnId);
      script.async = true;

      form.appendChild(script);
      slot.appendChild(form);
    });
  }

  function syncPackPrices(customPrices) {
    if (typeof PACKS === "undefined" || !Array.isArray(PACKS)) return;

    PACKS.forEach(function (pack, idx) {
      if (typeof pack._basePrice === "undefined") {
        pack._basePrice = pack.price;
      }
      pack.price =
        customPrices && typeof customPrices[idx] === "number"
          ? customPrices[idx]
          : pack._basePrice;
    });

    if (typeof selectPack === "function" && typeof selectedPackIndex !== "undefined") {
      selectPack(selectedPackIndex);
    }
  }

  function applyDefaultState() {
    const product = getProductKey();
    const defaults = COUPON_CONFIG.defaultButtons[product];
    window.ACTIVE_COUPON = null;
    mountRazorpayButtons(defaults);
    syncPackPrices(null);
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyDefaultState();

    const input = document.getElementById("couponCodeInput");
    const applyBtn = document.getElementById("applyCouponBtn");
    const clearBtn = document.getElementById("clearCouponBtn");
    const statusMsg = document.getElementById("couponStatusMsg");

    if (!input || !applyBtn || !clearBtn || !statusMsg) return;

    function handleApply() {
      const product = getProductKey();
      const result = validateCoupon(input.value, product);

      if (!result.valid) {
        applyDefaultState();
        clearBtn.hidden = true;
        statusMsg.textContent = result.message;
        statusMsg.className = "coupon-status-msg error";
        return;
      }

      window.ACTIVE_COUPON = result;
      mountRazorpayButtons(result.buttons);
      syncPackPrices(result.prices);
      clearBtn.hidden = false;
      statusMsg.textContent = "Applied " + result.code + " — " + result.discountLabel;
      statusMsg.className = "coupon-status-msg success";
    }

    applyBtn.addEventListener("click", handleApply);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        handleApply();
      }
    });

    clearBtn.addEventListener("click", function () {
      input.value = "";
      clearBtn.hidden = true;
      statusMsg.textContent = "";
      statusMsg.className = "coupon-status-msg";
      applyDefaultState();
    });
  });
})();
