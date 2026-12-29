
document.addEventListener("DOMContentLoaded", () => {

  // PAGE LOADER
  const loader = document.getElementById("pageLoader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      if (loader) {
        loader.classList.add("hidden");
      }
    }, 500);
  });

  // HEADER SCROLL EFFECT
  const header = document.querySelector(".header");

  function updateHeader() {
    if (!header) return;

    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // MOBILE MENU
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      menuToggle.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
      });
    });

    document.addEventListener("click", event => {
      const clickedInsideMenu =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!clickedInsideMenu) {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
      }
    });
  }

  // SCROLL REVEAL
  const revealElements = document.querySelectorAll(
    ".section-label, .about-layout, .about-stats, .section-heading, " +
    ".service-card, .visual-break-content, .case-card, " +
    ".experience-list, .process-item, .team-layout, " +
    ".team-bottom, .contacts-content"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    });

    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // SMOOTH ANCHOR SCROLL
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", event => {
      const targetId = anchor.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // HERO PARALLAX
  const heroVisual = document.querySelector(".hero-visual");

  if (heroVisual && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("mousemove", event => {
      const x = (event.clientX / window.innerWidth - 0.5) * 12;
      const y = (event.clientY / window.innerHeight - 0.5) * 12;

      heroVisual.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  // CASE CARD INTERACTION
  document.querySelectorAll(".case-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("case-active");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("case-active");
    });
  });

});
