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

    // Click-only toggle (desktop and touch alike). Deliberately NOT hover-based:
    // mouseenter can fire from the cursor merely resting/settling over a nav item
    // right after page load, with no real mouse movement from the visitor, which
    // made dropdowns appear "stuck open" on landing. A click is always explicit.
    trigger.addEventListener("click", function (e) {
      if (window.innerWidth >= 900) {
        var isOpen = li.classList.contains("open");
        if (isOpen) {
          // Already open: let this click follow the link normally (e.g. to the Services overview page).
          closeThis();
        } else {
          // First click just reveals the submenu instead of navigating away.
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
