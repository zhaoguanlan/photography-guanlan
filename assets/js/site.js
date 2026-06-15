(function () {
  const portfolio = window.GUANLAN_PORTFOLIO || [];
  const page = document.body.dataset.page;
  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  let activePhotos = [];
  let activeGroupTitle = "";
  let activeIndex = 0;

  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  const setActiveNav = () => {
    document.querySelectorAll(".nav-links a").forEach((link) => {
      const href = link.getAttribute("href") || "";
      const matches =
        (page === "home" && href === "index.html") ||
        (page === "works" && href === "works.html") ||
        (page === "pricing" && href === "pricing.html");
      link.classList.toggle("is-active", matches);
    });
  };

  const cardClassFor = (index) => {
    const classes = ["feature-large", "feature-wide", "feature-tall", "feature-small"];
    return classes[index % classes.length];
  };

  const createGroupCard = (group, index, className = "") => {
    const figure = document.createElement("figure");
    figure.className = `photo-card ${className}`.trim();
    figure.dataset.groupId = group.id;
    figure.innerHTML = `
      <img src="${group.cover}" alt="${group.title}" loading="${index < 4 ? "eager" : "lazy"}" />
      <figcaption>
        <strong>${group.title}</strong>
        <small>${group.count} 张</small>
      </figcaption>
    `;
    figure.addEventListener("click", () => openGroupLightbox(group.id, 0));
    return figure;
  };

  const renderFeatured = () => {
    const target = document.querySelector('[data-gallery="featured"]');
    if (!target) return;
    const groups = portfolio.filter((group) => group.featured && !group.homepageHidden).slice(0, 9);
    target.replaceChildren(...groups.map((group, index) => createGroupCard(group, index, cardClassFor(index))));
  };

  const renderJournal = () => {
    const target = document.querySelector('[data-gallery="journal"]');
    if (!target) return;
    const groups = portfolio.filter((group) => group.featured && !group.homepageHidden).slice(9);
    target.replaceChildren(...groups.map((group, index) => createGroupCard(group, index, "")));
  };

  const renderWorks = (filter = "all") => {
    const target = document.querySelector('[data-gallery="works"]');
    if (!target) return;
    let groups = [...portfolio];
    if (filter !== "all") {
      groups = groups.filter((group) => group.tags.includes(filter));
    }
    target.replaceChildren(...groups.map((group, index) => createGroupCard(group, index, "")));
  };

  const bindFilters = () => {
    const buttons = document.querySelectorAll("[data-filter]");
    if (!buttons.length) return;
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((item) => item.classList.remove("is-active"));
        button.classList.add("is-active");
        renderWorks(button.dataset.filter);
      });
    });
  };

  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImage = document.querySelector("[data-lightbox-image]");
  const lightboxCaption = document.querySelector("[data-lightbox-caption]");

  const syncLightbox = () => {
    const item = activePhotos[activeIndex];
    if (!item || !lightboxImage || !lightboxCaption) return;
    lightboxImage.src = item.src;
    lightboxImage.alt = item.title;
    lightboxCaption.textContent = `${activeGroupTitle} · ${activeIndex + 1} / ${activePhotos.length}`;
  };

  function openGroupLightbox(groupId, index) {
    const group = portfolio.find((item) => item.id === groupId);
    if (!group) return;
    activePhotos = group.photos;
    activeGroupTitle = group.title;
    activeIndex = index;
    syncLightbox();
    lightbox?.classList.add("is-open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  const closeLightbox = () => {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const shiftLightbox = (delta) => {
    if (!activePhotos.length) return;
    activeIndex = (activeIndex + delta + activePhotos.length) % activePhotos.length;
    syncLightbox();
  };

  document.querySelector("[data-lightbox-close]")?.addEventListener("click", closeLightbox);
  document.querySelector("[data-lightbox-prev]")?.addEventListener("click", () => shiftLightbox(-1));
  document.querySelector("[data-lightbox-next]")?.addEventListener("click", () => shiftLightbox(1));
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox?.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") shiftLightbox(-1);
    if (event.key === "ArrowRight") shiftLightbox(1);
  });

  menuToggle?.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
  });

  window.addEventListener("scroll", setHeaderState, { passive: true });
  setHeaderState();
  setActiveNav();
  renderFeatured();
  renderJournal();
  renderWorks();
  bindFilters();
})();
