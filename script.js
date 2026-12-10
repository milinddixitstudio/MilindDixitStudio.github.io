
document.addEventListener("DOMContentLoaded", () => {

  // =========================================================
  // MUSIC LINKS — ADD YOUR DIRECT PLATFORM URLS HERE
  // =========================================================

  const trackLinks = {
    "lost-within": {
      title: "Lost Within",
      image: "assets/music/track1.jpg",
      links: { spotify: "", amazon: "", youtubeMusic: "", youtube: "" }
    },
    "frosted-silence": {
      title: "Frosted Silence",
      image: "assets/music/track2.jpg",
      links: { spotify: "", amazon: "", youtubeMusic: "", youtube: "" }
    },
    "spread-out": {
      title: "Spread Out",
      image: "assets/music/track3.jpg",
      links: { spotify: "", amazon: "", youtubeMusic: "", youtube: "" }
    },
    "soft-void": {
      title: "Soft Void",
      image: "assets/music/track5.jpg",
      links: { spotify: "", amazon: "", youtubeMusic: "", youtube: "" }
    },
    "vectorized": {
      title: "Vectorized",
      image: "assets/music/track6.jpeg",
      links: { spotify: "", amazon: "", youtubeMusic: "", youtube: "" }
    }
  };


  // =========================================================
  // CONTACT FORM — EMAILJS
  // =========================================================

  const contactForm = document.getElementById("contact-form");
  const sendButton = document.getElementById("send-button");
  const formStatus = document.getElementById("form-status");

  if (contactForm && sendButton && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (typeof emailjs === "undefined") {
        formStatus.textContent =
          "EmailJS could not load. Please refresh and try again.";
        return;
      }

      sendButton.disabled = true;
      sendButton.textContent = "SENDING...";
      formStatus.textContent = "Sending your message...";

      try {
        await emailjs.sendForm(
          "service_a4b3zu3",
          "template_ioithmv",
          contactForm
        );

        formStatus.textContent =
          "Your message has been sent successfully!";

        contactForm.reset();

      } catch (error) {
        console.error("EMAILJS ERROR:", error);

        const message =
          error?.text ||
          error?.message ||
          "Something went wrong. Please try again.";

        formStatus.textContent = "EmailJS Error: " + message;

      } finally {
        sendButton.disabled = false;
        sendButton.textContent = "SEND MESSAGE";
      }
    });
  }


  // =========================================================
  // NAVIGATION
  // =========================================================

  document.querySelectorAll('.site-nav a, .hero-link, .header-brand').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || !targetId.startsWith("#")) return;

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


  // =========================================================
  // LISTENING MODAL
  // =========================================================

  const modal = document.getElementById("listening-modal");
  const modalTitle = document.getElementById("listening-title");
  const modalImage = document.getElementById("listening-image");
  const closeModalButton = modal?.querySelector(".listening-close");

  let lastFocusedElement = null;

  function closeListeningModal() {
    if (!modal) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll(".music-card[data-track]").forEach((card) => {
    card.addEventListener("click", () => {

      const track = trackLinks[card.dataset.track];

      if (!track || !modal) return;

      lastFocusedElement = card;

      modalTitle.textContent = track.title;
      modalImage.src = track.image;
      modalImage.alt = track.title + " artwork";

      modal.querySelectorAll("[data-platform]").forEach((link) => {

        const url = track.links[link.dataset.platform];

        if (url && url.trim()) {
          link.href = url.trim();
          link.classList.remove("is-unavailable");
          link.removeAttribute("aria-disabled");
          link.removeAttribute("tabindex");

        } else {
          link.removeAttribute("href");
          link.classList.add("is-unavailable");
          link.setAttribute("aria-disabled", "true");
          link.setAttribute("tabindex", "-1");
        }
      });

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");

      closeModalButton?.focus();
    });
  });

  closeModalButton?.addEventListener("click", closeListeningModal);

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeListeningModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("is-open")) {
      closeListeningModal();
    }
  });


  // =========================================================
  // CINEMATIC SCROLL ENGINE
  // =========================================================

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const hasGSAP =
    typeof gsap !== "undefined" &&
    typeof ScrollTrigger !== "undefined";

  if (!hasGSAP || reduceMotion) {
    document.body.classList.add("story-no-motion");

    document.querySelectorAll(".story-chapter, .story-reveal").forEach((element) => {
      element.style.opacity = "1";
      element.style.clipPath = "none";
      element.style.transform = "none";
    });

    // Mobile gallery remains usable without GSAP.
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.config({
    nullTargetWarn: false
  });

  ScrollTrigger.config({
    ignoreMobileResize: true
  });


  // =========================================================
  // CHAPTER 01 — HERO OPENING
  // =========================================================

  const hero = document.querySelector(".hero");
  const heroImage = document.querySelector(".hero-image img");
  const heroContent = document.querySelector(".hero-content");

  if (hero && heroImage && heroContent) {

    gsap.set(heroImage, {
      scale: 1.2,
      transformOrigin: "center center"
    });

    gsap.set(heroContent.children, {
      y: 45,
      opacity: 0
    });

    const heroTimeline = gsap.timeline({
      defaults: {
        ease: "power3.out"
      }
    });

    heroTimeline
      .to(heroImage, {
        scale: 1,
        duration: 2.2
      }, 0)
      .to(heroContent.children, {
        y: 0,
        opacity: 1,
        duration: 1.1,
        stagger: 0.17
      }, 0.35);

    gsap.to(heroImage, {
      yPercent: 13,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1.4
      }
    });
  }


  // =========================================================
  // CHAPTER TRANSITIONS — MORPHING REVEALS
  // =========================================================

  const chapterScenes = [
    ".about-scene",
    ".connect-scene",
    ".contact-scene"
  ];

  chapterScenes.forEach((selector) => {

    const scene = document.querySelector(selector);

    if (!scene) return;

    gsap.fromTo(scene, {
      clipPath: "inset(10% 7% 10% 7% round 22px)",
      scale: 0.94,
      opacity: 0.55
    }, {
      clipPath: "inset(0% 0% 0% 0% round 0px)",
      scale: 1,
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: scene.closest(".story-chapter"),
        start: "top 85%",
        end: "top 15%",
        scrub: 1
      }
    });
  });


  // =========================================================
  // CHAPTER TEXT REVEALS
  // =========================================================

  document.querySelectorAll(".story-reveal").forEach((element) => {

    gsap.fromTo(element, {
      y: 85,
      opacity: 0,
      clipPath: "inset(0 0 25% 0)"
    }, {
      y: 0,
      opacity: 1,
      clipPath: "inset(0 0 0% 0)",
      ease: "power2.out",
      duration: 1.2,
      scrollTrigger: {
        trigger: element,
        start: "top 82%",
        end: "top 35%",
        scrub: 1
      }
    });
  });


  // =========================================================
  // CHAPTER 02 — HORIZONTAL MUSIC GALLERY
  // DESKTOP: VERTICAL SCROLL CONTROLS HORIZONTAL MOVEMENT
  // MOBILE: NORMAL TOUCH-SCROLLABLE HORIZONTAL GALLERY
  // =========================================================

  const musicSection = document.querySelector(".music-section");
  const galleryTrack = document.querySelector(".music-gallery-track");
  const galleryWindow = document.querySelector(".music-gallery-window");
  const galleryCards = gsap.utils.toArray(".music-card");

  const galleryCurrent = document.querySelector(".gallery-current");
  const galleryProgressFill = document.querySelector(".gallery-progress-fill");

  const desktopGallery = window.matchMedia(
    "(min-width: 801px)"
  ).matches;

  if (musicSection && galleryTrack && galleryWindow && desktopGallery) {

    const getGalleryDistance = () => {
      return Math.max(
        0,
        galleryTrack.scrollWidth - window.innerWidth
      );
    };

    const galleryTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: musicSection,
        start: "top top",
        end: () => "+=" + (getGalleryDistance() + window.innerWidth * 0.65),
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,

        onUpdate: (self) => {
          const progress = self.progress;

          const currentIndex = Math.min(
            galleryCards.length,
            Math.floor(progress * galleryCards.length) + 1
          );

          if (galleryCurrent) {
            galleryCurrent.textContent =
              String(currentIndex).padStart(2, "0");
          }

          if (galleryProgressFill) {
            gsap.set(galleryProgressFill, {
              scaleX: progress
            });
          }
        }
      }
    });

    galleryTimeline.to(galleryTrack, {
      x: () => -getGalleryDistance(),
      ease: "none"
    }, 0);

    // Individual artwork choreography.
    galleryCards.forEach((card, index) => {

      const artwork = card.querySelector(".music-artwork");
      const copy = card.querySelector(".music-card-copy");

      if (artwork) {
        gsap.fromTo(artwork, {
          scale: 0.82,
          rotateY: index % 2 === 0 ? -9 : 9,
          opacity: 0.55
        }, {
          scale: 1,
          rotateY: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            containerAnimation: galleryTimeline,
            start: "left 95%",
            end: "center center",
            scrub: true
          }
        });
      }

      if (copy) {
        gsap.fromTo(copy, {
          y: 30,
          opacity: 0.35
        }, {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            containerAnimation: galleryTimeline,
            start: "left 75%",
            end: "center center",
            scrub: true
          }
        });
      }
    });

    // Gallery ending.
    const galleryEnding = document.querySelector(".gallery-ending");

    if (galleryEnding) {
      gsap.fromTo(galleryEnding, {
        opacity: 0.2,
        x: 70
      }, {
        opacity: 1,
        x: 0,
        ease: "none",
        scrollTrigger: {
          trigger: galleryEnding,
          containerAnimation: galleryTimeline,
          start: "left 90%",
          end: "center center",
          scrub: true
        }
      });
    }

  } else if (galleryWindow) {

    // Mobile: keep the gallery naturally touch-scrollable.
    galleryWindow.style.overflowX = "auto";

    galleryCards.forEach((card) => {
      gsap.fromTo(card, {
        opacity: 0.45,
        scale: 0.94,
        y: 35
      }, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "left 95%",
          toggleActions: "play none none reverse"
        }
      });
    });

    // Update the gallery counter as mobile users swipe.
    galleryWindow.addEventListener("scroll", () => {

      const firstCard = galleryCards[0];

      if (!firstCard) return;

      const cardWidth = firstCard.getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(galleryTrack).gap) || 0;

      const index = Math.min(
        galleryCards.length,
        Math.max(
          1,
          Math.round(galleryWindow.scrollLeft / (cardWidth + gap)) + 1
        )
      );

      if (galleryCurrent) {
        galleryCurrent.textContent =
          String(index).padStart(2, "0");
      }

      if (galleryProgressFill) {
        galleryProgressFill.style.width =
          `${(index / galleryCards.length) * 100}%`;
      }

    }, { passive: true });
  }


  // =========================================================
  // CHAPTER 04 — SOCIAL PLATFORM ASSEMBLY
  // =========================================================

  const socialLinks = gsap.utils.toArray(".social-links a");

  if (socialLinks.length) {

    gsap.fromTo(socialLinks, {
      y: 55,
      opacity: 0,
      scale: 0.88
    }, {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1,
      stagger: 0.11,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".social-links",
        start: "top 82%",
        toggleActions: "play none none reverse"
      }
    });
  }


  // =========================================================
  // CHAPTER 05 — CONTACT FORM REVEAL
  // =========================================================

  const contactElements = gsap.utils.toArray(
    ".contact-section .section-heading, .contact-form > *"
  );

  if (contactElements.length) {

    gsap.fromTo(contactElements, {
      y: 35,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-section",
        start: "top 65%",
        toggleActions: "play none none reverse"
      }
    });
  }


  // =========================================================
  // REFRESH SCROLL MEASUREMENTS AFTER IMAGES LOAD
  // =========================================================

  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });

  window.addEventListener("resize", () => {
    ScrollTrigger.refresh();
  });

});


// =========================================================
// SERVICE WORKER
// =========================================================

if ("serviceWorker" in navigator) {

  window.addEventListener("load", () => {

    navigator.serviceWorker.register("./service-worker.js")
      .then((registration) => {
        console.log(
          "Service Worker registered:",
          registration.scope
        );
      })
      .catch((error) => {
        console.error(
          "Service Worker registration failed:",
          error
        );
      });

  });
}
