const form = document.querySelector("#shorten-form");
const input = document.querySelector("#url");
const message = document.querySelector("#message");
const result = document.querySelector("#result");
const shortUrl = document.querySelector("#short-url");
const copy = document.querySelector("#copy");
const submit = form.querySelector("button[type=submit]");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "";
  result.hidden = true;
  let url;
  try {
    url = new URL(input.value.trim());
    if (!["http:", "https:"].includes(url.protocol)) throw new Error();
  } catch {
    message.textContent = "Enter a valid link starting with http:// or https://.";
    input.focus();
    return;
  }

  submit.disabled = true;
  submit.textContent = "Shortening...";
  try {
    const response = await fetch("/api/short", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ origUrl: input.value.trim() }),
    });
    if (!response.ok) throw new Error();
    const data = await response.json();
    shortUrl.textContent = data.shortUrl;
    shortUrl.href = data.shortUrl;
    copy.textContent = "Copy";
    result.hidden = false;
  } catch {
    message.textContent = "Could not shorten the link. Please try again.";
  } finally {
    submit.disabled = false;
    submit.textContent = "Shorten link";
  }
});

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(shortUrl.textContent);
    copy.textContent = "Copied";
  } catch {
    message.textContent = "Could not copy the link. Please copy it manually.";
  }
});
