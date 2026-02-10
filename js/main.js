// ─── Mobile Menu Toggle ───
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const bar1 = document.getElementById("bar1");
const bar2 = document.getElementById("bar2");
const bar3 = document.getElementById("bar3");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("flex");

    if (isOpen) {
      mobileMenu.classList.remove("flex");
      mobileMenu.classList.add("hidden");
      menuToggle.setAttribute("aria-expanded", "false");
      bar1.style.transform = "";
      bar2.style.opacity = "";
      bar3.style.transform = "";
      document.body.style.overflow = "";
    } else {
      mobileMenu.classList.remove("hidden");
      mobileMenu.classList.add("flex");
      menuToggle.setAttribute("aria-expanded", "true");
      bar1.style.transform = "rotate(45deg) translate(4px, 4px)";
      bar2.style.opacity = "0";
      bar3.style.transform = "rotate(-45deg) translate(4px, -4px)";
      document.body.style.overflow = "hidden";
    }
  });

  // Close menu when clicking a link
  mobileMenu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      mobileMenu.classList.remove("flex");
      mobileMenu.classList.add("hidden");
      menuToggle.setAttribute("aria-expanded", "false");
      bar1.style.transform = "";
      bar2.style.opacity = "";
      bar3.style.transform = "";
      document.body.style.overflow = "";
    }
  });
}

// ─── Scroll Header State ───
const header = document.querySelector(".site-header");

if (header) {
  let ticking = false;

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (window.scrollY > 50) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}

// ─── Smooth Scroll with Header Offset ───
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    if (targetId === "#") return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});
