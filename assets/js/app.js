/**
 * ============================================================================
 * SALIENT SYSTEMS PVT LTD - CORE FRONTEND UI RENDERER & INTERACTION ENGINE
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const config = window.APP_CONFIG;
  if (!config) {
    console.error("APP_CONFIG not loaded!");
    return;
  }

  // Initialize page-wide shared elements
  initWhatsAppBtn(config);
  initMobileMenu();
  initScrollEffects();
  initBackToTop();

  // Initialize BOQ Calculator (Only on pages containing its element - contact.html)
  if (document.getElementById("boq-selector-list")) {
    initBOQCalculator(config);
  }

  // Initialize Quote Form submission handler
  initFormHandler(config);
});

/* ============================================================================
 * BOQ CALCULATOR ENGINE
 * ============================================================================ */
function initBOQCalculator(config) {
  const selectorList = document.getElementById("boq-selector-list");
  const summaryList = document.getElementById("boq-selected-summary");
  const subtotalEl = document.getElementById("boq-subtotal-text");
  const gstEl = document.getElementById("boq-gst-text");
  const totalEl = document.getElementById("boq-total-text");
  const downloadPdfBtn = document.getElementById("btn-generate-boq-pdf");

  if (!selectorList || !config.products) return;

  const boqPrices = {
    "prod-1": 58000,
    "prod-2": 42000,
    "prod-3": 125000,
    "prod-4": 45000,
    "prod-5": 35000,
    "prod-6": 28000
  };

  let selectedItems = {
    "prod-1": 5,
    "prod-6": 2
  };

  function renderBOQSelector() {
    selectorList.innerHTML = config.products.map(p => {
      const price = boqPrices[p.id] || 35000;
      const qty = selectedItems[p.id] || 0;

      return `
        <div class="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2.5">
          <div class="min-w-0 flex-1">
            <div class="text-xs font-bold text-slate-900 leading-snug">${p.name}</div>
            <div class="text-[10px] sm:text-[11px] text-blue-600 font-mono font-semibold mt-0.5">Unit Est: ₹${price.toLocaleString("en-IN")}</div>
          </div>
          <div class="flex items-center gap-1.5 flex-shrink-0">
            <button onclick="updateBOQQty('${p.id}', -1)" aria-label="Decrease quantity" class="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 font-bold text-base hover:bg-slate-100 flex items-center justify-center shadow-xs active:scale-95 transition-transform">-</button>
            <span class="w-6 text-center text-xs font-bold font-mono text-slate-900">${qty}</span>
            <button onclick="updateBOQQty('${p.id}', 1)" aria-label="Increase quantity" class="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold text-base hover:bg-blue-700 flex items-center justify-center shadow-xs active:scale-95 transition-transform">+</button>
          </div>
        </div>
      `;
    }).join("");

    updateBOQSummary();
  }

  window.updateBOQQty = function (productId, delta) {
    const current = selectedItems[productId] || 0;
    const updated = Math.max(0, current + delta);
    if (updated === 0) {
      delete selectedItems[productId];
    } else {
      selectedItems[productId] = updated;
    }
    renderBOQSelector();
  };

  function updateBOQSummary() {
    let subtotal = 0;
    const summaryItems = [];

    Object.keys(selectedItems).forEach(id => {
      const qty = selectedItems[id];
      const prod = config.products.find(p => p.id === id);
      const unitPrice = boqPrices[id] || 35000;
      const amount = unitPrice * qty;
      subtotal += amount;

      if (prod) {
        summaryItems.push({
          id,
          name: prod.name,
          qty,
          unitPrice,
          amount
        });
      }
    });

    if (summaryList) {
      if (summaryItems.length === 0) {
        summaryList.innerHTML = `<div class="text-slate-400 text-center py-4">No hardware selected yet. Click (+) above to add items.</div>`;
      } else {
        summaryList.innerHTML = summaryItems.map(item => `
          <div class="flex justify-between items-center py-1.5">
            <div>
              <span class="font-bold text-slate-800">${item.name}</span>
              <span class="text-slate-400 text-[10px] ml-1">x ${item.qty}</span>
            </div>
            <span class="font-mono font-bold text-slate-900">₹${item.amount.toLocaleString("en-IN")}</span>
          </div>
        `).join("");
      }
    }

    const gst = Math.round(subtotal * 0.18);
    const grandTotal = subtotal + gst;

    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
    if (gstEl) gstEl.textContent = `₹${gst.toLocaleString("en-IN")}`;
    if (totalEl) totalEl.textContent = `₹${grandTotal.toLocaleString("en-IN")}`;

    if (downloadPdfBtn) {
      downloadPdfBtn.onclick = () => {
        if (summaryItems.length === 0) {
          alert("Please select at least 1 hardware item to generate BOQ Estimate PDF.");
          return;
        }
        window.DownloadManager.downloadBOQEstimatePDF(summaryItems, subtotal, gst, grandTotal);
      };
    }
  }

  renderBOQSelector();
}

