// Denver Hepburn – contact popup and one-off newsletter form.
// Contact form: one-off newsletter email or optional PDF download.
(() => {
  const triggers = document.querySelectorAll("[data-contact-popup]");
  if (!triggers.length) return;
  const dialog = document.createElement("dialog");
  dialog.className = "cf-contact-dialog";
  dialog.setAttribute("aria-labelledby", "cf-contact-title");
  dialog.innerHTML = `
    <button type="button" class="cf-contact-close" aria-label="Close contact and newsletter">&times;</button>
    <section class="cf-contact-top" aria-labelledby="cf-contact-title">
      <img src="../assets/logos/climaflo-footer.png" alt="ClimaFlo" class="cf-contact-logo">
      <p class="cf-contact-label">GET IN TOUCH</p>
      <h2 id="cf-contact-title">Contact us</h2>
      <p class="cf-contact-intro">Questions about ClimaFlo? You can reach our team here.</p>
      <dl class="cf-contact-details">
        <div><dt>Email</dt><dd><a href="mailto:ClimaFlo@caledonian.ac.uk">ClimaFlo@caledonian.ac.uk</a></dd></div>
        <div><dt>Phone</dt><dd>Not provided</dd></div>
      </dl>
    </section>
    <section class="cf-contact-bottom" aria-labelledby="cf-newsletter-title">
      <p class="cf-contact-label">STAY CONNECTED</p>
      <h2 id="cf-newsletter-title">ClimaFlo newsletter</h2>
      <p class="cf-newsletter-intro">Get climate news and country updates emailed to you as a PDF.</p>
      <div class="cf-newsletter-notice" role="status" aria-live="polite" hidden></div>
      <form>
        <div class="cf-newsletter-field">
          <label for="cf-newsletter-email">Email address</label>
          <input id="cf-newsletter-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" maxlength="254" required aria-describedby="cf-newsletter-help">
        </div>
        <div class="cf-newsletter-field">
          <label for="cf-newsletter-country">Choose a country</label>
          <select id="cf-newsletter-country" name="country" required><option value="">Loading countries…</option></select>
        </div>
        <div class="cf-newsletter-options">
          <label class="cf-newsletter-consent">
            <input type="checkbox" name="consent" required>
            <span>I agree to receive this one-off newsletter email.</span>
          </label>
        </div>
        <p id="cf-newsletter-help" class="cf-contact-help">Your email is used only to send this newsletter. We don't save it or sign you up for monthly emails.</p>
        <button type="submit" class="cf-newsletter-submit">Email my newsletter</button>
        <a class="cf-newsletter-download" href="/api/newsletter/pdf?country=gb" download="ClimaFlo-newsletter.pdf">Download PDF instead</a>
        <p class="cf-contact-help cf-download-help">You can download the PDF without entering an email address.</p>
        <p class="cf-newsletter-status" role="status" aria-live="polite"></p>
      </form>
    </section>`;
  document.body.appendChild(dialog);
  const form = dialog.querySelector("form");
  const email = dialog.querySelector("input");
  const status = dialog.querySelector(".cf-newsletter-status");
  const notice = dialog.querySelector(".cf-newsletter-notice");
  let opener;
  triggers.forEach((trigger) =>
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      opener = trigger;
      status.textContent = "";
      notice.hidden = false;
      notice.textContent = "Checking email service…";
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
  const consent = dialog.querySelector('[name="consent"]');
  const downloadLink = dialog.querySelector('.cf-newsletter-download');
  // Denver Hepburn – country-specific PDF download.
  function updateDownloadLink() {
    const code = countries.value;
    if (!code) {
      downloadLink.removeAttribute('href');
      downloadLink.setAttribute('aria-disabled', 'true');
    } else {
      downloadLink.href = '/api/newsletter/pdf?country=' + encodeURIComponent(code);
      downloadLink.removeAttribute('aria-disabled');
    }
  }
  countries.addEventListener('change', updateDownloadLink);
  let sending = false;
  // Denver Hepburn – check newsletter backend availability.
  async function checkServer() {
    try {
      const response = await fetch('/api/newsletter/status', {
        cache: 'no-store', signal: AbortSignal.timeout(5000)
      });
      if (!response.ok) throw new Error('offline');
      const settings = await response.json();
      notice.hidden = Boolean(settings.emailReady);
      notice.textContent = settings.emailReady
        ? '' : 'Email is not connected. Check the ClimaFlo terminal.';
    } catch (error) {
      notice.hidden = false;
      notice.textContent = 'Could not check the email service. Start ClimaFlo with npm start and try again.';
    }
  }
  // Remove the old demo's plaintext value when upgrading this form.
  try {
    localStorage.removeItem("climaflo-newsletter-demo-email");
  } catch (error) {
    /* Storage may be blocked. */
  }
  // Denver Hepburn – populate the newsletter country selector.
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
      updateDownloadLink();
    } catch (error) {
      countries.replaceChildren(new Option("Countries unavailable", ""));
      updateDownloadLink();
      sendButton.disabled = true;
      status.textContent =
        "Country data could not load. Reload the page to try again.";
    }
  }
  // Denver Hepburn – validate and submit newsletter requests.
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
        signal: AbortSignal.timeout(90000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.value.trim(),
          country: countries.value,
          consent: consent.checked,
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
})();
