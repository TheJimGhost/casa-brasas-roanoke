export function initSite(): void {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));

  // 2. Sticky Header Scroll State
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    header?.classList.toggle("scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 3. Mobile Navigation Drawer
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (mobileToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.classList.remove("open");
      mobileDrawer.setAttribute("aria-hidden", "true");
      mobileToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    mobileToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });
  }

  // 4. Interactive Menu Category Tabs
  const tabs = document.querySelectorAll<HTMLButtonElement>(".menu-tab");
  const panels = document.querySelectorAll<HTMLElement>(".menu-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.category;
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      panels.forEach((p) => p.classList.remove("active"));

      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      if (target) {
        const panel = document.getElementById(`panel-${target}`);
        panel?.classList.add("active");
      }
    });
  });

  // 5. Photo Gallery Lightbox
  const galleryButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>("#galleryGrid .gallery-item")
  );
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg") as HTMLImageElement | null;
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let currentIndex = 0;

  const showImage = (index: number) => {
    if (!galleryButtons.length || !lightboxImg || !lightboxCaption) return;
    currentIndex = (index + galleryButtons.length) % galleryButtons.length;
    const btn = galleryButtons[currentIndex];
    const img = btn.querySelector("img");
    lightboxImg.src = btn.dataset.full || img?.src || "";
    lightboxImg.alt = img?.alt || "";
    lightboxCaption.textContent = btn.dataset.caption || img?.alt || "";
  };

  const openLightbox = (index: number) => {
    showImage(index);
    lightbox?.classList.add("open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  galleryButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => openLightbox(idx));
  });

  if (lightbox) {
    lightboxClose?.addEventListener("click", closeLightbox);
    lightboxPrev?.addEventListener("click", () => showImage(currentIndex - 1));
    lightboxNext?.addEventListener("click", () => showImage(currentIndex + 1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showImage(currentIndex - 1);
      if (e.key === "ArrowRight") showImage(currentIndex + 1);
    });
  }

  // 6. Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
}
