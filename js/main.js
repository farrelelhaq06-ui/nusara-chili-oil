/* ==========================================================================
   NUSARA — Crispy Chili Oil Interactive Behavior
   ========================================================================== */

(function () {
  const cfg = window.NUSARA_CONFIG;
  if (!cfg) return;

  const formatRupiah = (amount) =>
    "Rp " + Number(amount).toLocaleString("id-ID");

  // ---------- 1. Hydrate Brand & Founder Data from Config ----------
  document.querySelectorAll("[data-founder-name]").forEach((el) => {
    el.textContent = cfg.founderName;
  });
  document.querySelectorAll("[data-founder-role]").forEach((el) => {
    el.textContent = cfg.founderRole;
  });
  document.querySelectorAll("[data-city]").forEach((el) => {
    el.textContent = cfg.city;
  });
  document.querySelectorAll("[data-email]").forEach((el) => {
    el.textContent = cfg.email;
    if (el.tagName === "A") el.href = "mailto:" + cfg.email;
  });
  document.querySelectorAll("[data-instagram]").forEach((el) => {
    el.href = cfg.instagramUrl;
  });
  document.querySelectorAll("[data-tiktok]").forEach((el) => {
    el.href = cfg.tiktokUrl;
  });
  document.querySelectorAll("[data-marketplace]").forEach((el) => {
    el.href = cfg.marketplaceUrl;
  });

  const buildWaUrl = (message) =>
    `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(message)}`;

  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    const customMsg =
      el.getAttribute("data-wa-msg") ||
      `Halo ${cfg.brandName}, saya tertarik ingin mengenal & memesan Crispy Chili Oil.`;
    el.href = buildWaUrl(customMsg);
  });

  // ---------- 2. Navbar Scroll State & Mobile Drawer ----------
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");

  const handleScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (navToggle && mobileNav) {
    const iconMenu = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="7" x2="21" y2="7"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="17" x2="21" y2="17"></line></svg>`;
    const iconClose = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line></svg>`;

    const toggleDrawer = (forceClose = false) => {
      const open = forceClose ? false : !mobileNav.classList.contains("is-open");
      mobileNav.classList.toggle("is-open", open);
      mobileNav.setAttribute("aria-hidden", String(!open));
      navToggle.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute(
        "aria-label",
        open ? "Tutup menu navigasi" : "Buka menu navigasi"
      );
      navToggle.innerHTML = open ? iconClose : iconMenu;
      document.body.style.overflow = open ? "hidden" : "";
    };

    navToggle.addEventListener("click", () => toggleDrawer());
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => toggleDrawer(true));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileNav.classList.contains("is-open")) {
        toggleDrawer(true);
      }
    });
  }

  // ---------- 3. Hero Video Controls (Play/Pause & Sound Toggle) ----------
  const heroVideo = document.getElementById("heroVideo");
  const btnPlay = document.getElementById("videoPlayToggle");
  const btnMute = document.getElementById("videoMuteToggle");

  const iconPlay = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
  const iconPause = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>`;
  const iconMuted = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
  const iconSound = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

  if (heroVideo && btnPlay) {
    btnPlay.addEventListener("click", () => {
      if (heroVideo.paused) {
        heroVideo.play().catch(() => {});
        btnPlay.innerHTML = iconPause;
        btnPlay.setAttribute("aria-label", "Jeda video");
      } else {
        heroVideo.pause();
        btnPlay.innerHTML = iconPlay;
        btnPlay.setAttribute("aria-label", "Putar video");
      }
    });
  }

  if (heroVideo && btnMute) {
    btnMute.addEventListener("click", () => {
      heroVideo.muted = !heroVideo.muted;
      btnMute.innerHTML = heroVideo.muted ? iconMuted : iconSound;
      btnMute.setAttribute(
        "aria-label",
        heroVideo.muted ? "Nyalakan suara gamelan" : "Matikan suara"
      );
    });
  }

  // ---------- 4. Interactive Takaran / Spice Level Tabs ----------
  const doseData = {
    ringan: {
      level: "Hangat Lembut • ½ sdt",
      title: "Wangi Bawang, Pedas Ramah",
      desc: "Cocok untuk sarapan bubur ayam, telur rebus, atau bagi Anda yang menyukai aroma rempah & sensasi renyah bawang putih tanpa rasa terbakar.",
    },
    pas: {
      level: "Favorit Nusantara • 1 sdt",
      title: "Pedas Seimbang, Gurih Menggoda",
      desc: "Takaran ideal untuk mie hangat, nasi putih + telur ceplok, atau tumisan. Hangat cabai bertemu gurih bawang goreng yang nagih di setiap suapan.",
    },
    nampol: {
      level: "Berani Pedas • 1 sdm+",
      title: "Nendang Penuh Karakter",
      desc: "Untuk pecinta pedas sejati! Siram di atas dimsum, pangsit goreng, atau bakso panas agar warna merah rubinya menyala dan pedasnya bertahan lama.",
    },
  };

  const doseTabs = document.querySelectorAll(".dose-tab");
  const doseLevel = document.getElementById("doseLevel");
  const doseTitle = document.getElementById("doseTitle");
  const doseDesc = document.getElementById("doseDesc");

  doseTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-dose");
      const info = doseData[key];
      if (!info) return;
      doseTabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      if (doseLevel) doseLevel.textContent = info.level;
      if (doseTitle) doseTitle.textContent = info.title;
      if (doseDesc) doseDesc.textContent = info.desc;
    });
  });

  // ---------- 5. Render Pricing Cards & Order Modal ----------
  const pricingGrid = document.getElementById("pricingGrid");
  const productSelect = document.getElementById("orderProduct");

  if (pricingGrid && Array.isArray(cfg.products)) {
    pricingGrid.innerHTML = cfg.products
      .map(
        (p) => `
      <article class="price-card ${p.featured ? "is-featured" : ""} reveal">
        ${p.badge ? `<div class="price-badge">${p.badge}</div>` : ""}
        <div class="price-weight">${p.weight}</div>
        <h3>${p.name}</h3>
        <p class="price-sub">${p.subtitle}</p>
        <div class="price-amount-row">
          <span class="price-now">${formatRupiah(p.price)}</span>
          ${p.comparePrice ? `<span class="price-old">${formatRupiah(p.comparePrice)}</span>` : ""}
        </div>
        <ul class="price-perks">
          ${p.perks.map((perk) => `<li>${perk}</li>`).join("")}
        </ul>
        <button
          type="button"
          class="btn ${p.featured ? "btn-gold" : "btn-primary"} btn-block"
          data-open-order="${p.id}"
        >
          Pesan Paket Ini
        </button>
      </article>`
      )
      .join("");
  }

  if (productSelect && Array.isArray(cfg.products)) {
    productSelect.innerHTML = cfg.products
      .map(
        (p) =>
          `<option value="${p.id}">${p.name} (${p.weight}) — ${formatRupiah(p.price)}</option>`
      )
      .join("");
  }

  const orderModal = document.getElementById("orderModal");
  const modalClose = document.getElementById("orderModalClose");
  const qtyMinus = document.getElementById("qtyMinus");
  const qtyPlus = document.getElementById("qtyPlus");
  const qtyValue = document.getElementById("qtyValue");
  const orderTotal = document.getElementById("orderTotal");
  const orderForm = document.getElementById("orderForm");
  let qty = 1;

  const getSelectedProduct = () =>
    cfg.products.find((p) => p.id === productSelect?.value) || cfg.products[0];

  const updateTotal = () => {
    const prod = getSelectedProduct();
    if (qtyValue) qtyValue.textContent = String(qty);
    if (orderTotal && prod) orderTotal.textContent = formatRupiah(prod.price * qty);
  };

  const openOrderModal = (productId) => {
    if (!orderModal) return;
    if (productSelect && productId) productSelect.value = productId;
    qty = 1;
    updateTotal();
    orderModal.classList.add("is-open");
    orderModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeOrderModal = () => {
    if (!orderModal) return;
    orderModal.classList.remove("is-open");
    orderModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-order]");
    if (trigger) {
      openOrderModal(trigger.getAttribute("data-open-order"));
    }
  });

  if (modalClose) modalClose.addEventListener("click", closeOrderModal);
  if (orderModal) {
    orderModal.addEventListener("click", (e) => {
      if (e.target === orderModal) closeOrderModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeOrderModal();
  });

  if (productSelect) productSelect.addEventListener("change", updateTotal);
  if (qtyMinus) {
    qtyMinus.addEventListener("click", () => {
      qty = Math.max(1, qty - 1);
      updateTotal();
    });
  }
  if (qtyPlus) {
    qtyPlus.addEventListener("click", () => {
      qty = Math.min(20, qty + 1);
      updateTotal();
    });
  }

  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const prod = getSelectedProduct();
      const name = document.getElementById("buyerName").value.trim() || "Sahabat NUSARA";
      const city = document.getElementById("buyerCity").value.trim() || "-";
      const note = document.getElementById("buyerNote").value.trim();

      const lines = [
        `Halo *${cfg.brandName}*! Saya ingin memesan:`,
        ``,
        `• Paket: *${prod.name}* (${prod.weight})`,
        `• Jumlah: *${qty} paket*`,
        `• Estimasi Total: *${formatRupiah(prod.price * qty)}* (belum ongkir)`,
        ``,
        `Nama: ${name}`,
        `Kota Tujuan: ${city}`,
      ];
      if (note) lines.push(`Catatan: ${note}`);
      lines.push(``, `Mohon info ketersediaan stok & ongkir ya. Terima kasih!`);

      window.open(buildWaUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
      closeOrderModal();
    });
  }

  // ---------- 6. FAQ Accordion ----------
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-q");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const wasOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item").forEach((other) => {
        other.classList.remove("is-open");
        const ob = other.querySelector(".faq-q");
        if (ob) ob.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // ---------- 7. Scroll Reveal ----------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
