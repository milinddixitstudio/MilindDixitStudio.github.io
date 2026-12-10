
document.addEventListener("DOMContentLoaded", () => {
  // =========================================================
  // RELEASE LINKS — THIS IS THE ONLY PLACE TO ADD YOUR TRACK URLS
  // Replace the empty quotes with each release's direct platform URL.
  // Keep the quotes. Do not change the track names or property names.
  // =========================================================
  const trackLinks = {
    "lost-within": {
      title: "Lost Within",
      image: "assets/music/track1.jpg",
      links: { spotify: "https://open.spotify.com/track/70ylMf0FnQD2wuihIowNfb?si=47e6eeacb1c14c02", youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_ln6rT8dvNj4z6LuWu3IAXLS580TcciMFA&si=iXSf1awSXEhov6hN&drli=1", youtube: "https://youtu.be/ggm0JNSoaVs?si=AhYspRLfSwF-BWje" }
    },
    "frosted-silence": {
      title: "Frosted Silence",
      image: "assets/music/track2.jpg",
      links: { spotify: "https://open.spotify.com/track/6xpa6HcoVgl0DnQuV7QpA6?si=4e51dbc4afc843fa", youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_lsLg4UtrrSfcpwAO82a5Rw6BC5ifJJ0Hs&si=JbGQJJ-WCUjsXhTI&drli=1", youtube: "https://youtu.be/TOUAB79LEjw?si=6zAKtbJrrmj-mfYo" }
    },
    "spread-out": {
      title: "Spread Out",
      image: "assets/music/track3.jpg",
      links: { spotify: "https://open.spotify.com/track/0ZLEziLEhIICGF50ClOqoz?si=11cdc40f417d4281", amazon: "https://music.amazon.in/tracks/B0GRVDWQM1/?ref=dm_sh_9ikOndbgrpqWlfpVZmCqY82if", youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_nyPFKW-ktPm7bh9cDUldkC9-VefK3Qjks&si=KkIbX8Dqb8K_DIF_&drli=1", youtube: "https://youtu.be/WUqB6L1w2OQ?si=89q-m0WUWgbg_LTt" }
    },
    "soft-void": {
      title: "Soft Void",
      image: "assets/music/track5.jpg",
      links: { spotify: "https://open.spotify.com/track/0ZBIKcqj35Rf3t6l5Z1j6u?si=faf0eebfa60f4ff2", youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_lhr7F9Zdk7jq1WuD9XzG4gUPMJ5NWDGcE&si=ggbcj0Yh1R36fSk4&drli=1", youtube: "https://youtu.be/6WgGs7n7IJs?si=pf37PMiwjmP_XWxw" }
    },
    "vectorized": {
      title: "Vectorized",
      image: "assets/music/track6.jpeg",
      links: { spotify: "https://open.spotify.com/track/17ZDVL4jwrqmd7ZDKoFuwS?si=34c76603e0ea4add", amazon: "https://music.amazon.in/tracks/B0HJ64HT5P/?ref=dm_sh_XmVbaj4U3DiaYtxgf2ct6YhoK", youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_k9yP3T7GbDtgr081VfajxBbz_rGhmvnow&si=kP_XgHapLoXuMrnC&drli=1", youtube: "https://youtu.be/BYDzOSRcre0?si=JdNJVXwk88-RKi0d" }
    }
  };

  // CONTACT FORM — existing EmailJS configuration preserved.
  const contactForm = document.getElementById("contact-form");
  const sendButton = document.getElementById("send-button");
  const formStatus = document.getElementById("form-status");

  if (contactForm && sendButton && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (typeof emailjs === "undefined") {
        formStatus.textContent = "EmailJS could not load. Please refresh and try again.";
        console.error("EmailJS library is unavailable.");
        return;
      }

      sendButton.disabled = true;
      sendButton.textContent = "SENDING...";
      formStatus.textContent = "Sending your message...";

      try {
        const response = await emailjs.sendForm(
          "service_a4b3zu3",
          "template_ioithmv",
          contactForm
        );

        console.log("EmailJS SUCCESS:", response);
        formStatus.textContent = "Your message has been sent successfully!";
        contactForm.reset();
      } catch (error) {
        console.error("EMAILJS ERROR DETAILS:", error);

        const errorMessage =
          error?.text ||
          error?.message ||
          (typeof error === "string" ? error : "Unknown error");

        formStatus.textContent = "EmailJS Error: " + errorMessage;
      } finally {
        sendButton.disabled = false;
        sendButton.textContent = "SEND MESSAGE";
      }
    });
  }

  // SMOOTH IN-PAGE NAVIGATION.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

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

  // MUSIC LISTENING MODAL.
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

  // CINEMATIC SCROLL ENTRANCES — staggered physical movement.
  const motionTargets = document.querySelectorAll(
    ".section-heading, .music-card, .about-content, .social-links, .contact-form"
  );

  motionTargets.forEach((element, index) => {
    element.classList.add("scroll-motion");

    if (element.classList.contains("music-card")) {
      const cardIndex = [...document.querySelectorAll(".music-card")].indexOf(element);

      element.style.setProperty(
        "--motion-delay",
        `${(cardIndex % 3) * 110}ms`
      );

      element.style.setProperty(
        "--float-delay",
        `${cardIndex * -850}ms`
      );
    } else {
      element.style.setProperty(
        "--motion-delay",
        `${Math.min(index * 45, 180)}ms`
      );
    }
  });

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    motionTargets.forEach((element) => {
      element.classList.add("is-in-view");
    });
  } else {
    const motionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -55px 0px"
      }
    );

    motionTargets.forEach((element) => {
      motionObserver.observe(element);
    });
  }

  // POINTER-TRACKED 3D CARD TILT.
  // Touch devices use CSS lift instead.
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".music-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 13;
        const rotateX = (0.5 - y) * 11;

        card.style.setProperty(
          "--card-rx",
          `${rotateX.toFixed(2)}deg`
        );

        card.style.setProperty(
          "--card-ry",
          `${rotateY.toFixed(2)}deg`
        );
      });

      const resetTilt = () => {
        card.style.setProperty("--card-rx", "0deg");
        card.style.setProperty("--card-ry", "0deg");
      };

      card.addEventListener("pointerleave", resetTilt);
      card.addEventListener("blur", resetTilt);
    });
  }

  // LIGHTWEIGHT SCROLL-LINKED PARALLAX.
  // Updates once per animation frame.
  if (!reduceMotion) {
    document.body.classList.add("motion-ready");

    const hero = document.querySelector(".hero");

    const parallaxSections = document.querySelectorAll(
      ".music-section, .about-section, .connect-section, .contact-section"
    );

    let ticking = false;

    const updateParallax = () => {
      const scrollY = window.scrollY || 0;

      if (hero && scrollY < window.innerHeight * 1.2) {
        hero.style.setProperty(
          "--hero-parallax",
          `${Math.min(scrollY * 0.16, 115).toFixed(1)}px`
        );
      }

      parallaxSections.forEach((section) => {
        const rect = section.getBoundingClientRect();

        if (rect.bottom > -180 && rect.top < window.innerHeight + 180) {
          const distance =
            (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) * -0.075;

          section.style.setProperty(
            "--section-parallax",
            `${Math.max(-48, Math.min(48, distance)).toFixed(1)}px`
          );
        }
      });

      ticking = false;
    };

    const requestParallaxUpdate = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };

    window.addEventListener("scroll", requestParallaxUpdate, {
      passive: true
    });

    window.addEventListener("resize", requestParallaxUpdate);

    updateParallax();
  }
});

// SERVICE WORKER REGISTRATION.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then((registration) => {
        console.log("Service Worker registered:", registration.scope);
      })
      .catch((error) => {
        console.error("Service Worker registration failed:", error);
      });
  });
}
