// ---------- Nav scroll ----------
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 60);
}, { passive: true });

// ---------- Mobile nav ----------
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ---------- Scroll progress ----------
const scrollBar = document.getElementById("scrollBar");
if (scrollBar) {
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.width = h > 0 ? (window.scrollY / h * 100) + "%" : "0%";
  }, { passive: true });
}

// ---------- Reveal on scroll ----------
const revealEls = document.querySelectorAll(".reveal");
if (revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
  revealEls.forEach((el) => io.observe(el));
}

// ---------- Floating CTA ----------
const floatingCta = document.getElementById("floatingCta");
if (floatingCta) {
  const check = () => {
    const nearBottom = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 250;
    floatingCta.classList.toggle("is-visible", window.scrollY > 600 && !nearBottom);
  };
  window.addEventListener("scroll", check, { passive: true });
  check();
}

// ---------- Contact form ----------
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
if (form && formStatus) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.name || !d.phone) {
      formStatus.textContent = "Please fill in your name and phone number.";
      return;
    }
    formStatus.textContent = `Thank you, ${d.name.split(" ")[0]}! We'll contact you shortly.`;
    form.reset();
  });
}

// ---------- Strip form ----------
const stripForm = document.getElementById("stripForm");
if (stripForm) {
  stripForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(stripForm));
    if (!d.name || !d.phone) return;
    const btn = stripForm.querySelector("button[type=submit]");
    const orig = btn.textContent;
    btn.textContent = "Thank you!";
    btn.disabled = true;
    stripForm.reset();
    setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 3000);
  });
}

// ---------- Smooth anchor offset ----------
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const id = anchor.getAttribute("href");
    if (id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

// ---------- Active nav tracking ----------
(function () {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav-links a[href^='#']");
  if (!sections.length || !links.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) => l.classList.remove("is-active"));
        const match = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (match) match.classList.add("is-active");
      }
    });
  }, { rootMargin: "-30% 0px -60% 0px" });

  sections.forEach((s) => io.observe(s));
})();

// ---------- Stat counters ----------
(function () {
  const stats = document.querySelectorAll(".stat strong");
  if (!stats.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);

      const el = entry.target;
      const raw = el.textContent.trim();
      const suffix = raw.replace(/[\d,.]/g, "");
      const num = parseFloat(raw.replace(/[^\d.]/g, ""));
      if (isNaN(num)) return;

      const hasComma = raw.includes(",");
      const dur = 1200;
      const start = performance.now();

      function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const v = Math.round(eased * num);
        el.textContent = (hasComma ? v.toLocaleString() : v) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      el.textContent = "0" + suffix;
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });

  stats.forEach((s) => io.observe(s));
})();

// ---------- Custom cursor ----------
(function () {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  if (window.innerWidth < 1025) return;

  const dot = document.getElementById("curDot");
  const ring = document.getElementById("curRing");
  if (!dot || !ring) return;

  let mx = -100, my = -100, rx = -100, ry = -100;

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + "px";
    dot.style.top = my + "px";
  });

  (function lag() {
    rx += (mx - rx) * 0.15;
    ry += (my - ry) * 0.15;
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";
    requestAnimationFrame(lag);
  })();

  document.querySelectorAll("a, button, input, select, textarea").forEach((el) => {
    el.addEventListener("mouseenter", () => { dot.classList.add("is-hover"); ring.classList.add("is-hover"); });
    el.addEventListener("mouseleave", () => { dot.classList.remove("is-hover"); ring.classList.remove("is-hover"); });
  });
})();
