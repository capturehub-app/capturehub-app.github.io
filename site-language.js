{
  const requested = new URLSearchParams(location.search).get('lang');
  const language = requested === 'it' || requested === 'en'
    ? requested
    : (/^it(?:-|$)/i.test(navigator.language || '') ? 'it' : 'en');
  document.documentElement.lang = language;
  window.rementaText = (italian, english) => language === 'it' ? italian : english;

  if (language === 'en') {
    document.addEventListener('DOMContentLoaded', () => {
      for (const element of document.querySelectorAll('[data-en]')) {
        element.textContent = element.dataset.en;
      }
      for (const attribute of ['alt', 'aria-label', 'content']) {
        for (const element of document.querySelectorAll(`[data-en-${attribute}]`)) {
          element.setAttribute(attribute, element.getAttribute(`data-en-${attribute}`));
        }
      }
    }, { once: true });
  }
}
