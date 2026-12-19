// ქართული ბილიკები — ინტერაქცია
(function () {
  "use strict";

  /* ---------- მობილური მენიუ ---------- */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "მენიუს დახურვა" : "მენიუს გახსნა");
    });

    // ბმულზე დაჭერისას მენიუ იხურება (მობილურზე)
    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "მენიუს გახსნა");
      });
    });
  }

  /* ---------- ტურის „დეტალები" (accordion) ---------- */
  document.querySelectorAll(".btn-detail").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".tour-card");
      var details = card.querySelector(".tour-details");
      if (!details) return;

      var isOpen = btn.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        details.hidden = true;
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "დეტალები";
      } else {
        details.hidden = false;
        btn.setAttribute("aria-expanded", "true");
        btn.textContent = "დახურვა";
      }
    });
  });

  /* ---------- „დაჯავშნა" ღილაკი → ფორმის წინასწარ შევსება ---------- */
  var tourSelect = document.getElementById("tour");
  document.querySelectorAll("[data-tour]").forEach(function (link) {
    link.addEventListener("click", function () {
      if (tourSelect) {
        tourSelect.value = link.getAttribute("data-tour");
      }
    });
  });

  /* ---------- საკონტაქტო ფორმა ---------- */
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.elements["name"];
      var contactValue = form.elements["contactValue"];
      var valid = true;

      [name, contactValue].forEach(function (input) {
        if (!input.value.trim()) {
          input.classList.add("invalid");
          valid = false;
        } else {
          input.classList.remove("invalid");
        }
      });

      if (!valid) {
        showStatus("გთხოვთ, შეავსოთ სახელი და საკონტაქტო მონაცემი.", false);
        return;
      }

      // რეალური სერვერი არ გვაქვს — ვაჩვენებთ დადასტურებას
      var firstName = name.value.trim().split(" ")[0];
      showStatus("მადლობა, " + firstName + "! თქვენი მოთხოვნა მიღებულია — დაგიკავშირდებით უმოკლეს დროში.", true);
      form.reset();
    });
  }

  function showStatus(msg, ok) {
    if (!status) return;
    status.hidden = false;
    status.textContent = msg;
    status.style.background = ok ? "rgba(74, 93, 58, .12)" : "rgba(192, 107, 74, .14)";
    status.style.color = ok ? "#3A4A2D" : "#A9573A";
  }

  /* ---------- ფუთერში მიმდინარე წელი ---------- */
  var copy = document.querySelector(".footer-copy");
  if (copy) {
    copy.textContent = "© " + new Date().getFullYear() + " ქართული ბილიკები. ყველა უფლება დაცულია.";
  }
})();
