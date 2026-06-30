function setShareStatus(container, message) {
  const status = container.querySelector('[data-share-status]');
  if (status instanceof HTMLElement) {
    status.textContent = message;
  }
}

function attachShareButtons(root = document) {
  root.querySelectorAll('.rr-share-buttons').forEach((container) => {
    if (!(container instanceof HTMLElement) || container.dataset.shareAttached === 'true') {
      return;
    }

    const button = container.querySelector('button');
    if (!(button instanceof HTMLButtonElement)) {
      return;
    }

    button.addEventListener('click', async () => {
      const url = container.dataset.url || '';
      const title = container.dataset.title || '';
      const text = container.dataset.text || '';

      if (navigator.share) {
        try {
          await navigator.share({ title, text, url });
          setShareStatus(container, 'Share sheet opened.');
        } catch {
          setShareStatus(container, 'Share was canceled.');
        }
        return;
      }

      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(url);
          setShareStatus(container, 'Link copied to clipboard.');
          return;
        } catch {
          // Fall through to text selection fallback below.
        }
      }

      setShareStatus(container, `Copy this link manually: ${url}`);
    });

    container.dataset.shareAttached = 'true';
  });
}

function initShareButtons() {
  attachShareButtons();
}

document.addEventListener('astro:page-load', initShareButtons);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initShareButtons, { once: true });
} else {
  initShareButtons();
}
