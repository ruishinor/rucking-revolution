document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }

  if (target.closest('[data-print-trigger]')) {
    event.preventDefault();
    window.print();
  }
});
