const languageLinks = [...document.querySelectorAll('[data-language]')];
const squareLinks = document.querySelectorAll('[data-square]');
const pageUrl = new URL(location.href);
const squareYear = pageUrl.searchParams.get('anno') ?? '';
const squareFragment = /^-?\d{1,5}$/.test(squareYear) ? '#' + squareYear : '';
const languageKey = 'cervesina-language';
const languages = ['it', 'en'];

function storedLanguage() {
  try { return localStorage.getItem(languageKey); }
  catch { return null; }
}

function syncLanguageLinks() {
  const search = new URLSearchParams(location.search);
  for (const link of languageLinks) {
    search.set('lang', link.dataset.language);
    link.href = '?' + search + location.hash;
  }
}

function applyLanguage(language) {
  document.documentElement.lang = language;
  document.title = language === 'en'
    ? 'San Gaudenzio · Cervesina Atlas'
    : 'San Gaudenzio · Atlante di Cervesina';
  document.querySelector('meta[name="description"]').content = language === 'en'
    ? 'San Gaudenzio and Cervesina through the centuries. The hamlet, parish, castle and Staffora landscape.'
    : 'San Gaudenzio e Cervesina attraverso i secoli. Il borgo, la pieve, il castello e il paesaggio della Staffora.';
  for (const link of languageLinks) {
    if (link.dataset.language === language) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  for (const link of squareLinks) link.href = 'index.html?lang=' + language + squareFragment;
  syncLanguageLinks();
}

const requestedLanguage = pageUrl.searchParams.get('lang');
const savedLanguage = storedLanguage();
const browserLanguage = navigator.language.toLowerCase().startsWith('en') ? 'en' : 'it';
applyLanguage(languages.includes(requestedLanguage) ? requestedLanguage
  : languages.includes(savedLanguage) ? savedLanguage : browserLanguage);

for (const link of languageLinks) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const language = link.dataset.language;
    try { localStorage.setItem(languageKey, language); } catch {}
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    history.replaceState(null, '', url);
    applyLanguage(language);
  });
}
window.addEventListener('hashchange', syncLanguageLinks);

const map = document.getElementById('map-drawing').getContext('2d');
if (map) {
  const river = new Path2D('M155 490 C 149 417 277 408 280 339 C 282 291 374 273 354 225 C 332 171 311 137 357 90 C 380 66 392 27 389 -10');
  const fields = new Path2D('M22 104 L153 55 L221 117 L90 165 Z M38 184 L259 111 M35 203 L254 129 M23 224 L242 151 M53 234 L222 179 M411 303 L590 350 L560 438 L373 388 Z M412 329 L581 375 M402 349 L575 397 M387 368 L567 417 M488 19 L643 43 L622 99 L469 77 Z M473 56 L630 81 M502 323 L547 445 M111 269 L71 355 L28 335 M612 237 L680 255 M606 257 L680 277');
  const connection = new Path2D('M302 345 Q 380 338 408 273 T 482 154');
  map.strokeStyle = '#b7bcaa';
  map.lineWidth = 2;
  map.stroke(fields);
  map.strokeStyle = '#8c9585';
  map.lineWidth = 15;
  map.stroke(river);
  map.strokeStyle = '#f3eee1';
  map.lineWidth = 10;
  map.stroke(river);
  map.strokeStyle = '#71846a';
  map.lineWidth = 2;
  map.setLineDash([6, 8]);
  map.stroke(river);
  map.strokeStyle = '#263d30';
  map.lineWidth = 2.5;
  map.stroke(connection);
}
