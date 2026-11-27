/* =========================================================
   DISKOVAR — DATA & INTERACTIVITY
   ========================================================= */

// Hide ".html" from the address bar on static servers (e.g. Live Server)
(function () {
  const path = window.location.pathname;
  if (path.endsWith(".html")) {
    const cleanPath = path.endsWith("/index.html")
      ? path.slice(0, -10) || "/"
      : path.slice(0, -5);
    window.history.replaceState(
      null,
      "",
      cleanPath + window.location.search + window.location.hash
    );
  }
})();

const POPULAR_CITIES = [
  { name: "Cairo", country: "Egypt", img: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=420&q=75" },
  { name: "Guangzhou", country: "China", img: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=420&q=75" },
  { name: "Delphi", country: "Greece", img: "https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?auto=format&fit=crop&w=420&q=75" },
  { name: "Istanbul", country: "Turkey", img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=420&q=75" },
  { name: "Manila", country: "Philippines", img: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=420&q=75" },
  { name: "Verdun", country: "France", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=420&q=75" },
  { name: "Athens", country: "Greece", img: "https://images.unsplash.com/photo-1555993539-1732b0258235?auto=format&fit=crop&w=420&q=75" },
  { name: "Dubai", country: "UAE", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=420&q=75" },
  { name: "Muscat", country: "Oman", img: "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?auto=format&fit=crop&w=420&q=75" },
  { name: "Budapest", country: "Hungary", img: "https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=420&q=75" },
  { name: "Cape Town", country: "South Africa", img: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=420&q=75" },
  { name: "Tokyo", country: "Japan", img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=420&q=75" },
  { name: "Paris", country: "France", img: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=420&q=75" },
  { name: "Lisbon", country: "Portugal", img: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=420&q=75" },
  { name: "Beijing", country: "China", img: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=420&q=75" },
  { name: "Bucharest", country: "Romania", img: "https://images.unsplash.com/photo-1584646098378-0874589d76b1?auto=format&fit=crop&w=420&q=75" }
];

const POPULAR_COUNTRIES = [
  { name: "Greece", img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=420&q=75" },
  { name: "Albania", img: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=420&q=75" },
  { name: "Japan", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=420&q=75" },
  { name: "Egypt", img: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=420&q=75" },
  { name: "France", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=420&q=75" },
  { name: "Italy", img: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=420&q=75" },
  { name: "Portugal", img: "https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=420&q=75" },
  { name: "Spain", img: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=420&q=75" }
];

const EXTRA_COUNTRIES = [
  { name: "Morocco", img: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=420&q=75" },
  { name: "Thailand", img: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=420&q=75" },
  { name: "Peru", img: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=420&q=75" },
  { name: "Croatia", img: "https://images.unsplash.com/photo-1555990793-da11153b2473?auto=format&fit=crop&w=420&q=75" },
  { name: "Turkey", img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=420&q=75" },
  { name: "Iceland", img: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=420&q=75" },
  { name: "India", img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=420&q=75" },
  { name: "Mexico", img: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=420&q=75" }
];

document.addEventListener("DOMContentLoaded", () => {
  const cityGrid = document.getElementById("cityGrid");
  const countryGrid = document.getElementById("countryGrid");
  const toggleCountriesBtn = document.getElementById("toggleCountriesBtn");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  /* ---------------- RENDER CARDS ---------------- */
  function createPlaceCard(item, typeLabel) {
    const card = document.createElement("div");
    card.className = "place-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Explore ${item.name}`);

    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" loading="lazy" decoding="async" />
      <div class="place-card__overlay">
        <div class="place-card__info">
          <span class="place-card__name">${item.name}</span>
          <span class="place-card__sub">${item.country ? item.country : "Explore Tours &rarr;"}</span>
        </div>
      </div>
    `;

    const handleClick = () => {
      openModal(
        `Explore ${item.name}`,
        item.country ? `${typeLabel} in ${item.country}` : `${typeLabel} — Local tours & experiences`,
        `
          <p style="font-size:0.88rem;color:#4b5563;margin-bottom:16px;">
            Discover curated private tours, group adventures, and verified local guides in <strong>${item.name}</strong>.
          </p>
          <form class="modal__form" onsubmit="event.preventDefault(); document.getElementById('modalClose').click();">
            <input type="text" value="${item.name}" readonly />
            <input type="date" required />
            <button type="submit" class="btn-primary" style="width:100%;">Request Local Tours</button>
          </form>
        `
      );
    };

    card.addEventListener("click", handleClick);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleClick();
      }
    });

    return card;
  }

  if (cityGrid) {
    POPULAR_CITIES.forEach((city) => {
      cityGrid.appendChild(createPlaceCard(city, "City destination"));
    });
  }

  let showingAllCountries = false;
  function renderCountries() {
    if (!countryGrid || !toggleCountriesBtn) return;
    countryGrid.innerHTML = "";
    const list = showingAllCountries
      ? [...POPULAR_COUNTRIES, ...EXTRA_COUNTRIES]
      : POPULAR_COUNTRIES;
    list.forEach((c) => countryGrid.appendChild(createPlaceCard(c, "Tour country")));
    toggleCountriesBtn.innerHTML = showingAllCountries
      ? "Show Fewer Countries &uarr;"
      : "See All Tour Countries &rarr;";
  }
  renderCountries();

  if (toggleCountriesBtn) {
    toggleCountriesBtn.addEventListener("click", () => {
      showingAllCountries = !showingAllCountries;
      renderCountries();
    });
  }

  /* ---------------- NAVBAR DROPDOWNS & MOBILE MENU ---------------- */
  const destDropdown = document.getElementById("destDropdown");
  const langDropdown = document.getElementById("langDropdown");
  const langLabel = document.getElementById("langLabel");
  const mobileToggle = document.getElementById("mobileMenuToggle");
  const mainNav = document.getElementById("mainNav");

  destDropdown.querySelector("button").addEventListener("click", (e) => {
    e.stopPropagation();
    destDropdown.classList.toggle("open");
    langDropdown.classList.remove("open");
  });

  langDropdown.querySelector("button").addEventListener("click", (e) => {
    e.stopPropagation();
    langDropdown.classList.toggle("open");
    destDropdown.classList.remove("open");
  });

  langDropdown.querySelectorAll(".lang-dropdown__menu button").forEach((btn) => {
    btn.addEventListener("click", () => {
      langLabel.textContent = btn.dataset.lang;
      langDropdown.classList.remove("open");
      showToast(`Language & currency set to ${btn.dataset.lang}`);
    });
  });

  mobileToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  document.addEventListener("click", () => {
    destDropdown.classList.remove("open");
    langDropdown.classList.remove("open");
  });

  /* ---------------- HERO SEARCH & AUTOCOMPLETE ---------------- */
  const destInput = document.getElementById("destInput");
  const dateInput = document.getElementById("dateInput");
  const destSuggestions = document.getElementById("destSuggestions");
  const heroSearchForm = document.getElementById("heroSearchForm");

  const allPlaces = [
    ...POPULAR_CITIES.map((c) => ({ label: c.name, sub: c.country })),
    ...POPULAR_COUNTRIES.map((c) => ({ label: c.name, sub: "Country" }))
  ];

  function renderSuggestions(query) {
    const q = query.trim().toLowerCase();
    const matches = q
      ? allPlaces.filter(
        (p) => p.label.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q)
      )
      : allPlaces.slice(0, 6);

    if (!matches.length) {
      destSuggestions.classList.remove("open");
      return;
    }

    destSuggestions.innerHTML = "";
    matches.slice(0, 6).forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-suggestion-item";
      btn.innerHTML = `<strong>${m.label}</strong><span>${m.sub}</span>`;
      btn.addEventListener("click", () => {
        destInput.value = m.label;
        destSuggestions.classList.remove("open");
      });
      destSuggestions.appendChild(btn);
    });
    destSuggestions.classList.add("open");
  }

  if (destInput && dateInput && destSuggestions && heroSearchForm) {
    destInput.addEventListener("focus", () => renderSuggestions(destInput.value));
    destInput.addEventListener("input", () => renderSuggestions(destInput.value));

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-bar__field--dest")) {
        destSuggestions.classList.remove("open");
      }
    });

    heroSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const dest = destInput.value.trim();
      const date = dateInput.value;
      if (!dest) {
        showToast("Please enter a destination to search.");
        destInput.focus();
        return;
      }
      showToast(
        `Searching tours in ${dest}${date ? ` for ${date}` : ""}...`
      );
    });
  }

  /* ---------------- CAROUSEL & TOAST BUTTONS ---------------- */
  const guidePrev = document.getElementById("guidePrev");
  const guideNext = document.getElementById("guideNext");
  if (guidePrev) {
    guidePrev.addEventListener("click", () => {
      showToast("No more guide profiles to display yet.");
    });
  }
  if (guideNext) {
    guideNext.addEventListener("click", () => {
      showToast("No more guide profiles to display yet.");
    });
  }

  /* ---------------- FAQ ACCORDION (ABOUT PAGE) ---------------- */
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      item.classList.toggle("open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
      const toggleEl = btn.querySelector(".faq-toggle");
      if (toggleEl) toggleEl.innerHTML = !isOpen ? "&minus;" : "+";
    });
  });

  document.querySelectorAll("[data-toast]").forEach((btn) => {
    btn.addEventListener("click", () => showToast(btn.dataset.toast));
  });

  document.querySelectorAll(".learn-more-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(
        "Why Travel With Diskovar?",
        "Your trusted companion on every journey",
        `
          <ul style="padding-left:18px;font-size:0.88rem;color:#4b5563;display:flex;flex-direction:column;gap:8px;margin-bottom:16px;">
            <li><strong>Verified Local Experts:</strong> Every guide and tour operator is vetted for quality and safety.</li>
            <li><strong>Flexible Private &amp; Group Tours:</strong> Pick private itineraries or joinable shared departures.</li>
            <li><strong>Transparent Pricing:</strong> Clear per-group and per-person pricing with zero hidden fees.</li>
          </ul>
          <button type="button" class="btn-primary" style="width:100%;" onclick="document.getElementById('modalClose').click()">Got it</button>
        `
      );
    });
  });

  /* ---------------- MODAL SYSTEM ---------------- */
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  function openModal(title, subtitle, bodyHtml) {
    modalTitle.textContent = title;
    modalSubtitle.textContent = subtitle;
    modalBody.innerHTML = bodyHtml;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  function openPlanTripModal() {
    openModal(
      "Plan My Trip",
      "Tell us where you want to go and our local experts will craft your itinerary.",
      `
        <form class="modal__form" id="planForm">
          <input type="text" placeholder="Destination (e.g. Cairo, Tokyo, Greece)" required />
          <input type="date" required />
          <select required>
            <option value="">Experience Type</option>
            <option value="private">Private Tour</option>
            <option value="group">Group Tour</option>
            <option value="custom">Custom Multi-day Trip</option>
          </select>
          <input type="email" placeholder="Your email address" required />
          <button type="submit" class="btn-primary">Submit Trip Request</button>
        </form>
      `
    );
    document.getElementById("planForm").addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal();
      showToast("Trip request received! We'll match you with local experts soon.");
    });
  }

  document.getElementById("openPlanModal")?.addEventListener("click", openPlanTripModal);
  document.querySelectorAll(".open-plan-trigger").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openPlanTripModal();
    });
  });

  function openPartnerModal(role) {
    openModal(
      `Become a ${role}`,
      "Registration is free for local guides and tour operators.",
      `
        <form class="modal__form" id="partnerForm">
          <input type="text" placeholder="Full Name or Company Name" required />
          <input type="text" placeholder="City / Country you operate in" required />
          <input type="email" placeholder="Business Email" required />
          <textarea rows="3" placeholder="Briefly describe your tours or expertise..."></textarea>
          <button type="submit" class="btn-primary">Apply as ${role}</button>
        </form>
      `
    );
    document.getElementById("partnerForm").addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal();
      showToast(`Thank you! Your ${role} application has been submitted.`);
    });
  }

  document.getElementById("openGuideModal")?.addEventListener("click", () => openPartnerModal("Guide"));
  document.getElementById("openOperatorModal")?.addEventListener("click", () => openPartnerModal("Operator"));

  function openAuthModal() {
    openModal(
      "Welcome to Diskovar",
      "Sign in or create an account to manage your bookings.",
      `
        <form class="modal__form" id="authForm">
          <input type="email" placeholder="Email address" required />
          <input type="password" placeholder="Password" required />
          <button type="submit" class="btn-primary">Continue</button>
        </form>
      `
    );
    document.getElementById("authForm").addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal();
      showToast("Signed in successfully (demo mode).");
    });
  }

  document.getElementById("openAuthModal")?.addEventListener("click", openAuthModal);
  document.querySelectorAll(".open-auth-trigger").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openAuthModal();
    });
  });

  /* ---------------- SCROLL-CHANGING REASON CARDS ---------------- */
  const reasonBlocks = document.querySelectorAll(".reason-block[data-reason]");
  const reasonCards = document.querySelectorAll(".reason-card[data-card]");
  const reasonDots = document.querySelectorAll(".reasons-dot[data-dot]");

  function setActiveReason(index) {
    reasonBlocks.forEach((b) =>
      b.classList.toggle("is-active", Number(b.dataset.reason) === index)
    );
    reasonCards.forEach((c) =>
      c.classList.toggle("is-active", Number(c.dataset.card) === index)
    );
    reasonDots.forEach((d) =>
      d.classList.toggle("is-active", Number(d.dataset.dot) === index)
    );
  }

  if (reasonBlocks.length && reasonCards.length) {
    let activeIdx = 0;

    function updateReasonByScroll() {
      const targetY = window.innerHeight * 0.42;
      let closestIdx = 0;
      let closestDist = Infinity;

      reasonBlocks.forEach((block, i) => {
        const rect = block.getBoundingClientRect();
        const blockCenter = rect.top + rect.height / 2;
        const dist = Math.abs(blockCenter - targetY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = Number(block.dataset.reason ?? i);
        }
      });

      if (closestIdx !== activeIdx) {
        activeIdx = closestIdx;
        setActiveReason(activeIdx);
      }
    }

    let scrollTicking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!scrollTicking) {
          window.requestAnimationFrame(() => {
            updateReasonByScroll();
            scrollTicking = false;
          });
          scrollTicking = true;
        }
      },
      { passive: true }
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.reason);
            activeIdx = idx;
            setActiveReason(idx);
          }
        });
      },
      { rootMargin: "-25% 0px -35% 0px", threshold: 0.1 }
    );

    reasonBlocks.forEach((block) => {
      observer.observe(block);
      block.addEventListener("click", () => {
        const idx = Number(block.dataset.reason);
        activeIdx = idx;
        setActiveReason(idx);
      });
    });

    reasonDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.dot);
        activeIdx = idx;
        setActiveReason(idx);
      });
    });
  }

  /* ---------------- CONTACT FORM (CONTACT PAGE) ---------------- */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName").value.trim();
      contactForm.reset();
      showToast(`Thank you${name ? `, ${name}` : ""}! Your message has been sent to our travel guides.`);
    });
  }

  /* ---------------- NEWSLETTER ---------------- */
  document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("newsletterEmail");
    const email = emailInput.value.trim();
    if (!email) return;
    emailInput.value = "";
    showToast(`Subscribed ${email} to Diskovar travel deals!`);
  });
});

/* =========================================================
   GLOBAL SLIDE-UP SCROLL ANIMATION & TOUR CARD CLICKS
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // Clickable tour cards -> open Plan My Trip / quick booking modal
  document.querySelectorAll(".tour-card").forEach((card) => {
    card.addEventListener("click", () => {
      const title = card.querySelector("h3")?.textContent || "Tour";
      const planBtn = document.getElementById("openPlanModal");
      if (planBtn) planBtn.click();
      const modalTitle = document.getElementById("modalTitle");
      if (modalTitle) modalTitle.textContent = title;
    });
  });

  // Slide-up animation for every section, header, card, and footer block across all pages
  const revealSelectors = [
    ".section-header",
    ".place-card",
    ".reason-block",
    ".reasons-showcase",
    ".guide-card",
    ".tour-card",
    ".article-card",
    ".cta-card",
    ".about-intro__media",
    ".about-intro__body",
    ".info-card",
    ".stat-item",
    ".scenic-banner__box",
    ".mv-card",
    ".feature-card",
    ".audience-card",
    ".step-card",
    ".commitment-box",
    ".mint-cta-box",
    ".faq-header",
    ".faq-item",
    ".contact-info",
    ".contact-form-wrap",
    ".contact-map",
    ".plan-trust-item",
    ".plan-why-card",
    ".plan-cat-card",
    ".hiw-step",
    ".plan-testi-card",
    ".scroll-reveal",
    ".newsletter",
    ".footer__grid"
  ];

  const revealTargets = Array.from(
    document.querySelectorAll(revealSelectors.join(", "))
  );

  revealTargets.forEach((el, idx) => {
    el.classList.add("scroll-reveal");
    // Subtle stagger for sibling cards inside grids
    const parent = el.parentElement;
    if (parent && parent.children.length > 1) {
      const siblingIndex = Array.from(parent.children).indexOf(el);
      const delay = Math.min(siblingIndex * 65, 390);
      el.style.setProperty("--reveal-delay", `${delay}ms`);
    } else if (idx === 0) {
      el.style.setProperty("--reveal-delay", "0ms");
    }
  });

  function revealInViewport() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealTargets.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh - 20 && rect.bottom > 0) {
          el.classList.add("is-visible");
        }
      }
    });
  }

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: "0px 0px -10px 0px" }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
  revealInViewport();

  // Smart Video Playback: pause off-screen videos to prevent mobile scroll lag
  const bgVideos = document.querySelectorAll("video");
  if (bgVideos.length) {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const isSlowConn = conn && (conn.saveData || conn.effectiveType === "slow-2g" || conn.effectiveType === "2g");

    bgVideos.forEach((vid) => {
      vid.setAttribute("playsinline", "");
      vid.muted = true;
      if (isSlowConn) {
        vid.preload = "none";
        vid.pause();
      }
    });

    if (!isSlowConn && "IntersectionObserver" in window) {
      const videoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const vid = entry.target;
            if (entry.isIntersecting) {
              vid.play().catch(() => {});
            } else {
              vid.pause();
            }
          });
        },
        { threshold: 0.1 }
      );
      bgVideos.forEach((vid) => videoObserver.observe(vid));
    }
  }
});

/* =========================================================
   LANGUAGE & CURRENCY TABBED MODAL + PLAN MY TRIP WIZARD
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const langBtn = document.getElementById("langBtn");
  const langLabel = document.getElementById("langLabel");

  // Build Language & Currency Modal once for all pages
  const SUGGESTED_LANGS = [
    { name: "English (US)", code: "EN" },
    { name: "English (India)", code: "EN" },
    { name: "हिन्दी", code: "HI" }
  ];

  const MORE_LANGS = [
    "Afrikaans", "አማርኛ", "العربية", "Azərbaycan", "Беларуская", "Български",
    "বাংলা", "Bosanski", "Català", "Čeština", "Cymraeg", "Dansk",
    "Deutsch (Österreich)", "Deutsch (Schweiz)", "Deutsch", "Ελληνικά",
    "English (Australia)", "English (Canada)", "English (UK)",
    "English (Hong Kong SAR)", "English (Ireland)", "English (Malaysia)",
    "English (New Zealand)", "English (Philippines)", "English (Singapore)",
    "English (South Africa)", "Español (Argentina)"
  ];

  const POPULAR_CURRENCIES = [
    ["USD", "U.S. Dollar"], ["SGD", "Singapore Dollar"], ["HKD", "Hong Kong Dollar"], ["PHP", "Philippine Peso"],
    ["MYR", "Malaysian Ringgit"], ["TWD", "New Taiwan Dollar"], ["CNY", "Chinese Yuan"], ["KRW", "Korean Won"],
    ["ILS", "Israeli Shekel"], ["EUR", "Euro"], ["GBP", "British Pound"], ["INR", "Indian Rupee"],
    ["AED", "U.A.E. Dirham"], ["JPY", "Japanese Yen"], ["AUD", "Australian Dollar"], ["CAD", "Canadian Dollar"]
  ];

  const MORE_CURRENCIES = [
    ["AFN", "Afghan Afghani"], ["ALL", "Albanian Lek"], ["AMD", "Armenian Dram"], ["ANG", "Netherlands Antillean Guilder"],
    ["AOA", "Angolan Kwanza"], ["ARS", "Argentine Peso"], ["AWG", "Aruban Florin"], ["AZN", "Azerbaijani Manat"],
    ["BAM", "Bosnia-Herzegovina Convertible Mark"], ["BBD", "Barbadian Dollar"], ["BDT", "Bangladeshi Taka"], ["BGN", "Bulgarian Lev"],
    ["BHD", "Bahraini Dinar"], ["BIF", "Burundian Franc"], ["BMD", "Bermudan Dollar"], ["BND", "Brunei Dollar"]
  ];

  let activeLangCode = localStorage.getItem("diskovar_lang_code") || "EN";
  let activeLangName = localStorage.getItem("diskovar_lang_name") || "English (US)";
  let activeCurrency = localStorage.getItem("diskovar_currency") || "USD";

  function syncLocaleLabel() {
    if (langLabel) langLabel.textContent = `${activeLangCode} | ${activeCurrency}`;
  }
  syncLocaleLabel();

  // Remove old small dropdown menu if present so the rich modal handles it
  const oldMenu = document.querySelector(".lang-dropdown__menu");
  if (oldMenu) oldMenu.remove();

  const localeModal = document.createElement("div");
  localeModal.className = "locale-modal";
  localeModal.id = "localeModal";
  localeModal.innerHTML = `
    <div class="locale-modal__tabs">
      <button type="button" class="locale-tab is-active" data-tab="language">Language</button>
      <button type="button" class="locale-tab" data-tab="currency">Currency</button>
    </div>
    <div class="locale-modal__body">
      <div class="locale-pane is-active" data-pane="language">
        <h4 class="locale-section-title">Suggested languages</h4>
        <div class="locale-grid-3">
          ${SUGGESTED_LANGS.map((l) => `<button type="button" class="locale-option ${l.name === activeLangName ? "is-selected" : ""}" data-pick-lang="${l.name}" data-code="${l.code}">${l.name}</button>`).join("")}
        </div>
        <h4 class="locale-section-title">More languages</h4>
        <div class="locale-grid-3">
          ${MORE_LANGS.map((name) => `<button type="button" class="locale-option ${name === activeLangName ? "is-selected" : ""}" data-pick-lang="${name}" data-code="${name.slice(0, 2).toUpperCase()}">${name}</button>`).join("")}
        </div>
      </div>
      <div class="locale-pane" data-pane="currency">
        <h4 class="locale-section-title">Popular currencies</h4>
        <div class="locale-grid-4">
          ${POPULAR_CURRENCIES.map(([code, label]) => `<button type="button" class="locale-option ${code === activeCurrency ? "is-selected" : ""}" data-pick-curr="${code}"><strong>${code}</strong><span>${label}</span></button>`).join("")}
        </div>
        <h4 class="locale-section-title">More currencies</h4>
        <div class="locale-grid-4">
          ${MORE_CURRENCIES.map(([code, label]) => `<button type="button" class="locale-option ${code === activeCurrency ? "is-selected" : ""}" data-pick-curr="${code}"><strong>${code}</strong><span>${label}</span></button>`).join("")}
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(localeModal);

  if (langBtn) {
    langBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      localeModal.classList.toggle("open");
    });
  }

  localeModal.addEventListener("click", (e) => e.stopPropagation());
  document.addEventListener("click", () => localeModal.classList.remove("open"));

  localeModal.querySelectorAll(".locale-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      localeModal.querySelectorAll(".locale-tab").forEach((t) => t.classList.remove("is-active"));
      localeModal.querySelectorAll(".locale-pane").forEach((p) => p.classList.remove("is-active"));
      tab.classList.add("is-active");
      localeModal.querySelector(`[data-pane="${tab.dataset.tab}"]`).classList.add("is-active");
    });
  });

  localeModal.querySelectorAll("[data-pick-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      localeModal.querySelectorAll("[data-pick-lang]").forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      activeLangName = btn.dataset.pickLang;
      activeLangCode = btn.dataset.code;
      localStorage.setItem("diskovar_lang_name", activeLangName);
      localStorage.setItem("diskovar_lang_code", activeLangCode);
      syncLocaleLabel();
      localeModal.classList.remove("open");
    });
  });

  localeModal.querySelectorAll("[data-pick-curr]").forEach((btn) => {
    btn.addEventListener("click", () => {
      localeModal.querySelectorAll("[data-pick-curr]").forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      activeCurrency = btn.dataset.pickCurr;
      localStorage.setItem("diskovar_currency", activeCurrency);
      syncLocaleLabel();
      localeModal.classList.remove("open");
    });
  });

  /* ---------------- PLAN MY TRIP 3-STEP WIZARD ---------------- */
  const tripForm = document.getElementById("tripWizardForm");
  if (!tripForm) return;

  const selectedCities = [];
  const cityTagInput = document.getElementById("cityTagInput");
  const cityTagsList = document.getElementById("cityTagsList");

  function renderCityTags() {
    cityTagsList.innerHTML = "";
    selectedCities.forEach((city, idx) => {
      const chip = document.createElement("span");
      chip.className = "city-tag";
      chip.innerHTML = `${city} <button type="button" aria-label="Remove ${city}">&times;</button>`;
      chip.querySelector("button").addEventListener("click", () => {
        selectedCities.splice(idx, 1);
        renderCityTags();
      });
      cityTagsList.appendChild(chip);
    });
  }

  cityTagInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const val = cityTagInput.value.replace(",", "").trim();
      if (val && !selectedCities.includes(val)) {
        selectedCities.push(val);
        renderCityTags();
      }
      cityTagInput.value = "";
    }
  });

  // AM / PM toggles
  document.querySelectorAll(".ampm-toggle").forEach((group) => {
    group.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        group.querySelectorAll("button").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });
  });

  // Counters
  let adults = 1;
  let children = 0;
  document.querySelectorAll(".counter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const delta = Number(btn.dataset.delta);
      if (btn.dataset.counter === "adults") {
        adults = Math.max(1, adults + delta);
        document.getElementById("adultsCount").textContent = adults;
      } else {
        children = Math.max(0, children + delta);
        document.getElementById("childrenCount").textContent = children;
      }
    });
  });

  // Guide Language Chips
  const langChips = document.querySelectorAll("#guideLangChips .lang-chip");
  const otherLangSelect = document.getElementById("otherGuideLang");
  let chosenGuideLang = "English";

  langChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      langChips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      chosenGuideLang = chip.dataset.lang;
    });
  });

  otherLangSelect.addEventListener("change", () => {
    chosenGuideLang = otherLangSelect.value;
    langChips.forEach((c) => c.classList.toggle("is-active", c.dataset.lang === chosenGuideLang));
  });

  // Assistance cards (multi-select)
  document.querySelectorAll("#assistGrid .assist-card").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("is-active"));
  });

  function goToStep(stepNum) {
    document.querySelectorAll(".wizard-step").forEach((s) =>
      s.classList.toggle("is-active", Number(s.dataset.step) <= stepNum)
    );
    document.querySelectorAll(".wizard-panel").forEach((p) =>
      p.classList.toggle("is-active", Number(p.dataset.panel) === stepNum)
    );
    if (stepNum === 3) buildSummary();
  }

  function buildSummary() {
    const typedCity = cityTagInput.value.trim();
    const citiesDisplay = [...selectedCities, ...(typedCity ? [typedCity] : [])].join(", ") || "Not specified";
    const dateRange = document.getElementById("tripDateRange").value || "Flexible";
    const assists = Array.from(document.querySelectorAll("#assistGrid .assist-card.is-active"))
      .map((el) => el.dataset.assist)
      .join(", ") || "None";

    document.getElementById("wizardSummaryBox").innerHTML = `
      <div><strong>Destinations</strong>${citiesDisplay}</div>
      <div><strong>Date Range</strong>${dateRange}</div>
      <div><strong>Travellers</strong>${adults} Adult(s), ${children} Child(ren)</div>
      <div><strong>Guide Language</strong>${chosenGuideLang}</div>
      <div><strong>Assistance</strong>${assists}</div>
      <div><strong>Contact</strong>${document.getElementById("wizName").value || "—"} (${document.getElementById("wizEmail").value || "—"})</div>
    `;
  }

  document.getElementById("toStep2").addEventListener("click", () => goToStep(2));
  document.getElementById("backToStep1").addEventListener("click", () => goToStep(1));
  document.getElementById("toStep3").addEventListener("click", () => goToStep(3));
  document.getElementById("backToStep2").addEventListener("click", () => goToStep(2));

  tripForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const toast = document.getElementById("toast");
    if (toast) {
      toast.textContent = "Your custom trip request has been submitted to our local experts!";
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 3500);
    }
    tripForm.reset();
    selectedCities.length = 0;
    renderCityTags();
    goToStep(1);
  });
});
