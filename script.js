/* ============================================================
   Réglages personnels : modifie uniquement cette partie.
   Laisse une valeur vide ("") pour masquer le lien correspondant.
   ============================================================ */
const CONFIG = {
  linkedin: "https://www.linkedin.com/in/khadijaoubaha/",
  github: "https://github.com/khadija-oubaha",
  repos: {        // liens "Voir le code" de chaque projet
    laboManager: "",
    skoolution: "",
    medassist: "",
    amanass: "",
    acces: ""
  }
};

/* ---------- Liens facultatifs (LinkedIn, GitHub, dépôts) ---------- */
document.querySelectorAll("[data-link]").forEach((el) => {
  const url = CONFIG[el.dataset.link];
  if (url) {
    el.href = url;
    el.hidden = false;
  }
});

document.querySelectorAll("[data-repo]").forEach((el) => {
  const url = CONFIG.repos[el.dataset.repo];
  if (url) {
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener";
    el.hidden = false;
  }
});

/* ---------- Photo : affichée seulement si le fichier existe ---------- */
const portrait = document.querySelector(".portrait");
if (portrait) {
  const img = portrait.querySelector("img");
  const probe = new Image();
  probe.onload = () => {
    portrait.hidden = false;
  };
  probe.src = img.getAttribute("src");
}

/* ---------- Menu mobile ---------- */
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("menu");

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* ---------- Lien actif dans le menu pendant le défilement ---------- */
const navLinks = document.querySelectorAll(".nav a");
const sections = [...document.querySelectorAll("main section[id]")];

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          if (active) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((section) => observer.observe(section));
}

/* ---------- Copier l'adresse email ---------- */
const copyButton = document.querySelector("[data-copy]");
const emailLink = document.querySelector("[data-email]");
const copyStatus = document.querySelector("[data-copy-status]");

if (copyButton && emailLink) {
  const defaultLabel = copyButton.textContent;

  copyButton.addEventListener("click", async () => {
    const email = emailLink.textContent.trim();
    let copied = false;

    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch (error) {
      copied = false;
    }

    const message = copied ? "Adresse copiée" : "Copie impossible, sélectionne l'adresse à la main";
    copyButton.textContent = message;
    if (copyStatus) copyStatus.textContent = message;

    setTimeout(() => {
      copyButton.textContent = defaultLabel;
    }, 2200);
  });
}