const copyButton = document.getElementById("copy-citation");
copyButton.addEventListener("click", async () => {
  const code = document.querySelector("#bibtex-code code");
  const label = copyButton.querySelector(".copy-text");
  try {
    await navigator.clipboard.writeText(code.textContent);
    label.textContent = "Copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    label.textContent = "Citation selected";
  }
  setTimeout(() => { label.textContent = "Copy"; }, 2000);
});
