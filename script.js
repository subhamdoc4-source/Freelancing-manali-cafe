document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Continuous Seamless Auto-Scrolling Google Reviews Slider
  const viewport = document.getElementById("reviews-viewport");
  const track = document.getElementById("reviews-track");
  const prevBtn = document.getElementById("reviews-prev");
  const nextBtn = document.getElementById("reviews-next");
  const dotsWrap = document.getElementById("reviews-dots");

  if (viewport && track) {
    const origCards = Array.from(track.querySelectorAll(".review-card"));
    const count = origCards.length;

    // Clone all 14 cards once so the scroll loops seamlessly across every review
    origCards.forEach((card) => {
      const clone = card.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });

    // Remove CSS transition so requestAnimationFrame glides smoothly
    track.style.transition = "none";

    let scrollX = 0;
    let isPaused = false;
    let rafId = null;
    const speed = 0.55; // px per frame (~33px/sec)

    const getHalfWidth = () => {
      const firstClone = track.children[count];
      return firstClone ? firstClone.offsetLeft : track.scrollWidth / 2;
    };

    const tick = () => {
      if (!isPaused) {
        const half = getHalfWidth();
        scrollX += speed;
        if (scrollX >= half) {
          scrollX -= half;
        }
        track.style.transform = `translate3d(-${scrollX}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const step = (origCards[0]?.offsetWidth || 360) + 24;
        const half = getHalfWidth();
        scrollX = (scrollX - step + half) % half;
        track.style.transform = `translate3d(-${scrollX}px, 0, 0)`;
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const step = (origCards[0]?.offsetWidth || 360) + 24;
        const half = getHalfWidth();
        scrollX = (scrollX + step) % half;
        track.style.transform = `translate3d(-${scrollX}px, 0, 0)`;
      });
    }

    if (dotsWrap) {
      dotsWrap.innerHTML = "";
    }

    viewport.addEventListener("mouseenter", () => {
      isPaused = true;
    });
    viewport.addEventListener("mouseleave", () => {
      isPaused = false;
    });

    rafId = requestAnimationFrame(tick);
  }

  // Add food/drink SVG icons to every menu item
  const iconMap = {
    dosa: '<svg class="item-food-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 16c0-4 4-8 9-8s9 4 9 8H3z"/><path d="M2 18h20"/></svg>',
    starters: '<svg class="item-food-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3c2 3 4 5 4 8a4 4 0 1 1-8 0c0-3 2-5 4-8z"/><path d="M5 20h14"/></svg>',
    eggs: '<svg class="item-food-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3c-4 0-7 5-7 10a7 7 0 0 0 14 0c0-5-3-10-7-10z"/></svg>',
    maggi: '<svg class="item-food-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M8 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/></svg>',
    sandwich: '<svg class="item-food-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 10l9-6 9 6-9 6-9-6z"/><path d="M3 14l9 6 9-6"/></svg>',
    beverages: '<svg class="item-food-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 9h11v6a5 5 0 0 1-10 0V9z"/><path d="M16 10h2a2 2 0 0 1 0 4h-2"/></svg>'
  };

  document.querySelectorAll(".menu-column[data-food-cat]").forEach((col) => {
    const cat = col.dataset.foodCat;
    const items = col.querySelectorAll(".menu-item");
    items.forEach((li) => {
      const list = li.closest("ul");
      const prevTitle = list?.previousElementSibling?.textContent?.toLowerCase() || "";
      const key = prevTitle.includes("maggi") ? "maggi" : cat;
      const svg = iconMap[key] || iconMap.dosa;
      li.insertAdjacentHTML("afterbegin", svg);
    });
  });

  // Contact Form -> Prefilled WhatsApp Message
  const waForm = document.getElementById("wa-contact-form");
  if (waForm) {
    waForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("wa-name")?.value.trim() || "";
      const phone = document.getElementById("wa-phone")?.value.trim() || "";
      const msg = document.getElementById("wa-message")?.value.trim() || "";
      const text = `Hi Laila's Café!%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AMessage: ${encodeURIComponent(msg)}`;
      window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank", "noopener");
    });
  }

  // Floating Contact Us Toggle (Call + WhatsApp)
  const floatTrigger = document.getElementById("floating-trigger");
  const floatMenu = document.getElementById("floating-menu");
  if (floatTrigger && floatMenu) {
    floatTrigger.addEventListener("click", () => {
      const open = floatMenu.classList.toggle("is-open");
      floatTrigger.setAttribute("aria-expanded", String(open));
      floatMenu.setAttribute("aria-hidden", String(!open));
    });
  }
});
