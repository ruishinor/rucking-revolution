function initHomepageNewsletterSignup() {
  const form = document.getElementById('homepage-newsletter-form');
  const status = document.getElementById('homepage-newsletter-status');

  if (!(form instanceof HTMLFormElement) || form.dataset.newsletterBound === 'true') {
    return;
  }

  function setStatus(message) {
    if (status instanceof HTMLElement) {
      status.textContent = message;
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const honeypot = form.querySelector('input[name="website"]');
    if (honeypot && honeypot.value) {
      form.reset();
      return;
    }

    const emailInput = form.querySelector('input[name="email"]');
    if (!(emailInput instanceof HTMLInputElement) || !emailInput.value) {
      setStatus('Enter an email address.');
      return;
    }

    const emailPattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    if (!emailPattern.test(emailInput.value)) {
      setStatus('Enter a valid email address.');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn instanceof HTMLButtonElement) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Subscribing...';
    }

    const data = { email: emailInput.value.trim() };
    const turnstileInput = form.querySelector('input[name="cf-turnstile-response"], textarea[name="cf-turnstile-response"]');
    if (
      (turnstileInput instanceof HTMLInputElement || turnstileInput instanceof HTMLTextAreaElement) &&
      turnstileInput.value.trim()
    ) {
      data['cf-turnstile-response'] = turnstileInput.value.trim();
    }

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Subscription failed');
      }

      form.reset();
      setStatus('You are subscribed. Welcome to the movement.');
      if (submitBtn instanceof HTMLButtonElement) {
        submitBtn.textContent = 'Subscribed!';
        setTimeout(() => {
          submitBtn.textContent = 'SUBSCRIBE';
          submitBtn.disabled = false;
        }, 3000);
      }
    } catch {
      setStatus('Subscription failed. Please try again.');
      if (submitBtn instanceof HTMLButtonElement) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'SUBSCRIBE';
      }
    }
  });

  form.dataset.newsletterBound = 'true';
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHomepageNewsletterSignup, { once: true });
} else {
  initHomepageNewsletterSignup();
}
