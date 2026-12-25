document.getElementById("reveal-email").addEventListener("click", function () {
  const address = atob("bGt4b2xwQGdtYWlsLmNvbQ==");
  const link = document.createElement("a");
  link.href = "mailto:" + address;
  link.textContent = address;
  this.replaceWith(link);
  link.focus();

  if (!navigator.clipboard) return;
  const copy = document.createElement("button");
  copy.type = "button";
  copy.textContent = "Copy";
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(address);
      copy.textContent = "Copied!";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(link);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      copy.textContent = "Copy manually";
    }
  });
  link.after(" ", copy);
});
