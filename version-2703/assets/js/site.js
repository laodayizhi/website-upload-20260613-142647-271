(function () {
  const menuButton = document.querySelector('[data-menu-button]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', function () {
      mobileMenu.classList.toggle('is-open');
    });
  }

  const slides = Array.from(document.querySelectorAll('[data-hero-slide]'));
  const dots = Array.from(document.querySelectorAll('[data-hero-dot]'));
  const prevButton = document.querySelector('[data-hero-prev]');
  const nextButton = document.querySelector('[data-hero-next]');
  let activeSlide = 0;
  let heroTimer = null;

  function showSlide(index) {
    if (!slides.length) {
      return;
    }

    activeSlide = (index + slides.length) % slides.length;
    slides.forEach(function (slide, slideIndex) {
      slide.classList.toggle('is-active', slideIndex === activeSlide);
    });
    dots.forEach(function (dot, dotIndex) {
      dot.classList.toggle('is-active', dotIndex === activeSlide);
    });
  }

  function restartHeroTimer() {
    if (!slides.length) {
      return;
    }

    if (heroTimer) {
      window.clearInterval(heroTimer);
    }

    heroTimer = window.setInterval(function () {
      showSlide(activeSlide + 1);
    }, 5200);
  }

  if (slides.length) {
    showSlide(0);
    restartHeroTimer();

    if (prevButton) {
      prevButton.addEventListener('click', function () {
        showSlide(activeSlide - 1);
        restartHeroTimer();
      });
    }

    if (nextButton) {
      nextButton.addEventListener('click', function () {
        showSlide(activeSlide + 1);
        restartHeroTimer();
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        const target = Number(dot.getAttribute('data-hero-dot'));
        showSlide(target);
        restartHeroTimer();
      });
    });
  }

  const cards = Array.from(document.querySelectorAll('[data-movie-card]'));
  const filterInput = document.querySelector('[data-filter-input]');
  const filterGenre = document.querySelector('[data-filter-genre]');
  const filterYear = document.querySelector('[data-filter-year]');
  const emptyState = document.querySelector('[data-empty]');
  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q') || '';

  function normalize(value) {
    return String(value || '').trim().toLowerCase();
  }

  function applyFilters() {
    if (!cards.length) {
      return;
    }

    const query = normalize(filterInput ? filterInput.value : '');
    const genre = normalize(filterGenre ? filterGenre.value : '');
    const year = normalize(filterYear ? filterYear.value : '');
    let visibleCount = 0;

    cards.forEach(function (card) {
      const keywords = normalize(card.getAttribute('data-keywords'));
      const cardGenre = normalize(card.getAttribute('data-genre'));
      const cardYear = normalize(card.getAttribute('data-year'));
      const queryOk = !query || keywords.indexOf(query) !== -1;
      const genreOk = !genre || cardGenre.indexOf(genre) !== -1 || keywords.indexOf(genre) !== -1;
      const yearOk = !year || cardYear === year;
      const visible = queryOk && genreOk && yearOk;

      card.hidden = !visible;
      if (visible) {
        visibleCount += 1;
      }
    });

    if (emptyState) {
      emptyState.hidden = visibleCount !== 0;
    }
  }

  if (filterInput && initialQuery) {
    filterInput.value = initialQuery;
  }

  [filterInput, filterGenre, filterYear].forEach(function (control) {
    if (control) {
      control.addEventListener('input', applyFilters);
      control.addEventListener('change', applyFilters);
    }
  });

  applyFilters();
})();
