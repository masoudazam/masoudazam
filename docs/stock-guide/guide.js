// The URL determines the article language. Keep the selection on return to the portfolio.
addEventListener('pageshow', () => {
  try {
    localStorage.setItem('ma-portfolio-lang', document.documentElement.lang);
  } catch {
    // Both editions work without storage.
  }
});
