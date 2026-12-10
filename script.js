
document.addEventListener("DOMContentLoaded", () => {

  /* =================================
     MUSIC RELEASE INFORMATION
  ================================= */

  const tracks = {
    "lost-within": {
      title: "Lost Within",
      artwork: "assets/music/track1.jpg",
      links: {
        spotify: "",
        amazon: "",
        youtubeMusic: "",
        youtube: ""
      }
    },

    "frosted-silence": {
      title: "Frosted Silence",
      artwork: "assets/music/track2.jpg",
      links: {
        spotify: "",
        amazon: "",
        youtubeMusic: "",
        youtube: ""
      }
    },

    "spread-out": {
      title: "Spread Out",
      artwork: "assets/music/track3.jpg",
      links: {
        spotify: "",
        amazon: "",
        youtubeMusic: "",
        youtube: ""
      }
    },

    "soft-void": {
      title: "Soft Void",
      artwork: "assets/music/track5.jpg",
      links: {
        spotify: "",
        amazon: "",
        youtubeMusic: "",
        youtube: ""
      }
    },

    "vectorized": {
      title: "Vectorized",
      artwork: "assets/music/track6.jpeg",
      links: {
        spotify: "",
        amazon: "",
        youtubeMusic: "",
        youtube: ""
      }
    }
  };


  /* =================================
     MUSIC LISTENING MODAL
  ================================= */

  const modal = document.getElementById("listening-modal");
  const modalTitle = document.getElementById("listening-title");
  const modalImage = document.getElementById("listening-image");
  const closeButton = document.querySelector(".listening-close");

  const musicCards = document.querySelectorAll(".music-card");

  let previousFocus = null;


  function openListeningModal(trackKey) {

    if (!modal || !modalTitle || !modalImage) return;

    const track = tracks[trackKey];

    if (!track) return;

    previousFocus = document.activeElement;

    modalTitle.textContent = track.title;

    modalImage.src = track.artwork;
    modalImage.alt = track.title + " artwork";

    /* Update each listening platform */

    const platformLinks = modal.querySelectorAll(
      ".listening-platforms a[data-platform]"
    );

    platformLinks.forEach((link) => {

      const platform = link.dataset.platform;
      const url = track.links[platform];

      if (url) {

        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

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


    /* Display modal */

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    if (closeButton) {
      closeButton.focus();
    }

  }


  function closeListeningModal() {

    if (!modal || !modal.classList.contains("is-open")) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

    if (previousFocus) {
      previousFocus.focus();
    }

  }


  /* Open the correct track */

  musicCards.forEach((card, index) => {

    const trackKey = card.dataset.track;

    card.addEventListener("click", () => {

      if (trackKey) {
        openListeningModal(trackKey);
      } else {
        console.warn(
          "This music card needs a data-track attribute:",
          index
        );
      }

    });

  });


  /* Close button */

  if (closeButton) {
    closeButton.addEventListener("click", closeListeningModal);
  }


  /* Close when clicking outside the dialog */

  if (modal) {

    modal.addEventListener("click", (event) => {

      if (event.target === modal) {
        closeListeningModal();
      }

    });

  }


  /* Close with Escape key */

  document.addEventListener("keydown", (event) => {

    if (
      event.key === "Escape" &&
      modal &&
      modal.classList.contains("is-open")
    ) {
      closeListeningModal();
    }

  });


  /* Prevent unavailable platform links from navigating */

  if (modal) {

    modal.querySelectorAll(
      ".listening-platforms a"
    ).forEach((link) => {

      link.addEventListener("click", (event) => {

        if (
          link.classList.contains("is-unavailable") ||
          !link.hasAttribute("href")
        ) {
          event.preventDefault();
        }

      });

    });

  }


  /* =================================
     EMAILJS CONTACT FORM
  ================================= */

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

        console.error("EmailJS error:", error);

        const errorMessage =
          error?.text ||
          error?.message ||
          "Please try again later.";

        formStatus.textContent =
          "Message could not be sent: " + errorMessage;

      } finally {

        sendButton.disabled = false;
        sendButton.textContent = "SEND MESSAGE";

      }

    });

  }


  /* =================================
     SMOOTH NAVIGATION
  ================================= */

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

});


/* =================================
   SERVICE WORKER REGISTRATION
================================= */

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
