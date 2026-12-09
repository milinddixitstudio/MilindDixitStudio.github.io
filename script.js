
document.addEventListener("DOMContentLoaded", () => {

  // CONTACT FORM ELEMENTS
  const contactForm = document.getElementById("contact-form");
  const sendButton = document.getElementById("send-button");
  const formStatus = document.getElementById("form-status");


  // EMAILJS CONTACT FORM
  if (contactForm && sendButton && formStatus) {

    contactForm.addEventListener("submit", async (event) => {

      event.preventDefault();

      // Check EmailJS availability
      if (typeof emailjs === "undefined") {
        formStatus.textContent =
          "EmailJS could not load. Please refresh and try again.";

        console.error("EmailJS library is unavailable.");
        return;
      }

      // Button loading state
      sendButton.disabled = true;
      sendButton.textContent = "SENDING...";
      formStatus.textContent = "Sending your message...";

      try {

        // Send email using existing EmailJS configuration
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

        // Detailed error information for debugging
        console.error("EMAILJS ERROR DETAILS:", error);

        const errorMessage =
          error?.text ||
          error?.message ||
          (typeof error === "string" ? error : "Unknown error");

        formStatus.textContent =
          "EmailJS Error: " + errorMessage;

      } finally {

        // Restore button
        sendButton.disabled = false;
        sendButton.textContent = "SEND MESSAGE";

      }

    });

  }


  // SMOOTH NAVIGATION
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


// SERVICE WORKER REGISTRATION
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