function initWhatsAppBtn(config) {
  const btn = document.getElementById("whatsapp-btn");
  if (btn && config.company.whatsappNumber) {
    const text = encodeURIComponent(`Hello ${config.company.name}, I am interested in IT Solutions & Services.`);
    btn.href = `https://wa.me/${config.company.whatsappNumber}?text=${text}`;
  }
}

function initFormHandler(config) {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast(`Thank you! Your request has been received by ${config.company.name}. Our executive will contact you shortly.`);
    form.reset();
  });
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl bg-slate-900 text-white font-semibold text-xs shadow-2xl border border-slate-700 flex items-center gap-3 animate-bounce";
  toast.innerHTML = `
    <span class="text-emerald-400 font-bold text-base">✓</span>
    <span>${message}</span>
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4500);
}

function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  const subToggleBtn = document.getElementById("mobile-solutions-btn");
  const subMenu = document.getElementById("mobile-solutions-menu");
  const subArrow = document.getElementById("mobile-solutions-arrow");

  if (btn && menu) {
    btn.addEventListener("click", () => {
      const isHidden = menu.classList.contains("hidden");
      menu.classList.toggle("hidden");
      
      // Update hamburger / close icon
      if (isHidden) {
        btn.innerHTML = `<svg class="w-6 h-6 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>`;
      } else {
        btn.innerHTML = `<svg class="w-6 h-6 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>`;
      }
    });

    // Submenu accordion toggle for solutions
    if (subToggleBtn && subMenu) {
      subToggleBtn.addEventListener("click", (e) => {
        e.preventDefault();
        subMenu.classList.toggle("hidden");
        if (subArrow) {
          subArrow.classList.toggle("rotate-180");
        }
      });
    }

    // Auto-close menu when clicking links (except sub-menu toggle)
    const mobileLinks = menu.querySelectorAll("a:not(#mobile-solutions-btn)");
    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.add("hidden");
        btn.innerHTML = `<svg class="w-6 h-6 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>`;
      });
    });
  }
}

function initScrollEffects() {
  const header = document.querySelector("header") || document.querySelector("nav");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      if (header) header.classList.add("shadow-md");
    } else {
      if (header) header.classList.remove("shadow-md");
    }
  });
}

function initBackToTop() {
  const topBtn = document.createElement("button");
  topBtn.id = "back-to-top-btn";
  topBtn.ariaLabel = "Scroll to top";
  topBtn.className = "fixed bottom-6 left-6 z-40 p-3 rounded-full bg-[#004b93] text-white shadow-xl opacity-0 pointer-events-none transition-all duration-300 hover:bg-[#003a70] hover:scale-110 active:scale-95 focus:outline-none";
  topBtn.innerHTML = `
    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
    </svg>
  `;

  document.body.appendChild(topBtn);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      topBtn.classList.remove("opacity-0", "pointer-events-none");
      topBtn.classList.add("opacity-100");
    } else {
      topBtn.classList.remove("opacity-100");
      topBtn.classList.add("opacity-0", "pointer-events-none");
    }
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

