(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');

  if (menuButton && nav) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      nav.classList.remove('is-open');
    };
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('is-open', open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const jsonInput = document.querySelector('#json-input');
  const jsonStatus = document.querySelector('#json-status');
  const initialJson = jsonInput ? jsonInput.value : '';
  const setJsonStatus = (valid, message) => {
    if (!jsonStatus) return;
    jsonStatus.classList.toggle('invalid', !valid);
    jsonStatus.innerHTML = `<span class="status-dot"></span> ${message}`;
  };

  if (jsonInput) {
    const validateJson = () => {
      try {
        JSON.parse(jsonInput.value);
        setJsonStatus(true, 'Valid JSON');
        return true;
      } catch (error) {
        const detail = error instanceof SyntaxError ? error.message.replace(/^JSON\.parse: /, '') : 'Check the syntax';
        setJsonStatus(false, `Invalid JSON · ${detail}`);
        return false;
      }
    };
    jsonInput.addEventListener('input', validateJson);
    document.querySelector('#json-format')?.addEventListener('click', () => {
      try {
        jsonInput.value = JSON.stringify(JSON.parse(jsonInput.value), null, 2);
        setJsonStatus(true, 'JSON formatted');
        jsonInput.focus();
      } catch (error) {
        validateJson();
        jsonInput.focus();
      }
    });
    document.querySelector('#json-reset')?.addEventListener('click', () => {
      jsonInput.value = initialJson;
      validateJson();
      jsonInput.focus();
    });
    jsonInput.addEventListener('keydown', event => {
      if (event.key === 'Tab') {
        event.preventDefault();
        const start = jsonInput.selectionStart;
        const end = jsonInput.selectionEnd;
        jsonInput.setRangeText('  ', start, end, 'end');
        validateJson();
      }
    });
  }

  const screens = [
    { src: 'images/pocket-server/onboarding.png', alt: 'Pocket Server onboarding screen introducing the app', title: 'A friendly first run', description: 'Meet Pocket Server and get a quick introduction to creating endpoints and responses.' },
    { src: 'images/pocket-server/server-running.png', alt: 'Pocket Server running with Wi-Fi enabled and a local server URL', title: 'Server status, at a glance', description: 'The main screen shows the server state, Wi-Fi status, and the local URL to use.' },
    { src: 'images/pocket-server/endpoints.png', alt: 'Searchable list of Pocket Server endpoints', title: 'Keep endpoints together', description: 'Browse and search the endpoints you have created from the app.' }
  ];
  const image = document.querySelector('#showcase-image');
  const title = document.querySelector('#screen-title');
  const description = document.querySelector('#screen-description');
  const screenIndex = document.querySelector('#screen-index');
  const dots = [...document.querySelectorAll('.gallery-dot')];
  let selectedScreen = 0;
  const showScreen = index => {
    selectedScreen = (index + screens.length) % screens.length;
    const screen = screens[selectedScreen];
    if (image) {
      image.classList.add('changing');
      const next = new Image();
      next.onload = () => {
        image.src = screen.src;
        image.alt = screen.alt;
        image.classList.remove('changing');
      };
      next.onerror = () => image.classList.remove('changing');
      next.src = screen.src;
    }
    if (title) title.textContent = screen.title;
    if (description) description.textContent = screen.description;
    if (screenIndex) screenIndex.textContent = String(selectedScreen + 1).padStart(2, '0');
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === selectedScreen;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });
  };
  dots.forEach(dot => dot.addEventListener('click', () => showScreen(Number(dot.dataset.screen))));
  document.querySelector('#gallery-prev')?.addEventListener('click', () => showScreen(selectedScreen - 1));
  document.querySelector('#gallery-next')?.addEventListener('click', () => showScreen(selectedScreen + 1));

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -25px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }
})();
