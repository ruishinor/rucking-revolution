(function () {
  function initTabSwitcher() {
    const nav = document.getElementById('settings-nav');
    if (!nav) return;
    const buttons = nav.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');

    function activateTab(targetId) {
      buttons.forEach((btn) => {
        const isMatch = btn.dataset.target === targetId;
        btn.setAttribute('aria-selected', String(isMatch));
        if (isMatch) {
          btn.classList.remove('text-muted-foreground');
          btn.classList.add('bg-muted-50');
        } else {
          btn.classList.add('text-muted-foreground');
          btn.classList.remove('bg-muted-50');
        }
      });

      panels.forEach((panel) => {
        if (panel.id === targetId) {
          panel.classList.remove('hidden');
        } else {
          panel.classList.add('hidden');
        }
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activateTab(btn.dataset.target);
        // Sync URL parameter silently
        const tabName = btn.dataset.target.replace('-tab', '');
        const newUrl = new URL(window.location.href);
        newUrl.searchParams.set('tab', tabName);
        window.history.replaceState(null, '', newUrl.toString());
      });
    });

    // Initialize from URL parameter
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    if (tabParam && document.getElementById(tabParam + '-tab')) {
      activateTab(tabParam + '-tab');
    } else if (window.location.hash) {
      // If hash exists, try to route
      const hash = window.location.hash;
      if (hash.includes('article-17') || hash.includes('article-20')) {
        activateTab('privacy-tab');
        setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTabSwitcher);
  } else {
    initTabSwitcher();
  }
})();
