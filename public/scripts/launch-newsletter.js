(function () {
  const emailPattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  const successMessage = "You're on the list. We'll send launch and resource updates when they are ready.";
  const invalidMessage = 'Enter a valid email address.';
  const failureMessage = 'Signup failed. Try again, or contact us directly.';

  function getTurnstileToken(form) {
    const field = form.querySelector('input[name="cf-turnstile-response"], textarea[name="cf-turnstile-response"]');
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
      return field.value.trim();
    }
    return '';
  }

  function resetTurnstile(form) {
    const turnstileContainer = form.querySelector('.cf-turnstile');
    if (turnstileContainer instanceof HTMLElement && window.turnstile && typeof window.turnstile.reset === 'function') {
      window.turnstile.reset(turnstileContainer);
    }
  }

  function initLaunchNewsletterForm() {
    const form = document.querySelector('[data-launch-newsletter-form]');
    if (!(form instanceof HTMLFormElement) || form.dataset.newsletterBound === 'true') {
      return;
    }

    const emailInput = form.querySelector('input[name="email"]');
    const honeypot = form.querySelector('input[name="website"]');
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[data-launch-newsletter-status]');

    if (!(emailInput instanceof HTMLInputElement) || !(button instanceof HTMLButtonElement)) {
      return;
    }

    const defaultButtonLabel = button.dataset.defaultLabel || button.textContent || 'Join updates';

    function setStatus(message, state) {
      if (status instanceof HTMLElement) {
        status.textContent = message;
        if (state) {
          status.dataset.state = state;
        } else {
          delete status.dataset.state;
        }
      }
    }

    function setSubmitting(isSubmitting) {
      button.disabled = isSubmitting;
      button.textContent = isSubmitting ? 'Joining...' : defaultButtonLabel;
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (honeypot instanceof HTMLInputElement && honeypot.value.trim()) {
        form.reset();
        setStatus('', '');
        return;
      }

      const email = emailInput.value.trim();
      if (!email || !emailPattern.test(email)) {
        emailInput.setAttribute('aria-invalid', 'true');
        setStatus(invalidMessage, 'error');
        emailInput.focus();
        return;
      }

      emailInput.setAttribute('aria-invalid', 'false');
      setStatus('', '');
      setSubmitting(true);

      const body = { email };
      const turnstileToken = getTurnstileToken(form);
      if (turnstileToken) {
        body['cf-turnstile-response'] = turnstileToken;
      }

      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 8000);

      try {
        const response = await fetch('/api/newsletter', {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(body),
          credentials: 'same-origin',
          signal: controller.signal,
        });

        const result = await response.json().catch(() => null);
        if (!response.ok || result?.success !== true) {
          throw new Error('Signup failed');
        }

        form.reset();
        setStatus(successMessage, 'success');
        button.textContent = 'Joined';
        button.disabled = true;
      } catch {
        resetTurnstile(form);
        setStatus(failureMessage, 'error');
        setSubmitting(false);
      } finally {
        window.clearTimeout(timeout);
      }
    });

    form.dataset.newsletterBound = 'true';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLaunchNewsletterForm, { once: true });
  } else {
    initLaunchNewsletterForm();
  }
})();
