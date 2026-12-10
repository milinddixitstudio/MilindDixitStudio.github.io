
document.addEventListener("DOMContentLoaded", () => {

  /* TRACK LINKS */

  const trackLinks = {
    "lost-within": {
      title: "Lost Within",
      image: "assets/music/track1.jpg",
      spotify: "https://open.spotify.com/track/70ylMf0FnQD2wuihIowNfb?si=47e6eeacb1c14c02",
      youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_ln6rT8dvNj4z6LuWu3IAXLS580TcciMFA&si=iXSf1awSXEhov6hN&drli=1",
      youtube: "https://youtu.be/ggm0JNSoaVs?si=AhYspRLfSwF-BWje"
    },

    "frosted-silence": {
      title: "Frosted Silence",
      image: "assets/music/track2.jpg",
      spotify: "https://open.spotify.com/track/6xpa6HcoVgl0DnQuV7QpA6?si=4e51dbc4afc843fa",
      youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_lsLg4UtrrSfcpwAO82a5Rw6BC5ifJJ0Hs&si=JbGQJJ-WCUjsXhTI&drli=1",
      youtube: "https://youtu.be/TOUAB79LEjw?si=6zAKtbJrrmj-mfYo"
    },

    "spread-out": {
      title: "Spread Out",
      image: "assets/music/track3.jpg",
      spotify: "https://open.spotify.com/track/0ZLEziLEhIICGF50ClOqoz?si=11cdc40f417d4281",
      amazon: "https://music.amazon.in/tracks/B0GRVDWQM1/?ref=dm_sh_9ikOndbgrpqWlfpVZmCqY82if",
      youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_nyPFKW-ktPm7bh9cDUldkC9-VefK3Qjks&si=KkIbX8Dqb8K_DIF_&drli=1",
      youtube: "https://youtu.be/WUqB6L1w2OQ?si=89q-m0WUWgbg_LTt"
    },

    "soft-void": {
      title: "Soft Void",
      image: "assets/music/track5.jpg",
      spotify: "https://open.spotify.com/track/0ZBIKcqj35Rf3t6l5Z1j6u?si=faf0eebfa60f4ff2",
      youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_lhr7F9Zdk7jq1WuD9XzG4gUPMJ5NWDGcE&si=ggbcj0Yh1R36fSk4&drli=1",
      youtube: "https://youtu.be/6WgGs7n7IJs?si=pf37PMiwjmP_XWxw"
    },

    "vectorized": {
      title: "Vectorized",
      image: "assets/music/track6.jpeg",
      spotify: "https://open.spotify.com/track/17ZDVL4jwrqmd7ZDKoFuwS?si=34c76603e0ea4add",
      amazon: "https://music.amazon.in/tracks/B0HJ64HT5P/?ref=dm_sh_XmVbaj4U3DiaYtxgf2ct6YhoK",
      youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_k9yP3T7GbDtgr081VfajxBbz_rGhmvnow&si=kP_XgHapLoXuMrnC&drli=1",
      youtube: "https://youtu.be/BYDzOSRcre0?si=JdNJVXwk88-RKi0d"
    }
  };


  /* CONTACT FORM */

  const contactForm = document.getElementById("contact-form");
  const sendButton = document.getElementById("send-button");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (typeof emailjs === "undefined") {
        formStatus.textContent = "Email service is currently unavailable. Please try again later.";
        return;
      }

      sendButton.disabled = true;
      sendButton.textContent = "SENDING...";
      formStatus.textContent = "";

      emailjs.sendForm(
        "service_a4b3zu3",
        "template_ioithmv",
        this
      )
      .then(() => {
        formStatus.textContent = "Your message has been sent successfully.";
        contactForm.reset();
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        formStatus.textContent = "Something went wrong. Please try again.";
      })
      .finally(() => {
        sendButton.disabled = false;
        sendButton.textContent = "SEND MESSAGE";
      });
    });
  }


  /* SMOOTH IN-PAGE NAVIGATION */

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href");
      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });


  /* LISTENING MODAL */

  const modal = document.getElementById("listening-modal");
  const modalImage = document.getElementById("listening-image");
  const modalTitle = document.getElementById("listening-title");
  const closeButton = document.querySelector(".listening-close");

  const platformLinks = document.querySelectorAll(
    ".listening-platforms [data-platform]"
  );

  let lastFocusedElement = null;

  function openModal(trackId) {
    const track = trackLinks[trackId];

    if (!track || !modal) return;

    lastFocusedElement = document.activeElement;

    modalTitle.textContent = track.title;
    modalImage.src = track.image;
    modalImage.alt = track.title + " artwork";

    platformLinks.forEach((link) => {
      const platform = link.dataset.platform;
      const url = track[platform];

      if (url) {
        link.href = url;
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

    closeButton.focus();
  }

  function closeModal() {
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
      openModal(card.dataset.track);
    });
  });

  if (closeButton) {
    closeButton.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("is-open")) {
      closeModal();
    }
  });


  /* SERVICE WORKER */

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js")
        .catch((error) => {
          console.error("Service Worker registration failed:", error);
        });
    });
  }

});
