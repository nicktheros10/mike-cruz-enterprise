(function () {
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Desktop dropdown submenus (Services, Service Area): JS-driven so only one
  // can ever be open at a time, instead of relying on fragile :hover/:focus-within.
  var hasSubItems = Array.prototype.slice.call(document.querySelectorAll(".primary-nav .has-sub"));
  function closeAllSubs(except) {
    hasSubItems.forEach(function (li) {
      if (li !== except) {
        li.classList.remove("open");
        var a = li.querySelector(":scope > a");
        if (a) a.setAttribute("aria-expanded", "false");
      }
    });
  }
  hasSubItems.forEach(function (li) {
    var trigger = li.querySelector(":scope > a");
    if (!trigger) return;
    trigger.setAttribute("aria-haspopup", "true");
    trigger.setAttribute("aria-expanded", "false");

    function openThis() {
      closeAllSubs(li);
      li.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
    }
    function closeThis() {
      li.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    }

    // Mouse: hover opens on desktop, leaving the whole item closes it.
    li.addEventListener("mouseenter", function () {
      if (window.innerWidth >= 900) openThis();
    });
    li.addEventListener("mouseleave", function () {
      if (window.innerWidth >= 900) closeThis();
    });

    // Keyboard / touch: clicking the trigger toggles instead of navigating away immediately.
    trigger.addEventListener("click", function (e) {
      if (window.innerWidth >= 900) {
        var isOpen = li.classList.contains("open");
        if (!isOpen) {
          e.preventDefault();
          openThis();
        }
      }
    });
  });
  document.addEventListener("click", function (e) {
    var insideAnySub = hasSubItems.some(function (li) { return li.contains(e.target); });
    if (!insideAnySub) closeAllSubs(null);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAllSubs(null);
  });

  var form = document.getElementById("quoteForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("formStatus");
      // Demo mode: this site is not yet wired to a real form endpoint.
      status.textContent = "Demo mode: this form isn't connected yet. In the live site, your request would be sent to cruzenterprisehc@gmail.com. Thanks for trying it out!";
      status.classList.add("success");
      form.reset();
    });
  }
})();
