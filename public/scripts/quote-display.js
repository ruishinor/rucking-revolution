function setRandomQuote() {
  const quoteDisplay = document.querySelector('.quote-display');
  if (!(quoteDisplay instanceof HTMLElement)) {
    return;
  }

  try {
    const quotes = JSON.parse(quoteDisplay.dataset.quotes || '[]');
    if (!Array.isArray(quotes) || quotes.length === 0) {
      return;
    }

    const currentText = document.getElementById('quote-text')?.textContent;
    let randomIndex = 0;
    let attempts = 0;

    do {
      randomIndex = Math.floor(Math.random() * quotes.length);
      attempts += 1;
    } while (quotes[randomIndex]?.text === currentText && attempts < 10 && quotes.length > 1);

    const selectedQuote = quotes[randomIndex];
    const quoteText = document.getElementById('quote-text');
    const quoteSource = document.getElementById('quote-source');

    if (quoteText) {
      quoteText.textContent = selectedQuote.text;
    }
    if (quoteSource) {
      quoteSource.textContent = `- ${selectedQuote.source}`;
    }
  } catch (error) {
    console.debug('Quote randomization failed:', error);
  }
}

document.addEventListener('astro:page-load', setRandomQuote);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setRandomQuote, { once: true });
} else {
  setRandomQuote();
}
