
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");
  const sendButton = document.getElementById("send-button");
  const formStatus = document.getElementById("form-status");

  // CONTACT FORM — EMAILJS
  if (contactForm && sendButton && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (typeof emailjs === "undefined") {
        formStatus.textContent =
          "The contact service is currently unavailable. Please try again later.";
        return;
      }

      sendButton.disabled = true;
      sendButton.textContent = "SENDING...";
      formStatus.textContent = "";

      try {
        await emailjs.sendForm(
          "service_a4b3zu3",
          "template_ioithmv",
          contactForm
        );

        formStatus.textContent =
          "Your message has been sent successfully.";

        contactForm.reset();

      } catch (error) {
        console.error("Email sending failed:", error);

        formStatus.textContent =
          "Unable to send your message. Please try again later.";

      } finally {
        sendButton.disabled = false;
        sendButton.textContent = "SEND MESSAGE";
      }
    });
  }
});
// REGISTER SERVICE WORKER
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch((error) => {
        console.error("Service worker registration failed:", error);
      });
  });
}
