// Local signup demo. Connect a server before enabling newsletter delivery.
(() => {
    const triggers = document.querySelectorAll('[data-contact-popup]');
    if (!triggers.length) return;
    const dialog = document.createElement('dialog');
    dialog.className = 'cf-contact-dialog';
    dialog.setAttribute('aria-labelledby', 'cf-contact-title');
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
                <input id="cf-newsletter-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" maxlength="254" required aria-describedby="cf-newsletter-help">
                <p id="cf-newsletter-help" class="cf-contact-help">Get Our Newsletter. Newsletter delivery is not connected yet.</p>
                <button type="submit" class="cf-newsletter-submit">Get Our Newsletter</button>
                <p class="cf-newsletter-status" role="status" aria-live="polite"></p>
            </form>
        </section>`;
    document.body.appendChild(dialog);
    const form = dialog.querySelector('form');
    const email = dialog.querySelector('input');
    const status = dialog.querySelector('.cf-newsletter-status');
    let opener;
    triggers.forEach(trigger => trigger.addEventListener('click', event => {
        event.preventDefault();
        opener = trigger;
        status.textContent = '';
        dialog.showModal();
        document.body.classList.add('cf-contact-open');
    }));
    dialog.querySelector('.cf-contact-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        const bounds = dialog.getBoundingClientRect();
        if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
    });
    dialog.addEventListener('close', () => {
        document.body.classList.remove('cf-contact-open');
        opener?.focus();
    });
    form.addEventListener('submit', event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        try {
            localStorage.setItem('climaflo-newsletter-demo-email', email.value.trim());
            status.textContent = 'Demo signup saved in this browser. No email has been sent.';
            form.reset();
        } catch (error) {
            status.textContent = 'This browser could not save your demo signup. Please try again with browser storage enabled.';
        }
    });
})();
