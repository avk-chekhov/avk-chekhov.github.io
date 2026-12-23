(function () {
  const metrikaId = (window.SITE && SITE.metrikaId) || 105570819;
  const maxUrl =
    typeof MAX_URL === "string"
      ? MAX_URL
      : "https://max.ru/u/f9LHodD0cOLURdYLO1BlAGCDUneMUeMl4XBQoyVnOiZ78edWcuV6AdFwbmU";

  document.querySelectorAll("[data-max-link]").forEach(function (link) {
    link.setAttribute("href", maxUrl);
  });

  const header = document.getElementById("site-header");
  function syncHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  let notBounceSent = false;
  function track(goal) {
    try {
      if (typeof window.ym === "function") {
        if (!notBounceSent) {
          notBounceSent = true;
          window.ym(metrikaId, "notBounce");
        }
        if (goal) window.ym(metrikaId, "reachGoal", goal);
      }
    } catch (err) {
      /* Metrika may be blocked; contact links still work. */
    }
  }


  document.addEventListener("click", function (event) {
    const target = event.target.closest("[data-goal]");
    if (target) track(target.getAttribute("data-goal"));
  });

  const modal = document.getElementById("book-modal");
  const bookText = document.getElementById("book-text");

  function openModal(serviceName) {
    track("open_booking");
    if (!modal) return;
    if (bookText) {
      bookText.textContent = serviceName
        ? "Запись на услугу «" + serviceName + "». Выберите удобный способ связи."
        : "Выберите удобный способ связи — ответим и согласуем время.";
    }
    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      document.getElementById("contacts")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  document.querySelectorAll("[data-book]").forEach(function (button) {
    button.addEventListener("click", function () {
      openModal(button.getAttribute("data-book"));
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach(function (button) {
    button.addEventListener("click", function () {
      modal?.close();
    });
  });

  modal?.addEventListener("click", function (event) {
    if (event.target === modal) modal.close();
  });

  document.querySelectorAll("[data-widget-frame]").forEach(function (frame) {
    const loader = frame.parentElement && frame.parentElement.querySelector("[data-widget-loader]");
    if (!loader) return;

    let hidden = false;
    function hideLoader() {
      if (hidden) return;
      hidden = true;
      loader.classList.add("is-hidden");
      window.setTimeout(function () {
        loader.hidden = true;
      }, 320);
    }

    frame.addEventListener("load", hideLoader);
    window.setTimeout(hideLoader, 8000);
  });
})();
