const copyButtons = document.querySelectorAll(".kit-copy-button");

const copyText = async (text) => {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (error) {
      console.warn("Clipboard API unavailable; trying the compatibility copy method.", error);
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();

  if (!copied) {
    throw new Error("The browser did not allow copying this text.");
  }
};

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const targetId = button.getAttribute("data-copy-target");
    const bio = targetId ? document.getElementById(targetId) : null;
    const status = button.nextElementSibling;

    if (!(bio instanceof HTMLElement) || !(status instanceof HTMLElement)) {
      console.error("Speaker bio copy control is missing its bio or status element.");
      return;
    }

    try {
      await copyText(bio.textContent.trim());
      button.textContent = "Copied!";
      status.textContent = "Bio copied to your clipboard.";
      window.setTimeout(() => {
        button.textContent = "Copy Bio";
        status.textContent = "";
      }, 2000);
    } catch (error) {
      status.textContent = "Copy failed. Please select and copy the bio text.";
      console.error("Could not copy speaker bio to clipboard.", error);
    }
  });
});
