document.addEventListener("DOMContentLoaded", () => {

  // =========================================================
  // RELEASE LINKS — ONLY EDIT THIS SECTION FOR MUSIC URLS.
  // Replace empty quotes with your direct release URLs.
  // Keep the track IDs and property names unchanged.
  // =========================================================

  const trackLinks = {

    "lost-within": {
      title: "Lost Within",
      image: "assets/music/track1.jpg",
      links: {
        spotify: "",
        amazon: "",
        youtubeMusic: "",
        youtube: ""
      }
    },

    "frosted-silence": {
      title: "Frosted Silence",
      image: "assets/music/track2.jpg",
      links: {
        spotify: "",
        amazon: "",
        youtubeMusic: "",
        youtube: ""
      }
    },

    "spread-out": {
      title: "Spread Out",
      image: "assets/music/track3.jpg",
      links: {
        spotify: "",
        amazon: "",
        youtubeMusic: "",
        youtube: ""
      }
    },

    "soft-void": {
      title: "Soft Void",
      image: "assets/music/track5.jpg",
      links: {
        spotify: "",
        amazon: "",
        youtubeMusic: "",
        youtube: ""
      }
    },

    "vectorized": {
      title: "Vectorized",
      image: "assets/music/track6.jpeg",
      links: {
        spotify: "",
        amazon: "",
        youtubeMusic: "",
        youtube: ""
      }
    }

  };


  // =========================================================
  // CONTACT FORM — EXISTING EMAILJS CONFIGURATION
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

        formStatus.textContent =
          "Your message has been sent successfully!";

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


  // =========================================================
  // SMOOTH IN-PAGE NAVIGATION
  // =========================================================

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


  // =========================================================
  // MUSIC LISTENING MODAL
  // =========================================================

  const modal = document.getElementById("listening-modal");
  const modalTitle = document.getElementById("listening-title");
  const modalImage = document.getElementById("listening-image");

  const closeModalButton =
    modal?.querySelector(".listening-close");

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


  closeModalButton?.addEventListener(
    "click",
    closeListeningModal
  );


  modal?.addEventListener("click", (event) => {

    if (event.target === modal) {
      closeListeningModal();
    }

  });


  document.addEventListener("keydown", (event) => {

    if (
      event.key === "Escape" &&
      modal?.classList.contains("is-open")
    ) {
      closeListeningModal();
    }

  });


  // =========================================================
  // CINEMATIC SCROLL MOTION
  // Physical glide, no fade, no blur.
  // =========================================================

  const motionTargets = document.querySelectorAll(
    ".section-heading, .music-card, .about-content, .social-links, .contact-form"
  );


  motionTargets.forEach((element, index) => {

    element.classList.add("scroll-motion");

    if (element.classList.contains("music-card")) {

      element.style.setProperty(
        "--motion-delay",
        `${(index % 3) * 65}ms`
      );

    }

  });


  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  if (
    reduceMotion ||
    !("IntersectionObserver" in window)
  ) {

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
        threshold: 0.08,
        rootMargin: "0px 0px -35px 0px"
      }
    );


    motionTargets.forEach((element) => {
      motionObserver.observe(element);
    });

  }

});


// =========================================================
// SERVICE WORKER REGISTRATION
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
