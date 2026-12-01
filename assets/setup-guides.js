document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.copy);
    const card = button.closest(".code-card");
    const status = card?.nextElementSibling;
    if (!target || !status?.classList.contains("copy-status")) {
      console.error("Setup guide copy control is missing its command text or status element.");
      return;
    }

    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      status.textContent = "Copied to clipboard.";
    } catch (error) {
      status.textContent = "Clipboard access is unavailable here. Select and copy the command manually.";
    }
  });
});
