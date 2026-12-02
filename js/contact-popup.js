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
      <p class="cf-contact-intro">Have a question, suggestion or feedback about ClimaFlo? Get in touch with our project team.</p>
      <dl class="cf-contact-details">
        <div><dt>Email</dt><dd><a href="mailto:ClimaFlo@caledonian.ac.uk">ClimaFlo@caledonian.ac.uk</a></dd></div>
      </dl>
      <div class="cf-contact-preview">
        <p class="cf-contact-label">IN YOUR NEWSLETTER</p>
        <ul>
          <li>Country climate and energy briefing</li>
          <li>Global emissions impact rating</li>
          <li>Historical charts and comparisons</li>
          <li>Selected climate news and sources</li>
        </ul>
      </div>
    </section>
    <section class="cf-contact-bottom" aria-labelledby="cf-newsletter-title">
      <p class="cf-contact-label">STAY CONNECTED</p>
      <h2 id="cf-newsletter-title">ClimaFlo newsletter</h2>
      <p class="cf-newsletter-intro">Choose a country to receive a personalised climate briefing, with emissions ratings, charts and news.</p>
      <div class="cf-newsletter-notice" role="status" aria-live="polite" hidden></div>
      <form>
        <div class="cf-newsletter-field">
          <label for="cf-newsletter-email">Email address</label>
          <input id="cf-newsletter-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" maxlength="254" required aria-describedby="cf-newsletter-help">
        </div>
        <div class="cf-newsletter-field">
          <label for="cf-newsletter-country">Country briefing</label>
          <select id="cf-newsletter-country" name="country" required><option value="">Loading countries…</option></select>
        </div>
        <div class="cf-newsletter-options">
          <label class="cf-newsletter-consent">
            <input type="checkbox" name="consent" required>
            <span>I agree to receive this one-off newsletter email.</span>
          </label>
        </div>
        <p id="cf-newsletter-help" class="cf-contact-help">Your email is used only to send this newsletter. We don't save it or sign you up for monthly emails.</p>
        <button type="submit" class="cf-newsletter-submit" disabled>Email my newsletter</button>
        <a class="cf-newsletter-download" aria-disabled="true" download="ClimaFlo-newsletter.pdf">Download PDF instead</a>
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
      status.removeAttribute("data-result");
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
  countries.addEventListener('change', () => { updateDownloadLink(); updateSendButton(); });
  let sending = false;
  let emailReady = false;
  function updateSendButton() {
    sendButton.disabled = sending || !emailReady || !countries.value;
  }
  // Denver Hepburn – check newsletter backend availability.
  async function checkServer() {
    emailReady = false;
    updateSendButton();
    try {
      const response = await fetch('/api/newsletter/status', {
        cache: 'no-store', signal: AbortSignal.timeout(5000)
      });
      if (!response.ok) throw new Error('offline');
      const settings = await response.json();
      emailReady = Boolean(settings.emailReady);
      notice.hidden = emailReady;
      notice.textContent = settings.emailReady
        ? '' : 'Email delivery is currently unavailable. You can still download your PDF.';
    } catch (error) {
      notice.hidden = false;
      notice.textContent = 'The newsletter service is unavailable. Please try again later.';
    } finally {
      updateSendButton();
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
      updateSendButton();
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
    if (sending || !emailReady || !countries.value || !form.reportValidity()) return;
    sending = true;
    updateSendButton();
    status.removeAttribute("data-result");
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
          error: "The newsletter service is unavailable. Please try again later.",
        }));
      if (!response.ok)
        throw new Error(result.error || "Newsletter request failed.");
      email.value = "";
      email.placeholder = "xxxxxx";
      consent.checked = false;
      status.dataset.result = "success";
      status.textContent = result.message;
    } catch (error) {
      status.dataset.result = "error";
      status.textContent =
        error.name === "TimeoutError" ? "The request timed out. Check your inbox before trying again." :
        error.message === "Failed to fetch"
          ? "Could not reach the newsletter service. Please try again later."
          : error.message;
    } finally {
      sending = false;
      updateSendButton();
      sendButton.textContent = "Email my newsletter";
    }
  });
  loadCountries();
})();
