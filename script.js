document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const modal = document.getElementById("successModal");
  const closeBtn = document.getElementById("closeModal");

  if (!form || !modal) return; // safety: stop if elements are missing

  // Submit handler
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const message = document.getElementById("message")?.value.trim() || "";

    if (!name || !email || !message) {
      alert("Please complete all fields before submitting.");
      return;
    }

    // Show modal
    modal.style.display = "flex";

    // Flash animation
    const modalContent = modal.querySelector(".modal-content");
    if (modalContent) {
      modalContent.classList.add("flash");
      modalContent.addEventListener(
        "animationend",
        () => modalContent.classList.remove("flash"),
        { once: true }
      );
    }

    form.reset();
  });

  // Close modal via button
  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      modal.style.display = "none";
    });
  }

  // Close modal when clicking outside content
  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});
