document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("theme-toggle");
  const themeText = document.getElementById("theme-text");
  const hamburger = document.getElementById("hamburger");
  const nav = document.querySelector("nav");

  // ── Theme ──────────────────────────────────────────────
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeText) themeText.textContent = "Light Mode";
  } else {
    document.body.classList.remove("dark-mode");
    if (themeText) themeText.textContent = "Dark Mode";
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
      if (document.body.classList.contains("dark-mode")) {
        if (themeText) themeText.textContent = "Light Mode";
        localStorage.setItem("theme", "dark");
      } else {
        if (themeText) themeText.textContent = "Dark Mode";
        localStorage.setItem("theme", "light");
      }
    });
  }

  // ── Hamburger ──────────────────────────────────────────
  if (hamburger && nav) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      nav.classList.toggle("active");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        nav.classList.remove("active");
      });
    });
  }

  // ── Active nav link ────────────────────────────────────
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const projectDetailPages = ["project-cozycup.html", "project-sneakerheads.html", "project-shoegame.html"];

  if (nav) {
    nav.querySelectorAll("a").forEach(link => {
      const href = link.getAttribute("href");
      if (projectDetailPages.includes(currentPage) && href === "projects.html") {
        link.classList.add("active");
      } else if (href === currentPage || (currentPage === "" && href === "index.html")) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  // ── Scroll-triggered reveal ────────────────────────────
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -30px 0px" });

    revealEls.forEach(el => {
      // Immediately reveal elements already visible in the viewport on page load
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setTimeout(() => el.classList.add("revealed"), 80);
      } else {
        observer.observe(el);
      }
    });
  }

  // ── Header shrink on scroll ────────────────────────────
  const header = document.querySelector("header");
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 60) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }, { passive: true });
  }

  // ── Lightbox ───────────────────────────────────────────
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.querySelector(".lightbox-close");

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target === lightboxClose) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  // ── Contact form ───────────────────────────────────────
  const form = document.getElementById("contact-form");
  if (form) {
    const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";
    const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
    const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

    if (typeof emailjs !== "undefined") {
      emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    }

    const sendBtn  = document.getElementById("send-btn");
    const statusEl = document.getElementById("form-status");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const fname   = document.getElementById("fname").value.trim();
      const lname   = document.getElementById("lname").value.trim();
      const email   = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!fname || !lname || !email || !message) {
        showStatus("Please fill in all fields.", "error");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus("Please enter a valid email address.", "error");
        return;
      }

      if (typeof emailjs === "undefined") {
        showStatus("Email service not loaded. Please try again later.", "error");
        return;
      }

      if (sendBtn) {
        sendBtn.textContent = "Sending…";
        sendBtn.disabled = true;
      }

      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        fname, lname, email, message
      })
      .then(() => {
        showStatus("Message sent! I'll get back to you soon.", "success");
        form.reset();
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
        showStatus("Something went wrong. Please try again or email me directly.", "error");
      })
      .finally(() => {
        if (sendBtn) {
          sendBtn.textContent = "Send Message";
          sendBtn.disabled = false;
        }
      });
    });

    function showStatus(msg, type) {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.className = "form-status " + type;
      setTimeout(() => {
        statusEl.textContent = "";
        statusEl.className = "form-status";
      }, 6000);
    }
  }
});

// ── Lightbox public functions (called from onclick attributes) ──
function openLightbox(src) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}