/* ================================
   SCROLL FADE-IN (SAFE)
================================ */
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

// Only observe sections + gallery images (NOT modal images)
document
  .querySelectorAll("section, .grid img, .masonry img")
  .forEach(el => observer.observe(el));


/* ================================
   FULLSCREEN IMAGE MODAL
================================ */
const modal = document.createElement("div");
modal.className = "modal";
document.body.appendChild(modal);

document.querySelectorAll(".grid img, .masonry img").forEach(img => {
  img.addEventListener("click", () => {
    modal.innerHTML = `<img src="${img.src}" alt="">`;
    modal.classList.add("active");
  });
});

function closeModal() {
  modal.classList.remove("active");
  modal.innerHTML = "";
}

modal.addEventListener("click", closeModal);

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});


/* ================================
   PORSCHE-STYLE HERO SCROLL
================================ */
const hero = document.getElementById("hero");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  hero.style.transform = `translateY(${scrollY * 0.15}px)`;
  hero.style.opacity = `${1 - scrollY / 500}`;
});


/* ================================
   SAFE SCROLL DEPTH (NO OVERLAP)
   Uses CSS variables instead of
   stacking transforms
================================ */
const images = document.querySelectorAll(".grid img, .masonry img");

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const depth = clamp(scrollY * 0.03, 0, 40);

  images.forEach(img => {
    img.style.setProperty("--scroll-depth", `${depth}px`);
  });
});


/* ================================
   SUBTLE CURSOR INTERACTION
   (NO TRANSFORM CONFLICT)
================================ */
images.forEach(img => {
  img.addEventListener("mousemove", e => {
    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    img.style.setProperty("--rx", `${-y / 40}deg`);
    img.style.setProperty("--ry", `${x / 40}deg`);
  });

  img.addEventListener("mouseleave", () => {
    img.style.setProperty("--rx", "0deg");
    img.style.setProperty("--ry", "0deg");
  });
});


/* ================================
   SMALL HUMAN TOUCH (OPTIONAL)
================================ */
const name = document.getElementById("name");
if (name) {
  name.addEventListener("click", () => {
    alert("Thanks for being here.");
  });
}
