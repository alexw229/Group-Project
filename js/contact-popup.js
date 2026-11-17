// Contact form and newsletter request. Addresses are stored only by the backend.
(() => {
  const triggers = document.querySelectorAll("[data-contact-popup]");
  if (!triggers.length) return;
  const dialog = document.createElement("dialog");
  dialog.className = "cf-contact-dialog";
  dialog.setAttribute("aria-labelledby", "cf-contact-title");
  dialog.innerHTML = `
        <button type="button" class="cf-contact-close" aria-label="Close contact form" autofocus>×</button>
        <section class="cf-contact-top">
            <img src="../assets/logos/climaflo-footer.png" alt="ClimaFlo" class="cf-contact-logo">
            <p class="cf-contact-label">GET IN TOUCH</p>
            <h2 id="cf-contact-title">Contact us</h2>
            <p>Have a question about ClimaFlo? Get in touch with our team.</p>
            <dl class="cf-contact-details">
                <div><dt>Email</dt><dd><a href="mailto:ClimaFlo@caledonian.ac.uk">ClimaFlo@caledonian.ac.uk</a></dd></div>
                <div><dt>Phone</dt><dd><a href="tel:0123456789">0123456789</a></dd></div>
            </dl>
        </section>
        <section class="cf-contact-bottom" aria-labelledby="cf-newsletter-title">
            <p class="cf-contact-label">STAY CONNECTED</p>
            <h2 id="cf-newsletter-title">ClimaFlo newsletter</h2>
            <p>Country insights and climate stories, brought together.</p>
            <form>
                <label for="cf-newsletter-email">Your email address</label>
                <input id="cf-newsletter-email" name="email" type="email" autocomplete="off" placeholder="you@example.com" maxlength="254" required aria-describedby="cf-newsletter-help">
                <p id="cf-newsletter-help" class="cf-contact-help">Your address is encrypted when saved on the server. After sending, the confirmation shows xxxxxx. Choose monthly below to receive a previous-month roundup on the 1st at 09:00 UK time. Confirm your email to activate it; unsubscribe from any monthly email.</p>
                <label for="cf-newsletter-country">Country for your newsletter</label>
                <select id="cf-newsletter-country" name="country" required><option value="">Loading countries…</option></select>
                <label class="cf-newsletter-consent"><input type="checkbox" name="monthly"> Send me the monthly newsletter (email confirmation required).</label>
                <label class="cf-newsletter-consent"><input type="checkbox" name="consent" required> I agree to encrypted storage of my email and the newsletter option selected above.</label>
                <button type="submit" class="cf-newsletter-submit">Email my newsletter</button>
                <a class="cf-newsletter-preview" href="/api/newsletter/pdf?country=gb" download>Download a sample PDF</a>
                <p class="cf-newsletter-status" role="status" aria-live="polite"></p>
            </form>
        </section>`;
  document.body.appendChild(dialog);
  const form = dialog.querySelector("form");
  const email = dialog.querySelector("input");
  const status = dialog.querySelector(".cf-newsletter-status");
  let opener;
  triggers.forEach((trigger) =>
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      opener = trigger;
      status.textContent = "";
      if (!dialog.open) dialog.showModal();
      checkServer();
      document.body.classList.add("cf-contact-open");
    }),
  );
  dialog
    .querySelector(".cf-contact-close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    if (
      event.target === dialog &&
      (event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom)
    )
      dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("cf-contact-open");
    opener?.focus();
  });
  const countries = dialog.querySelector("select");
  const sendButton = dialog.querySelector(".cf-newsletter-submit");
  const preview = dialog.querySelector(".cf-newsletter-preview");
  const consent = dialog.querySelector('[name="consent"]');
  const monthlyChoice = dialog.querySelector('[name="monthly"]');
  let sending = false;
  let serverAvailable = false;
  async function checkServer() {
    try {
      const response = await fetch('/api/newsletter/status', {signal: AbortSignal.timeout(5000)});
      if (!response.ok) throw new Error('offline');
      const settings = await response.json();
      serverAvailable = settings.pdfReady === true;
      if (!settings.monthlyReady) { monthlyChoice.checked = false; monthlyChoice.disabled = true; } else { monthlyChoice.disabled = false; }
      if (!sending && !settings.emailReady) status.textContent = 'PDF downloads are ready. Email delivery is not connected yet.';
    } catch (error) {
      serverAvailable = false;
      if (!sending) status.textContent = 'Start the project with npm start and open http://localhost:3000 to use the newsletter.';
    }
  }
  // Remove the old demo's plaintext value when upgrading this form.
  try {
    localStorage.removeItem("climaflo-newsletter-demo-email");
  } catch (error) {
    /* Storage may be blocked. */
  }
  async function loadCountries() {
    try {
      const list = await getCountryList();
      countries.replaceChildren(
        ...list.map((country) => {
          const option = document.createElement("option");
          option.value = country.countryCode;
          option.textContent = country.countryName;
          return option;
        }),
      );
      const selected = new URLSearchParams(location.search)
        .get("code")
        ?.toLowerCase();
      countries.value = list.find(c => c.countryCode === selected)?.countryCode
        || list.find(c => c.countryCode === 'gb')?.countryCode || list[0]?.countryCode || '';
      updatePreview();
    } catch (error) {
      countries.replaceChildren(new Option("Countries unavailable", ""));
      sendButton.disabled = true;
      status.textContent =
        "Country data could not load. Reload the page to try again.";
    }
  }
  function updatePreview() {
    preview.href =
      "/api/newsletter/pdf?country=" + encodeURIComponent(countries.value);
  }
  countries.addEventListener("change", updatePreview);
  preview.addEventListener("click", async (event) => {
    event.preventDefault();
    if (!serverAvailable) await checkServer();
    if (!countries.value || !serverAvailable) {
      event.preventDefault();
      status.textContent =
        "Start the project with npm start, then open http://localhost:3000 to generate the PDF.";
      return;
    }
    try {
      status.textContent = 'Creating your PDF…';
      const response = await fetch(preview.href, {signal: AbortSignal.timeout(30000)});
      if (!response.ok) throw new Error('The PDF could not be created. Please try again.');
      if (!response.headers.get('content-type')?.includes('application/pdf')) throw new Error('The newsletter server returned an unexpected response.');
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement('a');
      link.href = url; link.download = 'ClimaFlo-newsletter.pdf';
      document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      status.textContent = 'Your PDF download is ready.';
    } catch (error) { status.textContent = error.message; }
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    sending = true;
    sendButton.disabled = true;
    sendButton.textContent = "Creating and sending…";
    status.textContent = "Please wait while your newsletter is prepared.";
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        signal: AbortSignal.timeout(45000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.value.trim(),
          country: countries.value,
          consent: consent.checked,
          monthly: monthlyChoice.checked,
        }),
      });
      const result = await response
        .json()
        .catch(() => ({
          error: "Open the project using npm start at http://localhost:3000.",
        }));
      if (!response.ok)
        throw new Error(result.error || "Newsletter request failed.");
      email.value = "";
      email.placeholder = "xxxxxx";
      consent.checked = false;
      status.textContent = result.message;
    } catch (error) {
      status.textContent =
        error.name === "TimeoutError" ? "The request timed out. Check your inbox before trying again." :
        error.message === "Failed to fetch"
          ? "Could not reach the newsletter server. Start it with npm start and try again."
          : error.message;
    } finally {
      sending = false;
      sendButton.disabled = false;
      sendButton.textContent = "Email my newsletter";
    }
  });
  loadCountries();
  checkServer();
})();
